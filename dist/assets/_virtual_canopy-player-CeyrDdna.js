const n=`var jb = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Rg(l) {
  return l && l.__esModule && Object.prototype.hasOwnProperty.call(l, "default") ? l.default : l;
}
var Ch = { exports: {} }, ho = {};
var ky;
function Bb() {
  if (ky) return ho;
  ky = 1;
  var l = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.fragment");
  function r(u, d, m) {
    var y = null;
    if (m !== void 0 && (y = "" + m), d.key !== void 0 && (y = "" + d.key), "key" in d) {
      m = {};
      for (var b in d)
        b !== "key" && (m[b] = d[b]);
    } else m = d;
    return d = m.ref, {
      $$typeof: l,
      type: u,
      key: y,
      ref: d !== void 0 ? d : null,
      props: m
    };
  }
  return ho.Fragment = i, ho.jsx = r, ho.jsxs = r, ho;
}
var Oy;
function Ub() {
  return Oy || (Oy = 1, Ch.exports = Bb()), Ch.exports;
}
var G = Ub(), Rh = { exports: {} }, mo = {}, Nh = { exports: {} }, Dh = {};
var wy;
function Lb() {
  return wy || (wy = 1, (function(l) {
    function i(_e, we) {
      var L = _e.length;
      _e.push(we);
      e: for (; 0 < L; ) {
        var pe = L - 1 >>> 1, Ye = _e[pe];
        if (0 < d(Ye, we))
          _e[pe] = we, _e[L] = Ye, L = pe;
        else break e;
      }
    }
    function r(_e) {
      return _e.length === 0 ? null : _e[0];
    }
    function u(_e) {
      if (_e.length === 0) return null;
      var we = _e[0], L = _e.pop();
      if (L !== we) {
        _e[0] = L;
        e: for (var pe = 0, Ye = _e.length, nt = Ye >>> 1; pe < nt; ) {
          var Wt = 2 * (pe + 1) - 1, Ut = _e[Wt], j = Wt + 1, ce = _e[j];
          if (0 > d(Ut, L))
            j < Ye && 0 > d(ce, Ut) ? (_e[pe] = ce, _e[j] = L, pe = j) : (_e[pe] = Ut, _e[Wt] = L, pe = Wt);
          else if (j < Ye && 0 > d(ce, L))
            _e[pe] = ce, _e[j] = L, pe = j;
          else break e;
        }
      }
      return we;
    }
    function d(_e, we) {
      var L = _e.sortIndex - we.sortIndex;
      return L !== 0 ? L : _e.id - we.id;
    }
    if (l.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var m = performance;
      l.unstable_now = function() {
        return m.now();
      };
    } else {
      var y = Date, b = y.now();
      l.unstable_now = function() {
        return y.now() - b;
      };
    }
    var E = [], M = [], R = 1, _ = null, C = 3, z = !1, w = !1, K = !1, fe = !1, me = typeof setTimeout == "function" ? setTimeout : null, oe = typeof clearTimeout == "function" ? clearTimeout : null, J = typeof setImmediate < "u" ? setImmediate : null;
    function xe(_e) {
      for (var we = r(M); we !== null; ) {
        if (we.callback === null) u(M);
        else if (we.startTime <= _e)
          u(M), we.sortIndex = we.expirationTime, i(E, we);
        else break;
        we = r(M);
      }
    }
    function Ce(_e) {
      if (K = !1, xe(_e), !w)
        if (r(E) !== null)
          w = !0, Ie || (Ie = !0, ot());
        else {
          var we = r(M);
          we !== null && _t(Ce, we.startTime - _e);
        }
    }
    var Ie = !1, Te = -1, ye = 5, He = -1;
    function he() {
      return fe ? !0 : !(l.unstable_now() - He < ye);
    }
    function Ze() {
      if (fe = !1, Ie) {
        var _e = l.unstable_now();
        He = _e;
        var we = !0;
        try {
          e: {
            w = !1, K && (K = !1, oe(Te), Te = -1), z = !0;
            var L = C;
            try {
              t: {
                for (xe(_e), _ = r(E); _ !== null && !(_.expirationTime > _e && he()); ) {
                  var pe = _.callback;
                  if (typeof pe == "function") {
                    _.callback = null, C = _.priorityLevel;
                    var Ye = pe(
                      _.expirationTime <= _e
                    );
                    if (_e = l.unstable_now(), typeof Ye == "function") {
                      _.callback = Ye, xe(_e), we = !0;
                      break t;
                    }
                    _ === r(E) && u(E), xe(_e);
                  } else u(E);
                  _ = r(E);
                }
                if (_ !== null) we = !0;
                else {
                  var nt = r(M);
                  nt !== null && _t(
                    Ce,
                    nt.startTime - _e
                  ), we = !1;
                }
              }
              break e;
            } finally {
              _ = null, C = L, z = !1;
            }
            we = void 0;
          }
        } finally {
          we ? ot() : Ie = !1;
        }
      }
    }
    var ot;
    if (typeof J == "function")
      ot = function() {
        J(Ze);
      };
    else if (typeof MessageChannel < "u") {
      var ht = new MessageChannel(), jt = ht.port2;
      ht.port1.onmessage = Ze, ot = function() {
        jt.postMessage(null);
      };
    } else
      ot = function() {
        me(Ze, 0);
      };
    function _t(_e, we) {
      Te = me(function() {
        _e(l.unstable_now());
      }, we);
    }
    l.unstable_IdlePriority = 5, l.unstable_ImmediatePriority = 1, l.unstable_LowPriority = 4, l.unstable_NormalPriority = 3, l.unstable_Profiling = null, l.unstable_UserBlockingPriority = 2, l.unstable_cancelCallback = function(_e) {
      _e.callback = null;
    }, l.unstable_forceFrameRate = function(_e) {
      0 > _e || 125 < _e ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : ye = 0 < _e ? Math.floor(1e3 / _e) : 5;
    }, l.unstable_getCurrentPriorityLevel = function() {
      return C;
    }, l.unstable_next = function(_e) {
      switch (C) {
        case 1:
        case 2:
        case 3:
          var we = 3;
          break;
        default:
          we = C;
      }
      var L = C;
      C = we;
      try {
        return _e();
      } finally {
        C = L;
      }
    }, l.unstable_requestPaint = function() {
      fe = !0;
    }, l.unstable_runWithPriority = function(_e, we) {
      switch (_e) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          _e = 3;
      }
      var L = C;
      C = _e;
      try {
        return we();
      } finally {
        C = L;
      }
    }, l.unstable_scheduleCallback = function(_e, we, L) {
      var pe = l.unstable_now();
      switch (typeof L == "object" && L !== null ? (L = L.delay, L = typeof L == "number" && 0 < L ? pe + L : pe) : L = pe, _e) {
        case 1:
          var Ye = -1;
          break;
        case 2:
          Ye = 250;
          break;
        case 5:
          Ye = 1073741823;
          break;
        case 4:
          Ye = 1e4;
          break;
        default:
          Ye = 5e3;
      }
      return Ye = L + Ye, _e = {
        id: R++,
        callback: we,
        priorityLevel: _e,
        startTime: L,
        expirationTime: Ye,
        sortIndex: -1
      }, L > pe ? (_e.sortIndex = L, i(M, _e), r(E) === null && _e === r(M) && (K ? (oe(Te), Te = -1) : K = !0, _t(Ce, L - pe))) : (_e.sortIndex = Ye, i(E, _e), w || z || (w = !0, Ie || (Ie = !0, ot()))), _e;
    }, l.unstable_shouldYield = he, l.unstable_wrapCallback = function(_e) {
      var we = C;
      return function() {
        var L = C;
        C = we;
        try {
          return _e.apply(this, arguments);
        } finally {
          C = L;
        }
      };
    };
  })(Dh)), Dh;
}
var Cy;
function Hb() {
  return Cy || (Cy = 1, Nh.exports = Lb()), Nh.exports;
}
var zh = { exports: {} }, ct = {};
var Ry;
function qb() {
  if (Ry) return ct;
  Ry = 1;
  var l = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), r = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), d = /* @__PURE__ */ Symbol.for("react.profiler"), m = /* @__PURE__ */ Symbol.for("react.consumer"), y = /* @__PURE__ */ Symbol.for("react.context"), b = /* @__PURE__ */ Symbol.for("react.forward_ref"), E = /* @__PURE__ */ Symbol.for("react.suspense"), M = /* @__PURE__ */ Symbol.for("react.memo"), R = /* @__PURE__ */ Symbol.for("react.lazy"), _ = /* @__PURE__ */ Symbol.for("react.activity"), C = /* @__PURE__ */ Symbol.for("react.view_transition"), z = Symbol.iterator;
  function w(j) {
    return j === null || typeof j != "object" ? null : (j = z && j[z] || j["@@iterator"], typeof j == "function" ? j : null);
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
  }, fe = Object.assign, me = {};
  function oe(j, ce, Ve) {
    this.props = j, this.context = ce, this.refs = me, this.updater = Ve || K;
  }
  oe.prototype.isReactComponent = {}, oe.prototype.setState = function(j, ce) {
    if (typeof j != "object" && typeof j != "function" && j != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, j, ce, "setState");
  }, oe.prototype.forceUpdate = function(j) {
    this.updater.enqueueForceUpdate(this, j, "forceUpdate");
  };
  function J() {
  }
  J.prototype = oe.prototype;
  function xe(j, ce, Ve) {
    this.props = j, this.context = ce, this.refs = me, this.updater = Ve || K;
  }
  var Ce = xe.prototype = new J();
  Ce.constructor = xe, fe(Ce, oe.prototype), Ce.isPureReactComponent = !0;
  var Ie = Array.isArray;
  function Te() {
  }
  var ye = { H: null, A: null, T: null, S: null }, He = Object.prototype.hasOwnProperty;
  function he(j, ce, Ve) {
    var je = Ve.ref;
    return {
      $$typeof: l,
      type: j,
      key: ce,
      ref: je !== void 0 ? je : null,
      props: Ve
    };
  }
  function Ze(j, ce) {
    return he(j.type, ce, j.props);
  }
  function ot(j) {
    return typeof j == "object" && j !== null && j.$$typeof === l;
  }
  function ht(j) {
    var ce = { "=": "=0", ":": "=2" };
    return "$" + j.replace(/[=:]/g, function(Ve) {
      return ce[Ve];
    });
  }
  var jt = /\\/+/g;
  function _t(j, ce) {
    return typeof j == "object" && j !== null && j.key != null ? ht("" + j.key) : ce.toString(36);
  }
  function _e(j) {
    switch (j.status) {
      case "fulfilled":
        return j.value;
      case "rejected":
        throw j.reason;
      default:
        switch (typeof j.status == "string" ? j.then(Te, Te) : (j.status = "pending", j.then(
          function(ce) {
            j.status === "pending" && (j.status = "fulfilled", j.value = ce);
          },
          function(ce) {
            j.status === "pending" && (j.status = "rejected", j.reason = ce);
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
  function we(j, ce, Ve, je, pt) {
    var Pe = typeof j;
    (Pe === "undefined" || Pe === "boolean") && (j = null);
    var St = !1;
    if (j === null) St = !0;
    else
      switch (Pe) {
        case "bigint":
        case "string":
        case "number":
          St = !0;
          break;
        case "object":
          switch (j.$$typeof) {
            case l:
            case i:
              St = !0;
              break;
            case R:
              return St = j._init, we(
                St(j._payload),
                ce,
                Ve,
                je,
                pt
              );
          }
      }
    if (St)
      return pt = pt(j), St = je === "" ? "." + _t(j, 0) : je, Ie(pt) ? (Ve = "", St != null && (Ve = St.replace(jt, "$&/") + "/"), we(pt, ce, Ve, "", function(En) {
        return En;
      })) : pt != null && (ot(pt) && (pt = Ze(
        pt,
        Ve + (pt.key == null || j && j.key === pt.key ? "" : ("" + pt.key).replace(
          jt,
          "$&/"
        ) + "/") + St
      )), ce.push(pt)), 1;
    St = 0;
    var Be = je === "" ? "." : je + ":";
    if (Ie(j))
      for (var et = 0; et < j.length; et++)
        je = j[et], Pe = Be + _t(je, et), St += we(
          je,
          ce,
          Ve,
          Pe,
          pt
        );
    else if (et = w(j), typeof et == "function")
      for (j = et.call(j), et = 0; !(je = j.next()).done; )
        je = je.value, Pe = Be + _t(je, et++), St += we(
          je,
          ce,
          Ve,
          Pe,
          pt
        );
    else if (Pe === "object") {
      if (typeof j.then == "function")
        return we(
          _e(j),
          ce,
          Ve,
          je,
          pt
        );
      throw ce = String(j), Error(
        "Objects are not valid as a React child (found: " + (ce === "[object Object]" ? "object with keys {" + Object.keys(j).join(", ") + "}" : ce) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return St;
  }
  function L(j, ce, Ve) {
    if (j == null) return j;
    var je = [], pt = 0;
    return we(j, je, "", "", function(Pe) {
      return ce.call(Ve, Pe, pt++);
    }), je;
  }
  function pe(j) {
    if (j._status === -1) {
      var ce = j._result, Ve = ce();
      Ve.then(
        function(je) {
          (j._status === 0 || j._status === -1) && (j._status = 1, j._result = je, Ve.status === void 0 && (Ve.status = "fulfilled", Ve.value = je));
        },
        function(je) {
          (j._status === 0 || j._status === -1) && (j._status = 2, j._result = je, Ve.status === void 0 && (Ve.status = "rejected", Ve.reason = je));
        }
      ), j._status === -1 && (j._status = 0, j._result = Ve);
    }
    if (j._status === 1) return j._result.default;
    throw j._result;
  }
  var Ye = typeof reportError == "function" ? reportError : function(j) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var ce = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof j == "object" && j !== null && typeof j.message == "string" ? String(j.message) : String(j),
        error: j
      });
      if (!window.dispatchEvent(ce)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", j);
      return;
    }
    console.error(j);
  };
  function nt(j) {
    var ce = ye.T, Ve = {};
    Ve.types = ce !== null ? ce.types : null, ye.T = Ve;
    try {
      var je = j(), pt = ye.S;
      pt !== null && pt(Ve, je), typeof je == "object" && je !== null && typeof je.then == "function" && je.then(Te, Ye);
    } catch (Pe) {
      Ye(Pe);
    } finally {
      ce !== null && Ve.types !== null && (ce.types = Ve.types), ye.T = ce;
    }
  }
  function Wt(j) {
    var ce = ye.T;
    if (ce !== null) {
      var Ve = ce.types;
      Ve === null ? ce.types = [j] : Ve.indexOf(j) === -1 && Ve.push(j);
    } else nt(Wt.bind(null, j));
  }
  var Ut = {
    map: L,
    forEach: function(j, ce, Ve) {
      L(
        j,
        function() {
          ce.apply(this, arguments);
        },
        Ve
      );
    },
    count: function(j) {
      var ce = 0;
      return L(j, function() {
        ce++;
      }), ce;
    },
    toArray: function(j) {
      return L(j, function(ce) {
        return ce;
      }) || [];
    },
    only: function(j) {
      if (!ot(j))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return j;
    }
  };
  return ct.Activity = _, ct.Children = Ut, ct.Component = oe, ct.Fragment = r, ct.Profiler = d, ct.PureComponent = xe, ct.StrictMode = u, ct.Suspense = E, ct.ViewTransition = C, ct.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ye, ct.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(j) {
      return ye.H.useMemoCache(j);
    }
  }, ct.addTransitionType = Wt, ct.cache = function(j) {
    return function() {
      return j.apply(null, arguments);
    };
  }, ct.cacheSignal = function() {
    return null;
  }, ct.cloneElement = function(j, ce, Ve) {
    if (j == null)
      throw Error(
        "The argument must be a React element, but you passed " + j + "."
      );
    var je = fe({}, j.props), pt = j.key;
    if (ce != null)
      for (Pe in ce.key !== void 0 && (pt = "" + ce.key), ce)
        !He.call(ce, Pe) || Pe === "key" || Pe === "__self" || Pe === "__source" || Pe === "ref" && ce.ref === void 0 || (je[Pe] = ce[Pe]);
    var Pe = arguments.length - 2;
    if (Pe === 1) je.children = Ve;
    else if (1 < Pe) {
      for (var St = Array(Pe), Be = 0; Be < Pe; Be++)
        St[Be] = arguments[Be + 2];
      je.children = St;
    }
    return he(j.type, pt, je);
  }, ct.createContext = function(j) {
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
  }, ct.createElement = function(j, ce, Ve) {
    var je, pt = {}, Pe = null;
    if (ce != null)
      for (je in ce.key !== void 0 && (Pe = "" + ce.key), ce)
        He.call(ce, je) && je !== "key" && je !== "__self" && je !== "__source" && (pt[je] = ce[je]);
    var St = arguments.length - 2;
    if (St === 1) pt.children = Ve;
    else if (1 < St) {
      for (var Be = Array(St), et = 0; et < St; et++)
        Be[et] = arguments[et + 2];
      pt.children = Be;
    }
    if (j && j.defaultProps)
      for (je in St = j.defaultProps, St)
        pt[je] === void 0 && (pt[je] = St[je]);
    return he(j, Pe, pt);
  }, ct.createRef = function() {
    return { current: null };
  }, ct.forwardRef = function(j) {
    return { $$typeof: b, render: j };
  }, ct.isValidElement = ot, ct.lazy = function(j) {
    return {
      $$typeof: R,
      _payload: { _status: -1, _result: j },
      _init: pe
    };
  }, ct.memo = function(j, ce) {
    return {
      $$typeof: M,
      type: j,
      compare: ce === void 0 ? null : ce
    };
  }, ct.startTransition = nt, ct.unstable_useCacheRefresh = function() {
    return ye.H.useCacheRefresh();
  }, ct.use = function(j) {
    return ye.H.use(j);
  }, ct.useActionState = function(j, ce, Ve) {
    return ye.H.useActionState(j, ce, Ve);
  }, ct.useCallback = function(j, ce) {
    return ye.H.useCallback(j, ce);
  }, ct.useContext = function(j) {
    return ye.H.useContext(j);
  }, ct.useDebugValue = function() {
  }, ct.useDeferredValue = function(j, ce) {
    return ye.H.useDeferredValue(j, ce);
  }, ct.useEffect = function(j, ce) {
    return ye.H.useEffect(j, ce);
  }, ct.useEffectEvent = function(j) {
    return ye.H.useEffectEvent(j);
  }, ct.useId = function() {
    return ye.H.useId();
  }, ct.useImperativeHandle = function(j, ce, Ve) {
    return ye.H.useImperativeHandle(j, ce, Ve);
  }, ct.useInsertionEffect = function(j, ce) {
    return ye.H.useInsertionEffect(j, ce);
  }, ct.useLayoutEffect = function(j, ce) {
    return ye.H.useLayoutEffect(j, ce);
  }, ct.useMemo = function(j, ce) {
    return ye.H.useMemo(j, ce);
  }, ct.useOptimistic = function(j, ce) {
    return ye.H.useOptimistic(j, ce);
  }, ct.useReducer = function(j, ce, Ve) {
    return ye.H.useReducer(j, ce, Ve);
  }, ct.useRef = function(j) {
    return ye.H.useRef(j);
  }, ct.useState = function(j) {
    return ye.H.useState(j);
  }, ct.useSyncExternalStore = function(j, ce, Ve) {
    return ye.H.useSyncExternalStore(
      j,
      ce,
      Ve
    );
  }, ct.useTransition = function() {
    return ye.H.useTransition();
  }, ct.version = "19.3.1", ct;
}
var Ny;
function cm() {
  return Ny || (Ny = 1, zh.exports = qb()), zh.exports;
}
var Ih = { exports: {} }, ta = {};
var Dy;
function Yb() {
  if (Dy) return ta;
  Dy = 1;
  var l = cm();
  function i(R) {
    var _ = "https://react.dev/errors/" + R;
    if (1 < arguments.length) {
      _ += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var C = 2; C < arguments.length; C++)
        _ += "&args[]=" + encodeURIComponent(arguments[C]);
    }
    return "Minified React error #" + R + "; visit " + _ + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r() {
  }
  var u = {
    d: {
      f: r,
      r: function() {
        throw Error(i(522));
      },
      D: r,
      C: r,
      L: r,
      m: r,
      X: r,
      S: r,
      M: r
    },
    p: 0,
    findDOMNode: null
  }, d = /* @__PURE__ */ Symbol.for("react.portal"), m = /* @__PURE__ */ Symbol.for("react.recoverable"), y = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function b(R, _, C) {
    var z = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: z == null ? null : z === y ? y : "" + z,
      children: R,
      containerInfo: _,
      implementation: C
    };
  }
  var E = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function M(R, _) {
    if (R === "font") return "";
    if (typeof _ == "string")
      return _ === "use-credentials" ? _ : "";
  }
  return ta.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u, ta.browser = function(R) {
    return { $$typeof: m, _reason: R };
  }, ta.createPortal = function(R, _) {
    var C = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!_ || _.nodeType !== 1 && _.nodeType !== 9 && _.nodeType !== 11)
      throw Error(i(299));
    return b(R, _, null, C);
  }, ta.flushSync = function(R) {
    var _ = E.T, C = u.p;
    try {
      if (E.T = null, u.p = 2, R) return R();
    } finally {
      E.T = _, u.p = C, u.d.f();
    }
  }, ta.preconnect = function(R, _) {
    typeof R == "string" && (_ ? (_ = _.crossOrigin, _ = typeof _ == "string" ? _ === "use-credentials" ? _ : "" : void 0) : _ = null, u.d.C(R, _));
  }, ta.prefetchDNS = function(R) {
    typeof R == "string" && u.d.D(R);
  }, ta.preinit = function(R, _) {
    if (typeof R == "string" && _ && typeof _.as == "string") {
      var C = _.as, z = M(C, _.crossOrigin), w = typeof _.integrity == "string" ? _.integrity : void 0, K = typeof _.fetchPriority == "string" ? _.fetchPriority : void 0;
      C === "style" ? u.d.S(
        R,
        typeof _.precedence == "string" ? _.precedence : void 0,
        {
          crossOrigin: z,
          integrity: w,
          fetchPriority: K
        }
      ) : C === "script" && u.d.X(R, {
        crossOrigin: z,
        integrity: w,
        fetchPriority: K,
        nonce: typeof _.nonce == "string" ? _.nonce : void 0
      });
    }
  }, ta.preinitModule = function(R, _) {
    if (typeof R == "string")
      if (typeof _ == "object" && _ !== null) {
        if (_.as == null || _.as === "script") {
          var C = M(
            _.as,
            _.crossOrigin
          );
          u.d.M(R, {
            crossOrigin: C,
            integrity: typeof _.integrity == "string" ? _.integrity : void 0,
            nonce: typeof _.nonce == "string" ? _.nonce : void 0,
            fetchPriority: typeof _.fetchPriority == "string" ? _.fetchPriority : void 0
          });
        }
      } else _ == null && u.d.M(R);
  }, ta.preload = function(R, _) {
    if (typeof R == "string" && typeof _ == "object" && _ !== null && typeof _.as == "string") {
      var C = _.as, z = M(C, _.crossOrigin);
      u.d.L(R, C, {
        crossOrigin: z,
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
  }, ta.preloadModule = function(R, _) {
    if (typeof R == "string")
      if (_) {
        var C = M(_.as, _.crossOrigin);
        u.d.m(R, {
          as: typeof _.as == "string" && _.as !== "script" ? _.as : void 0,
          crossOrigin: C,
          integrity: typeof _.integrity == "string" ? _.integrity : void 0,
          nonce: typeof _.nonce == "string" ? _.nonce : void 0,
          fetchPriority: typeof _.fetchPriority == "string" ? _.fetchPriority : void 0
        });
      } else u.d.m(R);
  }, ta.requestFormReset = function(R) {
    u.d.r(R);
  }, ta.unstable_batchedUpdates = function(R, _) {
    return R(_);
  }, ta.useFormState = function(R, _, C) {
    return E.H.useFormState(R, _, C);
  }, ta.useFormStatus = function() {
    return E.H.useHostTransitionStatus();
  }, ta.version = "19.3.1", ta;
}
var zy;
function Vb() {
  if (zy) return Ih.exports;
  zy = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (i) {
        console.error(i);
      }
  }
  return l(), Ih.exports = Yb(), Ih.exports;
}
var Iy;
function Kb() {
  if (Iy) return mo;
  Iy = 1;
  var l = Hb(), i = cm(), r = Vb();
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
  function E(e) {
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
          if (o === n) return E(s), e;
          if (o === a) return E(s), t;
          o = o.sibling;
        }
        throw Error(u(188));
      }
      if (n.return !== a.return) n = s, a = o;
      else {
        for (var v = !1, x = s.child; x; ) {
          if (x === n) {
            v = !0, n = s, a = o;
            break;
          }
          if (x === a) {
            v = !0, a = s, n = o;
            break;
          }
          x = x.sibling;
        }
        if (!v) {
          for (x = o.child; x; ) {
            if (x === n) {
              v = !0, n = o, a = s;
              break;
            }
            if (x === a) {
              v = !0, a = o, n = s;
              break;
            }
            x = x.sibling;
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
  function _(e, t, n, a, s, o) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, a, s, o) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && _(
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
  function z(e) {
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
  function fe(e) {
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
  var me = null, oe = null;
  function J(e, t, n) {
    return e === n ? !0 : e === t ? (me = e, !0) : !1;
  }
  function xe(e, t, n) {
    return e === n ? (oe = e, !1) : e === t ? (oe !== null && (me = e), !0) : !1;
  }
  function Ce(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Ie(e, t, n) {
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
  var Te = Object.assign, ye = /* @__PURE__ */ Symbol.for("react.element"), He = /* @__PURE__ */ Symbol.for("react.transitional.element"), he = /* @__PURE__ */ Symbol.for("react.portal"), Ze = /* @__PURE__ */ Symbol.for("react.fragment"), ot = /* @__PURE__ */ Symbol.for("react.strict_mode"), ht = /* @__PURE__ */ Symbol.for("react.profiler"), jt = /* @__PURE__ */ Symbol.for("react.consumer"), _t = /* @__PURE__ */ Symbol.for("react.context"), _e = /* @__PURE__ */ Symbol.for("react.forward_ref"), we = /* @__PURE__ */ Symbol.for("react.suspense"), L = /* @__PURE__ */ Symbol.for("react.suspense_list"), pe = /* @__PURE__ */ Symbol.for("react.memo"), Ye = /* @__PURE__ */ Symbol.for("react.lazy"), nt = /* @__PURE__ */ Symbol.for("react.activity"), Wt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Ut = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), j = /* @__PURE__ */ Symbol.for("react.view_transition"), ce = /* @__PURE__ */ Symbol.for("react.recoverable"), Ve = Symbol.iterator;
  function je(e) {
    return e === null || typeof e != "object" ? null : (e = Ve && e[Ve] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var pt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Pe(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === pt ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Ze:
        return "Fragment";
      case ht:
        return "Profiler";
      case ot:
        return "StrictMode";
      case we:
        return "Suspense";
      case L:
        return "SuspenseList";
      case nt:
        return "Activity";
      case j:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case he:
          return "Portal";
        case _t:
          return e.displayName || "Context";
        case jt:
          return (e._context.displayName || "Context") + ".Consumer";
        case _e:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case pe:
          return t = e.displayName || null, t !== null ? t : Pe(e.type) || "Memo";
        case Ye:
          t = e._payload, e = e._init;
          try {
            return Pe(e(t));
          } catch {
          }
      }
    return null;
  }
  var St = Array.isArray, Be = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, et = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, En = {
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
  var ve = un(null), Sa = un(null), Tt = un(null), Lt = un(null);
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
    t !== null && (Ws._currentValue = t.memoizedState, Nt(Lt, e)), t = ve.current;
    var n = Bv(t, e.type);
    t !== n && (Nt(Sa, e), Nt(ve, n));
  }
  function Qt(e) {
    Sa.current === e && (en(ve), en(Sa)), Lt.current === e && (en(Lt), Ws._currentValue = En);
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
                } catch (Oe) {
                  var U = Oe;
                }
                Reflect.construct(e, [], se);
              } else {
                try {
                  se.call();
                } catch (Oe) {
                  U = Oe;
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
              } catch (Oe) {
                U = Oe;
              }
              (se = e()) && typeof se.catch == "function" && se.catch(function() {
              });
            }
          } catch (Oe) {
            if (Oe && U && typeof Oe.stack == "string")
              return [Oe.stack, U.stack];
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
      var o = a.DetermineComponentFrameRoot(), v = o[0], x = o[1];
      if (v && x) {
        var N = v.split(\`
\`), q = x.split(\`
\`);
        for (s = a = 0; a < N.length && !N[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; s < q.length && !q[s].includes(
          "DetermineComponentFrameRoot"
        ); )
          s++;
        if (a === N.length || s === q.length)
          for (a = N.length - 1, s = q.length - 1; 1 <= a && 0 <= s && N[a] !== q[s]; )
            s--;
        for (; 1 <= a && 0 <= s; a--, s--)
          if (N[a] !== q[s]) {
            if (a !== 1 || s !== 1)
              do
                if (a--, s--, 0 > s || N[a] !== q[s]) {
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
  var xa = Object.prototype.hasOwnProperty, _i = l.unstable_scheduleCallback, ei = l.unstable_cancelCallback, jr = l.unstable_shouldYield, Si = l.unstable_requestPaint, kn = l.unstable_now, Tl = l.unstable_getCurrentPriorityLevel, La = l.unstable_ImmediatePriority, ir = l.unstable_UserBlockingPriority, rr = l.unstable_NormalPriority, xi = l.unstable_LowPriority, Ui = l.unstable_IdlePriority, aa = l.log, Xn = l.unstable_setDisableYieldValue, Zn = null, tn = null;
  function bn(e) {
    if (typeof aa == "function" && Xn(e), tn && typeof tn.setStrictMode == "function")
      try {
        tn.setStrictMode(Zn, e);
      } catch {
      }
  }
  var Re = Math.clz32 ? Math.clz32 : lr, Li = Math.log, ti = Math.LN2;
  function lr(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Li(e) / ti | 0) | 0;
  }
  var Ee = 256, Ha = 262144, qn = 4194304;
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
    var x = a & 134217727;
    return x !== 0 ? (a = x & ~o, a !== 0 ? s = Qn(a) : (v &= x, v !== 0 ? s = Qn(v) : n || (n = x & ~e, n !== 0 && (s = Qn(n))))) : (x = a & ~o, x !== 0 ? s = Qn(x) : v !== 0 ? s = Qn(v) : n || (n = a & ~e, n !== 0 && (s = Qn(n)))), s === 0 ? 0 : t !== 0 && t !== s && (t & o) === 0 && (o = s & -s, n = t & -t, o >= n || o === 32 && (n & 4194048) !== 0) ? t : s;
  }
  function Ti(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Br(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var a = 31 - Re(n), s = 1 << a;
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
    var x = e.entanglements, N = e.expirationTimes, q = e.hiddenUpdates;
    for (n = v & ~n; 0 < n; ) {
      var F = 31 - Re(n), se = 1 << F;
      x[F] = 0, N[F] = -1;
      var U = q[F];
      if (U !== null)
        for (q[F] = null, F = 0; F < U.length; F++) {
          var Q = U[F];
          Q !== null && (Q.lane &= -536870913);
        }
      n &= ~se;
    }
    a !== 0 && us(e, a, 0), o !== 0 && s === 0 && e.tag !== 0 && (e.suspendedLanes |= o & ~(v & ~t));
  }
  function us(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - Re(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | n & 261930;
  }
  function Ai(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var a = 31 - Re(n), s = 1 << a;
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
  function $t() {
    var e = et.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : _y(e.type));
  }
  function sr(e, t) {
    var n = et.p;
    try {
      return et.p = e, t();
    } finally {
      et.p = n;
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
  function mt(e) {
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
  var xt = !1;
  function si() {
    var e = xt;
    return xt = !1, e;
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
  function tt(e) {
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
  function Ya(e, t, n, a, s, o, v, x) {
    e.name = "", v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" ? e.type = v : e.removeAttribute("type"), t != null ? v === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + tt(t)) : e.value !== "" + tt(t) && (e.value = "" + tt(t)) : v !== "submit" && v !== "reset" || e.removeAttribute("value"), t != null ? v === "number" && e.value == t ? On(e, tt(e.value)) : On(e, tt(t)) : n != null ? On(e, tt(n)) : a != null && e.removeAttribute("value"), s == null && o != null && (e.defaultChecked = !!o), s != null && (e.checked = s && typeof s != "function" && typeof s != "symbol"), x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" ? e.name = "" + tt(x) : e.removeAttribute("name");
  }
  function ki(e, t, n, a, s, o, v, x) {
    if (o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.type = o), t != null || n != null) {
      if (!(o !== "submit" && o !== "reset" || t != null)) {
        Hr(e);
        return;
      }
      n = n != null ? "" + tt(n) : "", t = t != null ? "" + tt(t) : n, x || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? s, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = x ? e.checked : !!a, e.defaultChecked = !!a, v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" && (e.name = v), Hr(e);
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
      for (n = "" + tt(n), t = null, s = 0; s < e.length; s++) {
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
    if (t != null && (t = "" + tt(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + tt(n) : "";
  }
  function ka(e, t, n, a) {
    if (t == null) {
      if (a != null) {
        if (n != null) throw Error(u(92));
        if (St(a)) {
          if (1 < a.length) throw Error(u(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), t = n;
    }
    n = tt(t), e.defaultValue = n, a = e.textContent, a === n && a !== "" && a !== null && (e.value = a), Hr(e);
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
        !n.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", xt = !0);
      for (var s in t)
        a = t[s], t.hasOwnProperty(s) && n[s] !== a && (Ki(e, s, a), xt = !0);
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
  function Se(e, t, n) {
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
  function T(e, t) {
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
  var Me = null, Qe = null, Ue = null;
  function Ot() {
    if (Ue) return Ue;
    var e, t = Qe, n = t.length, a, s = "value" in Me ? Me.value : Me.textContent, o = s.length;
    for (e = 0; e < n && t[e] === s[e]; e++) ;
    var v = n - e;
    for (a = 1; a <= v && t[n - a] === s[o - a]; a++) ;
    return Ue = s.slice(e, 1 < a ? 1 - a : void 0);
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
      for (var x in e)
        e.hasOwnProperty(x) && (n = e[x], this[x] = n ? n(o) : o[x]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Un : pn, this.isPropagationStopped = pn, this;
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
  }, Oa = an(Bt), Gr = Te({}, Bt, { view: 0, detail: 0 }), fu = an(Gr), du, mr, pr, hs = Te({}, Gr, {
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
  }), hu = an(hs), yf = Te({}, hs, { dataTransfer: 0 }), Cl = an(yf), gf = Te({}, Gr, { relatedTarget: 0 }), mu = an(gf), bf = Te({}, Bt, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), ms = an(bf), ps = Te({}, Bt, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), pu = an(ps), _f = Te({}, Bt, { data: 0 }), Ro = an(_f), Sf = {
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
  var No = Te({}, Gr, {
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
  }), Af = an(No), vs = Te({}, hs, {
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
  }), Nl = an(vs), Ef = Te({}, Bt, { submitter: 0 }), Mf = an(Ef), ys = Te({}, Gr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Rl
  }), Do = an(ys), kf = Te({}, Bt, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Of = an(kf), Dl = Te({}, hs, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), wf = an(Dl), yu = Te({}, Bt, {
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
      return e === "compositionend" || !bu && Ln(e, t) ? (e = Ot(), Ue = Qe = Me = null, ci = !1, e) : null;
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
      ), Se(xu, t);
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
      o !== 0 && S(n, s, o);
    }
  }
  function h(e, t, n, a) {
    wa[Pr++] = e, wa[Pr++] = t, wa[Pr++] = n, wa[Pr++] = a, c |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function p(e, t, n, a) {
    return h(e, t, n, a), A(e);
  }
  function g(e, t) {
    return h(e, null, null, t), A(e);
  }
  function S(e, t, n) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n);
    for (var s = !1, o = e.return; o !== null; )
      o.childLanes |= n, a = o.alternate, a !== null && (a.childLanes |= n), o.tag === 22 && (e = o.stateNode, e === null || e._visibility & 1 || (s = !0)), e = o, o = o.return;
    return e.tag === 3 ? (o = e.stateNode, s && t !== null && (s = 31 - Re(n), e = o.hiddenUpdates, a = e[s], a === null ? e[s] = [t] : a.push(t), t.lane = n | 536870912), o) : null;
  }
  function A(e) {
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
  function D(e, t, n, a) {
    return new O(e, t, n, a);
  }
  function V(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Z(e, t) {
    var n = e.alternate;
    return n === null ? (n = D(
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
    if (a = e, typeof a == "function") V(a) && (v = 1);
    else if (typeof a == "string")
      v = Tb(
        e,
        n,
        ve.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case nt:
          return e = D(31, n, t, s), e.elementType = nt, e.lanes = o, e;
        case Ze:
          return Y(n.children, s, o, t);
        case ot:
          v = 8, s |= 24;
          break;
        case ht:
          return e = D(12, n, t, s | 2), e.elementType = ht, e.lanes = o, e;
        case we:
          return e = D(13, n, t, s), e.elementType = we, e.lanes = o, e;
        case L:
          return e = D(19, n, t, s), e.elementType = L, e.lanes = o, e;
        case Wt:
        case j:
          return e = s | 32, e = D(30, n, t, e), e.elementType = j, e.lanes = o, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case _t:
                v = 10;
                break e;
              case jt:
                v = 9;
                break e;
              case _e:
                v = 11;
                break e;
              case pe:
                v = 14;
                break e;
              case Ye:
                v = 16, a = null;
                break e;
            }
          v = 29, n = Error(
            u(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = D(v, n, t, s), t.elementType = e, t.type = a, t.lanes = o, t;
  }
  function Y(e, t, n, a) {
    return e = D(7, e, a, t), e.lanes = n, e;
  }
  function $(e, t, n) {
    return e = D(6, e, null, t), e.lanes = n, e;
  }
  function te(e) {
    var t = D(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function ee(e, t, n) {
    return t = D(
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
  function ie(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = de.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: Ua(t)
      }, de.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Ua(t)
    };
  }
  var ne = [], re = 0, ke = null, Ae = 0, be = [], ze = 0, dt = null, Ke = 1, Le = "";
  function Je(e, t) {
    ne[re++] = Ae, ne[re++] = ke, ke = e, Ae = t;
  }
  function it(e, t, n) {
    be[ze++] = Ke, be[ze++] = Le, be[ze++] = dt, dt = e;
    var a = Ke;
    e = Le;
    var s = 32 - Re(a) - 1;
    a &= ~(1 << s), n += 1;
    var o = 32 - Re(t) + s;
    if (30 < o) {
      var v = s - s % 5;
      o = (a & (1 << v) - 1).toString(32), a >>= v, s -= v, Ke = 1 << 32 - Re(t) + s | n << s | a, Le = o + e;
    } else
      Ke = 1 << o | n << s | a, Le = e;
  }
  function Ht(e) {
    e.return !== null && (Je(e, 1), it(e, 1, 0));
  }
  function Fe(e) {
    for (; e === ke; )
      ke = ne[--re], ne[re] = null, Ae = ne[--re], ne[re] = null;
    for (; e === dt; )
      dt = be[--ze], be[ze] = null, Le = be[--ze], be[ze] = null, Ke = be[--ze], be[ze] = null;
  }
  function vn(e, t) {
    be[ze++] = Ke, be[ze++] = Le, be[ze++] = dt, Ke = t.id, Le = t.overflow, dt = e;
  }
  var qt = null, vt = null, lt = !1, rn = null, ln = !1, xn = Error(u(519));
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
    for (qt = e.return; qt; )
      switch (qt.tag) {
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
          qt = qt.return;
      }
  }
  function Fr(e) {
    if (e !== qt) return !1;
    if (!lt) return _r(e), lt = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || ch(e.type, e.memoizedProps)), n = !n), n && vt && sa(e), _r(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      vt = Wv(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      vt = Wv(e);
    } else
      t === 27 ? (t = vt, hl(e.type) ? (e = bh, bh = null, vt = e) : vt = t) : vt = qt ? di(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Hl() {
    vt = qt = null, lt = !1;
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
          var x = o;
          o = s;
          for (var N = 0; N < t.length; N++)
            if (x.context === t[N]) {
              o.lanes |= n, x = o.alternate, x !== null && (x.lanes |= n), Ko(
                o.return,
                n,
                e
              ), a || (v = null);
              break e;
            }
          o = x.next;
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
          var x = s.type;
          ma(s.pendingProps.value, v.value) || (e !== null ? e.push(x) : e = [x]);
        }
      } else if (s === Lt.current) {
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
  var Pg = typeof AbortController < "u" ? AbortController : function() {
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
  }, Fg = l.unstable_scheduleCallback, Jg = l.unstable_NormalPriority, wn = {
    $$typeof: _t,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Uf() {
    return {
      controller: new Pg(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Iu(e) {
    e.refCount--, e.refCount === 0 && Fg(Jg, function() {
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
  function Wg(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Bu = null, Lf = 0, Kl = 0, ws = null;
  function e0(e, t) {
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
  function t0(e, t) {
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
  var ym = Be.S;
  Be.S = function(e, t) {
    if (ov = kn(), typeof t == "object" && t !== null && typeof t.then == "function" && e0(e, t), ju !== null)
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
    return e !== null ? e : Pt.pooledCache;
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
          if (e = Pt, e !== null && 100 < e.shellSuspendCounter)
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
    throw t.$$typeof === ye ? Error(u(525)) : (e = Object.prototype.toString.call(t), Error(
      u(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Tm(e) {
    function t(H, I) {
      if (e) {
        var X = H.deletions;
        X === null ? (H.deletions = [I], H.flags |= 16) : X.push(I);
      }
    }
    function n(H, I) {
      if (!e) return null;
      for (; I !== null; )
        t(H, I), I = I.sibling;
      return null;
    }
    function a(H) {
      for (var I = /* @__PURE__ */ new Map(); H !== null; )
        H.key === null ? I.set(H.index, H) : I.set(H.key, H), H = H.sibling;
      return I;
    }
    function s(H, I) {
      return H = Z(H, I), H.index = 0, H.sibling = null, H;
    }
    function o(H, I, X) {
      return H.index = X, e ? (X = H.alternate, X !== null ? (X = X.index, X < I ? (H.flags |= 2, I) : X) : (H.flags |= 134217730, I)) : (H.flags |= 1048576, I);
    }
    function v(H) {
      return e && H.alternate === null && (H.flags |= 134217730), H;
    }
    function x(H, I, X, le) {
      return I === null || I.tag !== 6 ? (I = $(X, H.mode, le), I.return = H, I) : (I = s(I, X), I.return = H, I);
    }
    function N(H, I, X, le) {
      var qe = X.type;
      return qe === Ze ? (H = F(
        H,
        I,
        X.props.children,
        le,
        X.key
      ), Wr(H, X), H) : I !== null && (I.elementType === qe || typeof qe == "object" && qe !== null && qe.$$typeof === Ye && Xl(qe) === I.type) ? (I = s(I, X.props), Wr(I, X), I.return = H, I) : (I = ue(
        X.type,
        X.key,
        X.props,
        null,
        H.mode,
        le
      ), Wr(I, X), I.return = H, I);
    }
    function q(H, I, X, le) {
      return I === null || I.tag !== 4 || I.stateNode.containerInfo !== X.containerInfo || I.stateNode.implementation !== X.implementation ? (I = ee(X, H.mode, le), I.return = H, I) : (I = s(I, X.children || []), I.return = H, I);
    }
    function F(H, I, X, le, qe) {
      return I === null || I.tag !== 7 ? (I = Y(
        X,
        H.mode,
        le,
        qe
      ), I.return = H, I) : (I = s(I, X), I.return = H, I);
    }
    function se(H, I, X) {
      if (typeof I == "string" && I !== "" || typeof I == "number" || typeof I == "bigint")
        return I = $(
          "" + I,
          H.mode,
          X
        ), I.return = H, I;
      if (typeof I == "object" && I !== null) {
        switch (I.$$typeof) {
          case He:
            return X = ue(
              I.type,
              I.key,
              I.props,
              null,
              H.mode,
              X
            ), Wr(X, I), X.return = H, X;
          case he:
            return I = ee(
              I,
              H.mode,
              X
            ), I.return = H, I;
          case Ye:
            return I = Xl(I), se(H, I, X);
        }
        if (St(I) || je(I))
          return I = Y(
            I,
            H.mode,
            X,
            null
          ), I.return = H, I;
        if (typeof I.then == "function")
          return se(H, Po(I), X);
        if (I.$$typeof === _t)
          return se(
            H,
            Xo(H, I),
            X
          );
        Fo(H, I);
      }
      return null;
    }
    function U(H, I, X, le) {
      var qe = I !== null ? I.key : null;
      if (typeof X == "string" && X !== "" || typeof X == "number" || typeof X == "bigint")
        return qe !== null ? null : x(H, I, "" + X, le);
      if (typeof X == "object" && X !== null) {
        switch (X.$$typeof) {
          case He:
            return X.key === qe ? N(H, I, X, le) : null;
          case he:
            return X.key === qe ? q(H, I, X, le) : null;
          case Ye:
            return X = Xl(X), U(H, I, X, le);
        }
        if (St(X) || je(X))
          return qe !== null ? null : F(H, I, X, le, null);
        if (typeof X.then == "function")
          return U(
            H,
            I,
            Po(X),
            le
          );
        if (X.$$typeof === _t)
          return U(
            H,
            I,
            Xo(H, X),
            le
          );
        Fo(H, X);
      }
      return null;
    }
    function Q(H, I, X, le, qe) {
      if (typeof le == "string" && le !== "" || typeof le == "number" || typeof le == "bigint")
        return H = H.get(X) || null, x(I, H, "" + le, qe);
      if (typeof le == "object" && le !== null) {
        switch (le.$$typeof) {
          case He:
            return H = H.get(
              le.key === null ? X : le.key
            ) || null, N(I, H, le, qe);
          case he:
            return H = H.get(
              le.key === null ? X : le.key
            ) || null, q(I, H, le, qe);
          case Ye:
            return le = Xl(le), Q(
              H,
              I,
              X,
              le,
              qe
            );
        }
        if (St(le) || je(le))
          return H = H.get(X) || null, F(I, H, le, qe, null);
        if (typeof le.then == "function")
          return Q(
            H,
            I,
            X,
            Po(le),
            qe
          );
        if (le.$$typeof === _t)
          return Q(
            H,
            I,
            X,
            Xo(I, le),
            qe
          );
        Fo(I, le);
      }
      return null;
    }
    function Oe(H, I, X, le) {
      for (var qe = null, Ct = null, We = I, rt = I = 0, Nn = null; We !== null && rt < X.length; rt++) {
        We.index > rt ? (Nn = We, We = null) : Nn = We.sibling;
        var Dt = U(
          H,
          We,
          X[rt],
          le
        );
        if (Dt === null) {
          We === null && (We = Nn);
          break;
        }
        e && We && Dt.alternate === null && t(H, We), I = o(Dt, I, rt), Ct === null ? qe = Dt : Ct.sibling = Dt, Ct = Dt, We = Nn;
      }
      if (rt === X.length)
        return n(H, We), lt && Je(H, rt), qe;
      if (We === null) {
        for (; rt < X.length; rt++)
          We = se(H, X[rt], le), We !== null && (I = o(
            We,
            I,
            rt
          ), Ct === null ? qe = We : Ct.sibling = We, Ct = We);
        return lt && Je(H, rt), qe;
      }
      for (We = a(We); rt < X.length; rt++)
        Nn = Q(
          We,
          H,
          rt,
          X[rt],
          le
        ), Nn !== null && (e && (Dt = Nn.alternate, Dt !== null && We.delete(Dt.key === null ? rt : Dt.key)), I = o(
          Nn,
          I,
          rt
        ), Ct === null ? qe = Nn : Ct.sibling = Nn, Ct = Nn);
      return e && We.forEach(function(gl) {
        return t(H, gl);
      }), lt && Je(H, rt), qe;
    }
    function Xe(H, I, X, le) {
      if (X == null) throw Error(u(151));
      for (var qe = null, Ct = null, We = I, rt = I = 0, Nn = null, Dt = X.next(); We !== null && !Dt.done; rt++, Dt = X.next()) {
        We.index > rt ? (Nn = We, We = null) : Nn = We.sibling;
        var gl = U(H, We, Dt.value, le);
        if (gl === null) {
          We === null && (We = Nn);
          break;
        }
        e && We && gl.alternate === null && t(H, We), I = o(gl, I, rt), Ct === null ? qe = gl : Ct.sibling = gl, Ct = gl, We = Nn;
      }
      if (Dt.done)
        return n(H, We), lt && Je(H, rt), qe;
      if (We === null) {
        for (; !Dt.done; rt++, Dt = X.next())
          Dt = se(H, Dt.value, le), Dt !== null && (I = o(Dt, I, rt), Ct === null ? qe = Dt : Ct.sibling = Dt, Ct = Dt);
        return lt && Je(H, rt), qe;
      }
      for (We = a(We); !Dt.done; rt++, Dt = X.next())
        Dt = Q(We, H, rt, Dt.value, le), Dt !== null && (e && (Nn = Dt.alternate, Nn !== null && We.delete(
          Nn.key === null ? rt : Nn.key
        )), I = o(Dt, I, rt), Ct === null ? qe = Dt : Ct.sibling = Dt, Ct = Dt);
      return e && We.forEach(function(Ib) {
        return t(H, Ib);
      }), lt && Je(H, rt), qe;
    }
    function gt(H, I, X, le) {
      if (typeof X == "object" && X !== null && X.type === Ze && X.key === null && X.props.ref === void 0 && (X = X.props.children), typeof X == "object" && X !== null) {
        switch (X.$$typeof) {
          case He:
            e: {
              for (var qe = X.key; I !== null; ) {
                if (I.key === qe) {
                  if (qe = X.type, qe === Ze) {
                    if (I.tag === 7) {
                      n(
                        H,
                        I.sibling
                      ), le = s(
                        I,
                        X.props.children
                      ), Wr(le, X), le.return = H, H = le;
                      break e;
                    }
                  } else if (I.elementType === qe || typeof qe == "object" && qe !== null && qe.$$typeof === Ye && Xl(qe) === I.type) {
                    n(
                      H,
                      I.sibling
                    ), le = s(I, X.props), Wr(le, X), le.return = H, H = le;
                    break e;
                  }
                  n(H, I);
                  break;
                } else t(H, I);
                I = I.sibling;
              }
              X.type === Ze ? (le = Y(
                X.props.children,
                H.mode,
                le,
                X.key
              ), Wr(le, X), le.return = H, H = le) : (le = ue(
                X.type,
                X.key,
                X.props,
                null,
                H.mode,
                le
              ), Wr(le, X), le.return = H, H = le);
            }
            return v(H);
          case he:
            e: {
              for (qe = X.key; I !== null; ) {
                if (I.key === qe)
                  if (I.tag === 4 && I.stateNode.containerInfo === X.containerInfo && I.stateNode.implementation === X.implementation) {
                    n(
                      H,
                      I.sibling
                    ), le = s(I, X.children || []), le.return = H, H = le;
                    break e;
                  } else {
                    n(H, I);
                    break;
                  }
                else t(H, I);
                I = I.sibling;
              }
              le = ee(X, H.mode, le), le.return = H, H = le;
            }
            return v(H);
          case Ye:
            return X = Xl(X), gt(
              H,
              I,
              X,
              le
            );
        }
        if (St(X))
          return Oe(
            H,
            I,
            X,
            le
          );
        if (je(X)) {
          if (qe = je(X), typeof qe != "function") throw Error(u(150));
          return X = qe.call(X), Xe(
            H,
            I,
            X,
            le
          );
        }
        if (typeof X.then == "function")
          return gt(
            H,
            I,
            Po(X),
            le
          );
        if (X.$$typeof === _t)
          return gt(
            H,
            I,
            Xo(H, X),
            le
          );
        Fo(H, X);
      }
      return typeof X == "string" && X !== "" || typeof X == "number" || typeof X == "bigint" ? (X = "" + X, I !== null && I.tag === 6 ? (n(H, I.sibling), le = s(I, X), le.return = H, H = le) : (n(H, I), le = $(X, H.mode, le), le.return = H, H = le), v(H)) : n(H, I);
    }
    return function(H, I, X, le) {
      try {
        Uu = 0;
        var qe = gt(
          H,
          I,
          X,
          le
        );
        return Rs = null, qe;
      } catch (We) {
        if (We === Cs || We === Qo) throw We;
        var Ct = D(29, We, null, H.mode);
        return Ct.lanes = le, Ct.return = H, Ct;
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
    if (a = a.shared, (Yt & 2) !== 0) {
      var s = a.pending;
      return s === null ? t.next = t : (t.next = s.next, s.next = t), a.pending = t, t = A(e), S(e, null, n), t;
    }
    return h(e, a, t, n), A(e);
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
    var o = s.firstBaseUpdate, v = s.lastBaseUpdate, x = s.shared.pending;
    if (x !== null) {
      s.shared.pending = null;
      var N = x, q = N.next;
      N.next = null, v === null ? o = q : v.next = q, v = N;
      var F = e.alternate;
      F !== null && (F = F.updateQueue, x = F.lastBaseUpdate, x !== v && (x === null ? F.firstBaseUpdate = q : x.next = q, F.lastBaseUpdate = N));
    }
    if (o !== null) {
      var se = s.baseState;
      v = 0, F = q = N = null, x = o;
      do {
        var U = x.lane & -536870913, Q = U !== x.lane;
        if (Q ? (wt & U) === U : (a & U) === U) {
          U !== 0 && U === Kl && (Gf = !0), F !== null && (F = F.next = {
            lane: 0,
            tag: x.tag,
            payload: x.payload,
            callback: null,
            next: null
          });
          e: {
            var Oe = e, Xe = x;
            U = t;
            var gt = n;
            switch (Xe.tag) {
              case 1:
                if (Oe = Xe.payload, typeof Oe == "function") {
                  se = Oe.call(gt, se, U);
                  break e;
                }
                se = Oe;
                break e;
              case 3:
                Oe.flags = Oe.flags & -65537 | 128;
              case 0:
                if (Oe = Xe.payload, U = typeof Oe == "function" ? Oe.call(gt, se, U) : Oe, U == null) break e;
                se = Te({}, se, U);
                break e;
              case 2:
                el = !0;
            }
          }
          U = x.callback, U !== null && (e.flags |= 64, Q && (e.flags |= 8192), Q = s.callbacks, Q === null ? s.callbacks = [U] : Q.push(U));
        } else
          Q = {
            lane: U,
            tag: x.tag,
            payload: x.payload,
            callback: x.callback,
            next: null
          }, F === null ? (q = F = Q, N = se) : F = F.next = Q, v |= U;
        if (x = x.next, x === null) {
          if (x = s.shared.pending, x === null)
            break;
          Q = x, x = Q.next, Q.next = null, s.lastBaseUpdate = Q, s.shared.pending = null;
        }
      } while (!0);
      F === null && (N = se), s.baseState = N, s.firstBaseUpdate = q, s.lastBaseUpdate = F, o === null && (s.shared.lanes = 0), ol |= v, e.lanes = v, e.memoizedState = se;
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
  var Tr = 0, yt = null, Zt = null, Cn = null, ec = !1, Ns = !1, $l = !1, tc = 0, Vu = 0, Ds = null, n0 = 0;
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
    return Tr = o, yt = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Be.H = e === null || e.memoizedState === null ? fp : dp, $l = !1, o = n(a, s), $l = !1, Ns && (o = Cm(
      t,
      n,
      a,
      s
    )), wm(e), o;
  }
  function wm(e) {
    Be.H = uc;
    var t = Zt !== null && Zt.next !== null;
    if (Tr = 0, Cn = Zt = yt = null, ec = !1, Vu = 0, Ds = null, t) throw Error(u(300));
    e === null || Rn || (e = e.dependencies, e !== null && Go(e) && (Rn = !0));
  }
  function Cm(e, t, n, a) {
    yt = e;
    var s = 0;
    do {
      if (Ns && (Ds = null), Vu = 0, Ns = !1, 25 <= s) throw Error(u(301));
      if (s += 1, Cn = Zt = null, e.updateQueue != null) {
        var o = e.updateQueue;
        o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
      }
      Be.H = c0, o = t(n, a);
    } while (Ns);
    return o;
  }
  function a0() {
    var e = Be.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Ku(t) : t, e = e.useState()[0], (Zt !== null ? Zt.memoizedState : null) !== e && (yt.flags |= 1024), t;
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
    Tr = 0, Cn = Zt = yt = null, Ns = !1, Vu = tc = 0, Ds = null;
  }
  function va() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Cn === null ? yt.memoizedState = Cn = e : Cn = Cn.next = e, Cn;
  }
  function Tn() {
    if (Zt === null) {
      var e = yt.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Zt.next;
    var t = Cn === null ? yt.memoizedState : Cn.next;
    if (t !== null)
      Cn = t, Zt = e;
    else {
      if (e === null)
        throw yt.alternate === null ? Error(u(467)) : Error(u(310));
      Zt = e, e = {
        memoizedState: Zt.memoizedState,
        baseState: Zt.baseState,
        baseQueue: Zt.baseQueue,
        queue: Zt.queue,
        next: null
      }, Cn === null ? yt.memoizedState = Cn = e : Cn = Cn.next = e;
    }
    return Cn;
  }
  function nc() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ku(e) {
    var t = Vu;
    return Vu += 1, Ds === null && (Ds = []), e = _m(Ds, e, t), t = yt, (Cn === null ? t.memoizedState : Cn.next) === null && (t = t.alternate, Be.H = t === null || t.memoizedState === null ? fp : dp), e;
  }
  function ac(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Ku(e);
      if (e.$$typeof === ce) return;
      if (e.$$typeof === _t) return Pn(e);
    }
    throw Error(u(438, String(e)));
  }
  function td(e) {
    var t = null, n = yt.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var a = yt.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(s) {
          return s.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = nc(), yt.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), a = 0; a < e; a++)
        n[a] = Ut;
    return t.index++, n;
  }
  function Ar(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function ic(e) {
    var t = Tn();
    return nd(t, Zt, e);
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
      var x = v = null, N = null, q = t, F = !1;
      do {
        var se = q.lane & -536870913;
        if (se !== q.lane ? (wt & se) === se : (Tr & se) === se) {
          var U = q.revertLane;
          if (U === 0)
            N !== null && (N = N.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: q.action,
              hasEagerState: q.hasEagerState,
              eagerState: q.eagerState,
              next: null
            }), se === Kl && (F = !0);
          else if ((Tr & U) === U) {
            q = q.next, U === Kl && (F = !0);
            continue;
          } else
            se = {
              lane: 0,
              revertLane: q.revertLane,
              gesture: null,
              action: q.action,
              hasEagerState: q.hasEagerState,
              eagerState: q.eagerState,
              next: null
            }, N === null ? (x = N = se, v = o) : N = N.next = se, yt.lanes |= U, ol |= U;
          se = q.action, $l && n(o, se), o = q.hasEagerState ? q.eagerState : n(o, se);
        } else
          U = {
            lane: se,
            revertLane: q.revertLane,
            gesture: q.gesture,
            action: q.action,
            hasEagerState: q.hasEagerState,
            eagerState: q.eagerState,
            next: null
          }, N === null ? (x = N = U, v = o) : N = N.next = U, yt.lanes |= se, ol |= se;
        q = q.next;
      } while (q !== null && q !== t);
      if (N === null ? v = o : N.next = x, !ma(o, e.memoizedState) && (Rn = !0, F && (n = ws, n !== null)))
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
    var a = yt, s = Tn(), o = lt;
    if (o) {
      if (n === void 0) throw Error(u(407));
      n = n();
    } else n = t();
    var v = !ma(
      (Zt || s).memoizedState,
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
      if (a.flags |= 2048, Pt === null) throw Error(u(349));
      o || (Tr & 127) !== 0 || Nm(a, t, n);
    }
    return n;
  }
  function Nm(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = yt.updateQueue, t === null ? (t = nc(), yt.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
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
      Zt,
      typeof a == "function" ? a : Ar
    );
  }
  function i0(e, t, n, a, s) {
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
      Be.T !== null ? n(!0) : o.isTransition = !1, a(o), n = t.pending, n === null ? (o.next = t.pending = o, Um(t, o)) : (o.next = n.next, t.pending = n.next = o);
    }
  }
  function Um(e, t) {
    var n = t.action, a = t.payload, s = e.state;
    if (t.isTransition) {
      var o = Be.T, v = {};
      v.types = o !== null ? o.types : null, Be.T = v;
      try {
        var x = n(s, a), N = Be.S;
        N !== null && N(v, x), Lm(e, t, x);
      } catch (q) {
        rd(e, t, q);
      } finally {
        o !== null && v.types !== null && (o.types = v.types), Be.T = o;
      }
    } else
      try {
        o = n(s, a), Lm(e, t, o);
      } catch (q) {
        rd(e, t, q);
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
      var n = Pt.formState;
      if (n !== null) {
        e: {
          var a = yt;
          if (lt) {
            if (vt) {
              t: {
                for (var s = vt, o = ln; s.nodeType !== 8; ) {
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
                vt = di(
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
      yt,
      a
    ), a.dispatch = n, a = id(!1), o = fd.bind(
      null,
      yt,
      !1,
      a.queue
    ), a = va(), s = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = s, n = i0.bind(
      null,
      yt,
      s,
      o,
      n
    ), s.dispatch = n, a.memoizedState = e, [t, n, !1];
  }
  function Km(e) {
    var t = Tn();
    return Gm(t, Zt, e);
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
    return n !== t.memoizedState && (yt.flags |= 2048, zs(
      9,
      { destroy: void 0 },
      r0.bind(null, s, n),
      null
    )), [a, o, e];
  }
  function r0(e, t) {
    e.action = t;
  }
  function Xm(e) {
    var t = Tn(), n = Zt;
    if (n !== null)
      return Gm(t, n, e);
    Tn(), t = t.memoizedState, n = Tn();
    var a = n.queue.dispatch;
    return n.memoizedState = e, [t, a, !1];
  }
  function zs(e, t, n, a) {
    return e = { tag: e, create: n, deps: a, inst: t, next: null }, t = yt.updateQueue, t === null && (t = nc(), yt.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (a = n.next, n.next = e, e.next = a, t.lastEffect = e), e;
  }
  function Zm() {
    return Tn().memoizedState;
  }
  function rc(e, t, n, a) {
    var s = va();
    yt.flags |= e, s.memoizedState = zs(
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
    Zt !== null && a !== null && Pf(a, Zt.memoizedState.deps) ? s.memoizedState = zs(t, o, n, a) : (yt.flags |= e, s.memoizedState = zs(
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
  function l0(e) {
    yt.flags |= 4;
    var t = yt.updateQueue;
    if (t === null)
      t = nc(), yt.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function $m(e) {
    var t = Tn().memoizedState;
    return l0({ ref: t, nextImpl: e }), function() {
      if ((Yt & 2) !== 0) throw Error(u(440));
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
    return n === void 0 || (Tr & 1073741824) !== 0 && (wt & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = fv(), yt.lanes |= e, ol |= e, n);
  }
  function np(e, t, n, a) {
    return ma(n, t) ? n : al.current !== null ? (e = ud(e, n, a), ma(e, t) || (Rn = !0), e) : (Tr & 106) === 0 || (Tr & 1073741824) !== 0 && (wt & 261930) === 0 ? (Rn = !0, e.memoizedState = n) : (e = fv(), yt.lanes |= e, ol |= e, t);
  }
  function ap(e, t, n, a, s) {
    var o = et.p;
    et.p = o !== 0 && 8 > o ? o : 8;
    var v = Be.T, x = {};
    x.types = v !== null ? v.types : null, Be.T = x, fd(e, !1, t, n);
    try {
      var N = s(), q = Be.S;
      if (q !== null && q(x, N), N !== null && typeof N == "object" && typeof N.then == "function") {
        var F = t0(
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
      et.p = o, v !== null && x.types !== null && (v.types = x.types), Be.T = v;
    }
  }
  function s0() {
  }
  function od(e, t, n, a) {
    if (e.tag !== 5) throw Error(u(476));
    var s = ip(e).queue;
    ap(
      e,
      s,
      t,
      En,
      n === null ? s0 : function() {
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
  function u0(e) {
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
  function o0(e, t, n) {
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
          var v = t.lastRenderedState, x = o(v, n);
          if (s.hasEagerState = !0, s.eagerState = x, ma(x, v))
            return h(e, t, s, 0), Pt === null && f(), !1;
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
    return e === yt || t !== null && t === yt;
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
      }, a.queue = e, e = e.dispatch = o0.bind(
        null,
        yt,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = va();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = id(e);
      var t = e.queue, n = up.bind(null, yt, t);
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
        yt,
        e.queue,
        !0,
        !1
      ), va().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var a = yt, s = va();
      if (lt) {
        if (n === void 0)
          throw Error(u(407));
        n = n();
      } else {
        if (n = t(), Pt === null)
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
      var e = va(), t = Pt.identifierPrefix;
      if (lt) {
        var n = Le, a = Ke;
        n = (a & ~(1 << 32 - Re(a) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = tc++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = n0++, t = "_" + t + "r_" + n.toString(32) + "_";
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
        yt,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: td,
    useCacheRefresh: function() {
      return va().memoizedState = u0.bind(
        null,
        yt
      );
    },
    useEffectEvent: function(e) {
      var t = va(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((Yt & 2) !== 0)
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
        Zt.memoizedState,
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
      return Bm(n, Zt, e, t);
    },
    useMemoCache: td,
    useCacheRefresh: sp,
    useEffectEvent: $m
  }, c0 = {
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
      return Zt === null ? ud(n, e, t) : np(
        n,
        Zt.memoizedState,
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
      return Zt !== null ? Bm(n, Zt, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: td,
    useCacheRefresh: sp,
    useEffectEvent: $m
  };
  function dd(e, t, n, a) {
    t = e.memoizedState, n = n(a, t), n = n == null ? t : Te({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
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
      n === t && (n = Te({}, n));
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
      var x = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: x !== null ? x : ""
      });
    });
  }
  function f0(e, t, n, a, s) {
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
      for (var x in a)
        x !== "ref" && (v[x] = a[x]);
    } else v = a;
    return Vl(t), a = Ff(
      e,
      t,
      n,
      v,
      o,
      s
    ), x = Jf(), e !== null && !Rn ? (Wf(e, t, s), Er(e, t, s)) : (lt && x && Ht(t), t.flags |= 1, Hn(e, t, a, s), t.child);
  }
  function xp(e, t, n, a, s) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" && !V(o) && o.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = o, Tp(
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
  function d0(e, t, n) {
    var a = t.pendingProps, s = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (lt) {
        if (a.mode === "hidden")
          return e = cc(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Xu(null, e);
        if (Qf(t), (e = vt) ? (e = Jv(
          e,
          ln
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: dt !== null ? { id: Ke, overflow: Le } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = te(e), n.return = t, t.child = n, qt = t, vt = null)) : e = null, e === null) throw sa(t);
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
          if (a = Pt, a !== null && (v = os(a, n), v !== 0 && v !== o.retryLane))
            throw o.retryLane = v, g(e, v), za(a, e, v), pd;
          Cc();
        }
        t = Mp(
          e,
          t,
          n
        );
      } else
        e = o.treeContext, vt = di(v.nextSibling), qt = t, lt = !0, rn = null, ln = !1, e !== null && vn(t, e), t = cc(t, a), t.flags |= 134221824;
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
    ), a = Jf(), e !== null && !Rn ? (Wf(e, t, s), Er(e, t, s)) : (lt && a && Ht(t), t.flags |= 1, Hn(e, t, n, s), t.child);
  }
  function kp(e, t, n, a, s, o) {
    return Vl(t), t.updateQueue = null, n = Cm(
      t,
      a,
      n,
      s
    ), wm(e), a = Jf(), e !== null && !Rn ? (Wf(e, t, o), Er(e, t, o)) : (lt && a && Ht(t), t.flags |= 1, Hn(e, t, n, o), t.child);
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
      var x = t.memoizedProps, N = Pl(n, x);
      o.props = N;
      var q = o.context, F = n.contextType;
      v = k, typeof F == "object" && F !== null && (v = Pn(F));
      var se = n.getDerivedStateFromProps;
      F = typeof se == "function" || typeof o.getSnapshotBeforeUpdate == "function", x = t.pendingProps !== x, F || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (x || q !== v) && mp(
        t,
        o,
        a,
        v
      ), el = !1;
      var U = t.memoizedState;
      o.state = U, qu(t, a, o, s), Hu(), q = t.memoizedState, x || U !== q || el ? (typeof se == "function" && (dd(
        t,
        n,
        se,
        a
      ), q = t.memoizedState), (N = el || hp(
        t,
        n,
        N,
        a,
        U,
        q,
        v
      )) ? (F || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = q), o.props = a, o.state = q, o.context = v, a = N) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      o = t.stateNode, Vf(e, t), v = t.memoizedProps, F = Pl(n, v), o.props = F, se = t.pendingProps, U = o.context, q = n.contextType, N = k, typeof q == "object" && q !== null && (N = Pn(q)), x = n.getDerivedStateFromProps, (q = typeof x == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (v !== se || U !== N) && mp(
        t,
        o,
        a,
        N
      ), el = !1, U = t.memoizedState, o.state = U, qu(t, a, o, s), Hu();
      var Q = t.memoizedState;
      v !== se || U !== Q || el || e !== null && e.dependencies !== null && Go(e.dependencies) ? (typeof x == "function" && (dd(
        t,
        n,
        x,
        a
      ), Q = t.memoizedState), (F = el || hp(
        t,
        n,
        F,
        a,
        U,
        Q,
        N
      ) || e !== null && e.dependencies !== null && Go(e.dependencies)) ? (q || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(a, Q, N), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(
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
        if (s ? il(t) : rl(), (e = vt) ? (e = Jv(
          e,
          ln
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: dt !== null ? { id: Ke, overflow: Le } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = te(e), n.return = t, t.child = n, qt = t, vt = null)) : e = null, e === null) throw sa(t);
        return gh(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return o = a.children, a = a.fallback, s ? (rl(), s = t.mode, o = fc(
        { mode: "hidden", children: o },
        s
      ), a = Y(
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
    var x = e.memoizedState;
    if (x !== null) {
      var N = x.dehydrated;
      if (N !== null)
        return h0(
          e,
          t,
          o,
          v,
          a,
          N,
          x,
          n
        );
    }
    return s ? (rl(), s = a.fallback, o = t.mode, x = e.child, N = x.sibling, a = Z(x, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = x.subtreeFlags & 1206910976, N !== null ? s = Z(N, s) : (s = Y(
      s,
      o,
      n,
      null
    ), s.flags |= 2), s.return = t, a.return = t, a.sibling = s, t.child = a, Xu(null, a), a = t.child, s = e.child.memoizedState, s === null ? s = gd(n) : (o = s.cachePool, o !== null ? (x = wn._currentValue, o = o.parent !== x ? { parent: x, pool: x } : o) : o = gm(), s = {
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
    return e = D(22, e, null, t), e.lanes = 0, e;
  }
  function dc(e, t, n) {
    return Ql(t, e.child, null, n), e = _d(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function h0(e, t, n, a, s, o, v, x) {
    if (n)
      return t.flags & 256 ? (il(t), t.flags &= -257, dc(
        e,
        t,
        x
      )) : t.memoizedState !== null ? (rl(), t.child = e.child, t.flags |= 128, null) : (rl(), o = s.fallback, v = t.mode, s = fc(
        { mode: "visible", children: s.children },
        v
      ), o = Y(
        o,
        v,
        x,
        null
      ), o.flags |= 2, s.return = t, o.return = t, s.sibling = o, t.child = s, Ql(t, e.child, null, x), s = t.child, s.memoizedState = gd(x), s.childLanes = bd(
        e,
        a,
        x
      ), t.memoizedState = yd, Xu(null, s));
    if (il(t), gh(o)) {
      if (a = o.nextSibling && o.nextSibling.dataset, a) var N = a.dgst;
      return a = N, a !== "" && (s = Error(u(419)), s.stack = "", s.digest = a, zu({ value: s, source: null, stack: null })), dc(
        e,
        t,
        x
      );
    }
    if (Rn || Yl(e, t, x, !1), a = (x & e.childLanes) !== 0, Rn || a) {
      if (al.current !== null)
        return dc(
          e,
          t,
          x
        );
      if (a = Pt, a !== null && (s = os(
        a,
        x
      ), s !== 0 && s !== v.retryLane))
        throw v.retryLane = s, g(e, s), za(a, e, s), pd;
      return yh(o) || Cc(), dc(
        e,
        t,
        x
      );
    }
    return yh(o) ? (t.flags |= 192, t.child = e.child, null) : (e = v.treeContext, vt = di(o.nextSibling), qt = t, lt = !0, rn = null, ln = !1, e !== null && vn(t, e), t = _d(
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
    var x = (v & 2) !== 0;
    if (x ? (v = v & 1 | 2, t.flags |= 128) : v &= 1, Yu(t, v), s === "backwards" && e !== null ? (Sd(e), Hn(e, t, a, n), Sd(e)) : Hn(e, t, a, n), a = lt ? Ae : 0, !x && e !== null && (e.flags & 128) !== 0)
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
  function m0(e, t, n) {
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
          return Rn = !1, m0(
            e,
            t,
            n
          );
        Rn = (e.flags & 131072) !== 0;
      }
    else
      Rn = !1, lt && (t.flags & 1048576) !== 0 && it(t, Ae, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Xl(t.elementType), t.type = e, typeof e == "function")
            V(e) ? (a = Pl(e, a), t.tag = 1, t = Op(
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
              if (s === _e) {
                t.tag = 11, t = Sp(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (s === pe) {
                t.tag = 14, t = xp(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (s === _t) {
                t.tag = 10, t.type = e, t = Dp(
                  null,
                  t,
                  n
                );
                break e;
              }
            }
            throw t = Pe(e) || e, Error(u(306, t, ""));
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
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, vt = di(e.firstChild), qt = t, lt = !0, rn = null, ln = !0, n = Am(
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
        ), qt = t, ln = !0, s = vt, hl(t.type) ? (bh = s, vt = di(a.firstChild)) : vt = s), Hn(
          e,
          t,
          t.pendingProps.children,
          n
        ), Is(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && lt && ((s = a = vt) && (a = ub(
          a,
          t.type,
          t.pendingProps,
          ln
        ), a !== null ? (t.stateNode = a, qt = t, vt = di(a.firstChild), ln = !1, s = !0) : s = !1), s || sa(t)), yi(t), s = t.type, o = t.pendingProps, v = e !== null ? e.memoizedProps : null, a = o.children, ch(s, o) ? a = null : v !== null && ch(s, v) && (t.flags |= 32), t.memoizedState !== null && (s = Ff(
          e,
          t,
          a0,
          null,
          null,
          n
        ), Ws._currentValue = s), Is(e, t), Hn(e, t, a, n), t.child;
      case 6:
        return e === null && lt && ((e = n = vt) && (n = ob(
          n,
          t.pendingProps,
          ln
        ), n !== null ? (t.stateNode = n, qt = t, vt = null, e = !0) : e = !1), e || sa(t)), null;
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
        return d0(e, t, n);
      case 22:
        return Ap(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return Vl(t), a = Pn(wn), e === null ? (s = Hf(), s === null && (s = Pt, o = Uf(), s.pooledCache = o, o.refCount++, o !== null && (s.pooledCacheLanes |= n), s = o), t.memoizedState = { parent: a, cache: s }, Yf(t), Jr(t, wn, s)) : ((e.lanes & n) !== 0 && (Vf(e, t), qu(t, null, null, n), Hu()), s = e.memoizedState, o = t.memoizedState, s.parent !== a ? (s = { parent: a, cache: a }, t.memoizedState = s, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = s), Jr(t, wn, a)) : (a = o.cache, Jr(t, wn, a), a !== s.cache && Bf(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : lt && Ht(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : Is(e, t), Hn(e, t, a.children, n), t.child;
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
  function Ft(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, a = 0;
    if (t)
      for (var s = e.child; s !== null; )
        n |= s.lanes | s.childLanes, a |= s.subtreeFlags & 1206910976, a |= s.flags & 1206910976, s.return = e, s = s.sibling;
    else
      for (s = e.child; s !== null; )
        n |= s.lanes | s.childLanes, a |= s.subtreeFlags, a |= s.flags, s.return = e, s = s.sibling;
    return e.subtreeFlags |= a, e.childLanes = n, t;
  }
  function p0(e, t, n) {
    var a = t.pendingProps;
    switch (Fe(t), t.tag) {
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
        return n = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), xr(wn), mn(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Fr(t) ? Mr(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, If())), Ft(t), null;
      case 26:
        var s = t.type, o = t.memoizedState;
        return e === null ? (Mr(t), o !== null ? (Ft(t), Ip(t, o)) : (Ft(t), Ad(
          t,
          s,
          null,
          a,
          n
        ))) : o ? o !== e.memoizedState ? (Mr(t), Ft(t), Ip(t, o)) : (Ft(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Mr(t), Ft(t), Ad(
          t,
          s,
          e,
          a,
          n
        )), null;
      case 27:
        if (Qt(t), n = Tt.current, s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Mr(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(u(166));
            return Ft(t), t.subtreeFlags &= -33554433, null;
          }
          e = ve.current, Fr(t) ? Ca(t) : (e = ty(s, a, n), t.stateNode = e, Mr(t));
        }
        return Ft(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Qt(t), s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Mr(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(u(166));
            return Ft(t), t.subtreeFlags &= -33554433, null;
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
        return Ft(t), t.subtreeFlags &= -33554433, Ad(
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
            if (e = t.stateNode, n = t.memoizedProps, a = null, s = qt, s !== null)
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
        return Ft(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Fr(t), n !== null) {
            if (e === null) {
              if (!a) throw Error(u(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(557));
              e[nn] = t;
            } else
              Hl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ft(t), e = !1;
          } else
            n = If(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (Ga(t), t) : (Ga(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(u(558));
        }
        return Ft(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (s = Fr(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!s) throw Error(u(318));
              if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(u(317));
              s[nn] = t;
            } else
              Hl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ft(t), s = !1;
          } else
            s = If(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = s), s = !0;
          if (!s)
            return t.flags & 256 ? (Ga(t), t) : (Ga(t), null);
        }
        return Ga(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = a !== null, e = e !== null && e.memoizedState !== null, n && (a = t.child, s = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (s = a.alternate.memoizedState.cachePool.pool), o = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (o = a.memoizedState.cachePool.pool), o !== s && (a.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), mc(t, t.updateQueue), Ft(t), null);
      case 4:
        return mn(), e === null && rh(t.stateNode.containerInfo), t.flags |= 67108864, Ft(t), null;
      case 10:
        return xr(t.type), Ft(t), null;
      case 19:
        if ($f(t), a = t.memoizedState, a === null) return Ft(t), null;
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
                  ), lt && Je(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && kn() > Mc && (t.flags |= 128, s = !0, Zu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!s)
            if (e = Wo(o), e !== null) {
              if (t.flags |= 128, s = !0, e = e.updateQueue, t.updateQueue = e, mc(t, e), Zu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !o.alternate && !lt)
                return Ft(t), null;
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
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = kn(), e.sibling = null, o = Jn.current, o = s ? o & 1 | 2 : o & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || lt ? Yu(t, o) : (n = o, Nt(Fn, t), Nt(Jn, n), ua === null && (ua = t)), lt && Je(t, a.treeForkCount), e;
        }
        return Ft(t), null;
      case 22:
      case 23:
        return Ga(t), Zf(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (Ft(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ft(t), n = t.updateQueue, n !== null && mc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== n && (t.flags |= 2048), e !== null && en(Gl), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), xr(wn), Ft(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Ft(t), null;
    }
    throw Error(u(156, t.tag));
  }
  function v0(e, t) {
    switch (Fe(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return xr(wn), mn(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Qt(t), null;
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
    switch (Fe(t), t.tag) {
      case 3:
        xr(wn), mn();
        break;
      case 26:
      case 27:
      case 5:
        Qt(t);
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
    } catch (x) {
      Gt(t, t.return, x);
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
            var v = a.inst, x = v.destroy;
            if (x !== void 0) {
              v.destroy = void 0, s = t;
              var N = n, q = x;
              try {
                q();
              } catch (F) {
                Gt(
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
      Gt(t, t.return, F);
    }
  }
  function Bp(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Mm(t, n);
      } catch (a) {
        Gt(e, e.return, a);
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
      Gt(e, t, a);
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
              _(
                e.child,
                !1,
                lb,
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
    } catch (x) {
      Gt(e, t, x);
    }
  }
  function Wn(e, t) {
    var n = e.ref, a = e.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (s) {
          Gt(e, t, s);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (s) {
          Gt(e, t, s);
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
    for (var t = e.return; t !== null && (Md(t) && sb(e.stateNode, t.stateNode), !Ed(t)); )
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
      Gt(e, e.return, s);
    }
  }
  function Od(e, t, n) {
    try {
      var a = e.stateNode;
      Y0(a, e.type, n, t), a[on] = t;
    } catch (s) {
      Gt(e, e.return, s);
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
      s = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(s, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(s), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = ha)), pc(e, a), xt = !0;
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
      s = e.stateNode, t ? n.insertBefore(s, t) : n.appendChild(s), pc(e, a), xt = !0;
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
      Gt(e, e.return, o);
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
          var x = hh(v);
          a.push(x), x.view && (o = !0);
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
    for (var x = !1; t !== null; ) {
      if (t.tag === 5) {
        var N = t.stateNode;
        if (o !== null && Ra < o.length) {
          var q = o[Ra], F = hh(N);
          (q.view || F.view) && (x = !0);
          var se;
          if (se = (e.flags & 4) === 0)
            if (F.clip) se = !0;
            else {
              se = q.rect;
              var U = F.rect;
              se = se.y !== U.y || se.x !== U.x || se.height !== U.height || se.width !== U.width;
            }
          se && (e.flags |= 4), F.abs ? F = !q.abs : (q = q.rect, F = F.rect, F = q.height !== F.height || q.width !== F.width), F && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Vv(
          N,
          Ra === 0 ? n : n + "_" + Ra,
          s
        ), x && (e.flags & 4) !== 0 || (Zi === null && (Zi = []), Zi.push(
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
      ) && (x = !0));
      t = t.sibling;
    }
    return x;
  }
  function Zp(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, a = e.stateNode, s = Yn(n, a), o = Ci(n.default, n.update), v;
        v = e.memoizedState, e.memoizedState = null, a = e;
        var x = e.child;
        Ra = 0, s = Id(
          a,
          x,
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
  var Vn = !1, Vt = !1, $i = !1, jd = !1, Qp = typeof WeakSet == "function" ? WeakSet : Set, Kn = null, Pi = !1, Pu = !1, _c = !1, Bd = !1;
  function y0(e, t, n) {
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
            var x = 0, N = -1, q = -1, F = 0, se = 0, U = e, Q = null;
            t: for (; ; ) {
              for (var Oe; U !== a || o !== 0 && U.nodeType !== 3 || (N = x + o), U !== v || s !== 0 && U.nodeType !== 3 || (q = x + s), U.nodeType === 3 && (x += U.nodeValue.length), (Oe = U.firstChild) !== null; )
                Q = U, U = Oe;
              for (; ; ) {
                if (U === e) break t;
                if (Q === a && ++F === o && (N = x), Q === v && ++se === s && (q = x), (Oe = U.nextSibling) !== null) break;
                U = Q, Q = U.parentNode;
              }
              U = Oe;
            }
            a = N === -1 || q === -1 ? null : { start: N, end: q };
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
            } catch (x) {
              Gt(t, t.return, x);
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
              Gt(n, n.return, v);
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
              Gt(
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
            Gt(n, n.return, v);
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
        Fi(e, n), a & 4 && ev(e, n), a & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = w0.bind(
          null,
          n
        ), cb(e, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || Vn, !a) {
          var o = t !== null && t.memoizedState !== null || Vt;
          t = Vn, s = Vt, Vn = a, (Vt = o) && !s ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), Di(
            e,
            n,
            a
          )) : Fi(e, n), Vn = t, Vt = s;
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
          Gt(e, e.return, N);
        }
        Ld(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, xt = !0;
        } catch (N) {
          Gt(e, e.return, N);
        }
        break;
      case 18:
        try {
          var x = e.stateNode;
          t ? Yv(x, !0) : Yv(e.stateNode, !1);
        } catch (N) {
          Gt(e, e.return, N);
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
        Vt || Wn(n, t), Ri(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Vt && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Vt || Wn(n, t), $u(n);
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
        Vt || Wn(n, t), $u(n);
      case 6:
        if (n.tag === 6 && $u(n), a = fn, s = Na, fn = null, Ri(
          e,
          t,
          n
        ), fn = a, Na = s, fn !== null)
          if (Na)
            try {
              (fn.nodeType === 9 ? fn.body : fn.nodeName === "HTML" ? fn.ownerDocument.body : fn).removeChild(n.stateNode), xt = !0;
            } catch (o) {
              Gt(
                n,
                t,
                o
              );
            }
          else
            try {
              fn.removeChild(n.stateNode), xt = !0;
            } catch (o) {
              Gt(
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
        ll(2, n, t), Vt || ll(4, n, t), Ri(
          e,
          t,
          n
        );
        break;
      case 1:
        Vt || (Wn(n, t), a = n.stateNode, typeof a.componentWillUnmount == "function" && Up(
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
        Vt = (a = Vt) || n.memoizedState !== null, Ri(
          e,
          t,
          n
        ), Vt = a;
        break;
      case 30:
        Wn(n, t), Ri(
          e,
          t,
          n
        );
        break;
      case 7:
        Vt || Wn(n, t), Ri(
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
        Gt(t, t.return, n);
      }
    }
  }
  function ev(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        tu(e);
      } catch (n) {
        Gt(t, t.return, n);
      }
  }
  function g0(e) {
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
    var n = g0(e);
    t.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var s = C0.bind(null, e, a);
        a.then(s, s);
      }
    });
  }
  function ya(e, t, n) {
    var a = t.deletions;
    if (a !== null)
      for (var s = 0; s < a.length; s++) {
        var o = a[s], v = e, x = t, N = x;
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
        Jp(v, x, o), fn = null, Na = !1, v = o.alternate, v !== null && (v.return = null), o.return = null;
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
        ya(t, e, n), ga(e), s & 512 && (Vt || a === null || Wn(a, a.return)), s & 64 && Vn && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (o = Ni, ya(t, e, n), ga(e), s & 512 && (Vt || a === null || Wn(a, a.return)), s & 4)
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
                        )), ea(a, t, n), a[nn] = e, mt(a), t = a;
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
                    a[nn] = e, mt(a), t = a;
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
            s !== n ? (s === null ? (t = a.stateNode, t === null || Vt || t.parentNode.removeChild(t)) : s.count--, n === null ? Vn || Th(o, e.type, e.stateNode) : sy(o, n, e.memoizedProps)) : n === null && e.stateNode !== null && Od(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ya(t, e, n), ga(e), s & 512 && (Vt || a === null || Wn(a, a.return)), a !== null && s & 4 && Od(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (o = $i, $i = !1, ya(t, e, n), $i = o, ga(e), s & 512 && (Vt || a === null || Wn(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            ui(t, ""), xt = !0;
          } catch (F) {
            Gt(e, e.return, F);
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
            n.nodeValue = t, xt = !0;
          } catch (F) {
            Gt(e, e.return, F);
          }
        }
        break;
      case 3:
        if (xt = !1, Bc = null, o = Ni, Ni = ro(t.containerInfo), ya(t, e, n), Ni = o, ga(e), s & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            tu(t.containerInfo);
          } catch (F) {
            Gt(e, e.return, F);
          }
        jd && (jd = !1, nv(e)), xt = !1;
        break;
      case 4:
        s = $i, $i = Vn, a = si(), o = Ni, Ni = ro(
          e.stateNode.containerInfo
        ), ya(t, e, n), ga(e), Ni = o, xt && Pu && (_c = !0), xt = a, $i = s;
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
        var x = Vn, N = Vt, q = $i;
        Vn = x || o, $i = q || o, Vt = N || v, ya(t, e, n), Vt = N, $i = q, Vn = x, ga(e), s & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || a === null || v || Vn || Vt || (t = v || Vt, n = Vn, a = Vt, Vn = o || Vn, Vt = t, sl(e, 2), Vn = n, Vt = a), !o && $i || Ud(e, o)), s & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, xc(e, n))));
        break;
      case 19:
        ya(t, e, n), ga(e), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, xc(e, t)));
        break;
      case 30:
        s & 512 && (Vt || a === null || Wn(a, a.return)), s = si(), o = Pu, v = (n & 335544064) === n, x = e.memoizedProps, Pu = v && Ci(
          x.default,
          x.update
        ) !== "none", ya(t, e, n), ga(e), v && a !== null && xt && (e.flags |= 4), Pu = o, xt = s;
        break;
      case 21:
        break;
      case 7:
        s & 512 && (Vt || a === null || Wn(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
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
            var x = n.stateNode, N = wd(e);
            vc(
              e,
              N,
              x,
              v
            );
            break;
          case 5:
            var q = n.stateNode;
            n.flags & 32 && (ui(q, ""), n.flags &= -33);
            var F = wd(e);
            vc(
              e,
              F,
              q,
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
        Gt(e, e.return, Q);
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
          var x = Ci(o.default, o.update);
          x === "none" ? t = !1 : (o = n.memoizedState, n.memoizedState = null, n = e.child, Ra = 0, t = Id(
            e,
            n,
            t,
            v,
            x,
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
          Wn(n, n.return), s = n.stateNode, n.memoizedState !== null || s === null || Vt || s.parentNode.removeChild(s), sl(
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
      var a = t.alternate, s = e, o = t, v = o.flags, x = (n & 1) !== 0;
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
              Gt(a, a.return, F);
            }
          if (a = o, s = a.updateQueue, s !== null) {
            var N = a.stateNode;
            try {
              var q = s.shared.hiddenCallbacks;
              if (q !== null)
                for (s.shared.hiddenCallbacks = null, s = 0; s < q.length; s++)
                  Em(q[s], N);
            } catch (F) {
              Gt(a, a.return, F);
            }
          }
          x && v & 64 && Bp(o), Xi(o, o.return);
          break;
        case 27:
          (n & 2) !== 0 && qp(o);
        case 5:
          o.tag !== 5 && o.tag !== 27 || Lp(o), Di(
            s,
            o,
            n
          ), x && a === null && v & 4 && kd(o), Xi(o, o.return);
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
          ), x && a === null && v & 4 && kd(o), Xi(o, o.return);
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
          ), x && v & 4 && Wp(s, o);
          break;
        case 13:
          Di(
            s,
            o,
            n
          ), x && v & 4 && ev(s, o);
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
            var v = t.memoizedProps, x = v.id, N = v.onPostCommit;
            typeof N == "function" && N(
              x,
              t.alternate === null ? "mount" : "update",
              o.passiveEffectDuration,
              -0
            );
          } catch (q) {
            Gt(t, t.return, q);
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
        v = t.stateNode, x = t.alternate, t.memoizedState !== null ? (s && x !== null && x.memoizedState === null && bc(x), v._visibility & 2 ? fi(
          e,
          t,
          n,
          a
        ) : Fu(
          e,
          t
        )) : (s && x !== null && x.memoizedState !== null && bc(t), v._visibility & 2 ? fi(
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
        ))), o & 2048 && Hd(x, t);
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
      var o = e, v = t, x = n, N = a, q = v.flags;
      switch (v.tag) {
        case 0:
        case 11:
        case 15:
          Us(
            o,
            v,
            x,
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
            x,
            N,
            s
          ) : Fu(
            o,
            v
          ) : (F._visibility |= 2, Us(
            o,
            v,
            x,
            N,
            s
          )), s && q & 2048 && Hd(
            v.alternate,
            v
          );
          break;
        case 24:
          Us(
            o,
            v,
            x,
            N,
            s
          ), s && q & 2048 && qd(v.alternate, v);
          break;
        default:
          Us(
            o,
            v,
            x,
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
        ), e.flags & Fl && (e.memoizedState !== null ? Ab(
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
  var b0 = {
    getCacheForType: function(e) {
      var t = Pn(wn), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return Pn(wn).controller.signal;
    }
  }, _0 = typeof WeakMap == "function" ? WeakMap : Map, Yt = 0, Pt = null, At = null, wt = 0, Kt = 0, Za = null, ul = !1, Ls = !1, Yd = !1, kr = 0, gn = 0, ol = 0, Wl = 0, Ac = 0, Qa = 0, Hs = 0, Wu = null, Da = null, Vd = !1, Ec = 0, ov = 0, Mc = 1 / 0, kc = null, cl = null, dn = 0, zi = null, es = null, Ji = 0, Kd = 0, Gd = null, cv = null, qs = null, Ys = null, Vs = null, eo = 0, Oc = null;
  function $a() {
    return (Yt & 2) !== 0 && wt !== 0 ? wt & -wt : Be.T !== null ? th() : $t();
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
    (e === Pt && (Kt === 2 || Kt === 9) || e.cancelPendingCommit !== null) && (Gs(e, 0), fl(
      e,
      wt,
      Qa,
      !1
    )), ia(e, n), ((Yt & 2) === 0 || e !== Pt) && (e === Pt && ((Yt & 2) === 0 && (Wl |= n), gn === 4 && fl(
      e,
      wt,
      Qa,
      !1
    )), Wi(e));
  }
  function dv(e, t, n) {
    if ((Yt & 6) !== 0) throw Error(u(327));
    var a = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Ti(e, t), s = a ? T0(e, t) : Zd(e, t, !0), o = a;
    do {
      if (s === 0) {
        Ls && !a && fl(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, o && !S0(n)) {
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
              var x = e;
              s = Wu;
              var N = x.current.memoizedState.isDehydrated;
              if (N && (Gs(x, v).flags |= 256), v = Zd(
                x,
                v,
                !1
              ), v !== 2 && v !== 6) {
                if (Yd && !N) {
                  x.errorRecoveryDisabledLanes |= o, Wl |= o, s = 4;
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
  function hv(e, t, n, a, s, o, v, x, N, q, F, se, U, Q) {
    e.timeoutHandle = -1;
    var Oe = t.subtreeFlags, Xe = (o & 335544064) === o;
    if (se = null, (Xe || Oe & 8192 || (Oe & 16785408) === 16785408) && (se = {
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
    ), Xe && (Oe = se, Xe = e.containerInfo, Xe = (Xe.nodeType === 9 ? Xe : Xe.ownerDocument).__reactViewTransition, Xe != null && (Oe.count++, Oe.waitingForViewTransition = !0, Oe = uo.bind(Oe), Xe.finished.then(Oe, Oe))), Oe = (o & 62914560) === o ? Ec - kn() : (o & 4194048) === o ? ov - kn() : 0, Oe = Eb(
      se,
      Oe
    ), Oe !== null)) {
      Ji = o, e.cancelPendingCommit = Oe(
        Sv.bind(
          null,
          e,
          t,
          o,
          n,
          a,
          s,
          v,
          x,
          N,
          q,
          F,
          se,
          null,
          U,
          Q
        )
      ), fl(e, o, v, !q);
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
      x,
      N,
      q,
      F,
      se
    );
  }
  function S0(e) {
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
      var o = 31 - Re(s), v = 1 << o;
      a[o] = -1, s &= ~v;
    }
    n !== 0 && us(e, n, t);
  }
  function wc() {
    return (Yt & 6) === 0 ? (to(0), !1) : !0;
  }
  function Xd() {
    if (At !== null) {
      if (Kt === 0)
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
    return n !== -1 && (e.timeoutHandle = -1, G0(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Ji = 0, Xd(), Pt = e, At = n = Z(e.current, null), wt = t, Kt = 0, Za = null, ul = !1, Ls = Ti(e, t), Yd = !1, Hs = Qa = Ac = Wl = ol = gn = 0, Da = Wu = null, Vd = !1, kr = Br(e, t), f(), n;
  }
  function mv(e, t) {
    yt = null, Be.H = uc, t === Cs || t === Qo ? (t = Sm(), Kt = 3) : t === qf ? (t = Sm(), Kt = 4) : Kt = t === pd ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Za = t, At === null && (gn = 1, oc(
      e,
      ie(t, e.current)
    ));
  }
  function pv() {
    var e = Fn.current;
    return e === null ? !0 : (wt & 4194048) === wt ? ua === null : (wt & 62914560) === wt || (wt & 536870912) !== 0 ? e === ua : !1;
  }
  function vv() {
    var e = Be.H;
    return Be.H = uc, e === null ? uc : e;
  }
  function yv() {
    var e = Be.A;
    return Be.A = b0, e;
  }
  function Cc() {
    gn = 4, ul || (wt & 4194048) !== wt && Fn.current !== null || (Ls = !0), (ol & 134217727) === 0 && (Wl & 134217727) === 0 || Pt === null || fl(
      Pt,
      wt,
      Qa,
      !1
    );
  }
  function Zd(e, t, n) {
    var a = Yt;
    Yt |= 2;
    var s = vv(), o = yv();
    (Pt !== e || wt !== t) && (kc = null, Gs(e, t)), t = !1;
    var v = gn;
    e: do
      try {
        if (Kt !== 0 && At !== null) {
          var x = At, N = Za;
          switch (Kt) {
            case 8:
              Xd(), v = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Fn.current === null && (t = !0);
              var q = Kt;
              if (Kt = 0, Za = null, Xs(e, x, N, q), n && Ls) {
                v = 0;
                break e;
              }
              break;
            default:
              q = Kt, Kt = 0, Za = null, Xs(e, x, N, q);
          }
        }
        x0(), v = gn;
        break;
      } catch (F) {
        mv(e, F);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Sr = ql = null, Yt = a, Be.H = s, Be.A = o, At === null && (Pt = null, wt = 0, f()), v;
  }
  function x0() {
    for (; At !== null; ) gv(At);
  }
  function T0(e, t) {
    var n = Yt;
    Yt |= 2;
    var a = vv(), s = yv();
    Pt !== e || wt !== t ? (kc = null, Mc = kn() + 500, Gs(e, t)) : Ls = Ti(
      e,
      t
    );
    e: do
      try {
        if (Kt !== 0 && At !== null) {
          t = At;
          var o = Za;
          t: switch (Kt) {
            case 1:
              Kt = 0, Za = null, Xs(e, t, o, 1);
              break;
            case 2:
            case 9:
              if (bm(o)) {
                Kt = 0, Za = null, bv(t);
                break;
              }
              t = function() {
                Kt !== 2 && Kt !== 9 || Pt !== e || (Kt = 7), Wi(e);
              }, o.then(t, t);
              break e;
            case 3:
              Kt = 7;
              break e;
            case 4:
              Kt = 5;
              break e;
            case 7:
              bm(o) ? (Kt = 0, Za = null, bv(t)) : (Kt = 0, Za = null, Xs(e, t, o, 7));
              break;
            case 5:
              var v = null;
              switch (At.tag) {
                case 26:
                  v = At.memoizedState;
                case 5:
                case 27:
                  var x = At;
                  if (v ? cy(v) : x.stateNode.complete) {
                    Kt = 0, Za = null;
                    var N = x.sibling;
                    if (N !== null) At = N;
                    else {
                      var q = x.return;
                      q !== null ? (At = q, Rc(q)) : At = null;
                    }
                    break t;
                  }
              }
              Kt = 0, Za = null, Xs(e, t, o, 5);
              break;
            case 6:
              Kt = 0, Za = null, Xs(e, t, o, 6);
              break;
            case 8:
              Xd(), gn = 6;
              break e;
            default:
              throw Error(u(462));
          }
        }
        A0();
        break;
      } catch (F) {
        mv(e, F);
      }
    while (!0);
    return Sr = ql = null, Be.H = a, Be.A = s, Yt = n, At !== null ? 0 : (Pt = null, wt = 0, f(), gn);
  }
  function A0() {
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
        a === qt && (lt ? (_r(a), a.tag === 5 && a.stateNode != null && (vt = a.stateNode)) : (_r(a), lt = !0));
      default:
        jp(n, t), t = At = W(t, kr), t = zp(n, t, kr);
    }
    e.memoizedProps = e.pendingProps, t === null ? Rc(e) : At = t;
  }
  function Xs(e, t, n, a) {
    Sr = ql = null, ed(t), Rs = null, Uu = 0;
    var s = t.return;
    try {
      if (f0(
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
      var n = p0(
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
      var n = v0(e.alternate, e);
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
  function Sv(e, t, n, a, s, o, v, x, N, q, F, se) {
    e.cancelPendingCommit = null;
    do
      Nc();
    while (dn !== 0);
    if ((Yt & 6) !== 0) throw Error(u(327));
    if (t !== null) {
      if (t === e.current) throw Error(u(177));
      e === Pt && (At = Pt = null, wt = 0), es = t, zi = e, Ji = n, Gd = s, cv = a, E0(
        e,
        t,
        n,
        v,
        x,
        N,
        se
      );
    }
  }
  function E0(e, t, n, a, s, o, v) {
    var x = t.lanes | t.childLanes;
    if (Kd = x, x |= c, Al(
      e,
      n,
      x,
      a,
      s,
      o
    ), Ys = null, (n & 335544064) === n ? (Vs = Wg(e), a = 10262) : (Vs = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, R0(rr, function() {
      return Fd(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), yc = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = Be.T, Be.T = null, s = et.p, et.p = 2, o = Yt, Yt |= 4;
      try {
        y0(e, t, n);
      } finally {
        Yt = o, et.p = s, Be.T = a;
      }
    }
    dn = 1, yc ? qs = F0(
      v,
      e.containerInfo,
      Vs,
      Qd,
      $d,
      k0,
      Pd,
      Fd,
      M0
    ) : (Qd(), $d(), Pd());
  }
  function M0(e) {
    if (dn !== 0) {
      var t = zi.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function k0() {
    dn === 3 && (dn = 0, av(es, zi), dn = 4);
  }
  function Qd() {
    if (dn === 1) {
      dn = 0;
      var e = zi, t = es, n = Ji, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = Be.T, Be.T = null;
        var s = et.p;
        et.p = 2;
        var o = Yt;
        Yt |= 4;
        try {
          Pu = _c = !1, tv(t, e, n), n = oh;
          var v = Lo(e.containerInfo), x = n.focusedElem, N = n.selectionRange;
          if (v !== x && x && x.ownerDocument && Ou(
            x.ownerDocument.documentElement,
            x
          )) {
            if (N !== null && wu(x)) {
              var q = N.start, F = N.end;
              if (F === void 0 && (F = q), "selectionStart" in x)
                x.selectionStart = q, x.selectionEnd = Math.min(
                  F,
                  x.value.length
                );
              else {
                var se = x.ownerDocument || document, U = se && se.defaultView || window;
                if (U.getSelection) {
                  var Q = U.getSelection(), Oe = x.textContent.length, Xe = Math.min(N.start, Oe), gt = N.end === void 0 ? Xe : Math.min(N.end, Oe);
                  !Q.extend && Xe > gt && (v = gt, gt = Xe, Xe = v);
                  var H = ku(
                    x,
                    Xe
                  ), I = ku(
                    x,
                    gt
                  );
                  if (H && I && (Q.rangeCount !== 1 || Q.anchorNode !== H.node || Q.anchorOffset !== H.offset || Q.focusNode !== I.node || Q.focusOffset !== I.offset)) {
                    var X = se.createRange();
                    X.setStart(H.node, H.offset), Q.removeAllRanges(), Xe > gt ? (Q.addRange(X), Q.extend(I.node, I.offset)) : (X.setEnd(I.node, I.offset), Q.addRange(X));
                  }
                }
              }
            }
            for (se = [], Q = x; Q = Q.parentNode; )
              Q.nodeType === 1 && se.push({
                element: Q,
                left: Q.scrollLeft,
                top: Q.scrollTop
              });
            for (typeof x.focus == "function" && x.focus(), x = 0; x < se.length; x++) {
              var le = se[x];
              le.element.scrollLeft = le.left, le.element.scrollTop = le.top;
            }
          }
          eu = !!uh, oh = uh = null;
        } finally {
          Yt = o, et.p = s, Be.T = a;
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
        n = Be.T, Be.T = null;
        var a = et.p;
        et.p = 2;
        var s = Yt;
        Yt |= 4;
        try {
          $p(e, t.alternate, t);
        } finally {
          Yt = s, et.p = a, Be.T = n;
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
        n = Be.T, o = et.p, et.p = 2, Be.T = null;
        try {
          for (var v = t.onRecoverableError, x = 0; x < s.length; x++) {
            var N = s[x];
            v(N.value, {
              componentStack: N.stack
            });
          }
        } finally {
          Be.T = n, et.p = o;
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
    var n = at(Ji), a = Be.T, s = et.p;
    try {
      et.p = 32 > n ? 32 : n, Be.T = null, n = Gd, Gd = null;
      var o = zi, v = Ji;
      if (dn = 0, es = zi = null, Ji = 0, (Yt & 6) !== 0) throw Error(u(331));
      var x = Yt;
      if (Yt |= 4, sv(o.current), iv(
        o,
        o.current,
        v,
        n
      ), Yt = x, to(0, !1), tn && typeof tn.onPostCommitFiberRoot == "function")
        try {
          tn.onPostCommitFiberRoot(Zn, o);
        } catch {
        }
      return !0;
    } finally {
      et.p = s, Be.T = a, xv(e, t);
    }
  }
  function Tv(e, t, n) {
    t = ie(n, t), t = md(e.stateNode, t, 2), e = nl(e, t, 2), e !== null && (ia(e, 2), Wi(e));
  }
  function Gt(e, t, n) {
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
      a = e.pingCache = new _0();
      var s = /* @__PURE__ */ new Set();
      a.set(t, s);
    } else
      s = a.get(t), s === void 0 && (s = /* @__PURE__ */ new Set(), a.set(t, s));
    s.has(n) || (Yd = !0, s.add(n), e = O0.bind(null, e, t, n), t.then(e, e));
  }
  function O0(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Pt === e && (wt & n) === n && ((gn === 4 || gn === 3 && (wt & 62914560) === wt && 300 > kn() - Ec) && (Yt & 2) === 0 ? Gs(e, 0) : Ac |= n, Hs === wt && (Hs = 0)), Wi(e);
  }
  function Av(e, t) {
    t === 0 && (t = Ur()), e = g(e, t), e !== null && (ia(e, t), Wi(e));
  }
  function w0(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Av(e, n);
  }
  function C0(e, t) {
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
  function R0(e, t) {
    return _i(e, t);
  }
  var Zs = null, Qs = null, Wd = !1, Dc = !1, eh = !1, dl = 0;
  function Wi(e) {
    e !== Qs && e.next === null && (Qs === null ? Zs = Qs = e : Qs = Qs.next = e), Dc = !0, Wd || (Wd = !0, D0());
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
              var v = a.suspendedLanes, x = a.pingedLanes;
              o = (1 << 31 - Re(42 | e) + 1) - 1, o &= s & ~(v & ~x), o = o & 201326741 ? o & 201326741 | 1 : o ? o | 2 : 0;
            }
            o !== 0 && (n = !0, Ov(a, o));
          } else
            o = wt, o = ni(
              a,
              a === Pt ? o : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (o & 3) === 0 || Ti(a, o) || (n = !0, Ov(a, o));
          a = a.next;
        }
      while (n);
      eh = !1;
    }
  }
  function N0() {
    Ev();
  }
  function Ev() {
    Dc = Wd = !1;
    var e = 0;
    dl !== 0 && K0() && (e = dl);
    for (var t = kn(), n = null, a = Zs; a !== null; ) {
      var s = a.next, o = Mv(a, t);
      o === 0 ? (a.next = null, n === null ? Zs = s : n.next = s, s === null && (Qs = n)) : (n = a, (e !== 0 || (o & 3) !== 0) && (Dc = !0)), a = s;
    }
    dn !== 0 && dn !== 5 || to(e), dl !== 0 && (dl = 0);
  }
  function Mv(e, t) {
    for (var n = e.suspendedLanes, a = e.pingedLanes, s = e.expirationTimes, o = e.pendingLanes & -62914561; 0 < o; ) {
      var v = 31 - Re(o), x = 1 << v, N = s[v];
      N === -1 ? ((x & n) === 0 || (x & a) !== 0) && (s[v] = ou(x, t)) : N <= t && (e.expiredLanes |= x), o &= ~x;
    }
    if (t = Pt, n = wt, n = ni(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, n === 0 || e === t && (Kt === 2 || Kt === 9) || e.cancelPendingCommit !== null)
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
      e === Pt ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (dv(e, a, t), Mv(e, kn()), e.callbackNode != null && e.callbackNode === n ? kv.bind(null, e) : null);
  }
  function Ov(e, t) {
    if (Nc()) return null;
    dv(e, t, !0);
  }
  function D0() {
    X0(function() {
      (Yt & 6) !== 0 ? _i(
        La,
        N0
      ) : Ev();
    });
  }
  function th() {
    if (dl === 0) {
      var e = Kl;
      e === 0 && (e = Ee, Ee <<= 1, (Ee & 261888) === 0 && (Ee = 256)), dl = e;
    }
    return dl;
  }
  function wv(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Vr(e);
  }
  function z0(e, t, n, a, s) {
    if (t === "submit" && n && n.stateNode === s) {
      var o = wv(
        (s[on] || null).action
      ), v = a.submitter;
      v && (t = (t = v[on] || null) ? wv(t.formAction) : v.getAttribute("formAction"), t !== null && (o = t, v = null));
      var x = new Oa(
        "action",
        "action",
        null,
        a,
        s
      );
      e.push({
        event: x,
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
                typeof o == "function" && (x.preventDefault(), N = new FormData(s, v), od(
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
    var ah = wi[nh], I0 = ah.toLowerCase(), j0 = ah[0].toUpperCase() + ah.slice(1);
    pa(
      I0,
      "on" + j0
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
  ), B0 = new Set(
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
            var x = a[v], N = x.instance, q = x.currentTarget;
            if (x = x.listener, N !== o && s.isPropagationStopped())
              break e;
            o = x, s.currentTarget = q;
            try {
              o(s);
            } catch (F) {
              Os(F);
            }
            s.currentTarget = null, o = N;
          }
        else
          for (v = 0; v < a.length; v++) {
            if (x = a[v], N = x.instance, q = x.currentTarget, x = x.listener, N !== o && s.isPropagationStopped())
              break e;
            o = x, s.currentTarget = q;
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
        n !== "selectionchange" && (B0.has(n) || ih(n, !1, e), ih(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[zc] || (t[zc] = !0, ih("selectionchange", !1, t));
    }
  }
  function Rv(e, t, n, a) {
    switch (_y(t)) {
      case 2:
        var s = wb;
        break;
      case 8:
        s = Cb;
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
          var x = a.stateNode.containerInfo;
          if (x === s) break;
          if (v === 4)
            for (v = a.return; v !== null; ) {
              var N = v.tag;
              if ((N === 3 || N === 4) && v.stateNode.containerInfo === s)
                return;
              v = v.return;
            }
          for (; x !== null; ) {
            if (v = ri(x), v === null) return;
            if (N = v.tag, N === 5 || N === 6 || N === 26 || N === 27) {
              a = o = v;
              continue e;
            }
            x = x.parentNode;
          }
        }
        a = a.return;
      }
    Se(function() {
      var q = o, F = Ol(n), se = [];
      e: {
        var U = Du.get(e);
        if (U !== void 0) {
          var Q = Oa, Oe = e;
          switch (e) {
            case "keypress":
              if (Bn(n) === 0) break e;
            case "keydown":
            case "keyup":
              Q = Af;
              break;
            case "focusin":
              Oe = "focus", Q = mu;
              break;
            case "focusout":
              Oe = "blur", Q = mu;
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
          var Xe = (t & 4) !== 0, gt = !Xe && (e === "scroll" || e === "scrollend"), H = Xe ? U !== null ? U + "Capture" : null : U;
          Xe = [];
          for (var I = q, X; I !== null; ) {
            var le = I;
            if (X = le.stateNode, le = le.tag, le !== 5 && le !== 26 && le !== 27 || X === null || H === null || (le = T(I, H), le != null && Xe.push(
              ao(I, le, X)
            )), gt) break;
            I = I.return;
          }
          0 < Xe.length && (U = new Q(
            U,
            Oe,
            null,
            n,
            F
          ), se.push({ event: U, listeners: Xe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (Q = e === "mouseover" || e === "pointerover", U = e === "mouseout" || e === "pointerout", Q && n !== Kr && (Oe = n.relatedTarget || n.fromElement) && (ri(Oe) || Oe[Ei]))
            break e;
          (U || Q) && (Oe = F.window === F ? F : (Q = F.ownerDocument) ? Q.defaultView || Q.parentWindow : window, U ? (Q = n.relatedTarget || n.toElement, U = q, Q = Q ? ri(Q) : null, Q !== null && (gt = m(Q), Xe = Q.tag, Q !== gt || Xe !== 5 && Xe !== 27 && Xe !== 6) && (Q = null)) : (U = null, Q = q), U !== Q && (Xe = hu, le = "onMouseLeave", H = "onMouseEnter", I = "mouse", (e === "pointerout" || e === "pointerover") && (Xe = Nl, le = "onPointerLeave", H = "onPointerEnter", I = "pointer"), gt = U == null ? Oe : li(U), X = Q == null ? Oe : li(Q), Oe = new Xe(
            le,
            I + "leave",
            U,
            n,
            F
          ), Oe.target = gt, Oe.relatedTarget = X, le = null, ri(F) === q && (Xe = new Xe(
            H,
            I + "enter",
            Q,
            n,
            F
          ), Xe.target = X, Xe.relatedTarget = gt, le = Xe), gt = le, Xe = U && Q ? Ie(
            U,
            Q,
            U0
          ) : null, U !== null && Nv(
            se,
            Oe,
            U,
            Xe,
            !1
          ), Q !== null && gt !== null && Nv(
            se,
            gt,
            Q,
            Xe,
            !0
          )));
        }
        e: {
          if (U = q ? li(q) : window, Q = U.nodeName && U.nodeName.toLowerCase(), Q === "select" || Q === "input" && U.type === "file")
            var qe = jl;
          else if (Su(U))
            if (Ss)
              qe = Eu;
            else {
              qe = Rf;
              var Ct = As;
            }
          else
            Q = U.nodeName, !Q || Q.toLowerCase() !== "input" || U.type !== "checkbox" && U.type !== "radio" ? q && hr(q.elementType) && (qe = jl) : qe = Nf;
          if (qe && (qe = qe(e, q))) {
            Il(
              se,
              qe,
              n,
              F
            );
            break e;
          }
          Ct && Ct(e, U, q);
        }
        switch (Ct = q ? li(q) : window, e) {
          case "focusin":
            (Su(Ct) || Ct.contentEditable === "true") && (Qr = Ct, Cu = q, yr = null);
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
        var We;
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
        rt && (zo && n.locale !== "ko" && (ci || rt !== "onCompositionStart" ? rt === "onCompositionEnd" && ci && (We = Ot()) : (Me = F, Qe = "value" in Me ? Me.value : Me.textContent, ci = !0)), Ct = Ic(q, rt), 0 < Ct.length && (rt = new Ro(
          rt,
          e,
          null,
          n,
          F
        ), se.push({ event: rt, listeners: Ct }), We ? rt.data = We : (We = Xr(n), We !== null && (rt.data = We)))), (We = _u ? Io(e, n) : _s(e, n)) && (rt = Ic(q, "onBeforeInput"), 0 < rt.length && (Ct = new Ro(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          F
        ), se.push({
          event: Ct,
          listeners: rt
        }), Ct.data = We)), z0(
          se,
          e,
          q,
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
      if (s = s.tag, s !== 5 && s !== 26 && s !== 27 || o === null || (s = T(e, n), s != null && a.unshift(
        ao(e, s, o)
      ), s = T(e, t), s != null && a.push(
        ao(e, s, o)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function U0(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Nv(e, t, n, a, s) {
    for (var o = t._reactName, v = []; n !== null && n !== a; ) {
      var x = n, N = x.alternate, q = x.stateNode;
      if (x = x.tag, N !== null && N === a) break;
      x !== 5 && x !== 26 && x !== 27 || q === null || (N = q, s ? (q = T(n, o), q != null && v.unshift(
        ao(n, q, N)
      )) : s || (q = T(n, o), q != null && v.push(
        ao(n, q, N)
      ))), n = n.return;
    }
    v.length !== 0 && e.push({ event: t, listeners: v });
  }
  var L0 = /\\r\\n?/g, H0 = /\\u0000|\\uFFFD/g;
  function Dv(e) {
    return (typeof e == "string" ? e : "" + e).replace(L0, \`
\`).replace(H0, "");
  }
  function zv(e, t) {
    return t = Dv(t), Dv(e) === t;
  }
  function Xt(e, t, n, a, s, o) {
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
          typeof o == "function" && (n === "formAction" ? (t !== "input" && Xt(e, t, "name", s.name, s, null), Xt(
            e,
            t,
            "formEncType",
            s.formEncType,
            s,
            null
          ), Xt(
            e,
            t,
            "formMethod",
            s.formMethod,
            s,
            null
          ), Xt(
            e,
            t,
            "formTarget",
            s.formTarget,
            s,
            null
          )) : (Xt(e, t, "encType", s.encType, s, null), Xt(e, t, "method", s.method, s, null), Xt(e, t, "target", s.target, s, null)));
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
    xt = !0;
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
            xt = !0, n in e ? e[n] = a : a === !0 ? e.setAttribute(n, "") : Vi(e, n, a);
          }
        return;
    }
    xt = !0;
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
                  Xt(e, t, o, v, n, null);
              }
          }
        s && Xt(e, t, "srcSet", n.srcSet, n, null), a && Xt(e, t, "src", n.src, n, null);
        return;
      case "input":
        Et("invalid", e);
        var x = o = v = s = null, N = null, q = null;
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
                  q = F;
                  break;
                case "value":
                  o = F;
                  break;
                case "defaultValue":
                  x = F;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (F != null)
                    throw Error(u(137, t));
                  break;
                default:
                  Xt(e, t, a, F, n, null);
              }
          }
        ki(
          e,
          o,
          x,
          N,
          q,
          v,
          s,
          !1
        );
        return;
      case "select":
        Et("invalid", e), a = v = o = null;
        for (s in n)
          if (n.hasOwnProperty(s) && (x = n[s], x != null))
            switch (s) {
              case "value":
                o = x;
                break;
              case "defaultValue":
                v = x;
                break;
              case "multiple":
                a = x;
              default:
                Xt(e, t, s, x, n, null);
            }
        t = o, n = v, e.multiple = !!a, t != null ? Ma(e, !!a, t, !1) : n != null && Ma(e, !!a, n, !0);
        return;
      case "textarea":
        Et("invalid", e), o = s = a = null;
        for (v in n)
          if (n.hasOwnProperty(v) && (x = n[v], x != null))
            switch (v) {
              case "value":
                a = x;
                break;
              case "defaultValue":
                s = x;
                break;
              case "children":
                o = x;
                break;
              case "dangerouslySetInnerHTML":
                if (x != null) throw Error(u(91));
                break;
              default:
                Xt(e, t, v, x, n, null);
            }
        ka(e, a, s, o);
        return;
      case "option":
        for (N in n)
          n.hasOwnProperty(N) && (a = n[N], a != null) && (N === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : Xt(e, t, N, a, n, null));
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
        for (q in n)
          if (n.hasOwnProperty(q) && (a = n[q], a != null))
            switch (q) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(u(137, t));
              default:
                Xt(e, t, q, a, n, null);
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
    for (x in n)
      n.hasOwnProperty(x) && (a = n[x], a != null && Xt(e, t, x, a, n, null));
  }
  var q0 = {};
  function Y0(e, t, n, a) {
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
        var s = null, o = null, v = null, x = null, N = null, q = null, F = null;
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
                a.hasOwnProperty(Q) || Xt(e, t, Q, null, a, se);
            }
        }
        for (var U in a) {
          var Q = a[U];
          if (se = n[U], a.hasOwnProperty(U) && (Q != null || se != null))
            switch (U) {
              case "type":
                Q !== se && (xt = !0), o = Q;
                break;
              case "name":
                Q !== se && (xt = !0), s = Q;
                break;
              case "checked":
                Q !== se && (xt = !0), q = Q;
                break;
              case "defaultChecked":
                Q !== se && (xt = !0), F = Q;
                break;
              case "value":
                Q !== se && (xt = !0), v = Q;
                break;
              case "defaultValue":
                Q !== se && (xt = !0), x = Q;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (Q != null)
                  throw Error(u(137, t));
                break;
              default:
                Q !== se && Xt(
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
          x,
          N,
          q,
          F,
          o,
          s
        );
        return;
      case "select":
        Q = v = x = U = null;
        for (o in n)
          if (N = n[o], n.hasOwnProperty(o) && N != null)
            switch (o) {
              case "value":
                break;
              case "multiple":
                Q = N;
              default:
                a.hasOwnProperty(o) || Xt(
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
                o !== N && (xt = !0), U = o;
                break;
              case "defaultValue":
                o !== N && (xt = !0), x = o;
                break;
              case "multiple":
                o !== N && (xt = !0), v = o;
              default:
                o !== N && Xt(
                  e,
                  t,
                  s,
                  o,
                  a,
                  N
                );
            }
        t = x, n = v, a = Q, U != null ? Ma(e, !!n, U, !1) : !!a != !!n && (t != null ? Ma(e, !!n, t, !0) : Ma(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        Q = U = null;
        for (x in n)
          if (s = n[x], n.hasOwnProperty(x) && s != null && !a.hasOwnProperty(x))
            switch (x) {
              case "value":
                break;
              case "children":
                break;
              default:
                Xt(e, t, x, null, a, s);
            }
        for (v in a)
          if (s = a[v], o = n[v], a.hasOwnProperty(v) && (s != null || o != null))
            switch (v) {
              case "value":
                s !== o && (xt = !0), U = s;
                break;
              case "defaultValue":
                s !== o && (xt = !0), Q = s;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(u(91));
                break;
              default:
                s !== o && Xt(e, t, v, s, a, o);
            }
        ds(e, U, Q);
        return;
      case "option":
        for (var Oe in n)
          U = n[Oe], n.hasOwnProperty(Oe) && U != null && !a.hasOwnProperty(Oe) && (Oe === "selected" ? e.selected = !1 : Xt(
            e,
            t,
            Oe,
            null,
            a,
            U
          ));
        for (N in a)
          U = a[N], Q = n[N], a.hasOwnProperty(N) && U !== Q && (U != null || Q != null) && (N === "selected" ? (U !== Q && (xt = !0), e.selected = U && typeof U != "function" && typeof U != "symbol") : Xt(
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
          U = n[Xe], n.hasOwnProperty(Xe) && U != null && !a.hasOwnProperty(Xe) && Xt(e, t, Xe, null, a, U);
        for (q in a)
          if (U = a[q], Q = n[q], a.hasOwnProperty(q) && U !== Q && (U != null || Q != null))
            switch (q) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (U != null)
                  throw Error(u(137, t));
                break;
              default:
                Xt(
                  e,
                  t,
                  q,
                  U,
                  a,
                  Q
                );
            }
        return;
      default:
        if (hr(t)) {
          for (var gt in n)
            U = n[gt], n.hasOwnProperty(gt) && U !== void 0 && !a.hasOwnProperty(gt) && sh(
              e,
              t,
              gt,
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
    for (var H in n)
      U = n[H], n.hasOwnProperty(H) && U != null && !a.hasOwnProperty(H) && Xt(e, t, H, null, a, U);
    for (se in a)
      U = a[se], Q = n[se], !a.hasOwnProperty(se) || U === Q || U == null && Q == null || Xt(e, t, se, U, a, Q);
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
  function V0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var s = n[a], o = s.transferSize, v = s.initiatorType, x = s.duration;
        if (o && x && Iv(v)) {
          for (v = 0, x = s.responseEnd, a += 1; a < n.length; a++) {
            var N = n[a], q = N.startTime;
            if (q > x) break;
            var F = N.transferSize, se = N.initiatorType;
            F && Iv(se) && (N = N.responseEnd, v += F * (N < x ? 1 : (x - q) / (N - q)));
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
    ).createElement(e), n[nn] = a, n[on] = t, ea(n, e, t), mt(n), n;
  }
  function ch(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var fh = null;
  function K0() {
    var e = window.event;
    return e && e.type === "popstate" ? e === fh ? !1 : (fh = e, !0) : (fh = null, !1);
  }
  var dh = typeof setTimeout == "function" ? setTimeout : void 0, G0 = typeof clearTimeout == "function" ? clearTimeout : void 0, Lv = typeof Promise == "function" ? Promise : void 0, Hv = typeof requestAnimationFrame == "function" ? requestAnimationFrame : dh, X0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Lv < "u" ? function(e) {
    return Lv.resolve(null).then(e).catch(Z0);
  } : dh;
  function Z0(e) {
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
            var v = o.nextSibling, x = o.nodeName;
            o[or] || x === "SCRIPT" || x === "STYLE" || x === "LINK" && o.rel.toLowerCase() === "stylesheet" || n.removeChild(o), o = v;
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
  function Q0(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function hh(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return Q0(t, n, e);
  }
  function $0(e) {
    return e.documentElement.clientHeight;
  }
  function P0(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function F0(e, t, n, a, s, o, v, x, N) {
    var q = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var F = q.startViewTransition({
        update: function() {
          var U = q.defaultView, Q = U.navigation && U.navigation.transition, Oe = q.fonts.status;
          a();
          var Xe = [];
          if (Oe === "loaded" && ($0(q), q.fonts.status === "loading" && Xe.push(q.fonts.ready)), Oe = Xe.length, e !== null)
            for (var gt = e.suspenseyImages, H = 0, I = 0; I < gt.length; I++) {
              var X = gt[I];
              if (!X.complete) {
                var le = X.getBoundingClientRect();
                if (0 < le.bottom && 0 < le.right && le.top < U.innerHeight && le.left < U.innerWidth) {
                  if (H += fy(X), H > Uc) {
                    Xe.length = Oe;
                    break;
                  }
                  X = new Promise(
                    P0.bind(X)
                  ), Xe.push(X);
                }
              }
            }
          if (0 < Xe.length)
            return U = Promise.race([
              Promise.all(Xe),
              new Promise(function(qe) {
                return setTimeout(qe, 500);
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
      q.__reactViewTransition = F;
      var se = [];
      return F.ready.then(
        function() {
          for (var U = q.documentElement.getAnimations({
            subtree: !0
          }), Q = 0; Q < U.length; Q++) {
            var Oe = U[Q], Xe = Oe.effect, gt = Xe.pseudoElement;
            if (gt != null && gt.startsWith("::view-transition")) {
              se.push(Oe), Oe = Xe.getKeyframes();
              for (var H = gt = void 0, I = !0, X = 0; X < Oe.length; X++) {
                var le = Oe[X], qe = le.width;
                if (gt === void 0) gt = qe;
                else if (gt !== qe) {
                  I = !1;
                  break;
                }
                if (qe = le.height, H === void 0) H = qe;
                else if (H !== qe) {
                  I = !1;
                  break;
                }
                delete le.width, delete le.height, le.transform === "none" && delete le.transform;
              }
              I && gt !== void 0 && H !== void 0 && (Xe.setKeyframes(Oe), I = getComputedStyle(
                Xe.target,
                Xe.pseudoElement
              ), I.width !== gt || I.height !== H) && (I = Oe[0], I.width = gt, I.height = H, I = Oe[Oe.length - 1], I.width = gt, I.height = H, Xe.setKeyframes(Oe));
            }
          }
          v();
        },
        function(U) {
          q.__reactViewTransition === F && (q.__reactViewTransition = null);
          try {
            typeof U == "object" && U !== null && U.name === "InvalidStateError" && (U.message === "View transition was skipped because document visibility state is hidden." || U.message === "Skipping view transition because document visibility state has become hidden." || U.message === "Skipping view transition because viewport size changed." || U.message === "Transition was aborted because of invalid state") && (U = null), U !== null && N(U);
          } finally {
            a(), s(), v();
          }
        }
      ), F.finished.finally(function() {
        for (var U = 0; U < se.length; U++)
          se[U].cancel();
        q.__reactViewTransition === F && (q.__reactViewTransition = null), x();
      }), F;
    } catch {
      return a(), s(), v(), null;
    }
  }
  function ts(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  ts.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : Te({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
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
        var v = this, x = t;
        n != null && typeof n != "boolean" && n.once === !0 && (x = function(N) {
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
          attachedListener: x,
          cleanup: s
        }), _(
          this._fragmentFiber.child,
          !1,
          J0,
          e,
          x,
          a
        );
      }
      this._eventListeners = o;
    }
  };
  function J0(e, t, n, a) {
    return fe(e).addEventListener(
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
      s = $s(s.optionsOrUseCapture), _(
        this._fragmentFiber.child,
        !1,
        W0,
        e,
        n,
        s
      ), a.splice(t, 1), o !== null && o();
    }
  };
  function W0(e, t, n, a) {
    return fe(e).removeEventListener(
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
    t = fe(t);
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
    _(
      this._fragmentFiber.child,
      !0,
      Qv,
      e,
      void 0,
      void 0
    );
  };
  function Qv(e, t) {
    return e.tag === 6 ? !1 : (e = fe(e), fb(e, t));
  }
  Pa.prototype.focusLast = function(e) {
    var t = [];
    _(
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
    e !== null && (e = fe(e), e = io(e).activeElement, e !== null && _(
      this._fragmentFiber.child,
      !1,
      eb,
      e,
      void 0,
      void 0
    ));
  };
  function eb(e, t) {
    return e.tag === 6 ? !1 : (e = fe(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Pa.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), _(
      this._fragmentFiber.child,
      !1,
      tb,
      e,
      void 0,
      void 0
    );
  };
  function tb(e, t) {
    return e.tag === 6 || (e = fe(e), t.observe(e)), !1;
  }
  Pa.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), _(
        this._fragmentFiber.child,
        !1,
        nb,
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
  function nb(e, t) {
    return e.tag === 6 || (e = fe(e), t.unobserve(e)), !1;
  }
  var Ii = [], ph = !1;
  function ab(e, t, n) {
    Ii.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), ph || (ph = !0, db(function() {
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
    return _(
      this._fragmentFiber.child,
      !1,
      ib,
      e,
      void 0,
      void 0
    ), e;
  };
  function ib(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = fe(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Pa.prototype.getRootNode = function(e) {
    var t = C(
      this._fragmentFiber
    );
    return t === null ? this : fe(t).getRootNode(e);
  }, Pa.prototype.compareDocumentPosition = function(e) {
    var t = C(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    _(
      this._fragmentFiber.child,
      !1,
      mh,
      n,
      void 0,
      void 0
    );
    var a = fe(t);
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
      var s = a = n.compareDocumentPosition(e);
      return n === e ? s = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = w(t)[1], n === null ? s = Node.DOCUMENT_POSITION_PRECEDING : (e = fe(n).compareDocumentPosition(
        e
      ), s = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), s |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = fe(n[0]), s = fe(n[n.length - 1]);
    var o = z(this._fragmentFiber) ? t.parentElement : a;
    if (o == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = o.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, o = o.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var v = t.compareDocumentPosition(e), x = s.compareDocumentPosition(e), N = v & Node.DOCUMENT_POSITION_CONTAINED_BY || x & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return x = a && o && v & Node.DOCUMENT_POSITION_FOLLOWING && x & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || o && s === e || N || x ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !o && s === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : v, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || rb(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function rb(e, t, n, a, s) {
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!o) && !(t = o === n) && (t = Ie(
      n,
      o,
      Ce
    ), t === null ? t = !1 : (_(
      t,
      !0,
      J,
      o,
      n
    ), o = me, me = null, t = o !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!o) && !(t = o === a) && (t = Ie(
      a,
      o,
      Ce
    ), t === null ? t = !1 : (_(
      t,
      !0,
      xe,
      o,
      a
    ), o = me, oe = me = null, t = o !== null)), t) : !1;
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
    _(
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
        e = fe(a), $v(e, n);
        return;
      }
      if (a = fe(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          n = "host" in a ? a.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = n ? t.length - 1 : 0; a !== (n ? -1 : t.length); ) {
      var s = t[a];
      s.tag === 6 ? (s = fe(s), $v(s, n)) : fe(s).scrollIntoView(e), a += n ? -1 : 1;
    }
  };
  function lb(e, t) {
    return e = fe(e), Pv(e, t), !1;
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
      for (var v = 0, x = 0; x < Ii.length; x++) {
        var N = Ii[x];
        (N.fragmentInstance !== t || N.observer !== o || N.instance !== e) && (Ii[v++] = N);
      }
      Ii.length = v, o.observe(e);
    }), Pv(e, t));
  }
  function sb(e, t) {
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
      typeof o.rootMargin == "string" ? ab(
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
  function ub(e, t, n, a) {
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
  function ob(e, t, n) {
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
  function cb(e, t) {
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
  function fb(e, t) {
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
  function db(e) {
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
      n.hasOwnProperty(a) && s != null && Xt(e, t, a, null, q0, s);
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
  var Or = et.d;
  et.d = {
    f: hb,
    r: mb,
    D: pb,
    C: vb,
    L: yb,
    m: gb,
    X: _b,
    S: bb,
    M: Sb
  };
  function hb() {
    var e = Or.f(), t = wc();
    return e || t;
  }
  function mb(e) {
    var t = _n(e);
    t !== null && t.tag === 5 && t.type === "form" ? rp(t) : Or.r(e);
  }
  var Ps = typeof document > "u" ? null : document;
  function iy(e, t, n) {
    var a = Ps;
    if (a && typeof t == "string" && t) {
      var s = Sn(t);
      s = 'link[rel="' + e + '"][href="' + s + '"]', typeof n == "string" && (s += '[crossorigin="' + n + '"]'), ay.has(s) || (ay.add(s), e = { rel: e, crossOrigin: n, href: t }, a.querySelector(s) === null && (t = a.createElement("link"), ea(t, "link", e), mt(t), a.head.appendChild(t)));
    }
  }
  function pb(e) {
    Or.D(e), iy("dns-prefetch", e, null);
  }
  function vb(e, t) {
    Or.C(e, t), iy("preconnect", e, t);
  }
  function yb(e, t, n) {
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
      if (!(hi.has(o) || (e = Te(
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
        }), mt(v), a.head.appendChild(v);
      }
    }
  }
  function gb(e, t) {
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
      if (!hi.has(o) && (e = Te({ rel: "modulepreload", href: e }, t), hi.set(o, e), n.querySelector(s) === null)) {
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
        a = n.createElement("link"), ea(a, "link", e), mt(a), n.head.appendChild(a);
      }
    }
  }
  function bb(e, t, n) {
    Or.S(e, t, n);
    var a = Ps;
    if (a && e) {
      var s = Aa(a).hoistableStyles, o = Fs(e);
      t = t || "default";
      var v = s.get(o);
      if (!v) {
        var x = { loading: 0, preload: null };
        if (v = a.querySelector(
          lo(o)
        ))
          x.loading = 5;
        else {
          e = Te(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = hi.get(o)) && Sh(e, n);
          var N = v = a.createElement("link");
          mt(N), ea(N, "link", e), N._p = new Promise(function(q, F) {
            N.onload = q, N.onerror = F;
          }), N.addEventListener("load", function() {
            x.loading |= 1;
          }), N.addEventListener("error", function() {
            x.loading |= 2;
          }), x.loading |= 4, jc(v, t, a);
        }
        v = {
          type: "stylesheet",
          instance: v,
          count: 1,
          state: x
        }, s.set(o, v);
      }
    }
  }
  function _b(e, t) {
    Or.X(e, t);
    var n = Ps;
    if (n && e) {
      var a = Aa(n).hoistableScripts, s = Js(e), o = a.get(s);
      o || (o = n.querySelector(so(s)), o || (e = Te({ src: e, async: !0 }, t), (t = hi.get(s)) && xh(e, t), o = n.createElement("script"), mt(o), ea(o, "link", e), n.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, a.set(s, o));
    }
  }
  function Sb(e, t) {
    Or.M(e, t);
    var n = Ps;
    if (n && e) {
      var a = Aa(n).hoistableScripts, s = Js(e), o = a.get(s);
      o || (o = n.querySelector(so(s)), o || (e = Te({ src: e, async: !0, type: "module" }, t), (t = hi.get(s)) && xh(e, t), o = n.createElement("script"), mt(o), ea(o, "link", e), n.head.appendChild(o)), o = {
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
          }, hi.set(e, o)), xb(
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
    return Te({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function xb(e, t, n, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[fa] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[fa] = !0, t.onload = t.onerror = Yi.bind(null, t), ea(t, "link", n), mt(t), e.head.appendChild(t);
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
            return t.instance = a, mt(a), a;
          var s = Te({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), mt(a), ea(a, "style", s), jc(a, n.precedence, e), t.instance = a;
        case "stylesheet":
          s = Fs(n.href);
          var o = e.querySelector(
            lo(s)
          );
          if (o)
            return t.state.loading |= 4, t.instance = o, mt(o), o;
          a = ly(n), (s = hi.get(s)) && Sh(a, s), o = (e.ownerDocument || e).createElement("link"), mt(o);
          var v = o;
          return v._p = new Promise(function(x, N) {
            v.onload = x, v.onerror = N;
          }), ea(o, "link", a), t.state.loading |= 4, jc(o, n.precedence, e), t.instance = o;
        case "script":
          return o = Js(n.src), (s = e.querySelector(
            so(o)
          )) ? (t.instance = s, mt(s), s) : (a = n, (s = hi.get(o)) && (a = Te({}, n), xh(a, s)), e = e.ownerDocument || e, s = e.createElement("script"), mt(s), ea(s, "link", a), e.head.appendChild(s), t.instance = s);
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
      var x = a[v];
      if (x.dataset.precedence === t) o = x;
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
        var x = a.get(v);
        x ? x.push(o) : a.set(v, [o]);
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
  function Tb(e, t, n) {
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
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += fy(t), e.suspenseyImages.push(t)), e = Mb.bind(e), t.decode().then(e, e));
  }
  function Ab(e, t, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var s = Fs(a.href), o = t.querySelector(
          lo(s)
        );
        if (o) {
          t = o._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = uo.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = o, mt(o);
          return;
        }
        o = t.ownerDocument || t, a = ly(a), (s = hi.get(s)) && Sh(a, s), o = o.createElement("link"), mt(o);
        var v = o;
        v._p = new Promise(function(x, N) {
          v.onload = x, v.onerror = N;
        }), ea(o, "link", a), n.instance = o;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = uo.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var Uc = 0;
  function Eb(e, t) {
    return e.stylesheets && e.count === 0 && Hc(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (e.stylesheets && Hc(e, e.stylesheets), e.unsuspend) {
          var o = e.unsuspend;
          e.unsuspend = null, o();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Uc === 0 && (Uc = 62500 * V0());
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
  function Mb() {
    this.imgCount--, hy(this);
  }
  var Lc = null;
  function Hc(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Lc = /* @__PURE__ */ new Map(), t.forEach(kb, e), Lc = null, uo.call(e));
  }
  function kb(e, t) {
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
    $$typeof: _t,
    Provider: null,
    Consumer: null,
    _currentValue: En,
    _currentValue2: En,
    _threadCount: 0
  };
  function Ob(e, t, n, a, s, o, v, x, N) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ai(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ai(0), this.hiddenUpdates = ai(null), this.identifierPrefix = a, this.onUncaughtError = s, this.onCaughtError = o, this.onRecoverableError = v, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = N, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function my(e, t, n, a, s, o, v, x, N, q, F, se) {
    return e = new Ob(
      e,
      t,
      n,
      v,
      N,
      q,
      F,
      se,
      x
    ), t = 1, o === !0 && (t |= 24), o = D(3, null, null, t), e.current = o, o.stateNode = e, t = Uf(), t.refCount++, e.pooledCache = t, t.refCount++, o.memoizedState = {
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
  function wb(e, t, n, a) {
    var s = Be.T;
    Be.T = null;
    var o = et.p;
    try {
      et.p = 2, Eh(e, t, n, a);
    } finally {
      et.p = o, Be.T = s;
    }
  }
  function Cb(e, t, n, a) {
    var s = Be.T;
    Be.T = null;
    var o = et.p;
    try {
      et.p = 8, Eh(e, t, n, a);
    } finally {
      et.p = o, Be.T = s;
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
      else if (Nb(
        s,
        e,
        t,
        n,
        a
      ))
        a.stopPropagation();
      else if (Sy(e, a), t & 4 && -1 < Rb.indexOf(e)) {
        for (; s !== null; ) {
          var o = _n(s);
          if (o !== null)
            switch (o.tag) {
              case 3:
                if (o = o.stateNode, o.current.memoizedState.isDehydrated) {
                  var v = Qn(o.pendingLanes);
                  if (v !== 0) {
                    var x = o;
                    for (x.pendingLanes |= 2, x.entangledLanes |= 2; v; ) {
                      var N = 1 << 31 - Re(v);
                      x.entanglements[1] |= N, v &= ~N;
                    }
                    Wi(o), (Yt & 6) === 0 && (Mc = kn() + 500, to(0));
                  }
                }
                break;
              case 31:
              case 13:
                x = g(o, 2), x !== null && za(x, o, 2), wc(), Ah(o, 2);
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
  var Oh = !1, ml = null, pl = null, vl = null, oo = /* @__PURE__ */ new Map(), co = /* @__PURE__ */ new Map(), yl = [], Rb = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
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
  function Nb(e, t, n, a, s) {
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
  function Db() {
    Oh = !1, ml !== null && Yc(ml) && (ml = null), pl !== null && Yc(pl) && (pl = null), vl !== null && Yc(vl) && (vl = null), oo.forEach(Ty), co.forEach(Ty);
  }
  function Vc(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Oh || (Oh = !0, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      Db
    )));
  }
  var Kc = null;
  function Ay(e) {
    Kc !== e && (Kc = e, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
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
          var x = null;
          if (o && o.hasAttribute("formAction")) {
            if (s = o, v = o[on] || null)
              x = v.formAction;
            else if (kh(s) !== null) continue;
          } else x = v.action;
          typeof x == "function" ? n[a + 1] = x : (n.splice(a, 3), a -= 3), Ay(n);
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
      var t = $t();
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
  et.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
    return e = M(t), e = e !== null ? R(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var zb = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Be,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Xc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Xc.isDisabled && Xc.supportsFiber)
      try {
        Zn = Xc.inject(
          zb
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
    var a = !1, s = "", o = pp, v = vp, x = yp, N = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (s = n.identifierPrefix), n.onUncaughtError !== void 0 && (o = n.onUncaughtError), n.onCaughtError !== void 0 && (v = n.onCaughtError), n.onRecoverableError !== void 0 && (x = n.onRecoverableError), n.formState !== void 0 && (N = n.formState)), t = my(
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
      x,
      Ey
    ), t.context = py(null), n = t.current, a = $a(), a = Hi(a), s = tl(a), s.callback = null, nl(n, s, a), n = a, t.current.lanes = n, ia(t, n), Wi(t), e[Ei] = t.current, rh(e), new Gc(t);
  }, mo.version = "19.3.1", mo;
}
var jy;
function Gb() {
  if (jy) return Rh.exports;
  jy = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (i) {
        console.error(i);
      }
  }
  return l(), Rh.exports = Kb(), Rh.exports;
}
var Xb = Gb();
const To = 1;
var It;
(function(l) {
  l.assertEqual = (d) => {
  };
  function i(d) {
  }
  l.assertIs = i;
  function r(d) {
    throw new Error();
  }
  l.assertNever = r, l.arrayToEnum = (d) => {
    const m = {};
    for (const y of d)
      m[y] = y;
    return m;
  }, l.getValidEnumValues = (d) => {
    const m = l.objectKeys(d).filter((b) => typeof d[d[b]] != "number"), y = {};
    for (const b of m)
      y[b] = d[b];
    return l.objectValues(y);
  }, l.objectValues = (d) => l.objectKeys(d).map(function(m) {
    return d[m];
  }), l.objectKeys = typeof Object.keys == "function" ? (d) => Object.keys(d) : (d) => {
    const m = [];
    for (const y in d)
      Object.prototype.hasOwnProperty.call(d, y) && m.push(y);
    return m;
  }, l.find = (d, m) => {
    for (const y of d)
      if (m(y))
        return y;
  }, l.isInteger = typeof Number.isInteger == "function" ? (d) => Number.isInteger(d) : (d) => typeof d == "number" && Number.isFinite(d) && Math.floor(d) === d;
  function u(d, m = " | ") {
    return d.map((y) => typeof y == "string" ? \`'\${y}'\` : y).join(m);
  }
  l.joinValues = u, l.jsonStringifyReplacer = (d, m) => typeof m == "bigint" ? m.toString() : m;
})(It || (It = {}));
var By;
(function(l) {
  l.mergeShapes = (i, r) => ({
    ...i,
    ...r
    // second overwrites first
  });
})(By || (By = {}));
const Ge = It.arrayToEnum([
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
]), _l = (l) => {
  switch (typeof l) {
    case "undefined":
      return Ge.undefined;
    case "string":
      return Ge.string;
    case "number":
      return Number.isNaN(l) ? Ge.nan : Ge.number;
    case "boolean":
      return Ge.boolean;
    case "function":
      return Ge.function;
    case "bigint":
      return Ge.bigint;
    case "symbol":
      return Ge.symbol;
    case "object":
      return Array.isArray(l) ? Ge.array : l === null ? Ge.null : l.then && typeof l.then == "function" && l.catch && typeof l.catch == "function" ? Ge.promise : typeof Map < "u" && l instanceof Map ? Ge.map : typeof Set < "u" && l instanceof Set ? Ge.set : typeof Date < "u" && l instanceof Date ? Ge.date : Ge.object;
    default:
      return Ge.unknown;
  }
}, ge = It.arrayToEnum([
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
    const r = new.target.prototype;
    Object.setPrototypeOf ? Object.setPrototypeOf(this, r) : this.__proto__ = r, this.name = "ZodError", this.issues = i;
  }
  format(i) {
    const r = i || function(m) {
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
          u._errors.push(r(y));
        else {
          let b = u, E = 0;
          for (; E < y.path.length; ) {
            const M = y.path[E];
            E === y.path.length - 1 ? (b[M] = b[M] || { _errors: [] }, b[M]._errors.push(r(y))) : b[M] = b[M] || { _errors: [] }, b = b[M], E++;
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
  flatten(i = (r) => r.message) {
    const r = {}, u = [];
    for (const d of this.issues)
      if (d.path.length > 0) {
        const m = d.path[0];
        r[m] = r[m] || [], r[m].push(i(d));
      } else
        u.push(i(d));
    return { formErrors: u, fieldErrors: r };
  }
  get formErrors() {
    return this.flatten();
  }
}
Ir.create = (l) => new Ir(l);
const Fh = (l, i) => {
  let r;
  switch (l.code) {
    case ge.invalid_type:
      l.received === Ge.undefined ? r = "Required" : r = \`Expected \${l.expected}, received \${l.received}\`;
      break;
    case ge.invalid_literal:
      r = \`Invalid literal value, expected \${JSON.stringify(l.expected, It.jsonStringifyReplacer)}\`;
      break;
    case ge.unrecognized_keys:
      r = \`Unrecognized key(s) in object: \${It.joinValues(l.keys, ", ")}\`;
      break;
    case ge.invalid_union:
      r = "Invalid input";
      break;
    case ge.invalid_union_discriminator:
      r = \`Invalid discriminator value. Expected \${It.joinValues(l.options)}\`;
      break;
    case ge.invalid_enum_value:
      r = \`Invalid enum value. Expected \${It.joinValues(l.options)}, received '\${l.received}'\`;
      break;
    case ge.invalid_arguments:
      r = "Invalid function arguments";
      break;
    case ge.invalid_return_type:
      r = "Invalid function return type";
      break;
    case ge.invalid_date:
      r = "Invalid date";
      break;
    case ge.invalid_string:
      typeof l.validation == "object" ? "includes" in l.validation ? (r = \`Invalid input: must include "\${l.validation.includes}"\`, typeof l.validation.position == "number" && (r = \`\${r} at one or more positions greater than or equal to \${l.validation.position}\`)) : "startsWith" in l.validation ? r = \`Invalid input: must start with "\${l.validation.startsWith}"\` : "endsWith" in l.validation ? r = \`Invalid input: must end with "\${l.validation.endsWith}"\` : It.assertNever(l.validation) : l.validation !== "regex" ? r = \`Invalid \${l.validation}\` : r = "Invalid";
      break;
    case ge.too_small:
      l.type === "array" ? r = \`Array must contain \${l.exact ? "exactly" : l.inclusive ? "at least" : "more than"} \${l.minimum} element(s)\` : l.type === "string" ? r = \`String must contain \${l.exact ? "exactly" : l.inclusive ? "at least" : "over"} \${l.minimum} character(s)\` : l.type === "number" ? r = \`Number must be \${l.exact ? "exactly equal to " : l.inclusive ? "greater than or equal to " : "greater than "}\${l.minimum}\` : l.type === "bigint" ? r = \`Number must be \${l.exact ? "exactly equal to " : l.inclusive ? "greater than or equal to " : "greater than "}\${l.minimum}\` : l.type === "date" ? r = \`Date must be \${l.exact ? "exactly equal to " : l.inclusive ? "greater than or equal to " : "greater than "}\${new Date(Number(l.minimum))}\` : r = "Invalid input";
      break;
    case ge.too_big:
      l.type === "array" ? r = \`Array must contain \${l.exact ? "exactly" : l.inclusive ? "at most" : "less than"} \${l.maximum} element(s)\` : l.type === "string" ? r = \`String must contain \${l.exact ? "exactly" : l.inclusive ? "at most" : "under"} \${l.maximum} character(s)\` : l.type === "number" ? r = \`Number must be \${l.exact ? "exactly" : l.inclusive ? "less than or equal to" : "less than"} \${l.maximum}\` : l.type === "bigint" ? r = \`BigInt must be \${l.exact ? "exactly" : l.inclusive ? "less than or equal to" : "less than"} \${l.maximum}\` : l.type === "date" ? r = \`Date must be \${l.exact ? "exactly" : l.inclusive ? "smaller than or equal to" : "smaller than"} \${new Date(Number(l.maximum))}\` : r = "Invalid input";
      break;
    case ge.custom:
      r = "Invalid input";
      break;
    case ge.invalid_intersection_types:
      r = "Intersection results could not be merged";
      break;
    case ge.not_multiple_of:
      r = \`Number must be a multiple of \${l.multipleOf}\`;
      break;
    case ge.not_finite:
      r = "Number must be finite";
      break;
    default:
      r = i.defaultError, It.assertNever(l);
  }
  return { message: r };
};
let Zb = Fh;
function Qb() {
  return Zb;
}
const $b = (l) => {
  const { data: i, path: r, errorMaps: u, issueData: d } = l, m = [...r, ...d.path || []], y = {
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
  const E = u.filter((M) => !!M).slice().reverse();
  for (const M of E)
    b = M(y, { data: i, defaultError: b }).message;
  return {
    ...d,
    path: m,
    message: b
  };
};
function De(l, i) {
  const r = Qb(), u = $b({
    issueData: i,
    data: l.data,
    path: l.path,
    errorMaps: [
      l.common.contextualErrorMap,
      // contextual error map is first priority
      l.schemaErrorMap,
      // then schema-bound map if available
      r,
      // then global override map
      r === Fh ? void 0 : Fh
      // then global default map
    ].filter((d) => !!d)
  });
  l.common.issues.push(u);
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
  static mergeArray(i, r) {
    const u = [];
    for (const d of r) {
      if (d.status === "aborted")
        return st;
      d.status === "dirty" && i.dirty(), u.push(d.value);
    }
    return { status: i.value, value: u };
  }
  static async mergeObjectAsync(i, r) {
    const u = [];
    for (const d of r) {
      const m = await d.key, y = await d.value;
      u.push({
        key: m,
        value: y
      });
    }
    return _a.mergeObjectSync(i, u);
  }
  static mergeObjectSync(i, r) {
    const u = {};
    for (const d of r) {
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
}), So = (l) => ({ status: "dirty", value: l }), vi = (l) => ({ status: "valid", value: l }), Uy = (l) => l.status === "aborted", Ly = (l) => l.status === "dirty", su = (l) => l.status === "valid", ef = (l) => typeof Promise < "u" && l instanceof Promise;
var $e;
(function(l) {
  l.errToObj = (i) => typeof i == "string" ? { message: i } : i || {}, l.toString = (i) => typeof i == "string" ? i : i?.message;
})($e || ($e = {}));
class ar {
  constructor(i, r, u, d) {
    this._cachedPath = [], this.parent = i, this.data = r, this._path = u, this._key = d;
  }
  get path() {
    return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
  }
}
const Hy = (l, i) => {
  if (su(i))
    return { success: !0, data: i.value };
  if (!l.common.issues.length)
    throw new Error("Validation failed but no issues detected.");
  return {
    success: !1,
    get error() {
      if (this._error)
        return this._error;
      const r = new Ir(l.common.issues);
      return this._error = r, this._error;
    }
  };
};
function bt(l) {
  if (!l)
    return {};
  const { errorMap: i, invalid_type_error: r, required_error: u, description: d } = l;
  if (i && (r || u))
    throw new Error(\`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.\`);
  return i ? { errorMap: i, description: d } : { errorMap: (y, b) => {
    const { message: E } = l;
    return y.code === "invalid_enum_value" ? { message: E ?? b.defaultError } : typeof b.data > "u" ? { message: E ?? u ?? b.defaultError } : y.code !== "invalid_type" ? { message: b.defaultError } : { message: E ?? r ?? b.defaultError };
  }, description: d };
}
class Rt {
  get description() {
    return this._def.description;
  }
  _getType(i) {
    return _l(i.data);
  }
  _getOrReturnCtx(i, r) {
    return r || {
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
    const r = this._parse(i);
    if (ef(r))
      throw new Error("Synchronous parse encountered promise.");
    return r;
  }
  _parseAsync(i) {
    const r = this._parse(i);
    return Promise.resolve(r);
  }
  parse(i, r) {
    const u = this.safeParse(i, r);
    if (u.success)
      return u.data;
    throw u.error;
  }
  safeParse(i, r) {
    const u = {
      common: {
        issues: [],
        async: r?.async ?? !1,
        contextualErrorMap: r?.errorMap
      },
      path: r?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: i,
      parsedType: _l(i)
    }, d = this._parseSync({ data: i, path: u.path, parent: u });
    return Hy(u, d);
  }
  "~validate"(i) {
    const r = {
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
        const u = this._parseSync({ data: i, path: [], parent: r });
        return su(u) ? {
          value: u.value
        } : {
          issues: r.common.issues
        };
      } catch (u) {
        u?.message?.toLowerCase()?.includes("encountered") && (this["~standard"].async = !0), r.common = {
          issues: [],
          async: !0
        };
      }
    return this._parseAsync({ data: i, path: [], parent: r }).then((u) => su(u) ? {
      value: u.value
    } : {
      issues: r.common.issues
    });
  }
  async parseAsync(i, r) {
    const u = await this.safeParseAsync(i, r);
    if (u.success)
      return u.data;
    throw u.error;
  }
  async safeParseAsync(i, r) {
    const u = {
      common: {
        issues: [],
        contextualErrorMap: r?.errorMap,
        async: !0
      },
      path: r?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: i,
      parsedType: _l(i)
    }, d = this._parse({ data: i, path: u.path, parent: u }), m = await (ef(d) ? d : Promise.resolve(d));
    return Hy(u, m);
  }
  refine(i, r) {
    const u = (d) => typeof r == "string" || typeof r > "u" ? { message: r } : typeof r == "function" ? r(d) : r;
    return this._refinement((d, m) => {
      const y = i(d), b = () => m.addIssue({
        code: ge.custom,
        ...u(d)
      });
      return typeof Promise < "u" && y instanceof Promise ? y.then((E) => E ? !0 : (b(), !1)) : y ? !0 : (b(), !1);
    });
  }
  refinement(i, r) {
    return this._refinement((u, d) => i(u) ? !0 : (d.addIssue(typeof r == "function" ? r(u, d) : r), !1));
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
      validate: (r) => this["~validate"](r)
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
    const r = typeof i == "function" ? i : () => i;
    return new uf({
      ...bt(this._def),
      innerType: this,
      defaultValue: r,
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
    const r = typeof i == "function" ? i : () => i;
    return new of({
      ...bt(this._def),
      innerType: this,
      catchValue: r,
      typeName: ut.ZodCatch
    });
  }
  describe(i) {
    const r = this.constructor;
    return new r({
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
const Pb = /^c[^\\s-]{8,}$/i, Fb = /^[0-9a-z]+$/, Jb = /^[0-9A-HJKMNP-TV-Z]{26}$/i, Wb = /^[0-9a-fA-F]{8}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{12}$/i, e_ = /^[a-z0-9_-]{21}$/i, t_ = /^[A-Za-z0-9-_]+\\.[A-Za-z0-9-_]+\\.[A-Za-z0-9-_]*$/, n_ = /^[-+]?P(?!$)(?:(?:[-+]?\\d+Y)|(?:[-+]?\\d+[.,]\\d+Y$))?(?:(?:[-+]?\\d+M)|(?:[-+]?\\d+[.,]\\d+M$))?(?:(?:[-+]?\\d+W)|(?:[-+]?\\d+[.,]\\d+W$))?(?:(?:[-+]?\\d+D)|(?:[-+]?\\d+[.,]\\d+D$))?(?:T(?=[\\d+-])(?:(?:[-+]?\\d+H)|(?:[-+]?\\d+[.,]\\d+H$))?(?:(?:[-+]?\\d+M)|(?:[-+]?\\d+[.,]\\d+M$))?(?:[-+]?\\d+(?:[.,]\\d+)?S)?)??$/, a_ = /^(?!\\.)(?!.*\\.\\.)([A-Z0-9_'+\\-\\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\\-]*\\.)+[A-Z]{2,}$/i, i_ = "^(\\\\p{Extended_Pictographic}|\\\\p{Emoji_Component})+$";
let jh;
const r_ = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, l_ = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/(3[0-2]|[12]?[0-9])$/, s_ = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, u_ = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, o_ = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, c_ = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, Ng = "((\\\\d\\\\d[2468][048]|\\\\d\\\\d[13579][26]|\\\\d\\\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\\\d|30)|(02)-(0[1-9]|1\\\\d|2[0-8])))", f_ = new RegExp(\`^\${Ng}$\`);
function Dg(l) {
  let i = "[0-5]\\\\d";
  l.precision ? i = \`\${i}\\\\.\\\\d{\${l.precision}}\` : l.precision == null && (i = \`\${i}(\\\\.\\\\d+)?\`);
  const r = l.precision ? "+" : "?";
  return \`([01]\\\\d|2[0-3]):[0-5]\\\\d(:\${i})\${r}\`;
}
function d_(l) {
  return new RegExp(\`^\${Dg(l)}$\`);
}
function h_(l) {
  let i = \`\${Ng}T\${Dg(l)}\`;
  const r = [];
  return r.push(l.local ? "Z?" : "Z"), l.offset && r.push("([+-]\\\\d{2}:?\\\\d{2})"), i = \`\${i}(\${r.join("|")})\`, new RegExp(\`^\${i}$\`);
}
function m_(l, i) {
  return !!((i === "v4" || !i) && r_.test(l) || (i === "v6" || !i) && s_.test(l));
}
function p_(l, i) {
  if (!t_.test(l))
    return !1;
  try {
    const [r] = l.split(".");
    if (!r)
      return !1;
    const u = r.replace(/-/g, "+").replace(/_/g, "/").padEnd(r.length + (4 - r.length % 4) % 4, "="), d = JSON.parse(atob(u));
    return !(typeof d != "object" || d === null || "typ" in d && d?.typ !== "JWT" || !d.alg || i && d.alg !== i);
  } catch {
    return !1;
  }
}
function v_(l, i) {
  return !!((i === "v4" || !i) && l_.test(l) || (i === "v6" || !i) && u_.test(l));
}
class Dr extends Rt {
  _parse(i) {
    if (this._def.coerce && (i.data = String(i.data)), this._getType(i) !== Ge.string) {
      const m = this._getOrReturnCtx(i);
      return De(m, {
        code: ge.invalid_type,
        expected: Ge.string,
        received: m.parsedType
      }), st;
    }
    const u = new _a();
    let d;
    for (const m of this._def.checks)
      if (m.kind === "min")
        i.data.length < m.value && (d = this._getOrReturnCtx(i, d), De(d, {
          code: ge.too_small,
          minimum: m.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: m.message
        }), u.dirty());
      else if (m.kind === "max")
        i.data.length > m.value && (d = this._getOrReturnCtx(i, d), De(d, {
          code: ge.too_big,
          maximum: m.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: m.message
        }), u.dirty());
      else if (m.kind === "length") {
        const y = i.data.length > m.value, b = i.data.length < m.value;
        (y || b) && (d = this._getOrReturnCtx(i, d), y ? De(d, {
          code: ge.too_big,
          maximum: m.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: m.message
        }) : b && De(d, {
          code: ge.too_small,
          minimum: m.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: m.message
        }), u.dirty());
      } else if (m.kind === "email")
        a_.test(i.data) || (d = this._getOrReturnCtx(i, d), De(d, {
          validation: "email",
          code: ge.invalid_string,
          message: m.message
        }), u.dirty());
      else if (m.kind === "emoji")
        jh || (jh = new RegExp(i_, "u")), jh.test(i.data) || (d = this._getOrReturnCtx(i, d), De(d, {
          validation: "emoji",
          code: ge.invalid_string,
          message: m.message
        }), u.dirty());
      else if (m.kind === "uuid")
        Wb.test(i.data) || (d = this._getOrReturnCtx(i, d), De(d, {
          validation: "uuid",
          code: ge.invalid_string,
          message: m.message
        }), u.dirty());
      else if (m.kind === "nanoid")
        e_.test(i.data) || (d = this._getOrReturnCtx(i, d), De(d, {
          validation: "nanoid",
          code: ge.invalid_string,
          message: m.message
        }), u.dirty());
      else if (m.kind === "cuid")
        Pb.test(i.data) || (d = this._getOrReturnCtx(i, d), De(d, {
          validation: "cuid",
          code: ge.invalid_string,
          message: m.message
        }), u.dirty());
      else if (m.kind === "cuid2")
        Fb.test(i.data) || (d = this._getOrReturnCtx(i, d), De(d, {
          validation: "cuid2",
          code: ge.invalid_string,
          message: m.message
        }), u.dirty());
      else if (m.kind === "ulid")
        Jb.test(i.data) || (d = this._getOrReturnCtx(i, d), De(d, {
          validation: "ulid",
          code: ge.invalid_string,
          message: m.message
        }), u.dirty());
      else if (m.kind === "url")
        try {
          new URL(i.data);
        } catch {
          d = this._getOrReturnCtx(i, d), De(d, {
            validation: "url",
            code: ge.invalid_string,
            message: m.message
          }), u.dirty();
        }
      else m.kind === "regex" ? (m.regex.lastIndex = 0, m.regex.test(i.data) || (d = this._getOrReturnCtx(i, d), De(d, {
        validation: "regex",
        code: ge.invalid_string,
        message: m.message
      }), u.dirty())) : m.kind === "trim" ? i.data = i.data.trim() : m.kind === "includes" ? i.data.includes(m.value, m.position) || (d = this._getOrReturnCtx(i, d), De(d, {
        code: ge.invalid_string,
        validation: { includes: m.value, position: m.position },
        message: m.message
      }), u.dirty()) : m.kind === "toLowerCase" ? i.data = i.data.toLowerCase() : m.kind === "toUpperCase" ? i.data = i.data.toUpperCase() : m.kind === "startsWith" ? i.data.startsWith(m.value) || (d = this._getOrReturnCtx(i, d), De(d, {
        code: ge.invalid_string,
        validation: { startsWith: m.value },
        message: m.message
      }), u.dirty()) : m.kind === "endsWith" ? i.data.endsWith(m.value) || (d = this._getOrReturnCtx(i, d), De(d, {
        code: ge.invalid_string,
        validation: { endsWith: m.value },
        message: m.message
      }), u.dirty()) : m.kind === "datetime" ? h_(m).test(i.data) || (d = this._getOrReturnCtx(i, d), De(d, {
        code: ge.invalid_string,
        validation: "datetime",
        message: m.message
      }), u.dirty()) : m.kind === "date" ? f_.test(i.data) || (d = this._getOrReturnCtx(i, d), De(d, {
        code: ge.invalid_string,
        validation: "date",
        message: m.message
      }), u.dirty()) : m.kind === "time" ? d_(m).test(i.data) || (d = this._getOrReturnCtx(i, d), De(d, {
        code: ge.invalid_string,
        validation: "time",
        message: m.message
      }), u.dirty()) : m.kind === "duration" ? n_.test(i.data) || (d = this._getOrReturnCtx(i, d), De(d, {
        validation: "duration",
        code: ge.invalid_string,
        message: m.message
      }), u.dirty()) : m.kind === "ip" ? m_(i.data, m.version) || (d = this._getOrReturnCtx(i, d), De(d, {
        validation: "ip",
        code: ge.invalid_string,
        message: m.message
      }), u.dirty()) : m.kind === "jwt" ? p_(i.data, m.alg) || (d = this._getOrReturnCtx(i, d), De(d, {
        validation: "jwt",
        code: ge.invalid_string,
        message: m.message
      }), u.dirty()) : m.kind === "cidr" ? v_(i.data, m.version) || (d = this._getOrReturnCtx(i, d), De(d, {
        validation: "cidr",
        code: ge.invalid_string,
        message: m.message
      }), u.dirty()) : m.kind === "base64" ? o_.test(i.data) || (d = this._getOrReturnCtx(i, d), De(d, {
        validation: "base64",
        code: ge.invalid_string,
        message: m.message
      }), u.dirty()) : m.kind === "base64url" ? c_.test(i.data) || (d = this._getOrReturnCtx(i, d), De(d, {
        validation: "base64url",
        code: ge.invalid_string,
        message: m.message
      }), u.dirty()) : It.assertNever(m);
    return { status: u.value, value: i.data };
  }
  _regex(i, r, u) {
    return this.refinement((d) => i.test(d), {
      validation: r,
      code: ge.invalid_string,
      ...$e.errToObj(u)
    });
  }
  _addCheck(i) {
    return new Dr({
      ...this._def,
      checks: [...this._def.checks, i]
    });
  }
  email(i) {
    return this._addCheck({ kind: "email", ...$e.errToObj(i) });
  }
  url(i) {
    return this._addCheck({ kind: "url", ...$e.errToObj(i) });
  }
  emoji(i) {
    return this._addCheck({ kind: "emoji", ...$e.errToObj(i) });
  }
  uuid(i) {
    return this._addCheck({ kind: "uuid", ...$e.errToObj(i) });
  }
  nanoid(i) {
    return this._addCheck({ kind: "nanoid", ...$e.errToObj(i) });
  }
  cuid(i) {
    return this._addCheck({ kind: "cuid", ...$e.errToObj(i) });
  }
  cuid2(i) {
    return this._addCheck({ kind: "cuid2", ...$e.errToObj(i) });
  }
  ulid(i) {
    return this._addCheck({ kind: "ulid", ...$e.errToObj(i) });
  }
  base64(i) {
    return this._addCheck({ kind: "base64", ...$e.errToObj(i) });
  }
  base64url(i) {
    return this._addCheck({
      kind: "base64url",
      ...$e.errToObj(i)
    });
  }
  jwt(i) {
    return this._addCheck({ kind: "jwt", ...$e.errToObj(i) });
  }
  ip(i) {
    return this._addCheck({ kind: "ip", ...$e.errToObj(i) });
  }
  cidr(i) {
    return this._addCheck({ kind: "cidr", ...$e.errToObj(i) });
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
      ...$e.errToObj(i?.message)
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
      ...$e.errToObj(i?.message)
    });
  }
  duration(i) {
    return this._addCheck({ kind: "duration", ...$e.errToObj(i) });
  }
  regex(i, r) {
    return this._addCheck({
      kind: "regex",
      regex: i,
      ...$e.errToObj(r)
    });
  }
  includes(i, r) {
    return this._addCheck({
      kind: "includes",
      value: i,
      position: r?.position,
      ...$e.errToObj(r?.message)
    });
  }
  startsWith(i, r) {
    return this._addCheck({
      kind: "startsWith",
      value: i,
      ...$e.errToObj(r)
    });
  }
  endsWith(i, r) {
    return this._addCheck({
      kind: "endsWith",
      value: i,
      ...$e.errToObj(r)
    });
  }
  min(i, r) {
    return this._addCheck({
      kind: "min",
      value: i,
      ...$e.errToObj(r)
    });
  }
  max(i, r) {
    return this._addCheck({
      kind: "max",
      value: i,
      ...$e.errToObj(r)
    });
  }
  length(i, r) {
    return this._addCheck({
      kind: "length",
      value: i,
      ...$e.errToObj(r)
    });
  }
  /**
   * Equivalent to \`.min(1)\`
   */
  nonempty(i) {
    return this.min(1, $e.errToObj(i));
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
    for (const r of this._def.checks)
      r.kind === "min" && (i === null || r.value > i) && (i = r.value);
    return i;
  }
  get maxLength() {
    let i = null;
    for (const r of this._def.checks)
      r.kind === "max" && (i === null || r.value < i) && (i = r.value);
    return i;
  }
}
Dr.create = (l) => new Dr({
  checks: [],
  typeName: ut.ZodString,
  coerce: l?.coerce ?? !1,
  ...bt(l)
});
function y_(l, i) {
  const r = (l.toString().split(".")[1] || "").length, u = (i.toString().split(".")[1] || "").length, d = r > u ? r : u, m = Number.parseInt(l.toFixed(d).replace(".", "")), y = Number.parseInt(i.toFixed(d).replace(".", ""));
  return m % y / 10 ** d;
}
class uu extends Rt {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
  }
  _parse(i) {
    if (this._def.coerce && (i.data = Number(i.data)), this._getType(i) !== Ge.number) {
      const m = this._getOrReturnCtx(i);
      return De(m, {
        code: ge.invalid_type,
        expected: Ge.number,
        received: m.parsedType
      }), st;
    }
    let u;
    const d = new _a();
    for (const m of this._def.checks)
      m.kind === "int" ? It.isInteger(i.data) || (u = this._getOrReturnCtx(i, u), De(u, {
        code: ge.invalid_type,
        expected: "integer",
        received: "float",
        message: m.message
      }), d.dirty()) : m.kind === "min" ? (m.inclusive ? i.data < m.value : i.data <= m.value) && (u = this._getOrReturnCtx(i, u), De(u, {
        code: ge.too_small,
        minimum: m.value,
        type: "number",
        inclusive: m.inclusive,
        exact: !1,
        message: m.message
      }), d.dirty()) : m.kind === "max" ? (m.inclusive ? i.data > m.value : i.data >= m.value) && (u = this._getOrReturnCtx(i, u), De(u, {
        code: ge.too_big,
        maximum: m.value,
        type: "number",
        inclusive: m.inclusive,
        exact: !1,
        message: m.message
      }), d.dirty()) : m.kind === "multipleOf" ? y_(i.data, m.value) !== 0 && (u = this._getOrReturnCtx(i, u), De(u, {
        code: ge.not_multiple_of,
        multipleOf: m.value,
        message: m.message
      }), d.dirty()) : m.kind === "finite" ? Number.isFinite(i.data) || (u = this._getOrReturnCtx(i, u), De(u, {
        code: ge.not_finite,
        message: m.message
      }), d.dirty()) : It.assertNever(m);
    return { status: d.value, value: i.data };
  }
  gte(i, r) {
    return this.setLimit("min", i, !0, $e.toString(r));
  }
  gt(i, r) {
    return this.setLimit("min", i, !1, $e.toString(r));
  }
  lte(i, r) {
    return this.setLimit("max", i, !0, $e.toString(r));
  }
  lt(i, r) {
    return this.setLimit("max", i, !1, $e.toString(r));
  }
  setLimit(i, r, u, d) {
    return new uu({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: i,
          value: r,
          inclusive: u,
          message: $e.toString(d)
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
      message: $e.toString(i)
    });
  }
  positive(i) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !1,
      message: $e.toString(i)
    });
  }
  negative(i) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !1,
      message: $e.toString(i)
    });
  }
  nonpositive(i) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !0,
      message: $e.toString(i)
    });
  }
  nonnegative(i) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !0,
      message: $e.toString(i)
    });
  }
  multipleOf(i, r) {
    return this._addCheck({
      kind: "multipleOf",
      value: i,
      message: $e.toString(r)
    });
  }
  finite(i) {
    return this._addCheck({
      kind: "finite",
      message: $e.toString(i)
    });
  }
  safe(i) {
    return this._addCheck({
      kind: "min",
      inclusive: !0,
      value: Number.MIN_SAFE_INTEGER,
      message: $e.toString(i)
    })._addCheck({
      kind: "max",
      inclusive: !0,
      value: Number.MAX_SAFE_INTEGER,
      message: $e.toString(i)
    });
  }
  get minValue() {
    let i = null;
    for (const r of this._def.checks)
      r.kind === "min" && (i === null || r.value > i) && (i = r.value);
    return i;
  }
  get maxValue() {
    let i = null;
    for (const r of this._def.checks)
      r.kind === "max" && (i === null || r.value < i) && (i = r.value);
    return i;
  }
  get isInt() {
    return !!this._def.checks.find((i) => i.kind === "int" || i.kind === "multipleOf" && It.isInteger(i.value));
  }
  get isFinite() {
    let i = null, r = null;
    for (const u of this._def.checks) {
      if (u.kind === "finite" || u.kind === "int" || u.kind === "multipleOf")
        return !0;
      u.kind === "min" ? (r === null || u.value > r) && (r = u.value) : u.kind === "max" && (i === null || u.value < i) && (i = u.value);
    }
    return Number.isFinite(r) && Number.isFinite(i);
  }
}
uu.create = (l) => new uu({
  checks: [],
  typeName: ut.ZodNumber,
  coerce: l?.coerce || !1,
  ...bt(l)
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
    if (this._getType(i) !== Ge.bigint)
      return this._getInvalidInput(i);
    let u;
    const d = new _a();
    for (const m of this._def.checks)
      m.kind === "min" ? (m.inclusive ? i.data < m.value : i.data <= m.value) && (u = this._getOrReturnCtx(i, u), De(u, {
        code: ge.too_small,
        type: "bigint",
        minimum: m.value,
        inclusive: m.inclusive,
        message: m.message
      }), d.dirty()) : m.kind === "max" ? (m.inclusive ? i.data > m.value : i.data >= m.value) && (u = this._getOrReturnCtx(i, u), De(u, {
        code: ge.too_big,
        type: "bigint",
        maximum: m.value,
        inclusive: m.inclusive,
        message: m.message
      }), d.dirty()) : m.kind === "multipleOf" ? i.data % m.value !== BigInt(0) && (u = this._getOrReturnCtx(i, u), De(u, {
        code: ge.not_multiple_of,
        multipleOf: m.value,
        message: m.message
      }), d.dirty()) : It.assertNever(m);
    return { status: d.value, value: i.data };
  }
  _getInvalidInput(i) {
    const r = this._getOrReturnCtx(i);
    return De(r, {
      code: ge.invalid_type,
      expected: Ge.bigint,
      received: r.parsedType
    }), st;
  }
  gte(i, r) {
    return this.setLimit("min", i, !0, $e.toString(r));
  }
  gt(i, r) {
    return this.setLimit("min", i, !1, $e.toString(r));
  }
  lte(i, r) {
    return this.setLimit("max", i, !0, $e.toString(r));
  }
  lt(i, r) {
    return this.setLimit("max", i, !1, $e.toString(r));
  }
  setLimit(i, r, u, d) {
    return new Mo({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: i,
          value: r,
          inclusive: u,
          message: $e.toString(d)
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
      message: $e.toString(i)
    });
  }
  negative(i) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !1,
      message: $e.toString(i)
    });
  }
  nonpositive(i) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !0,
      message: $e.toString(i)
    });
  }
  nonnegative(i) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !0,
      message: $e.toString(i)
    });
  }
  multipleOf(i, r) {
    return this._addCheck({
      kind: "multipleOf",
      value: i,
      message: $e.toString(r)
    });
  }
  get minValue() {
    let i = null;
    for (const r of this._def.checks)
      r.kind === "min" && (i === null || r.value > i) && (i = r.value);
    return i;
  }
  get maxValue() {
    let i = null;
    for (const r of this._def.checks)
      r.kind === "max" && (i === null || r.value < i) && (i = r.value);
    return i;
  }
}
Mo.create = (l) => new Mo({
  checks: [],
  typeName: ut.ZodBigInt,
  coerce: l?.coerce ?? !1,
  ...bt(l)
});
class Jh extends Rt {
  _parse(i) {
    if (this._def.coerce && (i.data = !!i.data), this._getType(i) !== Ge.boolean) {
      const u = this._getOrReturnCtx(i);
      return De(u, {
        code: ge.invalid_type,
        expected: Ge.boolean,
        received: u.parsedType
      }), st;
    }
    return vi(i.data);
  }
}
Jh.create = (l) => new Jh({
  typeName: ut.ZodBoolean,
  coerce: l?.coerce || !1,
  ...bt(l)
});
class tf extends Rt {
  _parse(i) {
    if (this._def.coerce && (i.data = new Date(i.data)), this._getType(i) !== Ge.date) {
      const m = this._getOrReturnCtx(i);
      return De(m, {
        code: ge.invalid_type,
        expected: Ge.date,
        received: m.parsedType
      }), st;
    }
    if (Number.isNaN(i.data.getTime())) {
      const m = this._getOrReturnCtx(i);
      return De(m, {
        code: ge.invalid_date
      }), st;
    }
    const u = new _a();
    let d;
    for (const m of this._def.checks)
      m.kind === "min" ? i.data.getTime() < m.value && (d = this._getOrReturnCtx(i, d), De(d, {
        code: ge.too_small,
        message: m.message,
        inclusive: !0,
        exact: !1,
        minimum: m.value,
        type: "date"
      }), u.dirty()) : m.kind === "max" ? i.data.getTime() > m.value && (d = this._getOrReturnCtx(i, d), De(d, {
        code: ge.too_big,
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
  min(i, r) {
    return this._addCheck({
      kind: "min",
      value: i.getTime(),
      message: $e.toString(r)
    });
  }
  max(i, r) {
    return this._addCheck({
      kind: "max",
      value: i.getTime(),
      message: $e.toString(r)
    });
  }
  get minDate() {
    let i = null;
    for (const r of this._def.checks)
      r.kind === "min" && (i === null || r.value > i) && (i = r.value);
    return i != null ? new Date(i) : null;
  }
  get maxDate() {
    let i = null;
    for (const r of this._def.checks)
      r.kind === "max" && (i === null || r.value < i) && (i = r.value);
    return i != null ? new Date(i) : null;
  }
}
tf.create = (l) => new tf({
  checks: [],
  coerce: l?.coerce || !1,
  typeName: ut.ZodDate,
  ...bt(l)
});
class qy extends Rt {
  _parse(i) {
    if (this._getType(i) !== Ge.symbol) {
      const u = this._getOrReturnCtx(i);
      return De(u, {
        code: ge.invalid_type,
        expected: Ge.symbol,
        received: u.parsedType
      }), st;
    }
    return vi(i.data);
  }
}
qy.create = (l) => new qy({
  typeName: ut.ZodSymbol,
  ...bt(l)
});
class Wh extends Rt {
  _parse(i) {
    if (this._getType(i) !== Ge.undefined) {
      const u = this._getOrReturnCtx(i);
      return De(u, {
        code: ge.invalid_type,
        expected: Ge.undefined,
        received: u.parsedType
      }), st;
    }
    return vi(i.data);
  }
}
Wh.create = (l) => new Wh({
  typeName: ut.ZodUndefined,
  ...bt(l)
});
class em extends Rt {
  _parse(i) {
    if (this._getType(i) !== Ge.null) {
      const u = this._getOrReturnCtx(i);
      return De(u, {
        code: ge.invalid_type,
        expected: Ge.null,
        received: u.parsedType
      }), st;
    }
    return vi(i.data);
  }
}
em.create = (l) => new em({
  typeName: ut.ZodNull,
  ...bt(l)
});
class Yy extends Rt {
  constructor() {
    super(...arguments), this._any = !0;
  }
  _parse(i) {
    return vi(i.data);
  }
}
Yy.create = (l) => new Yy({
  typeName: ut.ZodAny,
  ...bt(l)
});
class Vy extends Rt {
  constructor() {
    super(...arguments), this._unknown = !0;
  }
  _parse(i) {
    return vi(i.data);
  }
}
Vy.create = (l) => new Vy({
  typeName: ut.ZodUnknown,
  ...bt(l)
});
class xl extends Rt {
  _parse(i) {
    const r = this._getOrReturnCtx(i);
    return De(r, {
      code: ge.invalid_type,
      expected: Ge.never,
      received: r.parsedType
    }), st;
  }
}
xl.create = (l) => new xl({
  typeName: ut.ZodNever,
  ...bt(l)
});
class Ky extends Rt {
  _parse(i) {
    if (this._getType(i) !== Ge.undefined) {
      const u = this._getOrReturnCtx(i);
      return De(u, {
        code: ge.invalid_type,
        expected: Ge.void,
        received: u.parsedType
      }), st;
    }
    return vi(i.data);
  }
}
Ky.create = (l) => new Ky({
  typeName: ut.ZodVoid,
  ...bt(l)
});
class nr extends Rt {
  _parse(i) {
    const { ctx: r, status: u } = this._processInputParams(i), d = this._def;
    if (r.parsedType !== Ge.array)
      return De(r, {
        code: ge.invalid_type,
        expected: Ge.array,
        received: r.parsedType
      }), st;
    if (d.exactLength !== null) {
      const y = r.data.length > d.exactLength.value, b = r.data.length < d.exactLength.value;
      (y || b) && (De(r, {
        code: y ? ge.too_big : ge.too_small,
        minimum: b ? d.exactLength.value : void 0,
        maximum: y ? d.exactLength.value : void 0,
        type: "array",
        inclusive: !0,
        exact: !0,
        message: d.exactLength.message
      }), u.dirty());
    }
    if (d.minLength !== null && r.data.length < d.minLength.value && (De(r, {
      code: ge.too_small,
      minimum: d.minLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: d.minLength.message
    }), u.dirty()), d.maxLength !== null && r.data.length > d.maxLength.value && (De(r, {
      code: ge.too_big,
      maximum: d.maxLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: d.maxLength.message
    }), u.dirty()), r.common.async)
      return Promise.all([...r.data].map((y, b) => d.type._parseAsync(new ar(r, y, r.path, b)))).then((y) => _a.mergeArray(u, y));
    const m = [...r.data].map((y, b) => d.type._parseSync(new ar(r, y, r.path, b)));
    return _a.mergeArray(u, m);
  }
  get element() {
    return this._def.type;
  }
  min(i, r) {
    return new nr({
      ...this._def,
      minLength: { value: i, message: $e.toString(r) }
    });
  }
  max(i, r) {
    return new nr({
      ...this._def,
      maxLength: { value: i, message: $e.toString(r) }
    });
  }
  length(i, r) {
    return new nr({
      ...this._def,
      exactLength: { value: i, message: $e.toString(r) }
    });
  }
  nonempty(i) {
    return this.min(1, i);
  }
}
nr.create = (l, i) => new nr({
  type: l,
  minLength: null,
  maxLength: null,
  exactLength: null,
  typeName: ut.ZodArray,
  ...bt(i)
});
function au(l) {
  if (l instanceof Dn) {
    const i = {};
    for (const r in l.shape) {
      const u = l.shape[r];
      i[r] = zr.create(au(u));
    }
    return new Dn({
      ...l._def,
      shape: () => i
    });
  } else return l instanceof nr ? new nr({
    ...l._def,
    type: au(l.element)
  }) : l instanceof zr ? zr.create(au(l.unwrap())) : l instanceof ls ? ls.create(au(l.unwrap())) : l instanceof as ? as.create(l.items.map((i) => au(i))) : l;
}
class Dn extends Rt {
  constructor() {
    super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const i = this._def.shape(), r = It.objectKeys(i);
    return this._cached = { shape: i, keys: r }, this._cached;
  }
  _parse(i) {
    if (this._getType(i) !== Ge.object) {
      const M = this._getOrReturnCtx(i);
      return De(M, {
        code: ge.invalid_type,
        expected: Ge.object,
        received: M.parsedType
      }), st;
    }
    const { status: u, ctx: d } = this._processInputParams(i), { shape: m, keys: y } = this._getCached(), b = [];
    if (!(this._def.catchall instanceof xl && this._def.unknownKeys === "strip"))
      for (const M in d.data)
        y.includes(M) || b.push(M);
    const E = [];
    for (const M of y) {
      const R = m[M], _ = d.data[M];
      E.push({
        key: { status: "valid", value: M },
        value: R._parse(new ar(d, _, d.path, M)),
        alwaysSet: M in d.data
      });
    }
    if (this._def.catchall instanceof xl) {
      const M = this._def.unknownKeys;
      if (M === "passthrough")
        for (const R of b)
          E.push({
            key: { status: "valid", value: R },
            value: { status: "valid", value: d.data[R] }
          });
      else if (M === "strict")
        b.length > 0 && (De(d, {
          code: ge.unrecognized_keys,
          keys: b
        }), u.dirty());
      else if (M !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      const M = this._def.catchall;
      for (const R of b) {
        const _ = d.data[R];
        E.push({
          key: { status: "valid", value: R },
          value: M._parse(
            new ar(d, _, d.path, R)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: R in d.data
        });
      }
    }
    return d.common.async ? Promise.resolve().then(async () => {
      const M = [];
      for (const R of E) {
        const _ = await R.key, C = await R.value;
        M.push({
          key: _,
          value: C,
          alwaysSet: R.alwaysSet
        });
      }
      return M;
    }).then((M) => _a.mergeObjectSync(u, M)) : _a.mergeObjectSync(u, E);
  }
  get shape() {
    return this._def.shape();
  }
  strict(i) {
    return $e.errToObj, new Dn({
      ...this._def,
      unknownKeys: "strict",
      ...i !== void 0 ? {
        errorMap: (r, u) => {
          const d = this._def.errorMap?.(r, u).message ?? u.defaultError;
          return r.code === "unrecognized_keys" ? {
            message: $e.errToObj(i).message ?? d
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
  setKey(i, r) {
    return this.augment({ [i]: r });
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
    const r = {};
    for (const u of It.objectKeys(i))
      i[u] && this.shape[u] && (r[u] = this.shape[u]);
    return new Dn({
      ...this._def,
      shape: () => r
    });
  }
  omit(i) {
    const r = {};
    for (const u of It.objectKeys(this.shape))
      i[u] || (r[u] = this.shape[u]);
    return new Dn({
      ...this._def,
      shape: () => r
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return au(this);
  }
  partial(i) {
    const r = {};
    for (const u of It.objectKeys(this.shape)) {
      const d = this.shape[u];
      i && !i[u] ? r[u] = d : r[u] = d.optional();
    }
    return new Dn({
      ...this._def,
      shape: () => r
    });
  }
  required(i) {
    const r = {};
    for (const u of It.objectKeys(this.shape))
      if (i && !i[u])
        r[u] = this.shape[u];
      else {
        let m = this.shape[u];
        for (; m instanceof zr; )
          m = m._def.innerType;
        r[u] = m;
      }
    return new Dn({
      ...this._def,
      shape: () => r
    });
  }
  keyof() {
    return zg(It.objectKeys(this.shape));
  }
}
Dn.create = (l, i) => new Dn({
  shape: () => l,
  unknownKeys: "strip",
  catchall: xl.create(),
  typeName: ut.ZodObject,
  ...bt(i)
});
Dn.strictCreate = (l, i) => new Dn({
  shape: () => l,
  unknownKeys: "strict",
  catchall: xl.create(),
  typeName: ut.ZodObject,
  ...bt(i)
});
Dn.lazycreate = (l, i) => new Dn({
  shape: l,
  unknownKeys: "strip",
  catchall: xl.create(),
  typeName: ut.ZodObject,
  ...bt(i)
});
class nf extends Rt {
  _parse(i) {
    const { ctx: r } = this._processInputParams(i), u = this._def.options;
    function d(m) {
      for (const b of m)
        if (b.result.status === "valid")
          return b.result;
      for (const b of m)
        if (b.result.status === "dirty")
          return r.common.issues.push(...b.ctx.common.issues), b.result;
      const y = m.map((b) => new Ir(b.ctx.common.issues));
      return De(r, {
        code: ge.invalid_union,
        unionErrors: y
      }), st;
    }
    if (r.common.async)
      return Promise.all(u.map(async (m) => {
        const y = {
          ...r,
          common: {
            ...r.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await m._parseAsync({
            data: r.data,
            path: r.path,
            parent: y
          }),
          ctx: y
        };
      })).then(d);
    {
      let m;
      const y = [];
      for (const E of u) {
        const M = {
          ...r,
          common: {
            ...r.common,
            issues: []
          },
          parent: null
        }, R = E._parseSync({
          data: r.data,
          path: r.path,
          parent: M
        });
        if (R.status === "valid")
          return R;
        R.status === "dirty" && !m && (m = { result: R, ctx: M }), M.common.issues.length && y.push(M.common.issues);
      }
      if (m)
        return r.common.issues.push(...m.ctx.common.issues), m.result;
      const b = y.map((E) => new Ir(E));
      return De(r, {
        code: ge.invalid_union,
        unionErrors: b
      }), st;
    }
  }
  get options() {
    return this._def.options;
  }
}
nf.create = (l, i) => new nf({
  options: l,
  typeName: ut.ZodUnion,
  ...bt(i)
});
const Cr = (l) => l instanceof nm ? Cr(l.schema) : l instanceof rs ? Cr(l.innerType()) : l instanceof lf ? [l.value] : l instanceof is ? l.options : l instanceof am ? It.objectValues(l.enum) : l instanceof uf ? Cr(l._def.innerType) : l instanceof Wh ? [void 0] : l instanceof em ? [null] : l instanceof zr ? [void 0, ...Cr(l.unwrap())] : l instanceof ls ? [null, ...Cr(l.unwrap())] : l instanceof Ig || l instanceof cf ? Cr(l.unwrap()) : l instanceof of ? Cr(l._def.innerType) : [];
class fm extends Rt {
  _parse(i) {
    const { ctx: r } = this._processInputParams(i);
    if (r.parsedType !== Ge.object)
      return De(r, {
        code: ge.invalid_type,
        expected: Ge.object,
        received: r.parsedType
      }), st;
    const u = this.discriminator, d = r.data[u], m = this.optionsMap.get(d);
    return m ? r.common.async ? m._parseAsync({
      data: r.data,
      path: r.path,
      parent: r
    }) : m._parseSync({
      data: r.data,
      path: r.path,
      parent: r
    }) : (De(r, {
      code: ge.invalid_union_discriminator,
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
  static create(i, r, u) {
    const d = /* @__PURE__ */ new Map();
    for (const m of r) {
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
      options: r,
      optionsMap: d,
      ...bt(u)
    });
  }
}
function tm(l, i) {
  const r = _l(l), u = _l(i);
  if (l === i)
    return { valid: !0, data: l };
  if (r === Ge.object && u === Ge.object) {
    const d = It.objectKeys(i), m = It.objectKeys(l).filter((b) => d.indexOf(b) !== -1), y = { ...l, ...i };
    for (const b of m) {
      const E = tm(l[b], i[b]);
      if (!E.valid)
        return { valid: !1 };
      y[b] = E.data;
    }
    return { valid: !0, data: y };
  } else if (r === Ge.array && u === Ge.array) {
    if (l.length !== i.length)
      return { valid: !1 };
    const d = [];
    for (let m = 0; m < l.length; m++) {
      const y = l[m], b = i[m], E = tm(y, b);
      if (!E.valid)
        return { valid: !1 };
      d.push(E.data);
    }
    return { valid: !0, data: d };
  } else return r === Ge.date && u === Ge.date && +l == +i ? { valid: !0, data: l } : { valid: !1 };
}
class af extends Rt {
  _parse(i) {
    const { status: r, ctx: u } = this._processInputParams(i), d = (m, y) => {
      if (Uy(m) || Uy(y))
        return st;
      const b = tm(m.value, y.value);
      return b.valid ? ((Ly(m) || Ly(y)) && r.dirty(), { status: r.value, value: b.data }) : (De(u, {
        code: ge.invalid_intersection_types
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
af.create = (l, i, r) => new af({
  left: l,
  right: i,
  typeName: ut.ZodIntersection,
  ...bt(r)
});
class as extends Rt {
  _parse(i) {
    const { status: r, ctx: u } = this._processInputParams(i);
    if (u.parsedType !== Ge.array)
      return De(u, {
        code: ge.invalid_type,
        expected: Ge.array,
        received: u.parsedType
      }), st;
    if (u.data.length < this._def.items.length)
      return De(u, {
        code: ge.too_small,
        minimum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: "array"
      }), st;
    !this._def.rest && u.data.length > this._def.items.length && (De(u, {
      code: ge.too_big,
      maximum: this._def.items.length,
      inclusive: !0,
      exact: !1,
      type: "array"
    }), r.dirty());
    const m = [...u.data].map((y, b) => {
      const E = this._def.items[b] || this._def.rest;
      return E ? E._parse(new ar(u, y, u.path, b)) : null;
    }).filter((y) => !!y);
    return u.common.async ? Promise.all(m).then((y) => _a.mergeArray(r, y)) : _a.mergeArray(r, m);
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
as.create = (l, i) => {
  if (!Array.isArray(l))
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new as({
    items: l,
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
    const { status: r, ctx: u } = this._processInputParams(i);
    if (u.parsedType !== Ge.object)
      return De(u, {
        code: ge.invalid_type,
        expected: Ge.object,
        received: u.parsedType
      }), st;
    const d = [], m = this._def.keyType, y = this._def.valueType;
    for (const b in u.data)
      d.push({
        key: m._parse(new ar(u, b, u.path, b)),
        value: y._parse(new ar(u, u.data[b], u.path, b)),
        alwaysSet: b in u.data
      });
    return u.common.async ? _a.mergeObjectAsync(r, d) : _a.mergeObjectSync(r, d);
  }
  get element() {
    return this._def.valueType;
  }
  static create(i, r, u) {
    return r instanceof Rt ? new rf({
      keyType: i,
      valueType: r,
      typeName: ut.ZodRecord,
      ...bt(u)
    }) : new rf({
      keyType: Dr.create(),
      valueType: i,
      typeName: ut.ZodRecord,
      ...bt(r)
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
    const { status: r, ctx: u } = this._processInputParams(i);
    if (u.parsedType !== Ge.map)
      return De(u, {
        code: ge.invalid_type,
        expected: Ge.map,
        received: u.parsedType
      }), st;
    const d = this._def.keyType, m = this._def.valueType, y = [...u.data.entries()].map(([b, E], M) => ({
      key: d._parse(new ar(u, b, u.path, [M, "key"])),
      value: m._parse(new ar(u, E, u.path, [M, "value"]))
    }));
    if (u.common.async) {
      const b = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const E of y) {
          const M = await E.key, R = await E.value;
          if (M.status === "aborted" || R.status === "aborted")
            return st;
          (M.status === "dirty" || R.status === "dirty") && r.dirty(), b.set(M.value, R.value);
        }
        return { status: r.value, value: b };
      });
    } else {
      const b = /* @__PURE__ */ new Map();
      for (const E of y) {
        const M = E.key, R = E.value;
        if (M.status === "aborted" || R.status === "aborted")
          return st;
        (M.status === "dirty" || R.status === "dirty") && r.dirty(), b.set(M.value, R.value);
      }
      return { status: r.value, value: b };
    }
  }
}
Gy.create = (l, i, r) => new Gy({
  valueType: i,
  keyType: l,
  typeName: ut.ZodMap,
  ...bt(r)
});
class ko extends Rt {
  _parse(i) {
    const { status: r, ctx: u } = this._processInputParams(i);
    if (u.parsedType !== Ge.set)
      return De(u, {
        code: ge.invalid_type,
        expected: Ge.set,
        received: u.parsedType
      }), st;
    const d = this._def;
    d.minSize !== null && u.data.size < d.minSize.value && (De(u, {
      code: ge.too_small,
      minimum: d.minSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: d.minSize.message
    }), r.dirty()), d.maxSize !== null && u.data.size > d.maxSize.value && (De(u, {
      code: ge.too_big,
      maximum: d.maxSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: d.maxSize.message
    }), r.dirty());
    const m = this._def.valueType;
    function y(E) {
      const M = /* @__PURE__ */ new Set();
      for (const R of E) {
        if (R.status === "aborted")
          return st;
        R.status === "dirty" && r.dirty(), M.add(R.value);
      }
      return { status: r.value, value: M };
    }
    const b = [...u.data.values()].map((E, M) => m._parse(new ar(u, E, u.path, M)));
    return u.common.async ? Promise.all(b).then((E) => y(E)) : y(b);
  }
  min(i, r) {
    return new ko({
      ...this._def,
      minSize: { value: i, message: $e.toString(r) }
    });
  }
  max(i, r) {
    return new ko({
      ...this._def,
      maxSize: { value: i, message: $e.toString(r) }
    });
  }
  size(i, r) {
    return this.min(i, r).max(i, r);
  }
  nonempty(i) {
    return this.min(1, i);
  }
}
ko.create = (l, i) => new ko({
  valueType: l,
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
    const { ctx: r } = this._processInputParams(i);
    return this._def.getter()._parse({ data: r.data, path: r.path, parent: r });
  }
}
nm.create = (l, i) => new nm({
  getter: l,
  typeName: ut.ZodLazy,
  ...bt(i)
});
class lf extends Rt {
  _parse(i) {
    if (i.data !== this._def.value) {
      const r = this._getOrReturnCtx(i);
      return De(r, {
        received: r.data,
        code: ge.invalid_literal,
        expected: this._def.value
      }), st;
    }
    return { status: "valid", value: i.data };
  }
  get value() {
    return this._def.value;
  }
}
lf.create = (l, i) => new lf({
  value: l,
  typeName: ut.ZodLiteral,
  ...bt(i)
});
function zg(l, i) {
  return new is({
    values: l,
    typeName: ut.ZodEnum,
    ...bt(i)
  });
}
class is extends Rt {
  _parse(i) {
    if (typeof i.data != "string") {
      const r = this._getOrReturnCtx(i), u = this._def.values;
      return De(r, {
        expected: It.joinValues(u),
        received: r.parsedType,
        code: ge.invalid_type
      }), st;
    }
    if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(i.data)) {
      const r = this._getOrReturnCtx(i), u = this._def.values;
      return De(r, {
        received: r.data,
        code: ge.invalid_enum_value,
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
    for (const r of this._def.values)
      i[r] = r;
    return i;
  }
  get Values() {
    const i = {};
    for (const r of this._def.values)
      i[r] = r;
    return i;
  }
  get Enum() {
    const i = {};
    for (const r of this._def.values)
      i[r] = r;
    return i;
  }
  extract(i, r = this._def) {
    return is.create(i, {
      ...this._def,
      ...r
    });
  }
  exclude(i, r = this._def) {
    return is.create(this.options.filter((u) => !i.includes(u)), {
      ...this._def,
      ...r
    });
  }
}
is.create = zg;
class am extends Rt {
  _parse(i) {
    const r = It.getValidEnumValues(this._def.values), u = this._getOrReturnCtx(i);
    if (u.parsedType !== Ge.string && u.parsedType !== Ge.number) {
      const d = It.objectValues(r);
      return De(u, {
        expected: It.joinValues(d),
        received: u.parsedType,
        code: ge.invalid_type
      }), st;
    }
    if (this._cache || (this._cache = new Set(It.getValidEnumValues(this._def.values))), !this._cache.has(i.data)) {
      const d = It.objectValues(r);
      return De(u, {
        received: u.data,
        code: ge.invalid_enum_value,
        options: d
      }), st;
    }
    return vi(i.data);
  }
  get enum() {
    return this._def.values;
  }
}
am.create = (l, i) => new am({
  values: l,
  typeName: ut.ZodNativeEnum,
  ...bt(i)
});
class sf extends Rt {
  unwrap() {
    return this._def.type;
  }
  _parse(i) {
    const { ctx: r } = this._processInputParams(i);
    if (r.parsedType !== Ge.promise && r.common.async === !1)
      return De(r, {
        code: ge.invalid_type,
        expected: Ge.promise,
        received: r.parsedType
      }), st;
    const u = r.parsedType === Ge.promise ? r.data : Promise.resolve(r.data);
    return vi(u.then((d) => this._def.type.parseAsync(d, {
      path: r.path,
      errorMap: r.common.contextualErrorMap
    })));
  }
}
sf.create = (l, i) => new sf({
  type: l,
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
    const { status: r, ctx: u } = this._processInputParams(i), d = this._def.effect || null, m = {
      addIssue: (y) => {
        De(u, y), y.fatal ? r.abort() : r.dirty();
      },
      get path() {
        return u.path;
      }
    };
    if (m.addIssue = m.addIssue.bind(m), d.type === "preprocess") {
      const y = d.transform(u.data, m);
      if (u.common.async)
        return Promise.resolve(y).then(async (b) => {
          if (r.value === "aborted")
            return st;
          const E = await this._def.schema._parseAsync({
            data: b,
            path: u.path,
            parent: u
          });
          return E.status === "aborted" ? st : E.status === "dirty" || r.value === "dirty" ? So(E.value) : E;
        });
      {
        if (r.value === "aborted")
          return st;
        const b = this._def.schema._parseSync({
          data: y,
          path: u.path,
          parent: u
        });
        return b.status === "aborted" ? st : b.status === "dirty" || r.value === "dirty" ? So(b.value) : b;
      }
    }
    if (d.type === "refinement") {
      const y = (b) => {
        const E = d.refinement(b, m);
        if (u.common.async)
          return Promise.resolve(E);
        if (E instanceof Promise)
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        return b;
      };
      if (u.common.async === !1) {
        const b = this._def.schema._parseSync({
          data: u.data,
          path: u.path,
          parent: u
        });
        return b.status === "aborted" ? st : (b.status === "dirty" && r.dirty(), y(b.value), { status: r.value, value: b.value });
      } else
        return this._def.schema._parseAsync({ data: u.data, path: u.path, parent: u }).then((b) => b.status === "aborted" ? st : (b.status === "dirty" && r.dirty(), y(b.value).then(() => ({ status: r.value, value: b.value }))));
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
        return { status: r.value, value: b };
      } else
        return this._def.schema._parseAsync({ data: u.data, path: u.path, parent: u }).then((y) => su(y) ? Promise.resolve(d.transform(y.value, m)).then((b) => ({
          status: r.value,
          value: b
        })) : st);
    It.assertNever(d);
  }
}
rs.create = (l, i, r) => new rs({
  schema: l,
  typeName: ut.ZodEffects,
  effect: i,
  ...bt(r)
});
rs.createWithPreprocess = (l, i, r) => new rs({
  schema: i,
  effect: { type: "preprocess", transform: l },
  typeName: ut.ZodEffects,
  ...bt(r)
});
class zr extends Rt {
  _parse(i) {
    return this._getType(i) === Ge.undefined ? vi(void 0) : this._def.innerType._parse(i);
  }
  unwrap() {
    return this._def.innerType;
  }
}
zr.create = (l, i) => new zr({
  innerType: l,
  typeName: ut.ZodOptional,
  ...bt(i)
});
class ls extends Rt {
  _parse(i) {
    return this._getType(i) === Ge.null ? vi(null) : this._def.innerType._parse(i);
  }
  unwrap() {
    return this._def.innerType;
  }
}
ls.create = (l, i) => new ls({
  innerType: l,
  typeName: ut.ZodNullable,
  ...bt(i)
});
class uf extends Rt {
  _parse(i) {
    const { ctx: r } = this._processInputParams(i);
    let u = r.data;
    return r.parsedType === Ge.undefined && (u = this._def.defaultValue()), this._def.innerType._parse({
      data: u,
      path: r.path,
      parent: r
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
}
uf.create = (l, i) => new uf({
  innerType: l,
  typeName: ut.ZodDefault,
  defaultValue: typeof i.default == "function" ? i.default : () => i.default,
  ...bt(i)
});
class of extends Rt {
  _parse(i) {
    const { ctx: r } = this._processInputParams(i), u = {
      ...r,
      common: {
        ...r.common,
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
of.create = (l, i) => new of({
  innerType: l,
  typeName: ut.ZodCatch,
  catchValue: typeof i.catch == "function" ? i.catch : () => i.catch,
  ...bt(i)
});
class Xy extends Rt {
  _parse(i) {
    if (this._getType(i) !== Ge.nan) {
      const u = this._getOrReturnCtx(i);
      return De(u, {
        code: ge.invalid_type,
        expected: Ge.nan,
        received: u.parsedType
      }), st;
    }
    return { status: "valid", value: i.data };
  }
}
Xy.create = (l) => new Xy({
  typeName: ut.ZodNaN,
  ...bt(l)
});
class Ig extends Rt {
  _parse(i) {
    const { ctx: r } = this._processInputParams(i), u = r.data;
    return this._def.type._parse({
      data: u,
      path: r.path,
      parent: r
    });
  }
  unwrap() {
    return this._def.type;
  }
}
class dm extends Rt {
  _parse(i) {
    const { status: r, ctx: u } = this._processInputParams(i);
    if (u.common.async)
      return (async () => {
        const m = await this._def.in._parseAsync({
          data: u.data,
          path: u.path,
          parent: u
        });
        return m.status === "aborted" ? st : m.status === "dirty" ? (r.dirty(), So(m.value)) : this._def.out._parseAsync({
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
      return d.status === "aborted" ? st : d.status === "dirty" ? (r.dirty(), {
        status: "dirty",
        value: d.value
      }) : this._def.out._parseSync({
        data: d.value,
        path: u.path,
        parent: u
      });
    }
  }
  static create(i, r) {
    return new dm({
      in: i,
      out: r,
      typeName: ut.ZodPipeline
    });
  }
}
class cf extends Rt {
  _parse(i) {
    const r = this._def.innerType._parse(i), u = (d) => (su(d) && (d.value = Object.freeze(d.value)), d);
    return ef(r) ? r.then((d) => u(d)) : u(r);
  }
  unwrap() {
    return this._def.innerType;
  }
}
cf.create = (l, i) => new cf({
  innerType: l,
  typeName: ut.ZodReadonly,
  ...bt(i)
});
var ut;
(function(l) {
  l.ZodString = "ZodString", l.ZodNumber = "ZodNumber", l.ZodNaN = "ZodNaN", l.ZodBigInt = "ZodBigInt", l.ZodBoolean = "ZodBoolean", l.ZodDate = "ZodDate", l.ZodSymbol = "ZodSymbol", l.ZodUndefined = "ZodUndefined", l.ZodNull = "ZodNull", l.ZodAny = "ZodAny", l.ZodUnknown = "ZodUnknown", l.ZodNever = "ZodNever", l.ZodVoid = "ZodVoid", l.ZodArray = "ZodArray", l.ZodObject = "ZodObject", l.ZodUnion = "ZodUnion", l.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", l.ZodIntersection = "ZodIntersection", l.ZodTuple = "ZodTuple", l.ZodRecord = "ZodRecord", l.ZodMap = "ZodMap", l.ZodSet = "ZodSet", l.ZodFunction = "ZodFunction", l.ZodLazy = "ZodLazy", l.ZodLiteral = "ZodLiteral", l.ZodEnum = "ZodEnum", l.ZodEffects = "ZodEffects", l.ZodNativeEnum = "ZodNativeEnum", l.ZodOptional = "ZodOptional", l.ZodNullable = "ZodNullable", l.ZodDefault = "ZodDefault", l.ZodCatch = "ZodCatch", l.ZodPromise = "ZodPromise", l.ZodBranded = "ZodBranded", l.ZodPipeline = "ZodPipeline", l.ZodReadonly = "ZodReadonly";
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
}).refine((l) => l.endMs > l.startMs, {
  message: "TimeRange endMs must be strictly greater than startMs"
}), g_ = Ba({
  position: Bh,
  size: jg,
  scale: Bh.optional(),
  rotationDeg: pi().finite(),
  flipX: iu(),
  flipY: iu(),
  anchor: Bh
}), b_ = Ba({
  canvas: jg,
  frameRate: Ba({
    numerator: pi().int().positive(),
    denominator: pi().int().positive()
  }),
  language: Nr().min(1),
  titleSafeGuides: iu()
}), ja = Nr().min(1), ba = Ba({ id: ja }), Pc = ba.extend({ name: Nr() }), df = Ao(ja), __ = ff(["visual", "interactive", "audio"]), S_ = Pc.extend({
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
}), x_ = im("kind", [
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
]), Zy = ba.extend({ mode: ff(["sequence", "parallel"]), actionIds: df, wait: ff(["none", "all"]) }), T_ = Ba({
  schemaVersion: pi().int().positive(),
  id: Nr().min(1),
  revision: pi().int().nonnegative(),
  name: Nr().min(1).max(120),
  createdAt: Nr().min(1),
  updatedAt: Nr().min(1),
  settings: b_,
  sceneOrder: Ao(Nr()),
  scenes: Ia(S_),
  assets: Ia(ba),
  artworks: Ia(ba),
  poses: Ia(ba),
  animations: Ia(ba),
  objects: Ia(Pc.extend({ sceneId: ja, transform: g_, kind: ja })),
  tracks: Ia(Pc.extend({ sceneId: ja, kind: __, clipOrder: df })),
  clips: Ia(x_),
  activities: Ia(ba),
  actions: Ia(ba),
  rules: Ia(Pc.extend({ sceneId: ja, trigger: Ba({ kind: ja }), then: Ao(Zy), otherwise: Ao(Zy) })),
  variables: Ia(ba),
  lists: Ia(ba),
  timers: Ia(ba)
});
function A_(l) {
  const i = [], r = T_.safeParse(l);
  if (!r.success) {
    for (const d of r.error.issues)
      i.push({
        code: "SCHEMA_ENVELOPE_INVALID",
        severity: "error",
        message: d.message,
        fieldPath: d.path.join(".")
      });
    return i;
  }
  l.schemaVersion > To && i.push({
    code: "UNSUPPORTED_FUTURE_SCHEMA",
    severity: "error",
    message: \`Schema version \${l.schemaVersion} is newer than supported version \${To}\`
  });
  for (const d of l.sceneOrder) {
    const m = l.scenes[d];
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
      const b = l.tracks[y];
      if (!b) {
        i.push({
          code: "MISSING_TRACK",
          severity: "error",
          message: \`Track \${y} missing in scene "\${m.name}"\`,
          entityId: y
        });
        continue;
      }
      for (const E of b.clipOrder) {
        const M = l.clips[E];
        if (!M) {
          i.push({
            code: "MISSING_CLIP",
            severity: "error",
            message: \`Clip \${E} missing in track "\${b.name}"\`,
            entityId: E
          });
          continue;
        }
        M.kind !== b.kind && i.push({
          code: "TRACK_CLIP_KIND_MISMATCH",
          severity: "error",
          message: \`Clip \${E} (\${M.kind}) does not match track \${y} (\${b.kind})\`,
          entityId: E
        }), (!Number.isInteger(M.range.startMs) || !Number.isInteger(M.range.endMs) || M.range.endMs <= M.range.startMs) && i.push({
          code: "INVALID_CLIP_RANGE",
          severity: "error",
          message: \`Clip \${E} has invalid range [\${M.range.startMs}, \${M.range.endMs})\`,
          entityId: E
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
  return u(l.scenes, "Scene"), u(l.assets, "Asset"), u(l.artworks, "Artwork"), u(l.poses, "Pose"), u(l.animations, "Animation"), u(l.objects, "Object"), u(l.tracks, "Track"), u(l.clips, "Clip"), u(l.activities, "Activity"), u(l.actions, "Action"), u(l.rules, "Rule"), u(l.variables, "Variable"), u(l.lists, "List"), u(l.timers, "Timer"), i;
}
function E_(l) {
  if (!l || typeof l != "object")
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
  const i = structuredClone(l), r = typeof i.schemaVersion == "number" ? i.schemaVersion : 0;
  if (r > To)
    return {
      ok: !1,
      diagnostics: [
        {
          code: "UNSUPPORTED_FUTURE_SCHEMA",
          severity: "error",
          message: \`Project schemaVersion \${r} is newer than supported \${To}\`
        }
      ]
    };
  r < 1 && (i.schemaVersion = 1, i.scenes = i.scenes ?? {}, i.assets = i.assets ?? {}, i.artworks = i.artworks ?? {}, i.poses = i.poses ?? {}, i.animations = i.animations ?? {}, i.objects = i.objects ?? {}, i.tracks = i.tracks ?? {}, i.clips = i.clips ?? {}, i.activities = i.activities ?? {}, i.actions = i.actions ?? {}, i.rules = i.rules ?? {}, i.variables = i.variables ?? {}, i.lists = i.lists ?? {}, i.timers = i.timers ?? {});
  const u = A_(i);
  return u.some((m) => m.severity === "error") ? { ok: !1, diagnostics: u } : {
    ok: !0,
    document: i,
    migratedFrom: r !== To ? r : void 0,
    diagnostics: u
  };
}
var kt = cm();
const Fc = /* @__PURE__ */ Rg(kt);
function M_({ states: l, width: i, height: r, included: u }) {
  const d = kt.useId();
  let m;
  for (const K of u) {
    const fe = l[K];
    fe?.highlight?.style === "spotlight" && fe.visible && fe.inClipLifetime && fe.opacity > 0 && fe.highlight.priority > (m?.highlight?.priority ?? -1) && (m = fe);
  }
  if (!m?.highlight) return null;
  const { transform: y, highlight: b } = m, { x: E, y: M } = y.position, R = y.size.width, _ = y.size.height, C = E + R / 2, z = M + _ / 2, w = \`translate(\${m.offsetX} \${m.offsetY}) rotate(\${y.rotationDeg + m.offsetRotationDeg} \${C} \${z}) translate(\${C} \${z}) scale(\${m.squashX} \${m.squashY}) translate(\${-C} \${-z})\`;
  return /* @__PURE__ */ G.jsxs("g", { "data-highlight": "spotlight", pointerEvents: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ G.jsx("defs", { children: /* @__PURE__ */ G.jsxs("mask", { id: d, maskUnits: "userSpaceOnUse", x: 0, y: 0, width: i, height: r, children: [
      /* @__PURE__ */ G.jsx("rect", { width: i, height: r, fill: "white" }),
      /* @__PURE__ */ G.jsx(
        "rect",
        {
          x: E - b.width,
          y: M - b.width,
          width: R + 2 * b.width,
          height: _ + 2 * b.width,
          rx: b.width,
          transform: w,
          fill: "black"
        }
      )
    ] }) }),
    /* @__PURE__ */ G.jsx("rect", { width: i, height: r, fill: b.color, opacity: b.intensity, mask: "url(#" + d + ")" })
  ] });
}
function k_({ effect: l, transform: i }) {
  const r = kt.useId();
  if (l.style === "spotlight") return null;
  const { x: u, y: d } = i.position, { width: m, height: y } = i.size, b = Math.max(3, l.width), E = { x: u - b, y: d - b, width: m + 2 * b, height: y + 2 * b }, M = /* @__PURE__ */ G.jsx("rect", { ...E, rx: Math.min(b * 2, m / 4, y / 4) });
  return /* @__PURE__ */ G.jsx("g", { "data-highlight": l.style, pointerEvents: "none", "aria-hidden": "true", opacity: l.intensity, stroke: l.color, strokeWidth: l.width, fill: "none", children: l.style === "circle" ? /* @__PURE__ */ G.jsx("ellipse", { cx: u + m / 2, cy: d + y / 2, rx: m / 2 + b, ry: y / 2 + b }) : l.style === "underline" ? /* @__PURE__ */ G.jsx("path", { d: \`M \${u} \${d + y + b} h \${m}\`, strokeLinecap: "round" }) : l.style === "fill" ? /* @__PURE__ */ G.jsx("rect", { ...E, rx: b, stroke: "none", fill: l.color, fillOpacity: 0.38 }) : l.style === "glow" ? /* @__PURE__ */ G.jsxs(G.Fragment, { children: [
    /* @__PURE__ */ G.jsx("defs", { children: /* @__PURE__ */ G.jsx("filter", { id: r, x: "-60%", y: "-60%", width: "220%", height: "220%", children: /* @__PURE__ */ G.jsx("feGaussianBlur", { stdDeviation: b }) }) }),
    /* @__PURE__ */ G.jsx("g", { strokeWidth: l.width * 2, filter: "url(#" + r + ")", children: M }),
    M
  ] }) : l.style === "box" ? /* @__PURE__ */ G.jsx("rect", { ...E }) : M });
}
function O_({
  activity: l,
  run: i,
  region: r,
  submit: u
}) {
  const d = kt.useRef(null), [m, y] = kt.useState([]), { position: b, size: E } = r.transform, M = (C) => {
    const z = C.currentTarget.getScreenCTM();
    if (!z || !d.current) return;
    const w = new DOMPoint(C.clientX, C.clientY).matrixTransform(
      z.inverse()
    );
    d.current.push({
      x: Math.max(0, Math.min(E.width, w.x)),
      y: Math.max(0, Math.min(E.height, w.y)),
      timeMs: Math.round(C.timeStamp),
      pressure: C.pressure
    }), y([...d.current]);
  }, { color: R, width: _ } = l.config.brush;
  return /* @__PURE__ */ G.jsxs("g", { transform: \`translate(\${b.x} \${b.y})\`, children: [
    [...i.strokes.map((C) => C.points), m].map((C, z) => /* @__PURE__ */ G.jsx(
      "polyline",
      {
        points: C.map((w) => w.x + "," + w.y).join(" "),
        fill: "none",
        stroke: R,
        strokeWidth: _,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        pointerEvents: "none"
      },
      z
    )),
    /* @__PURE__ */ G.jsx(
      "rect",
      {
        width: E.width,
        height: E.height,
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
function w_(l, i) {
  const r = l.scenes[i];
  if (!r) return Qy;
  let u = 0, d = !1;
  const m = /* @__PURE__ */ new Map();
  for (const y of r.trackOrder) {
    const b = l.tracks[y];
    if (!(!b || !b.enabled))
      for (const E of b.clipOrder) {
        const M = l.clips[E];
        if (M) {
          if (d = !0, M.kind === "visual" && (m.set(M.objectId, M.range.startMs), M.indefinite)) {
            M.range.startMs > u && (u = M.range.startMs);
            continue;
          }
          M.range.endMs > u && (u = M.range.endMs);
        }
      }
  }
  for (const y of r.scheduledActionOrder) {
    const b = l.actions[y];
    if (!b || !b.enabled) continue;
    const E = b.name.startsWith("Property:") || b.name.startsWith("Effect:");
    if (b.schedule.kind === "sceneTime") {
      if (d = !0, !E) {
        const M = b.schedule.timing.kind === "range" ? b.schedule.timing.range.endMs : b.schedule.timing.atMs;
        M > u && (u = M);
      }
      for (const M of b.channelTracks)
        for (const R of M.keyframes)
          R.timeMs > u && (u = R.timeMs);
    } else if (b.schedule.kind === "objectTime") {
      const M = m.get(b.schedule.ownerObjectId) ?? 0;
      if (d = !0, !E) {
        const R = b.schedule.timing.kind === "range" ? b.schedule.timing.range.endMs : b.schedule.timing.atMs;
        M + R > u && (u = M + R);
      }
      for (const R of b.channelTracks)
        for (const _ of R.keyframes)
          M + _.timeMs > u && (u = M + _.timeMs);
    }
  }
  return r.duration.mode === "fixed" ? Math.max(33, Math.round(r.duration.endMs), u) : d && u > 0 ? u : Qy;
}
function hf(l, i) {
  const r = l.scenes[i];
  if (!r) return null;
  const u = w_(l, i), d = [], m = [], y = [], b = /* @__PURE__ */ new Set([0, u]), E = r.trackOrder.map((w) => l.tracks[w]).filter((w) => !!(w && w.kind === "visual" && w.enabled));
  let M = 0;
  for (let w = E.length - 1; w >= 0; w--) {
    const K = E[w];
    for (const fe of K.clipOrder) {
      const me = l.clips[fe];
      !me || me.kind !== "visual" || (d.push({
        objectId: me.objectId,
        clipId: me.id,
        trackId: K.id,
        range: { ...me.range },
        stackIndex: M++
      }), b.add(me.range.startMs), me.indefinite || b.add(me.range.endMs));
    }
  }
  let R = 0;
  for (const w of r.trackOrder) {
    const K = l.tracks[w];
    if (!(!K || !K.enabled)) {
      if (K.kind === "interactive")
        for (const fe of K.clipOrder) {
          const me = l.clips[fe];
          if (!me || me.kind !== "interactive") continue;
          const oe = l.activities[me.activityId];
          !oe || !oe.enabled || (y.push({
            clipId: me.id,
            trackId: K.id,
            activityId: oe.id,
            activity: oe,
            range: { ...me.range },
            orderIndex: R++
          }), b.add(me.range.startMs), b.add(me.range.endMs));
        }
      else if (K.kind === "audio")
        for (const fe of K.clipOrder) {
          const me = l.clips[fe];
          !me || me.kind !== "audio" || (m.push({ clipId: me.id, trackId: K.id, clip: me, track: K }), b.add(me.range.startMs), b.add(me.range.endMs));
        }
    }
  }
  const _ = [];
  for (const w of r.scheduledActionOrder) {
    const K = l.actions[w];
    !K || !K.enabled || _.push(K);
  }
  const C = Object.values(l.rules).filter((w) => !!(w && w.sceneId === i && w.enabled)).sort((w, K) => K.priority !== w.priority ? K.priority - w.priority : w.id.localeCompare(K.id)), z = Array.from(b).filter((w) => w >= 0 && w <= u).sort((w, K) => w - K);
  return {
    id: i,
    durationMs: u,
    visualItems: d,
    audioItems: m,
    interactiveItems: y,
    scheduledActions: _,
    rules: C,
    boundaries: z
  };
}
function C_(l) {
  const i = {};
  for (const r of l.sceneOrder) {
    const u = hf(l, r);
    u && (i[r] = u);
  }
  return {
    projectId: l.id,
    revision: l.revision,
    sceneOrder: [...l.sceneOrder],
    scenes: i
  };
}
function Uh(l, i) {
  return Object.values(l.clips).find((r) => r?.kind === "visual" && r.objectId === i);
}
async function R_(l) {
  return typeof l.arrayBuffer == "function" ? l.arrayBuffer() : new Promise((i, r) => {
    const u = new FileReader();
    u.onload = () => i(u.result), u.onerror = () => r(u.error ?? new Error("Failed to read audio blob")), u.readAsArrayBuffer(l);
  });
}
class N_ {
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
    let r = 0, u = 0;
    for (let m = 0; m < i.length; m++) {
      const y = Math.abs(i[m]);
      y > r && (r = y), u += y * y;
    }
    const d = Math.sqrt(u / Math.max(1, i.length));
    return { peak: r, rms: d, hasSignal: r > 1e-5 };
  }
  async playDiagnosticTone(i = 250, r = 440, u = 0.12) {
    const d = await this.unlock(), m = this.ctx;
    if (!m || !this.masterGain || d !== "running")
      return { state: d, started: !1 };
    const y = m.createOscillator(), b = m.createGain();
    return y.type = "sine", y.frequency.setValueAtTime(r, m.currentTime), b.gain.setValueAtTime(Math.max(0, Math.min(1, u)), m.currentTime), y.connect(b), b.connect(this.masterGain), y.start(m.currentTime), y.stop(m.currentTime + Math.max(0.05, i / 1e3)), y.onended = () => {
      y.disconnect(), b.disconnect();
    }, { state: d, started: !0 };
  }
  async decodeAndVerifyBlob(i, r) {
    const u = this.decodedCache.get(i), d = this.diagnosticsCache.get(i);
    if (u && d)
      return { buffer: u, diagnostics: d };
    const m = this.ensureGraph();
    if (!m)
      throw new Error("Web Audio API is unavailable in this environment");
    if (!r || r.size === 0)
      throw new Error("Audio file is empty (0 bytes)");
    const y = await R_(r), b = await m.decodeAudioData(y);
    if (!b || b.length === 0 || b.duration <= 0)
      throw new Error("Decoded audio buffer is empty");
    let E = 0;
    for (let R = 0; R < b.numberOfChannels; R++) {
      const _ = b.getChannelData(R), C = Math.max(1, Math.floor(_.length / 8192));
      for (let z = 0; z < _.length; z += C) {
        const w = Math.abs(_[z]);
        w > E && (E = w);
      }
    }
    const M = {
      durationSec: b.duration,
      sampleRate: b.sampleRate,
      numberOfChannels: b.numberOfChannels,
      length: b.length,
      peakAmplitude: E,
      hasNonSilentSamples: E > 1e-5
    };
    return this.decodedCache.set(i, b), this.diagnosticsCache.set(i, M), { buffer: b, diagnostics: M };
  }
  async playBlob(i, r, u, d = 1, m = 0) {
    const y = typeof d == "number" ? { gainValue: d, offsetSec: m } : d, b = await this.unlock(), E = this.ctx;
    if (!E || !this.masterGain)
      return { ok: !1, error: "Web Audio API is unavailable" };
    if (b === "suspended")
      return { ok: !1, error: "AudioContext is suspended (user interaction required)" };
    this.stopChannel(i);
    let M, R;
    try {
      const w = await this.decodeAndVerifyBlob(r, u);
      M = w.buffer, R = w.diagnostics;
    } catch (w) {
      return { ok: !1, error: w instanceof Error ? w.message : String(w) };
    }
    const _ = E.createBufferSource();
    _.buffer = M, _.playbackRate.value = Math.max(0.25, Math.min(4, y.playbackRate ?? 1));
    const C = Math.max(0, Math.min(M.duration - 1e-3, y.offsetSec ?? 0));
    y.loop && (_.loop = !0, y.loopStartSec !== void 0 && (_.loopStart = Math.max(0, y.loopStartSec)), y.loopEndSec !== void 0 && y.loopEndSec > (y.loopStartSec ?? 0) && (_.loopEnd = Math.min(M.duration, y.loopEndSec)));
    const z = E.createGain();
    return z.gain.setValueAtTime(
      Math.max(0, Math.min(2, y.gainValue ?? 1)),
      E.currentTime
    ), _.connect(z), z.connect(this.masterGain), !y.loop && y.durationSec !== void 0 && y.durationSec > 0 ? _.start(0, C, y.durationSec) : _.start(0, C), this.activeSources.set(i, {
      source: _,
      gain: z,
      startedAt: E.currentTime
    }), _.onended = () => {
      this.activeSources.get(i)?.source === _ && (_.disconnect(), z.disconnect(), this.activeSources.delete(i));
    }, { ok: !0, diagnostics: R };
  }
  hasChannel(i) {
    return this.activeSources.has(i);
  }
  updateChannelGain(i, r) {
    const u = this.activeSources.get(i);
    !u || !this.ctx || u.gain.gain.setValueAtTime(
      Math.max(0, Math.min(2, r)),
      this.ctx.currentTime
    );
  }
  updateChannelRate(i, r) {
    const u = this.activeSources.get(i);
    u && (u.source.playbackRate.value = Math.max(0.25, Math.min(4, r)));
  }
  stopChannel(i) {
    const r = this.activeSources.get(i);
    if (r) {
      r.source.onended = null;
      try {
        r.source.stop();
      } catch {
      }
      r.source.disconnect(), r.gain.disconnect(), this.activeSources.delete(i);
    }
  }
  stopChannelsByPrefix(i) {
    for (const r of Array.from(this.activeSources.keys()))
      r.startsWith(i) && this.stopChannel(r);
  }
  stopAll() {
    for (const i of Array.from(this.activeSources.keys()))
      this.stopChannel(i);
  }
  dispose() {
    this.stopAll(), this.ctx && (this.ctx.close(), this.ctx = null, this.masterGain = null, this.analyser = null);
  }
}
const mi = new N_(), Bg = kt.createContext(null), Eo = /* @__PURE__ */ new Map(), Lh = /* @__PURE__ */ new Map();
async function D_(l, i) {
  const r = Eo.get(l);
  if (r) return r;
  if (!i) return "./assets/" + encodeURIComponent(l);
  const u = Lh.get(l);
  if (u) return u;
  const d = i.get(l).then((m) => {
    if (!m) return;
    const y = URL.createObjectURL(m);
    return Eo.set(l, y), y;
  }).catch(() => {
  }).finally(() => {
    Lh.delete(l);
  });
  return Lh.set(l, d), d;
}
function z_(l) {
  const i = kt.useContext(Bg), r = l ? Eo.get(l) : void 0, [u, d] = kt.useState(
    () => l && r ? { id: l, url: r } : void 0
  );
  if (kt.useEffect(() => {
    if (!l || !i) return;
    const m = Eo.get(l);
    if (m) {
      d({ id: l, url: m });
      return;
    }
    let y = !1;
    return D_(l, i).then((b) => {
      b && !y && d({ id: l, url: b });
    }), () => {
      y = !0;
    };
  }, [l, i]), !!l)
    return i ? Eo.get(l) ?? (u && u.id === l ? u.url : void 0) : "./assets/" + encodeURIComponent(l);
}
function I_(l, i, r, u) {
  const d = kt.useContext(Bg), m = kt.useRef(/* @__PURE__ */ new Map()), y = kt.useRef(r), b = kt.useRef(i);
  kt.useEffect(() => {
    const E = m.current;
    return () => {
      mi.stopChannelsByPrefix("timeline:"), E.clear();
    };
  }, []), kt.useEffect(() => {
    if (!l || !i || !d) return;
    const E = hf(l, i);
    if (E)
      for (const M of E.audioItems) {
        const R = l.assets[M.clip.assetId];
        R?.kind === "audio" && d.get(R.source.blobId).then((_) => {
          if (_)
            return mi.decodeAndVerifyBlob(R.source.blobId, _);
        }).catch(() => {
        });
      }
  }, [l, i, d]), kt.useEffect(() => {
    const E = m.current, M = b.current !== i;
    if (b.current = i, !u || !l || !i || !d || M) {
      E.size > 0 && (mi.stopChannelsByPrefix("timeline:"), E.clear()), y.current = r;
      return;
    }
    const R = hf(l, i);
    if (!R) {
      mi.stopChannelsByPrefix("timeline:"), E.clear(), y.current = r;
      return;
    }
    const _ = r - y.current, C = _ < -5 || _ > 300;
    y.current = r;
    const z = R.audioItems.some((K) => K.track.audio?.solo), w = /* @__PURE__ */ new Set();
    for (const K of R.audioItems) {
      const fe = l.assets[K.clip.assetId];
      if (!fe || fe.kind !== "audio") continue;
      const { range: me, settings: oe } = K.clip, J = r - me.startMs, xe = me.endMs - r, Ce = oe.sourceRange.endMs - oe.sourceRange.startMs, Ie = J * oe.playbackRate, Te = K.track.enabled && !K.track.audio?.muted && (!z || !!K.track.audio?.solo);
      if (!(J >= 0 && xe > 0 && Ce > 0 && (oe.loop || Ie < Ce) && !oe.muted && Te)) continue;
      w.add(K.clipId);
      const He = \`timeline:\${K.clipId}\`, he = Math.min(
        1,
        oe.fadeInMs > 0 ? Math.max(0, J / oe.fadeInMs) : 1,
        oe.fadeOutMs > 0 ? Math.max(0, xe / oe.fadeOutMs) : 1
      ), Ze = Math.max(0, Math.min(2, oe.volume * he)), ot = E.get(K.clipId);
      if (!(!ot || ot.blobId !== fe.source.blobId || ot.loop !== oe.loop || C || !ot.starting && !mi.hasChannel(He)) && ot) {
        Math.abs(ot.playbackRate - oe.playbackRate) > 1e-3 && (mi.updateChannelRate(He, oe.playbackRate), ot.playbackRate = oe.playbackRate), mi.updateChannelGain(He, Ze), ot.lastSceneTimeMs = r;
        continue;
      }
      const jt = oe.sourceRange.startMs + (oe.loop ? Ie % Ce : Ie), _t = Math.max(0, jt / 1e3), _e = Math.max(
        0.01,
        (oe.sourceRange.endMs - jt) / 1e3 / Math.max(0.25, oe.playbackRate)
      ), we = Math.max(0.01, xe / 1e3), L = oe.loop ? we : Math.min(we, _e), pe = {
        clipId: K.clipId,
        blobId: fe.source.blobId,
        playbackRate: oe.playbackRate,
        loop: oe.loop,
        lastSceneTimeMs: r,
        starting: !0
      };
      E.set(K.clipId, pe), d.get(fe.source.blobId).then((Ye) => {
        const nt = E.get(K.clipId);
        !Ye || !nt || nt !== pe || mi.playBlob(He, fe.source.blobId, Ye, {
          offsetSec: _t,
          durationSec: L,
          gainValue: Ze,
          playbackRate: oe.playbackRate,
          loop: oe.loop,
          loopStartSec: oe.sourceRange.startMs / 1e3,
          loopEndSec: oe.sourceRange.endMs / 1e3
        }).finally(() => {
          E.get(K.clipId) === pe && (pe.starting = !1);
        });
      });
    }
    for (const K of Array.from(E.keys()))
      w.has(K) || (mi.stopChannel(\`timeline:\${K}\`), E.delete(K));
  }, [l, i, r, u, d]);
}
const j_ = (l) => l.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Ug = (...l) => l.filter((i, r, u) => !!i && i.trim() !== "" && u.indexOf(i) === r).join(" ").trim();
var B_ = {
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
const U_ = kt.forwardRef(
  ({
    color: l = "currentColor",
    size: i = 24,
    strokeWidth: r = 2,
    absoluteStrokeWidth: u,
    className: d = "",
    children: m,
    iconNode: y,
    ...b
  }, E) => kt.createElement(
    "svg",
    {
      ref: E,
      ...B_,
      width: i,
      height: i,
      stroke: l,
      strokeWidth: u ? Number(r) * 24 / Number(i) : r,
      className: Ug("lucide", d),
      ...b
    },
    [
      ...y.map(([M, R]) => kt.createElement(M, R)),
      ...Array.isArray(m) ? m : [m]
    ]
  )
);
const Co = (l, i) => {
  const r = kt.forwardRef(
    ({ className: u, ...d }, m) => kt.createElement(U_, {
      ref: m,
      iconNode: i,
      className: Ug(\`lucide-\${j_(l)}\`, u),
      ...d
    })
  );
  return r.displayName = \`\${l}\`, r;
};
const L_ = [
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
], H_ = Co("Bug", L_);
const q_ = [
  ["path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", key: "131961" }],
  ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }]
], Y_ = Co("Mic", q_);
const V_ = [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
], K_ = Co("Pause", V_);
const G_ = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]], X_ = Co("Play", G_);
const Z_ = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], $y = Co("RotateCcw", Z_), Q_ = 12, $_ = 1e3;
function P_(l, i) {
  if (!l)
    return { ok: !1, code: "unavailable", message: \`Activity run not initialized for built-in key \${i}\` };
  switch (i) {
    case "attempts":
      return { ok: !0, value: l.attempts };
    case "correctCount":
      return { ok: !0, value: l.correctCount };
    case "incorrectCount":
      return { ok: !0, value: l.incorrectCount };
    case "completed":
      return { ok: !0, value: l.status === "completed" };
    case "lastAnswer":
      return l.lastAnswer !== void 0 ? { ok: !0, value: l.lastAnswer } : { ok: !1, code: "unavailable", message: "No answer recorded yet" };
    case "selectedCount":
      return l.kind === "tapClick" ? { ok: !0, value: l.selectedIds.length } : l.kind === "multipleChoice" ? { ok: !0, value: l.selectedOptionIds.length } : { ok: !0, value: 0 };
    case "count":
      return l.kind === "counting" ? { ok: !0, value: l.count } : l.kind === "tapClick" ? { ok: !0, value: l.tapHistory.length } : { ok: !0, value: 0 };
    case "progress":
      return l.kind === "drawingTracing" ? { ok: !0, value: Math.round(l.coverage * 100) } : { ok: !0, value: l.status === "completed" ? 100 : 0 };
    case "accuracy":
      return l.kind === "drawingTracing" ? { ok: !0, value: Math.round(l.accuracy * 100) } : { ok: !0, value: l.attempts > 0 ? Math.round(l.correctCount / l.attempts * 100) : 0 };
    case "elapsedMs":
      return { ok: !0, value: 0 };
  }
}
function wo(l, i, r) {
  switch (l.kind) {
    case "literal":
      return { ok: !0, value: l.value };
    case "variable": {
      const u = i.variables[l.variableId];
      return u ? { ok: !0, value: r.variables[l.variableId] ?? u.initial } : { ok: !1, code: "missing-reference", message: \`Variable \${l.variableId} missing\` };
    }
    case "list": {
      const u = i.lists[l.listId];
      if (!u) return { ok: !1, code: "missing-reference", message: \`List \${l.listId} missing\` };
      const d = r.lists[l.listId] ?? u.initial;
      return { ok: !0, value: l.read === "length" ? d.length : d };
    }
    case "timer": {
      const u = i.timers[l.timerId];
      if (!u) return { ok: !1, code: "missing-reference", message: \`Timer \${l.timerId} missing\` };
      const d = r.timers[l.timerId] ?? { running: !1, elapsedMs: 0 };
      if (l.read === "running") return { ok: !0, value: d.running };
      if (l.read === "elapsed") return { ok: !0, value: d.elapsedMs };
      const m = u.endMs ?? u.initialMs;
      return { ok: !0, value: Math.max(0, m - d.elapsedMs) };
    }
    case "builtIn":
      return P_(r.activities[l.activityId], l.key);
  }
}
function ru(l, i, r, u = 0) {
  if (u > Q_)
    return { ok: !1, code: "limit-exceeded", message: "Condition nesting exceeds limit" };
  switch (l.kind) {
    case "not": {
      const d = ru(l.child, i, r, u + 1);
      return d.ok ? { ok: !0, value: !d.value } : d;
    }
    case "all": {
      if (l.children.length === 0)
        return { ok: !1, code: "unsupported-operation", message: "Empty ALL condition group" };
      for (const d of l.children) {
        const m = ru(d, i, r, u + 1);
        if (!m.ok) return m;
        if (!m.value) return { ok: !0, value: !1 };
      }
      return { ok: !0, value: !0 };
    }
    case "any": {
      if (l.children.length === 0)
        return { ok: !1, code: "unsupported-operation", message: "Empty ANY condition group" };
      for (const d of l.children) {
        const m = ru(d, i, r, u + 1);
        if (!m.ok) return m;
        if (m.value) return { ok: !0, value: !0 };
      }
      return { ok: !0, value: !1 };
    }
    case "compare": {
      const d = wo(l.left, i, r);
      if (!d.ok) return d;
      const m = wo(l.right, i, r);
      if (!m.ok) return m;
      const y = d.value, b = m.value;
      if (l.op === "contains")
        return Array.isArray(y) ? { ok: !0, value: y.includes(b) } : typeof y == "string" && typeof b == "string" ? { ok: !0, value: y.includes(b) } : { ok: !1, code: "type-mismatch", message: "contains requires list or string" };
      if (typeof y != typeof b)
        return { ok: !1, code: "type-mismatch", message: \`Cannot compare \${typeof y} with \${typeof b}\` };
      switch (l.op) {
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
function F_(l, i, r) {
  switch (l.type) {
    case "modifyVariable": {
      const u = i.variables[l.variableId];
      if (!u) return { ok: !1, code: "missing-reference", message: \`Variable \${l.variableId} not found\` };
      const d = r.variables[l.variableId] ?? u.initial, m = wo(l.value, i, r);
      if (!m.ok) return m;
      const y = m.value;
      if (l.op === "set") {
        if (typeof y != typeof u.initial)
          return { ok: !1, code: "type-mismatch", message: "Operand type mismatch" };
        let M = y;
        if (u.valueType === "number" && typeof M == "number") {
          if (!Number.isFinite(M)) return { ok: !1, code: "invalid-number", message: "Non-finite number" };
          u.min !== void 0 && (M = Math.max(u.min, M)), u.max !== void 0 && (M = Math.min(u.max, M));
        }
        return r.variables[l.variableId] = M, {
          ok: !0,
          value: {
            changed: d !== M,
            dataId: l.variableId,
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
      if (l.op === "increase") b = d + y;
      else if (l.op === "decrease") b = d - y;
      else if (l.op === "multiply") b = d * y;
      else if (l.op === "divide") {
        if (y === 0) return { ok: !1, code: "division-by-zero", message: "Cannot divide by zero" };
        b = d / y;
      }
      if (!Number.isFinite(b) || Math.abs(b) > 1e12)
        return { ok: !1, code: "invalid-number", message: "Numeric overflow" };
      let E = b;
      return u.min !== void 0 && (E = Math.max(u.min, E)), u.max !== void 0 && (E = Math.min(u.max, E)), r.variables[l.variableId] = E, {
        ok: !0,
        value: {
          changed: d !== E,
          dataId: l.variableId,
          previous: d,
          next: E,
          numericDelta: E - d,
          reason: d === E ? "same-value" : void 0
        }
      };
    }
    case "resetVariable": {
      const u = i.variables[l.variableId];
      if (!u) return { ok: !1, code: "missing-reference", message: "Variable not found" };
      const d = r.variables[l.variableId] ?? u.initial;
      return r.variables[l.variableId] = u.initial, {
        ok: !0,
        value: {
          changed: d !== u.initial,
          dataId: l.variableId,
          previous: d,
          next: u.initial,
          reason: d === u.initial ? "same-value" : void 0
        }
      };
    }
    case "toggleVariable": {
      const u = i.variables[l.variableId];
      if (!u || u.valueType !== "boolean")
        return { ok: !1, code: "type-mismatch", message: "Toggle requires boolean variable" };
      const d = !!(r.variables[l.variableId] ?? u.initial), m = !d;
      return r.variables[l.variableId] = m, { ok: !0, value: { changed: !0, dataId: l.variableId, previous: d, next: m } };
    }
    case "modifyList": {
      const u = i.lists[l.listId];
      if (!u) return { ok: !1, code: "missing-reference", message: "List not found" };
      const d = [...r.lists[l.listId] ?? u.initial], m = [...d];
      if (l.op === "removeAt")
        return l.index < 0 || l.index >= d.length ? { ok: !1, code: "invalid-index", message: "List index out of bounds" } : (d.splice(l.index, 1), r.lists[l.listId] = d, { ok: !0, value: { changed: !0, dataId: l.listId, previous: m, next: d } });
      const y = wo(l.value, i, r);
      if (!y.ok) return y;
      const b = y.value;
      if (l.op === "append") {
        if (!u.allowDuplicates && d.includes(b))
          return { ok: !0, value: { changed: !1, dataId: l.listId, previous: m, next: d, reason: "duplicate-item" } };
        if (d.length >= $_)
          return { ok: !1, code: "limit-exceeded", message: "List item limit reached" };
        d.push(b);
      } else if (l.op === "removeValue") {
        const E = d.indexOf(b);
        if (E === -1)
          return { ok: !0, value: { changed: !1, dataId: l.listId, previous: m, next: d, reason: "missing-item" } };
        d.splice(E, 1);
      } else if (l.op === "insert") {
        if (l.index < 0 || l.index > d.length)
          return { ok: !1, code: "invalid-index", message: "Insert index out of bounds" };
        if (!u.allowDuplicates && d.includes(b))
          return { ok: !0, value: { changed: !1, dataId: l.listId, previous: m, next: d, reason: "duplicate-item" } };
        d.splice(l.index, 0, b);
      } else if (l.op === "replace") {
        if (l.index < 0 || l.index >= d.length)
          return { ok: !1, code: "invalid-index", message: "Replace index out of bounds" };
        d[l.index] = b;
      }
      return r.lists[l.listId] = d, { ok: !0, value: { changed: !0, dataId: l.listId, previous: m, next: d } };
    }
    case "clearList": {
      const u = i.lists[l.listId];
      if (!u) return { ok: !1, code: "missing-reference", message: "List not found" };
      const d = r.lists[l.listId] ?? u.initial;
      return r.lists[l.listId] = [], { ok: !0, value: { changed: d.length > 0, dataId: l.listId, previous: d, next: [] } };
    }
    case "resetList": {
      const u = i.lists[l.listId];
      if (!u) return { ok: !1, code: "missing-reference", message: "List not found" };
      const d = r.lists[l.listId] ?? u.initial;
      return r.lists[l.listId] = [...u.initial], { ok: !0, value: { changed: !0, dataId: l.listId, previous: d, next: [...u.initial] } };
    }
    case "timerControl": {
      if (!i.timers[l.timerId]) return { ok: !1, code: "missing-reference", message: "Timer not found" };
      const d = r.timers[l.timerId] ?? { running: !1, elapsedMs: 0 }, m = { ...d };
      return l.op === "start" || l.op === "resume" ? d.running = !0 : l.op === "pause" || l.op === "stop" ? d.running = !1 : l.op === "reset" && (d.running = !1, d.elapsedMs = 0), r.timers[l.timerId] = d, { ok: !0, value: { changed: !0, dataId: l.timerId, previous: m, next: { ...d } } };
    }
  }
}
function J_(l, i = "", r = "") {
  return l === void 0 ? \`\${i}—\${r}\` : Array.isArray(l) ? \`\${i}\${l.join(", ")}\${r}\` : \`\${i}\${String(l)}\${r}\`;
}
function Ja(l) {
  if (typeof crypto < "u" && typeof crypto.randomUUID == "function")
    return \`\${l}_\${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}\`;
  const i = Math.random().toString(36).slice(2, 10), r = Date.now().toString(36);
  return \`\${l}_\${r}\${i}\`;
}
function tr(l, i, r) {
  return Math.max(i, Math.min(r, l));
}
function Ne(l, i, r) {
  return l + (i - l) * r;
}
function rm(l) {
  let i = l + 1831565813 | 0;
  return i = Math.imul(i ^ i >>> 15, i | 1), i ^= i + Math.imul(i ^ i >>> 7, i | 61), ((i ^ i >>> 14) >>> 0) / 4294967296;
}
function Mt(l, i) {
  const r = tr(i, 0, 1);
  if (l.length === 0) return 0;
  if (r <= l[0][0]) return l[0][1];
  for (let u = 1; u < l.length; u++) {
    const [d, m] = l[u - 1], [y, b] = l[u];
    if (r <= y) {
      const E = (r - d) / Math.max(1e-4, y - d), M = E * E * (3 - 2 * E);
      return Ne(m, b, M);
    }
  }
  return l[l.length - 1][1];
}
function W_(l, i) {
  if (!l) return [];
  const r = l.split(\`
\`), u = [];
  for (let d = 0; d < r.length; d++) {
    const m = r[d] ?? "";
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
function e1(l, i, r) {
  const u = Array.from({ length: l }, (d, m) => m);
  if (i === "reverse") return u.reverse();
  if (i === "random")
    for (let d = u.length - 1; d > 0; d--) {
      const m = Math.floor(rm(r + d * 31) * (d + 1)), y = u[d];
      u[d] = u[m], u[m] = y;
    }
  return u;
}
function t1(l, i, r, u, d) {
  switch (u.channel) {
    case "position": {
      const m = u.distance;
      if (u.mode === "custom")
        (u.axis === "x" || u.axis === "both") && (l.transform.position.x = Ne(u.startX, u.endX, d)), (u.axis === "y" || u.axis === "both") && (l.transform.position.y = Ne(u.startY, u.endY, d));
      else {
        const y = u.direction === "left" ? -m : u.direction === "right" ? m : 0, b = u.direction === "top" ? -m : u.direction === "bottom" ? m : 0, E = u.mode === "in" ? 1 - d : d;
        l.offsetX += y * E, l.offsetY += b * E;
      }
      break;
    }
    case "scale": {
      if (u.mode === "custom") {
        const m = Ne(u.startX / 100, u.endX / 100, d), y = Ne(u.startY / 100, u.endY / 100, d), b = i.scale?.x ?? 1, E = i.scale?.y ?? 1;
        l.transform.scale = {
          x: u.axis === "y" ? b : m,
          y: u.axis === "x" ? E : y
        };
      } else {
        const m = u.amountPct / 100, y = u.mode === "in" ? Ne(m, 1, d) : Ne(1, m, d);
        l.squashX *= y, l.squashY *= y;
      }
      break;
    }
    case "rotation": {
      if (u.mode === "custom")
        l.transform.rotationDeg = Ne(u.startDeg, u.endDeg, d);
      else {
        const m = u.direction === "ccw" ? -1 : 1, y = u.mode === "in" ? Ne(-m * u.amountDeg, 0, d) : Ne(0, m * u.amountDeg, d);
        l.offsetRotationDeg += y;
      }
      break;
    }
    case "size": {
      if (u.mode === "custom")
        l.transform.size = {
          width: u.axis === "y" ? i.size.width : Math.max(16, Ne(u.startW, u.endW, d)),
          height: u.axis === "x" ? i.size.height : Math.max(16, Ne(u.startH, u.endH, d))
        };
      else {
        const m = Math.max(0, u.amountPx), y = Math.max(16, i.size.width - m), b = Math.max(16, i.size.height - m);
        l.transform.size = {
          width: u.mode === "in" ? Ne(y, i.size.width, d) : Ne(i.size.width, y, d),
          height: u.mode === "in" ? Ne(b, i.size.height, d) : Ne(i.size.height, b, d)
        };
      }
      break;
    }
    case "opacity": {
      if (u.mode === "custom")
        l.opacity = tr(Ne(u.startPct / 100, u.endPct / 100, d), 0, 1);
      else {
        const m = tr(u.amountPct / 100, 0, 1), y = u.mode === "in" ? Ne(m, 1, d) : Ne(1, m, d);
        l.opacity = tr(r * y, 0, 1);
      }
      break;
    }
  }
}
function n1(l, i, r) {
  const u = i.distance ?? 200, d = i.amount ?? 1, m = i.presetId.split(".").pop() ?? "";
  if (i.category === "enter") {
    switch (m) {
      case "burst":
        l.squashX *= Mt([[0, 0.35], [0.65, 1.15 * d], [1, 1]], r), l.squashY *= Mt([[0, 0.35], [0.65, 1.15 * d], [1, 1]], r), l.opacity *= Mt([[0, 0], [0.4, 1], [1, 1]], r);
        break;
      case "ignite":
        l.squashX *= Mt([[0, 0.85], [0.5, 1.08 * d], [1, 1]], r), l.squashY *= Mt([[0, 0.85], [0.5, 1.08 * d], [1, 1]], r), l.offsetRotationDeg += Math.sin(r * Math.PI * 3) * (1 - r) * 6 * d, l.opacity *= Mt([[0, 0], [0.45, 0.65], [1, 1]], r);
        break;
      case "sweep":
        l.offsetX += Ne(-u, 0, r), l.opacity *= r;
        break;
      case "slam":
        l.offsetY += Mt([[0, -u], [0.7, 0], [1, 0]], r), l.squashY *= Mt([[0, 1], [0.7, 0.85], [1, 1]], r), l.squashX *= Mt([[0, 1], [0.7, 1.1], [1, 1]], r);
        break;
      case "descend":
        l.offsetY += Ne(-u, 0, r), l.opacity *= r;
        break;
      case "magnify":
        l.squashX *= Ne(1.5 * d, 1, r), l.squashY *= Ne(1.5 * d, 1, r), l.opacity *= r;
        break;
      case "glide":
        l.offsetX += Ne(-u, 0, r), l.opacity *= r;
        break;
      case "drop":
        l.offsetY += Mt([[0, -u], [0.6, 0], [0.8, -0.12 * u], [1, 0]], r);
        break;
      case "reveal":
        l.squashX *= Ne(0.95, 1, r), l.squashY *= Ne(0.95, 1, r), l.opacity *= r;
        break;
      case "rise":
        l.offsetY += Ne(u, 0, r), l.opacity *= r;
        break;
      case "tip":
        l.offsetRotationDeg += Ne(-25 * d, 0, r), l.opacity *= r;
        break;
      case "feather":
        l.offsetX += Mt([[0, -0.2 * u], [0.5, 0.1 * u], [1, 0]], r), l.offsetY += Mt([[0, -0.5 * u], [0.5, -0.2 * u], [1, 0]], r), l.offsetRotationDeg += Mt([[0, -8], [0.5, 4], [1, 0]], r), l.opacity *= r;
        break;
    }
    return;
  }
  if (i.category === "cycle") {
    const y = Math.max(1, Math.round(i.repeatCount ?? 1)), b = r * y % 1 === 0 && r > 0 ? r >= 1 ? 1 : 0 : r * y % 1;
    switch (m) {
      case "crank":
        l.offsetRotationDeg += Mt([[0, 0], [0.35, 20 * d], [0.7, -10 * d], [1, 0]], b);
        break;
      case "press":
        l.squashX *= Mt([[0, 1], [0.5, 0.9], [1, 1]], b), l.squashY *= Mt([[0, 1], [0.5, 0.85], [1, 1]], b);
        break;
      case "pop":
        l.squashX *= Mt([[0, 1], [0.4, 1.2 * d], [0.75, 0.96], [1, 1]], b), l.squashY *= Mt([[0, 1], [0.4, 1.2 * d], [0.75, 0.96], [1, 1]], b);
        break;
      case "scoot":
        l.offsetX += Mt([[0, 0], [0.5, 0.25 * u], [1, 0]], b);
        break;
      case "spin":
        l.offsetRotationDeg += 360 * y * r;
        break;
      case "flip":
        l.squashX *= Mt([[0, 1], [0.5, -1], [1, 1]], b);
        break;
      case "tick":
        l.offsetRotationDeg += Mt([[0, 0], [0.25, 12 * d], [0.5, 0], [0.75, -12 * d], [1, 0]], b);
        break;
      case "creep":
        l.offsetX += Mt([[0, 0], [0.4, 0.15 * u], [0.7, 0.2 * u], [1, 0]], b);
        break;
      case "float":
        l.offsetY += Mt([[0, 0], [0.5, -0.25 * u], [1, 0]], b);
        break;
      case "orbit": {
        const E = 0.25 * u, M = b * Math.PI * 2;
        l.offsetX += Math.sin(M) * E, l.offsetY += (1 - Math.cos(M)) * E;
        break;
      }
      case "breathe": {
        const E = Mt([[0, 1], [0.5, 1.06 * d], [1, 1]], b);
        l.squashX *= E, l.squashY *= E, l.opacity *= Mt([[0, 1], [0.5, 0.85], [1, 1]], b);
        break;
      }
      case "pulse": {
        const E = Mt([[0, 1], [0.5, 1.12 * d], [1, 1]], b);
        l.squashX *= E, l.squashY *= E;
        break;
      }
    }
    return;
  }
  if (i.category === "exit")
    switch (m) {
      case "launch":
        l.offsetY += Ne(0, -u, r), l.squashX *= Ne(1, 0.8, r), l.squashY *= Ne(1, 0.8, r), l.opacity *= 1 - r;
        break;
      case "vanish":
        l.opacity *= 1 - r;
        break;
      case "flick":
        l.offsetRotationDeg += Mt([[0, 0], [0.35, -12], [1, 35]], r), l.offsetX += Ne(0, 0.5 * u, r), l.offsetY += Ne(0, -0.2 * u, r), l.opacity *= 1 - r;
        break;
      case "swipe":
        l.offsetX += Ne(0, u, r), l.opacity *= 1 - r;
        break;
      case "poof":
        l.squashX *= Ne(1, 1.3 * d, r), l.squashY *= Ne(1, 1.3 * d, r), l.opacity *= 1 - r;
        break;
      case "deflate":
        l.squashX *= Ne(1, 0.35, r), l.squashY *= Ne(1, 0.15, r), l.opacity *= 1 - r;
        break;
      case "fling":
        l.offsetX += Ne(0, u, r), l.offsetY += Ne(0, -0.5 * u, r), l.offsetRotationDeg += Ne(0, 90, r), l.opacity *= 1 - r;
        break;
      case "splat":
        l.squashX *= Ne(1, 1.25, r), l.squashY *= Ne(1, 0.15, r), l.opacity *= 1 - r;
        break;
      case "evaporate":
        l.offsetY += Ne(0, -0.3 * u, r), l.squashX *= Ne(1, 1.12, r), l.squashY *= Ne(1, 1.12, r), l.opacity *= 1 - r;
        break;
      case "recede":
        l.squashX *= Ne(1, 0.4, r), l.squashY *= Ne(1, 0.4, r), l.opacity *= 1 - r;
        break;
      case "sink":
        l.offsetY += Ne(0, u, r), l.opacity *= 1 - r;
        break;
      case "tumble":
        l.offsetX += Ne(0, 0.5 * u, r), l.offsetY += Ne(0, 0.5 * u, r), l.offsetRotationDeg += Ne(0, 180, r), l.opacity *= 1 - r;
        break;
    }
}
function a1(l, i, r, u) {
  const d = r.animateBy ?? "character", m = r.order ?? (r.category === "text-exit" ? "reverse" : "forward"), y = tr(r.stagger ?? 0.55, 0, 0.85), b = r.amount ?? 1, E = r.presetId.split(".").pop() ?? "", M = r.category === "text-exit", R = W_(l, d);
  if (R.length === 0) return [];
  const _ = e1(R.length, m, r.seed), C = Math.max(1, R.length - 1), z = Math.max(10, i);
  return R.map((w, K) => {
    const fe = _[K], me = R.length === 1 ? 0 : fe / C * y, oe = tr((u - me) / Math.max(0.01, 1 - y), 0, 1), J = M ? 1 - oe : oe, xe = rm(r.seed + K * 97);
    let Ce = 0, Ie = 0, Te = 0, ye = 1, He = J;
    switch (E) {
      case "typewriter":
      case "scritto":
        He = J >= 0.5 ? 1 : 0;
        break;
      case "magnify":
        ye = Ne(1.6 * b, 1, J);
        break;
      case "rise":
        Ie = Ne(0.7 * z * b, 0, J);
        break;
      case "glitch-rise":
        Ie = Ne(0.7 * z * b, 0, J), Ce = J < 0.85 ? (xe - 0.5) * 0.4 * z * (1 - J) : 0, He = J < 0.3 && xe > 0.5 ? 0.2 : J;
        break;
      case "arc":
        Ce = Math.sin(J * Math.PI) * 0.5 * z * (1 - J), Ie = Ne(0.8 * z, 0, J), Te = Ne(-18, 0, J);
        break;
      case "cartoon":
        ye = Mt([[0, 0.4], [0.65, 1.2], [1, 1]], J), Te = Ne(-12, 0, J), He = tr(J * 2, 0, 1);
        break;
      case "error":
        Ce = Math.sin(J * Math.PI * 4) * 0.25 * z * (1 - J), He = J;
        break;
      case "focus":
      case "soft-focus":
      case "random-focus":
        ye = Ne(0.9, 1, J);
        break;
      case "slide":
        Ce = Ne(-0.8 * z * b, 0, J);
        break;
      case "twist":
        Te = Ne(-65 * b, 0, J), ye = Ne(0.7, 1, J);
        break;
      case "spring":
        Ie = Mt([[0, 0.9 * z], [0.6, -0.15 * z], [0.85, 0.05 * z], [1, 0]], J);
        break;
      case "domino":
        Te = Ne(-80 * b, 0, J);
        break;
      case "domino-glide":
        Te = Ne(-80 * b, 0, J), Ce = Ne(-0.4 * z, 0, J);
        break;
      case "swoop":
        Ce = Ne(-1.2 * z, 0, J), Ie = Math.sin(J * Math.PI) * -0.5 * z;
        break;
      case "glitch":
        Ce = J < 0.9 ? (xe - 0.5) * 0.5 * z * (1 - J) : 0, Ie = J < 0.9 ? (rm(r.seed + K * 53) - 0.5) * 0.3 * z * (1 - J) : 0;
        break;
      case "rain":
      case "random-rain":
        Ie = Ne(-1.5 * z * b, 0, J);
        break;
      case "word-spin":
      case "spin":
        Te = Ne(E === "word-spin" ? 180 : 360, 0, J);
        break;
      case "pivot":
        Te = Ne(-45, 0, J);
        break;
      case "popcorn":
        ye = Mt([[0, 0.2], [0.65, 1.3], [1, 1]], J);
        break;
      case "vortex":
        Ce = Math.cos(J * Math.PI * 2) * 0.8 * z * (1 - J), Ie = Math.sin(J * Math.PI * 2) * 0.8 * z * (1 - J), Te = Ne(240, 0, J);
        break;
      case "moonwalk":
        Ce = Mt([[0, 0.8 * z], [0.7, -0.15 * z], [1, 0]], J);
        break;
      case "evaporate":
        Ie = Ne(0.5 * z, 0, J), ye = Ne(1.15, 1, J);
        break;
      case "snap-zoom":
        ye = Mt([[0, 2], [0.7, 0.9], [1, 1]], J);
        break;
      case "typequake":
        Ie = Math.sin(J * Math.PI * 3) * 0.25 * z * (1 - J), Te = Math.cos(J * Math.PI * 3) * 10 * (1 - J);
        break;
      case "grand-finale":
        ye = Mt([[0, 0.3], [0.6, 1.25], [1, 1]], J), Te = Ne((xe - 0.5) * 40, 0, J);
        break;
      case "spotlight":
        ye = Mt([[0, 0.85], [0.5, 1.15], [1, 1]], J);
        break;
      case "pulse-train":
        ye = Mt([[0, 1], [0.5, 1.25], [1, 1]], J), He = 1;
        break;
      case "aftershock":
        Ce = Math.sin(J * Math.PI * 4) * 0.3 * z * (1 - J), Ie = Math.cos(J * Math.PI * 3) * 0.2 * z * (1 - J);
        break;
      case "scootch":
        Ce = Mt([[0, -0.6 * z], [0.5, -0.2 * z], [1, 0]], J);
        break;
      case "fall":
        Ie = Mt([[0, -1 * z], [0.75, 0.1 * z], [1, 0]], J);
        break;
    }
    return {
      text: w.text,
      lineIndex: w.lineIndex,
      offsetX: Ce,
      offsetY: Ie,
      rotationDeg: Te,
      scale: ye,
      opacity: tr(He, 0, 1)
    };
  });
}
function i1(l, i, r, u, d, m, y, b, E = 24) {
  const M = u.kind === "preset" && u.category === "cycle" ? tr(d, 0, 1) : y(m, tr(d, 0, 1));
  if (u.kind === "basic") {
    t1(l, i, r, u, M);
    return;
  }
  if (u.category === "text-enter" || u.category === "text-exit") {
    b !== void 0 && (l.textUnits = a1(b, E, u, M));
    return;
  }
  n1(l, u, M);
}
const r1 = [
  { id: "easeIn", label: "Ease in", x1: 0.42, y1: 0, x2: 1, y2: 1 },
  { id: "easeOut", label: "Ease out", x1: 0, y1: 0, x2: 0.58, y2: 1 },
  { id: "easeInOut", label: "Ease in and out", x1: 0.42, y1: 0, x2: 0.58, y2: 1 },
  { id: "easeInBack", label: "Ease in back", x1: 0.36, y1: 0, x2: 0.66, y2: -0.56 },
  { id: "easeOutBack", label: "Ease out back", x1: 0.34, y1: 1.56, x2: 0.64, y2: 1 },
  { id: "easeInOutBack", label: "Ease in and out back", x1: 0.68, y1: -0.6, x2: 0.32, y2: 1.6 }
];
function Lg(l) {
  if (!l) return { kind: "linear" };
  if (typeof l != "string") return l;
  if (l === "hold") return { kind: "hold" };
  if (l === "linear") return { kind: "linear" };
  const i = r1.find((r) => r.id === l);
  return i ? {
    kind: "bezier",
    x1: i.x1,
    y1: i.y1,
    x2: i.x2,
    y2: i.y2,
    presetId: i.id
  } : { kind: "linear" };
}
function l1(l, i, r, u, d) {
  const m = Math.max(0, Math.min(1, d));
  if (m === 0) return 0;
  if (m === 1) return 1;
  if (l === i && r === u) return m;
  const y = Math.max(0, Math.min(1, l)), b = Math.max(0, Math.min(1, r)), E = (w) => {
    const K = 1 - w;
    return 3 * K * K * w * y + 3 * K * w * w * b + w * w * w;
  }, M = (w) => {
    const K = 1 - w;
    return 3 * K * K * y + 6 * K * w * (b - y) + 3 * w * w * (1 - b);
  }, R = (w) => {
    const K = 1 - w;
    return 3 * K * K * w * i + 3 * K * w * w * u + w * w * w;
  };
  let _ = m, C = 0, z = 1;
  for (let w = 0; w < 8; w++) {
    const fe = E(_) - m;
    if (Math.abs(fe) < 1e-6) return R(_);
    fe < 0 ? C = _ : z = _;
    const me = M(_);
    if (Math.abs(me) > 1e-5) {
      const oe = _ - fe / me;
      if (oe > C && oe < z) {
        _ = oe;
        continue;
      }
    }
    _ = 0.5 * (C + z);
  }
  for (let w = 0; w < 16; w++) {
    const fe = E(_) - m;
    if (Math.abs(fe) < 1e-6) break;
    fe < 0 ? C = _ : z = _, _ = 0.5 * (C + z);
  }
  return R(_);
}
function Py(l, i, r, u, d) {
  const m = Math.max(0.1, l), y = Math.max(1, i), b = Math.max(0, r), E = Number.isFinite(u) ? u : 0, M = Math.max(0, d);
  if (M === 0) return 0;
  const R = Math.sqrt(y / m), _ = b / (2 * Math.sqrt(y * m)), C = -1;
  let z = 0;
  if (_ < 1 - 1e-4) {
    const w = R * Math.sqrt(1 - _ * _), K = C, fe = (E + _ * R * C) / w;
    z = Math.exp(-_ * R * M) * (K * Math.cos(w * M) + fe * Math.sin(w * M));
  } else if (Math.abs(_ - 1) <= 1e-4) {
    const w = C, K = E + R * C;
    z = Math.exp(-R * M) * (w + K * M);
  } else {
    const w = Math.sqrt(_ * _ - 1), K = -R * (_ - w), fe = -R * (_ + w), me = (E - K * C) / (fe - K);
    z = (C - me) * Math.exp(K * M) + me * Math.exp(fe * M);
  }
  return 1 + z;
}
function s1(l, i, r) {
  const u = Math.max(0, Math.min(1, i));
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  const d = Math.max(1e-3, r), m = Py(l.mass, l.stiffness, l.damping, l.initialVelocity, u * d), y = Py(l.mass, l.stiffness, l.damping, l.initialVelocity, d), b = 3 * u * u - 2 * u * u * u, E = m + (1 - y) * b;
  return Number.isFinite(E) ? E : u;
}
function u1(l, i, r = 1) {
  const u = Math.max(0, Math.min(1, i)), d = Lg(l);
  switch (d.kind) {
    case "hold":
      return u >= 1 ? 1 : 0;
    case "linear":
      return u;
    case "bezier":
      return l1(d.x1, d.y1, d.x2, d.y2, u);
    case "spring":
      return s1(d, u, r);
  }
}
const o1 = {
  slow: 4,
  normal: 8,
  fast: 12
};
function lm(l, i) {
  const r = l.frames?.length ? l.frames : l.sequence.map((E, M) => ({ id: \`\${M}\`, poseId: E, weight: 1 }));
  if (r.length === 0) return;
  const u = r.reduce((E, M) => E + Math.max(0.1, M.weight), 0), d = o1[l.speed] ?? 8, m = Math.max(200, r.length * 1e3 / d), y = Math.max(0, i) % m / m * u;
  let b = 0;
  for (const E of r)
    if (b += Math.max(0.1, E.weight), y < b) return E.poseId;
  return r[r.length - 1].poseId;
}
const c1 = {
  slow: 1,
  normal: 2,
  fast: 3
}, f1 = {
  slow: 3,
  normal: 6,
  fast: 9
};
function ss(l, i, r) {
  return u1(l, i, r);
}
function zn(l, i, r) {
  return l + (i - l) * r;
}
function po(l, i) {
  const r = l.filter((d) => typeof d.value == "number" && Number.isFinite(d.value)).sort((d, m) => d.timeMs - m.timeMs), u = r[0];
  if (!(!u || i < u.timeMs)) {
    if (i === u.timeMs) return Number(u.value);
    for (let d = 1; d < r.length; d++) {
      const m = r[d - 1], y = r[d];
      if (i <= y.timeMs) {
        const b = Math.max(1e-3, (y.timeMs - m.timeMs) / 1e3), E = ss(
          m.easingToNext,
          (i - m.timeMs) / Math.max(1, y.timeMs - m.timeMs),
          b
        );
        return zn(Number(m.value), Number(y.value), E);
      }
    }
    return Number(r[r.length - 1].value);
  }
}
function Fy(l, i) {
  const r = l.filter((d) => typeof d.value == "string" && d.value.startsWith("{")).sort((d, m) => d.timeMs - m.timeMs), u = r[0];
  if (!(!u || i < u.timeMs))
    try {
      if (i === u.timeMs) return JSON.parse(String(u.value));
      for (let d = 1; d < r.length; d++) {
        const m = r[d - 1], y = r[d];
        if (i <= y.timeMs) {
          if (Lg(m.easingToNext).kind === "hold")
            return i >= y.timeMs ? JSON.parse(String(y.value)) : JSON.parse(String(m.value));
          const b = Math.max(1e-3, (y.timeMs - m.timeMs) / 1e3), E = ss(
            m.easingToNext,
            (i - m.timeMs) / Math.max(1, y.timeMs - m.timeMs),
            b
          ), M = JSON.parse(String(m.value)), R = JSON.parse(String(y.value));
          if (m.spatial?.outgoingSegmentMode === "cubic") {
            const _ = m.spatial.outgoing ?? { x: 0, y: 0 }, C = y.spatial?.incoming ?? { x: 0, y: 0 }, z = { x: M.x + _.x, y: M.y + _.y }, w = { x: R.x + C.x, y: R.y + C.y }, K = 1 - E;
            return {
              x: K ** 3 * M.x + 3 * K ** 2 * E * z.x + 3 * K * E ** 2 * w.x + E ** 3 * R.x,
              y: K ** 3 * M.y + 3 * K ** 2 * E * z.y + 3 * K * E ** 2 * w.y + E ** 3 * R.y
            };
          }
          return { x: zn(M.x, R.x, E), y: zn(M.y, R.y, E) };
        }
      }
      return JSON.parse(String(r[r.length - 1].value));
    } catch {
      return;
    }
}
function d1(l, i, r) {
  return !/^#[0-9a-f]{6}$/i.test(l) || !/^#[0-9a-f]{6}$/i.test(i) ? r >= 1 ? i : l : "#" + [1, 3, 5].map(
    (u) => Math.round(zn(parseInt(l.slice(u, u + 2), 16), parseInt(i.slice(u, u + 2), 16), r)).toString(16).padStart(2, "0")
  ).join("").toUpperCase();
}
function Jy(l, i) {
  const r = l.filter((d) => typeof d.value == "string" && d.value.startsWith("{")).sort((d, m) => d.timeMs - m.timeMs), u = r[0];
  if (!(!u || i < u.timeMs))
    try {
      if (i === u.timeMs)
        return JSON.parse(String(u.value));
      for (let d = 1; d < r.length; d++) {
        const m = r[d - 1], y = r[d];
        if (i <= y.timeMs) {
          const b = Math.max(1e-3, (y.timeMs - m.timeMs) / 1e3), E = ss(
            m.easingToNext,
            (i - m.timeMs) / Math.max(1, y.timeMs - m.timeMs),
            b
          ), M = JSON.parse(String(m.value)), R = JSON.parse(String(y.value));
          return {
            color: d1(M.color, R.color, E),
            opacity: Math.max(0, Math.min(1, zn(M.opacity, R.opacity, E))),
            width: M.width !== void 0 && R.width !== void 0 ? Math.max(0, zn(M.width, R.width, E)) : M.width ?? R.width
          };
        }
      }
      return JSON.parse(String(r[r.length - 1].value));
    } catch {
      return;
    }
}
function h1(l, i) {
  const r = l.filter((d) => typeof d.value == "number" && Number.isFinite(d.value)).sort((d, m) => d.timeMs - m.timeMs), u = r[0];
  if (u) {
    if (i <= u.timeMs) return Number(u.value);
    for (let d = 1; d < r.length; d++) {
      const m = r[d], y = r[d - 1];
      if (i <= m.timeMs) return zn(Number(y.value), Number(m.value), ss(y.easingToNext, (i - y.timeMs) / Math.max(1, m.timeMs - y.timeMs), Math.max(1e-3, (m.timeMs - y.timeMs) / 1e3)));
    }
    return Number(r[r.length - 1].value);
  }
}
function sm(l, i, r) {
  if (typeof l == "number" && typeof i == "number")
    return Number.isFinite(l) && Number.isFinite(i) ? zn(l, i, r) : r >= 1 ? i : l;
  if (Array.isArray(l) && Array.isArray(i))
    return l.map(
      (u, d) => d < i.length ? sm(u, i[d], r) : u
    );
  if (l && i && typeof l == "object" && typeof i == "object") {
    const u = {}, d = l, m = i;
    for (const y of Object.keys(d))
      u[y] = y in m ? sm(d[y], m[y], r) : d[y];
    return u;
  }
  return r >= 1 ? i : l;
}
function m1(l, i) {
  const r = l.filter((d) => typeof d.value == "string" && d.value.startsWith("{")).sort((d, m) => d.timeMs - m.timeMs), u = r[0];
  if (u)
    try {
      if (i <= u.timeMs) return JSON.parse(String(u.value));
      for (let d = 1; d < r.length; d++) {
        const m = r[d - 1], y = r[d];
        if (i <= y.timeMs) {
          const b = Math.max(1e-3, (y.timeMs - m.timeMs) / 1e3), E = ss(
            m.easingToNext,
            (i - m.timeMs) / Math.max(1, y.timeMs - m.timeMs),
            b
          ), M = JSON.parse(String(m.value)), R = JSON.parse(String(y.value));
          return sm(M, R, E);
        }
      }
      return JSON.parse(String(r[r.length - 1].value));
    } catch {
      return;
    }
}
function p1(l, i) {
  const r = l.filter((d) => typeof d.value == "string" && d.value.length > 0).sort((d, m) => d.timeMs - m.timeMs);
  let u;
  for (const d of r)
    if (d.timeMs <= i) u = String(d.value);
    else break;
  return u;
}
function v1(l, i) {
  const r = [];
  for (const z of l)
    if (z.command.kind === "M" || z.command.kind === "L")
      r.push(z.command.to);
    else if (z.command.kind === "Q") {
      const w = r[r.length - 1] ?? { x: 0, y: 0 }, K = z.command.control, fe = z.command.to;
      for (let me = 1; me <= 8; me++) {
        const oe = me / 8, J = 1 - oe;
        r.push({
          x: J * J * w.x + 2 * J * oe * K.x + oe * oe * fe.x,
          y: J * J * w.y + 2 * J * oe * K.y + oe * oe * fe.y
        });
      }
    } else if (z.command.kind === "C") {
      const w = r[r.length - 1] ?? { x: 0, y: 0 }, { control1: K, control2: fe, to: me } = z.command;
      for (let oe = 1; oe <= 12; oe++) {
        const J = oe / 12, xe = 1 - J;
        r.push({
          x: xe ** 3 * w.x + 3 * xe ** 2 * J * K.x + 3 * xe * J ** 2 * fe.x + J ** 3 * me.x,
          y: xe ** 3 * w.y + 3 * xe ** 2 * J * K.y + 3 * xe * J ** 2 * fe.y + J ** 3 * me.y
        });
      }
    }
  if (r.length === 0) return { point: { x: 0, y: 0 }, angleDeg: 0 };
  if (r.length === 1) return { point: r[0], angleDeg: 0 };
  const u = [0];
  let d = 0;
  for (let z = 1; z < r.length; z++)
    d += Math.hypot(r[z].x - r[z - 1].x, r[z].y - r[z - 1].y), u.push(d);
  if (d <= 0) return { point: r[0], angleDeg: 0 };
  const m = Math.max(0, Math.min(1, i)) * d;
  let y = 0;
  for (let z = 1; z < u.length; z++)
    if (u[z] >= m) {
      y = z - 1;
      break;
    }
  const b = r[y], E = r[Math.min(r.length - 1, y + 1)], M = u[y], R = Math.max(1e-4, u[Math.min(u.length - 1, y + 1)] - M), _ = (m - M) / R, C = Math.atan2(E.y - b.y, E.x - b.x) * 180 / Math.PI;
  return {
    point: { x: zn(b.x, E.x, _), y: zn(b.y, E.y, _) },
    angleDeg: C
  };
}
function y1(l, i) {
  if (i >= 1) return l;
  if (i <= 0) return "";
  if (typeof Intl < "u" && "Segmenter" in Intl) {
    const u = new Intl.Segmenter(void 0, { granularity: "grapheme" }), d = Array.from(u.segment(l), (y) => y.segment), m = Math.floor(d.length * i);
    return d.slice(0, m).join("");
  }
  const r = Array.from(l);
  return r.slice(0, Math.floor(r.length * i)).join("");
}
function Qc(l, i, r, u, d, m, y, b) {
  const E = d > 0 ? Math.max(0, Math.min(1, u / d)) : 1, M = r.schedule.timing.kind === "range" ? r.schedule.timing.easing : "linear", R = ss(M, E, Math.max(1e-3, d / 1e3));
  if (!(m && r.endBehavior === "restore"))
    switch (r.category) {
      case "motion": {
        const _ = r.spec;
        if (_.type === "move") {
          let C = l.transform.position.x, z = l.transform.position.y;
          if (_.destination.kind === "point")
            C = _.destination.position.x, z = _.destination.position.y;
          else if (_.destination.kind === "object") {
            const w = y.objects[_.destination.objectId];
            w && (C = w.transform.position.x + _.destination.offset.x, z = w.transform.position.y + _.destination.offset.y);
          } else if (_.destination.kind === "direction") {
            const w = _.destination.angleDeg * Math.PI / 180;
            C += Math.cos(w) * _.destination.distance, z += Math.sin(w) * _.destination.distance;
          }
          if (l.transform.position = {
            x: zn(l.transform.position.x, C, R),
            y: zn(l.transform.position.y, z, R)
          }, _.animationId && !m) {
            const w = y.animations[_.animationId];
            if (w && w.sequence.length >= 2) {
              const K = lm(w, u);
              K && (l.appearanceBlend = void 0, l.poseId = K);
            }
          }
        } else if (_.type === "rotate") {
          const C = _.direction === "ccw" ? -1 : 1, z = _.mode === "by" ? l.transform.rotationDeg + C * _.angleDeg : _.angleDeg;
          l.transform.rotationDeg = zn(l.transform.rotationDeg, z, R);
        } else if (_.type === "scale") {
          const C = _.mode === "by" ? l.transform.size.width * _.scaleX : i.size.width * _.scaleX, z = _.mode === "by" ? l.transform.size.height * _.scaleY : i.size.height * _.scaleY;
          l.transform.size = {
            width: zn(l.transform.size.width, C, R),
            height: zn(l.transform.size.height, z, R)
          };
        } else if (_.type === "flip")
          R >= 0.5 && (_.axis === "horizontal" ? l.transform.flipX = !l.transform.flipX : l.transform.flipY = !l.transform.flipY);
        else if (_.type === "returnToPosition") {
          const C = _.targetKind === "point" && _.point ? _.point : i.position;
          l.transform.position = {
            x: zn(l.transform.position.x, C.x, R),
            y: zn(l.transform.position.y, C.y, R)
          };
        } else if (_.type === "bounce" && !m) {
          const C = c1[_.speed], z = u * C / 1e3;
          if (_.direction === "horizontal") {
            if (l.offsetX += Math.sin(2 * Math.PI * z) * _.distance, _.squashStretch) {
              const w = 1 - 0.12 * Math.cos(2 * Math.PI * z);
              l.squashX *= w, l.squashY *= 1 / w;
            }
          } else {
            const w = _.direction === "down" ? 1 : -1;
            if (l.offsetY += w * Math.abs(Math.sin(Math.PI * z)) * _.distance, _.squashStretch) {
              const K = 1 - 0.12 * Math.cos(2 * Math.PI * z);
              l.squashY *= K, l.squashX *= 1 / K;
            }
          }
        } else if (_.type === "shake" && !m) {
          const C = f1[_.speed], z = u * C / 1e3, w = Math.min(1, u / 50, Math.max(0, (d - u) / 100)), K = Math.sin(2 * Math.PI * z) * _.distance * w;
          (_.axis === "horizontal" || _.axis === "both") && (l.offsetX += K), (_.axis === "vertical" || _.axis === "both") && (l.offsetY += K), _.axis === "rotation" && (l.offsetRotationDeg += K * 0.5);
        } else if (_.type === "moveAlongPath") {
          const C = v1(_.segments, R);
          l.transform.position = C.point, _.orientToPath && (l.transform.rotationDeg = C.angleDeg);
        }
        break;
      }
      case "appearance": {
        const _ = r.spec;
        if (_.type === "show" || _.type === "hide") {
          const C = _.type === "show", z = C ? R : 1 - R;
          if (l.visible = C || !m && _.transition.kind !== "instant", !m && _.transition.kind === "fade" && (l.opacity *= z), !m && (_.transition.kind === "scale" || _.transition.kind === "pop")) {
            const w = _.transition.kind === "pop" ? Math.max(0.01, z + Math.sin(z * Math.PI) * 0.38) : zn(0.05, 1, z);
            l.squashX *= w, l.squashY *= w;
          }
          if (!m && _.transition.kind === "slide") {
            const w = 1 - z, K = _.transition.direction;
            K === "left" || K === "right" ? l.offsetX += w * i.size.width * (K === "left" ? -1 : 1) : l.offsetY += w * i.size.height * (K === "up" ? -1 : 1);
          }
        } else if (_.type === "changeOpacity") {
          const C = r.channelTracks.find((K) => K.property === "opacity")?.keyframes, z = r.schedule.timing, w = C && h1(C, (z.kind === "range" ? z.range.startMs : z.atMs) + u);
          l.opacity = w === void 0 ? _.transition.kind === "instant" ? _.opacity : zn(l.opacity, _.opacity, R) : Math.max(0, Math.min(1, w));
        } else if (_.type === "changeColor") {
          const C = y.objects[l.objectId], z = C && (C.kind === "text" || C.kind === "shape") ? C.appearance.fills.find((K) => K.enabled)?.paint : void 0, w = l.overrideColor ?? (z?.kind === "solid" ? z.color : void 0);
          _.transition.kind === "fade" && !m && w && /^#[0-9a-f]{6}$/i.test(w) && /^#[0-9a-f]{6}$/i.test(_.color) ? l.overrideColor = "#" + [1, 3, 5].map((K) => Math.round(zn(parseInt(w.slice(K, K + 2), 16), parseInt(_.color.slice(K, K + 2), 16), R)).toString(16).padStart(2, "0")).join("") : (_.transition.kind === "instant" || R >= 0.5 || m) && (l.overrideColor = _.color);
        } else if (_.type === "changeImage") {
          const C = y.objects[l.objectId], z = l.overrideAssetId ?? (C?.kind === "image" ? C.assetId : void 0);
          _.transition.kind === "fade" && z && z !== _.assetId && !m ? (l.appearanceBlend = { kind: "image", from: z, progress: R }, l.overrideAssetId = _.assetId) : (_.transition.kind === "instant" || R >= 0.5 || m) && (l.appearanceBlend = void 0, l.overrideAssetId = _.assetId);
        } else if (_.type === "changePose") {
          const C = r.channelTracks.find((z) => z.property === "pose")?.keyframes;
          if (C && C.length > 0) {
            const z = r.schedule.timing, w = (z.kind === "range" ? z.range.startMs : z.atMs) + u, K = p1(C, w);
            if (K)
              if (l.appearanceBlend = void 0, y.poses[K])
                l.poseId = K;
              else {
                const fe = y.objects[l.objectId], me = fe && (fe.kind === "character" || fe.kind === "artwork" || fe.kind === "image") ? y.assets[fe.assetId] : void 0;
                me && (me.kind === "character" || me.kind === "artwork" || me.kind === "image") && me.defaultPoseId && (l.poseId = me.defaultPoseId);
              }
          } else {
            const z = l.poseId;
            _.transition.kind === "fade" && z && z !== _.poseId && !m ? (l.appearanceBlend = { kind: "pose", from: z, progress: R }, l.poseId = _.poseId) : (_.transition.kind === "instant" || R >= 0.5 || m) && (l.appearanceBlend = void 0, l.poseId = _.poseId);
          }
        } else _.type === "changeText" ? l.overrideText = _.transition.kind === "reveal" ? y1(_.text, R) : _.text : _.type === "highlight" && !m && (l.highlight = {
          priority: b,
          style: _.style,
          color: _.color,
          intensity: _.intensity * (_.style === "pulse" ? 0.6 + 0.4 * Math.cos(2 * Math.PI * u / 800) : 1),
          width: _.width ?? 4
        });
        break;
      }
      case "character": {
        const _ = y.animations[r.spec.animationId];
        if (_ && _.sequence.length >= 2)
          if (m) {
            if (r.endBehavior === "hold") {
              const C = _.frames?.length ? _.frames : null;
              l.appearanceBlend = void 0, l.poseId = C ? C[C.length - 1].poseId : _.sequence[_.sequence.length - 1];
            }
          } else {
            const C = Math.max(0.25, Math.min(3, r.spec.speedMultiplier ?? 1)), z = lm(_, u * C);
            z && (l.appearanceBlend = void 0, l.poseId = z);
          }
        break;
      }
      case "style": {
        const _ = y.objects[l.objectId], C = _?.kind === "text" ? _.text : void 0, z = _?.kind === "text" ? _.style.fontSize : 24;
        i1(
          l,
          i,
          _?.opacity ?? 1,
          r.spec,
          E,
          M,
          ss,
          C,
          z
        );
        break;
      }
    }
}
function g1(l, i, r, u = 0, d = []) {
  const m = l.scenes[i];
  if (!m) return {};
  const y = {};
  for (const E of Object.values(l.objects)) {
    if (!E || E.sceneId !== i) continue;
    const M = Uh(l, E.id), R = M ? M.kind === "visual" && M.indefinite ? r >= M.range.startMs : r >= M.range.startMs && r < M.range.endMs : !0;
    let _;
    if (E.kind === "character" || E.kind === "artwork" || E.kind === "image") {
      const C = l.assets[E.assetId], z = C && (C.kind === "character" || C.kind === "artwork" || C.kind === "image") ? C.defaultPoseId : void 0;
      _ = E.poseOverrideId ?? z;
    }
    y[E.id] = {
      objectId: E.id,
      visible: E.initiallyVisible && R,
      inClipLifetime: R,
      transform: structuredClone(E.transform),
      opacity: E.opacity,
      offsetX: 0,
      offsetY: 0,
      offsetRotationDeg: 0,
      squashX: 1,
      squashY: 1,
      poseId: _
    };
  }
  let b = 0;
  for (const E of m.scheduledActionOrder) {
    const M = l.actions[E];
    if (!M || !M.enabled || M.target.kind !== "object" || !M.name.startsWith("Property:")) continue;
    const R = M.target.objectId, _ = y[R];
    if (!_ || !_.inClipLifetime) continue;
    let C = r;
    if (M.schedule.kind === "objectTime") {
      const z = Uh(l, M.schedule.ownerObjectId);
      if (!z) continue;
      C = r - z.range.startMs;
    }
    for (const z of M.channelTracks)
      if (z.keyframes.length !== 0) {
        if (z.property === "position") {
          const w = Fy(z.keyframes, C);
          w && (_.transform.position = w);
        } else if (z.property === "scale") {
          const w = Fy(z.keyframes, C);
          w && (_.transform.scale = w);
        } else if (z.property === "rotation") {
          const w = po(z.keyframes, C);
          w !== void 0 && (_.transform.rotationDeg = w);
        } else if (z.property === "width") {
          const w = po(z.keyframes, C);
          w !== void 0 && (_.transform.size = { ..._.transform.size, width: Math.max(16, w) });
        } else if (z.property === "height") {
          const w = po(z.keyframes, C);
          w !== void 0 && (_.transform.size = { ..._.transform.size, height: Math.max(16, w) });
        } else if (z.property === "opacity") {
          const w = po(z.keyframes, C);
          w !== void 0 && (_.opacity = Math.max(0, Math.min(1, w)));
        } else if (z.property === "cornerRadius") {
          const w = po(z.keyframes, C);
          w !== void 0 && (_.overrideCornerRadius = Math.max(0, w));
        } else if (z.property === "fill") {
          const w = Jy(z.keyframes, C);
          w && (_.overrideColor = w.color);
        } else if (z.property === "stroke") {
          const w = Jy(z.keyframes, C);
          w && (_.overrideStrokeColor = w.color, w.width !== void 0 && (_.overrideStrokeWidth = w.width));
        }
      }
  }
  for (const E of m.scheduledActionOrder) {
    const M = l.actions[E];
    if (!M || !M.enabled || M.target.kind !== "object" || M.name.startsWith("Property:")) continue;
    const R = M.target.objectId, _ = y[R], C = l.objects[R];
    if (!_ || !C || !_.inClipLifetime) continue;
    let z = r;
    if (M.schedule.kind === "objectTime") {
      const w = Uh(l, M.schedule.ownerObjectId);
      if (!w) continue;
      z = r - w.range.startMs;
    }
    if (M.schedule.timing.kind === "instant")
      z >= M.schedule.timing.atMs && Qc(_, C.transform, M, 1, 1, !0, l, ++b);
    else {
      const { startMs: w, endMs: K } = M.schedule.timing.range, fe = M.category === "style" && (M.spec.kind === "basic" && M.spec.mode === "in" || M.spec.kind === "preset" && (M.spec.category === "enter" || M.spec.category === "text-enter"));
      if (z >= w) {
        const oe = Math.min(z - w, K - w), J = Math.max(1, K - w), xe = z >= K;
        Qc(_, C.transform, M, oe, J, xe, l, ++b);
      } else if (fe) {
        const oe = Math.max(1, K - w);
        Qc(_, C.transform, M, 0, oe, !1, l, ++b);
      }
      const me = Math.max(w, z);
      for (const oe of M.channelTracks) {
        if (!oe.property.startsWith("effect:") || oe.keyframes.length === 0) continue;
        const J = oe.property.slice(7);
        if (!J) continue;
        const xe = m1(oe.keyframes, me);
        xe && (_.effectParamOverrides ??= {}, _.effectParamOverrides[J] = xe);
      }
    }
  }
  for (const E of d) {
    const M = E.targetObjectId ?? (E.action.target.kind === "object" ? E.action.target.objectId : void 0);
    if (!M) continue;
    const R = y[M], _ = l.objects[M];
    if (!R || !_) continue;
    const C = Math.max(0, u - E.startedAtFeedbackMs), z = Math.max(1, E.endAtFeedbackMs - E.startedAtFeedbackMs), w = u >= E.endAtFeedbackMs;
    Qc(R, _.transform, E.action, C, z, w, l, ++b);
  }
  return y;
}
function b1(l, i, r) {
  const u = l.scenes[i];
  if (!u || u.background.kind !== "asset") return;
  const d = l.assets[u.background.assetId], m = d && (d.kind === "character" || d.kind === "artwork" || d.kind === "image") ? d.defaultPoseId : void 0;
  let y = u.background.poseOverrideId ?? m;
  for (const b of u.scheduledActionOrder) {
    const E = l.actions[b];
    if (!E || !E.enabled || E.target.kind !== "scene" || E.target.sceneId !== i || E.schedule.timing.kind !== "range") continue;
    const { startMs: M, endMs: R } = E.schedule.timing.range;
    if (r < M) continue;
    const _ = r >= R, C = Math.min(r - M, R - M);
    if (E.category === "character" && E.spec.type === "playAnimation") {
      const z = l.animations[E.spec.animationId];
      if (z && z.sequence.length >= 2)
        if (_) {
          if (E.endBehavior === "hold") {
            const w = z.frames?.length ? z.frames : null;
            y = w ? w[w.length - 1].poseId : z.sequence[z.sequence.length - 1];
          }
        } else {
          const w = Math.max(0.25, Math.min(3, E.spec.speedMultiplier ?? 1));
          y = lm(z, C * w) ?? y;
        }
    } else E.category === "appearance" && E.spec.type === "changePose" && (!_ || E.endBehavior === "hold") && (y = E.spec.poseId);
  }
  return y;
}
const Wy = 32, eg = 256;
function _1(l, i) {
  if (l.kind !== i.kind) return !1;
  switch (l.kind) {
    case "sceneStarted":
    case "sceneEnded":
      return !0;
    case "objectTapped":
      return i.kind === "objectTapped" && l.objectId === i.objectId;
    case "activityActivated":
    case "answerSubmitted":
    case "activityCompleted":
    case "hintRequested":
    case "activityReset":
    case "activityRetried":
      return "activityId" in i && l.activityId === i.activityId;
    case "validationResult":
      return i.kind === "validationResult" && l.activityId === i.activityId && l.result === i.result;
    case "activityInput":
      return i.kind === "activityInput" && l.activityId === i.activityId && l.event === i.event;
    case "timerElapsed":
      return i.kind === "timerElapsed" && l.timerId === i.timerId;
    case "variableChanged":
      return i.kind === "variableChanged" && l.variableId === i.variableId;
  }
}
function S1(l, i) {
  switch (l.execution) {
    case "everyEvent":
      return null;
    case "oncePerAttempt":
      return \`attempt:\${l.id}:\${i.attemptId ?? i.activationId ?? i.sceneId}\`;
    case "oncePerActivation":
      return \`activation:\${l.id}:\${i.activationId ?? i.sceneId}\`;
    case "oncePerSession":
      return \`session:\${l.id}\`;
  }
}
function wr(l, i, r, u = {}) {
  if (r.generation !== i.generation)
    return { blockingFeedbackPending: !1, admittedActions: 0 };
  if (r.depth > Wy)
    return u.onTrace?.({
      timestampMs: r.feedbackTimeMs,
      kind: "error",
      summary: \`Causal depth limit (\${Wy}) reached for \${r.payload.kind}\`
    }), { blockingFeedbackPending: !1, admittedActions: 0 };
  u.onTrace?.({
    timestampMs: r.feedbackTimeMs,
    kind: "event",
    summary: \`Event \${r.payload.kind} (depth \${r.depth})\`
  });
  const d = Object.values(l.rules).filter((b) => !!(b && b.sceneId === r.sceneId && b.enabled)).sort((b, E) => E.priority !== b.priority ? E.priority - b.priority : b.id.localeCompare(E.id));
  let m = 0, y = !1;
  for (const b of d) {
    if (m >= eg) break;
    if (!_1(b.trigger, r.payload)) continue;
    const E = S1(b, r);
    if (E) {
      if (i.completedExecutionKeys.includes(E)) continue;
      i.completedExecutionKeys.push(E);
    }
    let M = !0;
    if (b.condition) {
      const _ = ru(b.condition, l, i);
      if (!_.ok) {
        u.onTrace?.({
          timestampMs: r.feedbackTimeMs,
          kind: "error",
          summary: \`Rule "\${b.name}" condition error: \${_.message}\`
        });
        continue;
      }
      M = _.value;
    }
    u.onTrace?.({
      timestampMs: r.feedbackTimeMs,
      kind: "rule",
      summary: \`Rule "\${b.name}" -> \${M ? "then" : "otherwise"}\`
    });
    const R = M ? b.then : b.otherwise;
    for (const _ of R) {
      let C = 0;
      for (const z of _.actionIds) {
        if (m >= eg) break;
        const w = l.actions[z];
        if (!w || !w.enabled) continue;
        m += 1;
        const K = w.schedule.kind === "event" ? w.schedule.delayMs : 0, fe = w.schedule.timing.kind === "range" ? w.schedule.timing.range.endMs - w.schedule.timing.range.startMs : 0, me = r.feedbackTimeMs + K + (_.mode === "sequence" ? C : 0), oe = me + fe;
        if (_.wait === "all" && fe > 0 && (y = !0), _.mode === "sequence" && (C += K + fe), w.category === "data") {
          const J = F_(w.spec, l, i);
          J.ok && J.value.changed && w.spec.type === "modifyVariable" && u.onVariableChanged?.(w.spec.variableId, r.sceneId, r.depth + 1);
        } else if (w.category === "audio")
          u.onAudioAction?.(w);
        else if (w.category === "navigation")
          u.onNavigationAction?.(w);
        else if (w.category === "activity")
          u.onActivityAction?.(w, r.activityId);
        else {
          const J = w.target.kind === "eventObject" ? r.objectId : w.target.kind === "object" ? w.target.objectId : void 0;
          u.onSpawnVisualAction?.(
            {
              action: w,
              targetObjectId: J,
              startedAtFeedbackMs: me,
              endAtFeedbackMs: oe
            },
            _.wait
          );
        }
        u.onTrace?.({
          timestampMs: r.feedbackTimeMs,
          kind: "action",
          summary: \`Admitted \${w.category}:\${w.name}\`
        });
      }
    }
  }
  return { blockingFeedbackPending: y, admittedActions: m };
}
function tg(l, i) {
  const r = [...l];
  let u = i || 1;
  for (let d = r.length - 1; d > 0; d--) {
    u = u * 1664525 + 1013904223 >>> 0;
    const m = u % (d + 1), y = r[d];
    r[d] = r[m], r[m] = y;
  }
  return r;
}
function ng(l, i) {
  let r = i.normalizeUnicode !== !1 ? l.normalize("NFC") : l;
  return i.ignoreWhitespace ? r = r.trim().replace(/\\s+/g, " ") : r = r.trim(), i.caseSensitive || (r = r.toLocaleLowerCase(i.language || void 0), i.normalizeUnicode !== !1 && (r = r.normalize("NFC"))), r;
}
function x1(l) {
  const i = l.trim();
  if (!/^-?[0-9]+(?:\\.[0-9]+)?$/u.test(i)) return null;
  const r = Number(i);
  return Number.isFinite(r) ? r : null;
}
function ag(l, i, r) {
  for (const u of i)
    if (u.kind === "number") {
      const d = x1(l);
      if (d !== null && Math.abs(d - u.value) <= u.tolerance) return !0;
    } else {
      const d = ng(l, r), m = ng(u.value, r);
      if (d === m) return !0;
    }
  return !1;
}
function Hg(l, i) {
  const r = (l % 360 + 360) % 360, u = (i % 360 + 360) % 360, d = Math.abs(r - u);
  return Math.min(d, 360 - d);
}
function ig(l, i, r) {
  const u = {
    activityId: l.id,
    activationId: Ja("actv"),
    attemptId: Ja("att"),
    status: "active",
    attempts: 0,
    correctCount: 0,
    incorrectCount: 0,
    enabledObjectIds: [...l.questionObjectIds],
    startedAtFeedbackMs: r
  };
  switch (l.kind) {
    case "tapClick":
      return { ...u, kind: "tapClick", selectedIds: [], tapHistory: [], exploredIds: [] };
    case "multipleChoice": {
      const d = l.config.options.map((m) => m.id);
      return {
        ...u,
        kind: "multipleChoice",
        selectedOptionIds: [],
        optionOrder: l.config.shuffle ? tg(d, i) : d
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
        currentOrder: l.config.shuffle ? tg(l.config.itemIds, i) : [...l.config.itemIds]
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
        placements: l.config.pieces.map((d, m) => ({
          objectId: d.objectId,
          position: l.config.shuffle ? { x: 240 + m % 4 * 220, y: 740 } : { x: d.targetPosition.x - 160, y: d.targetPosition.y },
          rotationDeg: 0,
          locked: !1
        }))
      };
    case "interactiveStory":
      return { ...u, kind: "interactiveStory", selectedChoiceIds: [] };
  }
}
function T1(l, i, r) {
  const u = [];
  for (const b of i)
    for (const E of b.segments)
      E.command.to && u.push(E.command.to);
  const d = l.flatMap((b) => b.points);
  if (u.length === 0 || d.length === 0)
    return { coverage: 0, accuracy: 0 };
  let m = 0;
  for (const b of u)
    d.some((M) => Math.hypot(M.x - b.x, M.y - b.y) <= r * 2) && m++;
  let y = 0;
  for (const b of d)
    u.some((M) => Math.hypot(b.x - M.x, b.y - M.y) <= r * 2) && y++;
  return {
    coverage: m / u.length,
    accuracy: y / d.length
  };
}
function A1(l, i, r) {
  if (i.status !== "active" && i.status !== "feedback") return i;
  if (l.kind === "tapClick" && i.kind === "tapClick" && r.kind === "tapObject") {
    if (!l.config.objectIds.includes(r.objectId)) return i;
    const u = [...i.tapHistory, r.objectId], d = i.exploredIds.includes(r.objectId) ? i.exploredIds : [...i.exploredIds, r.objectId];
    let m = [...i.selectedIds];
    if (l.config.selection.mode === "single")
      m = l.config.selection.allowDeselect && m.includes(r.objectId) ? [] : [r.objectId];
    else if (l.config.selection.mode === "multiple") {
      if (m.includes(r.objectId) && l.config.selection.allowDeselect)
        m = m.filter((y) => y !== r.objectId);
      else if (!m.includes(r.objectId)) {
        const y = l.config.selection.limit;
        (!y || m.length < y) && m.push(r.objectId);
      }
    }
    return { ...i, selectedIds: m, tapHistory: u, exploredIds: d, lastAnswer: r.objectId };
  }
  if (l.kind === "multipleChoice" && i.kind === "multipleChoice" && r.kind === "selectOption") {
    if (!l.config.options.some((m) => m.id === r.optionId)) return i;
    let d = [...i.selectedOptionIds];
    if (l.config.selection.mode === "single")
      d = l.config.selection.allowDeselect && d.includes(r.optionId) ? [] : [r.optionId];
    else if (d.includes(r.optionId) && l.config.selection.allowDeselect)
      d = d.filter((m) => m !== r.optionId);
    else if (!d.includes(r.optionId)) {
      const m = l.config.selection.limit;
      (!m || d.length < m) && d.push(r.optionId);
    }
    return { ...i, selectedOptionIds: d, lastAnswer: r.optionId };
  }
  if (l.kind === "dragDrop" && i.kind === "dragDrop") {
    if (r.kind === "placeDraggable") {
      if (!l.config.draggableIds.includes(r.draggableId)) return i;
      const u = l.config.targets.find((y) => y.objectId === r.targetId);
      if (!u) return i;
      const d = i.placements.filter((y) => y.targetId === r.targetId);
      if (u.capacity !== void 0 && d.length >= u.capacity)
        return i;
      const m = i.placements.filter((y) => y.sourceId !== r.draggableId);
      return {
        ...i,
        placements: [...m, { sourceId: r.draggableId, targetId: r.targetId }],
        lastAnswer: \`\${r.draggableId}->\${r.targetId}\`
      };
    }
    if (r.kind === "removePlacement")
      return {
        ...i,
        placements: i.placements.filter((u) => u.sourceId !== r.draggableId)
      };
  }
  if (l.kind === "matchPairs" && i.kind === "matchPairs") {
    if (r.kind === "connectPair") {
      if (!l.config.sourceIds.includes(r.sourceId) || !l.config.targetIds.includes(r.targetId) || i.connections.some(
        (m) => m.sourceId === r.sourceId && m.targetId === r.targetId
      )) return i;
      let d = [...i.connections];
      return l.config.allowMultiplePerSource || (d = d.filter((m) => m.sourceId !== r.sourceId)), l.config.allowMultiplePerTarget || (d = d.filter((m) => m.targetId !== r.targetId)), d.push({ sourceId: r.sourceId, targetId: r.targetId }), { ...i, connections: d };
    }
    if (r.kind === "removePair" && l.config.allowRemove)
      return {
        ...i,
        connections: i.connections.filter(
          (u) => !(u.sourceId === r.sourceId && u.targetId === r.targetId)
        )
      };
  }
  if (l.kind === "arrangeOrder" && i.kind === "arrangeOrder" && r.kind === "reorderItem") {
    const u = [...i.currentOrder];
    if (r.fromIndex < 0 || r.fromIndex >= u.length || r.toIndex < 0 || r.toIndex >= u.length)
      return i;
    const [d] = u.splice(r.fromIndex, 1);
    return d && u.splice(r.toIndex, 0, d), { ...i, currentOrder: u };
  }
  if (l.kind === "fillBlanks" && i.kind === "fillBlanks" && r.kind === "setBlank")
    return {
      ...i,
      responses: { ...i.responses, [r.blankId]: r.value },
      lastAnswer: r.value
    };
  if (l.kind === "counting" && i.kind === "counting") {
    if (r.kind === "countTap") {
      if (!l.config.countableIds.includes(r.objectId) || l.config.preventDuplicates && i.countedIds.includes(r.objectId))
        return i;
      const u = i.count + l.config.step;
      return l.config.max !== void 0 && u > l.config.max ? i : {
        ...i,
        count: u,
        countedIds: i.countedIds.includes(r.objectId) ? i.countedIds : [...i.countedIds, r.objectId],
        lastAnswer: u
      };
    }
    if (r.kind === "countDelta") {
      const u = i.count + r.delta;
      return u < l.config.min || l.config.max !== void 0 && u > l.config.max ? i : { ...i, count: u, lastAnswer: u };
    }
  }
  if (l.kind === "drawingTracing" && i.kind === "drawingTracing") {
    if (r.kind === "addStroke") {
      const u = [...i.strokes, r.stroke], d = T1(
        u,
        l.config.referenceStrokes,
        l.config.tolerancePx
      );
      return { ...i, strokes: u, ...d };
    }
    if (r.kind === "clearStrokes")
      return { ...i, strokes: [], coverage: 0, accuracy: 0 };
  }
  if (l.kind === "coloring" && i.kind === "coloring" && r.kind === "colorRegion")
    return {
      ...i,
      regionColors: { ...i.regionColors, [r.regionId]: r.color.toUpperCase() },
      lastAnswer: r.color.toUpperCase()
    };
  if (l.kind === "voiceAnswer" && i.kind === "voiceAnswer" && r.kind === "voicePhase")
    return {
      ...i,
      phase: r.phase,
      transcript: r.transcript ?? i.transcript,
      errorReason: r.errorReason,
      lastAnswer: r.transcript ?? i.lastAnswer
    };
  if (l.kind === "puzzle" && i.kind === "puzzle" && r.kind === "placePuzzlePiece") {
    const u = l.config.pieces.find((M) => M.objectId === r.objectId);
    if (!u || i.placements.some((M) => M.objectId === r.objectId && M.locked)) return i;
    const d = Math.hypot(
      r.position.x - u.targetPosition.x,
      r.position.y - u.targetPosition.y
    ), m = Hg(r.rotationDeg, u.targetRotationDeg), y = d <= l.config.snapDistance && m <= l.config.rotationToleranceDeg, b = y ? { ...u.targetPosition } : r.position, E = y ? u.targetRotationDeg : r.rotationDeg;
    return {
      ...i,
      placements: i.placements.map(
        (M) => M.objectId === r.objectId ? {
          ...M,
          position: b,
          rotationDeg: E,
          locked: l.config.lockCompleted && y
        } : M
      )
    };
  }
  return l.kind === "interactiveStory" && i.kind === "interactiveStory" && r.kind === "chooseStory" ? {
    ...i,
    selectedChoiceIds: [r.choiceId],
    lastAnswer: r.choiceId
  } : i;
}
function nu(l, i) {
  switch (l.kind) {
    case "tapClick": {
      if (i.kind !== "tapClick") return { grade: "incorrect", requiredSatisfied: !1 };
      const r = l.config.validation;
      if (r.kind === "none") {
        const u = l.config.requiredObjectIds;
        return { grade: "ungraded", requiredSatisfied: u ? u.every((m) => i.exploredIds.includes(m)) : !0 };
      }
      if (r.kind === "correctObjects") {
        if (r.match === "any") {
          const b = i.selectedIds.length === 1 && r.correctObjectIds.includes(i.selectedIds[0]);
          return { grade: b ? "correct" : "incorrect", requiredSatisfied: b };
        }
        const u = new Set(r.correctObjectIds), d = new Set(i.selectedIds), m = i.selectedIds.some((b) => !u.has(b));
        return u.size === d.size && !m ? { grade: "correct", requiredSatisfied: !0 } : !m && d.size > 0 ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
      }
      if (r.kind === "sequence") {
        const u = r.objectIds, d = i.tapHistory;
        if (d.length === 0) return { grade: "incorrect", requiredSatisfied: !1 };
        for (let m = 0; m < d.length; m++)
          if (d[m] !== u[m]) return { grade: "incorrect", requiredSatisfied: !1 };
        return d.length === u.length ? { grade: "correct", requiredSatisfied: !0 } : { grade: "partial", requiredSatisfied: !1 };
      }
      if (r.kind === "tapCount") {
        const d = (r.unique ? i.exploredIds.length : i.tapHistory.length) >= r.requiredCount;
        return { grade: d ? "correct" : "incorrect", requiredSatisfied: d };
      }
      return { grade: "ungraded", requiredSatisfied: !0 };
    }
    case "multipleChoice": {
      if (i.kind !== "multipleChoice") return { grade: "incorrect", requiredSatisfied: !1 };
      if (l.config.grading.kind === "ungraded")
        return { grade: "ungraded", requiredSatisfied: i.selectedOptionIds.length > 0 };
      const r = new Set(l.config.grading.correctOptionIds), u = new Set(i.selectedOptionIds), d = i.selectedOptionIds.some((m) => !r.has(m));
      return !d && u.size === r.size ? { grade: "correct", requiredSatisfied: !0 } : !d && u.size > 0 && u.size < r.size ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
    }
    case "dragDrop": {
      if (i.kind !== "dragDrop") return { grade: "incorrect", requiredSatisfied: !1 };
      if (l.config.grading === "free") {
        const d = i.placements.length >= l.config.requiredPlacements;
        return { grade: d ? "ungraded" : "partial", requiredSatisfied: d };
      }
      let r = 0, u = 0;
      for (const d of i.placements) {
        const m = l.config.targets.find((y) => y.objectId === d.targetId);
        m && m.acceptedObjectIds.includes(d.sourceId) ? r++ : u++;
      }
      return u === 0 && r >= l.config.requiredPlacements ? { grade: "correct", requiredSatisfied: !0 } : u > 0 ? { grade: "incorrect", requiredSatisfied: !1 } : { grade: "partial", requiredSatisfied: !1 };
    }
    case "matchPairs": {
      if (i.kind !== "matchPairs") return { grade: "incorrect", requiredSatisfied: !1 };
      const r = (m) => l.config.correctPairs.some(
        (y) => y.sourceId === m.sourceId && y.targetId === m.targetId
      );
      if (i.connections.some((m) => !r(m))) return { grade: "incorrect", requiredSatisfied: !1 };
      const d = i.connections.length >= l.config.requiredPairs;
      return { grade: d ? "correct" : "partial", requiredSatisfied: d };
    }
    case "arrangeOrder": {
      if (i.kind !== "arrangeOrder") return { grade: "incorrect", requiredSatisfied: !1 };
      const r = l.config.correctOrder, u = i.currentOrder;
      if (r.length === u.length && r.every((y, b) => u[b] === y)) return { grade: "correct", requiredSatisfied: !0 };
      const m = u.filter((y, b) => r[b] === y).length;
      return l.config.partialCorrectness && m > 0 ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
    }
    case "fillBlanks": {
      if (i.kind !== "fillBlanks") return { grade: "incorrect", requiredSatisfied: !1 };
      if (!l.config.graded)
        return { grade: "ungraded", requiredSatisfied: l.config.blanks.every((m) => (i.responses[m.id] ?? "").trim().length > 0) };
      let r = !0, u = !1;
      for (const d of l.config.blanks) {
        const m = i.responses[d.id] ?? "";
        ag(m, d.acceptedAnswers, {
          caseSensitive: l.config.caseSensitive,
          ignoreWhitespace: l.config.ignoreWhitespace,
          normalizeUnicode: l.config.normalizeUnicode,
          language: l.config.language
        }) ? u = !0 : r = !1;
      }
      return r ? { grade: "correct", requiredSatisfied: !0 } : u ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
    }
    case "counting": {
      if (i.kind !== "counting") return { grade: "incorrect", requiredSatisfied: !1 };
      const r = i.count === l.config.targetCount;
      return { grade: r ? "correct" : "incorrect", requiredSatisfied: r };
    }
    case "drawingTracing": {
      if (i.kind !== "drawingTracing") return { grade: "incorrect", requiredSatisfied: !1 };
      if (l.config.mode === "free")
        return { grade: "ungraded", requiredSatisfied: i.strokes.length > 0 };
      const r = i.coverage >= l.config.requiredCoverage, u = l.config.requiredAccuracy === void 0 || i.accuracy >= l.config.requiredAccuracy, d = r && u;
      return { grade: d ? "correct" : "incorrect", requiredSatisfied: d };
    }
    case "coloring": {
      if (i.kind !== "coloring") return { grade: "incorrect", requiredSatisfied: !1 };
      if (l.config.mode === "free")
        return { grade: "ungraded", requiredSatisfied: Object.keys(i.regionColors).length > 0 };
      const r = l.config.regions.every((u) => {
        const d = i.regionColors[u.id];
        return d ? u.expectedColors.map((m) => m.toUpperCase()).includes(d.toUpperCase()) : !1;
      });
      return { grade: r ? "correct" : "incorrect", requiredSatisfied: r };
    }
    case "voiceAnswer": {
      if (i.kind !== "voiceAnswer") return { grade: "incorrect", requiredSatisfied: !1 };
      if (l.config.grading === "pronunciation") return { grade: "ungraded", requiredSatisfied: !1, reasonCode: "assessment-unavailable" };
      if (l.config.grading === "ungraded")
        return { grade: "ungraded", requiredSatisfied: !!i.transcript?.trim() };
      const r = i.transcript ?? "";
      if (!r.trim()) return { grade: "incorrect", requiredSatisfied: !1 };
      const u = ag(r, l.config.acceptedAnswers, {
        caseSensitive: !1,
        ignoreWhitespace: !0,
        normalizeUnicode: !0,
        language: l.config.language
      });
      return { grade: u ? "correct" : "incorrect", requiredSatisfied: u };
    }
    case "puzzle": {
      if (i.kind !== "puzzle") return { grade: "incorrect", requiredSatisfied: !1 };
      const r = l.config.pieces.every((u) => {
        const d = i.placements.find((b) => b.objectId === u.objectId);
        if (!d) return !1;
        const m = Math.hypot(
          d.position.x - u.targetPosition.x,
          d.position.y - u.targetPosition.y
        ), y = Hg(d.rotationDeg, u.targetRotationDeg);
        return m <= l.config.snapDistance && y <= l.config.rotationToleranceDeg;
      });
      return { grade: r ? "correct" : "incorrect", requiredSatisfied: r };
    }
    case "interactiveStory":
      return i.kind !== "interactiveStory" ? { grade: "incorrect", requiredSatisfied: !1 } : { grade: "ungraded", requiredSatisfied: i.selectedChoiceIds.length > 0 };
  }
}
function qg(l, i, r, u) {
  const d = r.activities[l.id], m = d?.kind === "interactiveStory" ? d.selectedChoiceIds : [];
  return l.config.choices.filter((y) => {
    if (!i.scenes[y.destinationSceneId] || y.destinationSceneId === u && !l.config.allowPreviousChoices || !l.config.allowPreviousChoices && m.includes(y.id)) return !1;
    if (y.condition) {
      const b = ru(y.condition, i, r);
      if (!b.ok || !b.value) return !1;
    }
    return !0;
  });
}
const E1 = 500, M1 = 32;
class k1 {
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
  constructor(i, r = {}) {
    this.onlyScene = !!(r.onlyScene || r.testActivityId), this.doc = structuredClone(i), this.compiled = C_(this.doc), this.onAudioCallback = r.onAudioAction;
    const u = r.startSceneId && this.doc.scenes[r.startSceneId] ? r.startSceneId : this.doc.sceneOrder[0] ?? "";
    this.firstScene = u, this.testActivity = r.mode === "test" ? r.testActivityId : void 0, this.session = {
      id: Ja("sess"),
      projectId: this.doc.id,
      projectRevision: this.doc.revision,
      generation: 1,
      mode: r.mode ?? "preview",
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
      randomSeed: r.randomSeed ?? 42
    }, this.initScopeData("session"), u && this.enterScene(u);
  }
  initScopeData(i, r) {
    for (const u of Object.values(this.doc.variables))
      u && (i === "session" || u.reset === "sceneEntry" && u.scope.kind === "scene" && u.scope.sceneId === r) && (this.session.variables[u.id] = u.initial);
    for (const u of Object.values(this.doc.lists))
      u && (i === "session" || u.reset === "sceneEntry" && u.scope.kind === "scene" && u.scope.sceneId === r) && (this.session.lists[u.id] = [...u.initial]);
    for (const u of Object.values(this.doc.timers))
      u && (i === "session" || u.reset === "sceneEntry" && u.scope.kind === "scene" && u.scope.sceneId === r) && (this.session.timers[u.id] = { running: !1, elapsedMs: 0 });
  }
  pushTrace(i) {
    this.debugTrace.push(i), this.debugTrace.length > E1 && this.debugTrace.shift();
  }
  getEventHooks() {
    return {
      onSpawnVisualAction: (i, r) => {
        this.activeEventActions.push({ ...i, wait: r });
      },
      onAudioAction: (i) => {
        this.onAudioCallback?.(i);
      },
      onNavigationAction: (i) => {
        if (i.category === "navigation")
          if (i.spec.type === "goToScene")
            this.requestNavigation(i.spec.sceneId);
          else if (i.spec.type === "nextScene") {
            const r = this.doc.sceneOrder.indexOf(this.session.sceneId), u = this.doc.sceneOrder[r + 1];
            u ? this.requestNavigation(u) : this.finishLesson();
          } else if (i.spec.type === "previousScene") {
            const r = this.session.sceneHistory[this.session.sceneHistory.length - 2];
            r && this.requestNavigation(r);
          } else i.spec.type === "finishLesson" && this.finishLesson();
      },
      onVariableChanged: (i, r, u) => {
        wr(
          this.doc,
          this.session,
          {
            id: Ja("evt"),
            sessionId: this.session.id,
            generation: this.session.generation,
            sceneId: r,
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
    const r = this.testActivity && this.compiled.scenes[i]?.interactiveItems.find((u) => u.activityId === this.testActivity);
    this.session.sceneTimeMs = r ? r.range.startMs : 0, this.processBoundariesAt(this.session.sceneTimeMs);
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
    if (this.autoNavCount += 1, this.autoNavCount > M1) {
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
    return this.activeBlockingActivityId ? this.activeBlockingActivityId : this.getCompiledScene()?.interactiveItems.filter((r) => r.activity.activation === "nonBlocking" && this.session.activities[r.activityId]?.status === "active" && this.session.sceneTimeMs >= r.range.startMs && this.session.sceneTimeMs < r.range.endMs)?.[0]?.activityId ?? null;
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
    const r = this.session.status;
    if (r === "paused" || r === "ended" || r === "error" || r === "disposed")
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
      for (const _ of Object.values(this.doc.timers)) {
        if (!_ || _.clock !== "scene") continue;
        const C = this.session.timers[_.id];
        C?.running && (C.elapsedMs += R);
      }
    }, b = Math.min(m.durationMs, this.session.sceneTimeMs + d), E = m.boundaries.filter(
      (M) => M > this.session.sceneTimeMs && M <= b
    );
    for (const M of E)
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
        const _ = this.doc.scenes[m.id]?.nextSceneId ?? this.doc.sceneOrder[this.doc.sceneOrder.indexOf(m.id) + 1];
        _ && this.doc.scenes[_] ? this.requestNavigation(_) : this.finishLesson();
      }
    }
  }
  processBoundariesAt(i) {
    const r = this.getCompiledScene();
    if (r)
      for (const u of r.interactiveItems) {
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
              sceneId: r.id,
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
  submitActivityInput(i, r) {
    if (this.session.status === "paused" || this.session.status === "ended") return;
    const u = this.doc.activities[i], d = this.session.activities[i];
    if (!(!u || !d || u.sceneId !== this.session.sceneId || d.status !== "active") && !(this.activeBlockingActivityId && this.activeBlockingActivityId !== i) && !(u.kind === "interactiveStory" && r.kind === "chooseStory" && !qg(u, this.doc, this.session, u.sceneId).some((m) => m.id === r.choiceId)))
      if (this.autoNavCount = 0, r.kind !== "submit") {
        const m = A1(u, d, r);
        if (m === d) return;
        this.session.activities[i] = m;
        const y = r.kind === "placeDraggable" ? "drop" : r.kind === "connectPair" ? "connect" : r.kind === "addStroke" ? "stroke" : r.kind === "countTap" || r.kind === "countDelta" ? "count" : "tap";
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
            objectId: "objectId" in r ? r.objectId : void 0,
            depth: 0
          },
          this.getEventHooks()
        ), u.kind === "interactiveStory" && r.kind === "chooseStory") {
          const b = u.config.choices.find((E) => E.id === r.choiceId);
          if (b) {
            this.validateAndComplete(u, m, "objectId" in r ? r.objectId : void 0, b.destinationSceneId);
            return;
          }
        }
        u.submission.mode === "instant" && this.shouldAutoValidateOnInstant(u, m, r) && this.validateAndComplete(
          u,
          m,
          "objectId" in r ? r.objectId : void 0
        );
      } else
        this.validateAndComplete(u, d);
  }
  shouldAutoValidateOnInstant(i, r, u) {
    if (i.kind === "tapClick") return !0;
    if (i.kind === "multipleChoice") return i.config.selection.mode === "single";
    if (i.kind === "counting" && r.kind === "counting")
      return r.count >= i.config.targetCount;
    if (i.kind === "puzzle" && r.kind === "puzzle")
      return nu(i, r).requiredSatisfied;
    if (i.kind === "dragDrop" && u.kind === "placeDraggable")
      return nu(i, r).grade !== "partial";
    if (i.kind === "matchPairs" && u.kind === "connectPair") {
      const d = nu(i, r);
      return d.grade === "correct" || d.grade === "incorrect";
    }
    return i.kind === "drawingTracing" && u.kind === "addStroke" || i.kind === "coloring" && u.kind === "colorRegion" ? nu(i, r).requiredSatisfied : !1;
  }
  validateAndComplete(i, r, u, d) {
    r.status = "validating", r.attempts += 1, wr(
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
        activationId: r.activationId,
        attemptId: r.attemptId,
        objectId: u,
        depth: 0
      },
      this.getEventHooks()
    );
    const m = nu(i, r);
    r.lastResult = m.grade, m.grade === "correct" ? r.correctCount += 1 : m.grade === "incorrect" && (r.incorrectCount += 1);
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
        activationId: r.activationId,
        attemptId: r.attemptId,
        objectId: u,
        depth: 0
      },
      this.getEventHooks()
    );
    const E = this.activeEventActions.slice(y).filter((R) => R.wait === "all").reduce((R, _) => Math.max(R, _.endAtFeedbackMs), this.session.feedbackTimeMs);
    if (i.completion.kind === "submitted" || i.completion.kind === "correct" && (m.grade === "correct" || m.grade === "ungraded" && m.requiredSatisfied) || i.completion.kind === "allRequired" && m.requiredSatisfied || i.completion.kind === "manual" && m.requiredSatisfied || i.completion.kind === "condition" && (() => {
      const R = ru(i.completion.condition, this.doc, this.session);
      return R.ok && R.value;
    })()) {
      r.status = "feedback", wr(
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
          activationId: r.activationId,
          attemptId: r.attemptId,
          depth: 0
        },
        this.getEventHooks()
      );
      const R = this.activeEventActions.slice(y).filter((_) => _.wait === "all").reduce((_, C) => Math.max(_, C.endAtFeedbackMs), E);
      this.activeBlockingActivityId === i.id && (i.feedbackBarrier === "manualContinue" || i.feedbackBarrier === "afterBlockingActions" && R > this.session.feedbackTimeMs) ? this.pendingBarrier = {
        activityId: i.id,
        requiredActionEndMs: R,
        pendingCompletion: i.feedbackBarrier !== "manualContinue",
        pendingNavigationSceneId: d
      } : (r.status = "completed", this.activeBlockingActivityId = null, this.session.status = "playing", d && this.requestNavigation(d));
    } else {
      const R = i.retries.maximumAttempts;
      if (i.retries.allowed && (R === void 0 || r.attempts < R)) {
        if (r.status = "active", r.attemptId = Ja("att"), i.retries.resetSelection) {
          const _ = ig(i, this.session.randomSeed, r.startedAtFeedbackMs);
          this.session.activities[i.id] = {
            ..._,
            activationId: r.activationId,
            attemptId: r.attemptId,
            attempts: r.attempts,
            correctCount: r.correctCount,
            incorrectCount: r.incorrectCount,
            lastResult: r.lastResult
          };
        }
      } else
        r.status = "completed", this.activeBlockingActivityId = null, this.session.status = "playing";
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
    const r = this.activeInputActivityId;
    if (r) {
      const u = this.doc.activities[r];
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
    return g1(
      this.doc,
      this.session.sceneId,
      this.session.sceneTimeMs,
      this.session.feedbackTimeMs,
      this.activeEventActions
    );
  }
}
function rg(l, i) {
  (i == null || i > l.length) && (i = l.length);
  for (var r = 0, u = Array(i); r < i; r++) u[r] = l[r];
  return u;
}
function O1(l) {
  if (Array.isArray(l)) return l;
}
function w1(l, i) {
  var r = l == null ? null : typeof Symbol < "u" && l[Symbol.iterator] || l["@@iterator"];
  if (r != null) {
    var u, d, m, y, b = [], E = !0, M = !1;
    try {
      if (m = (r = r.call(l)).next, i !== 0) for (; !(E = (u = m.call(r)).done) && (b.push(u.value), b.length !== i); E = !0) ;
    } catch (R) {
      M = !0, d = R;
    } finally {
      try {
        if (!E && r.return != null && (y = r.return(), Object(y) !== y)) return;
      } finally {
        if (M) throw d;
      }
    }
    return b;
  }
}
function C1() {
  throw new TypeError(\`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.\`);
}
function R1(l, i) {
  return O1(l) || w1(l, i) || N1(l, i) || C1();
}
function N1(l, i) {
  if (l) {
    if (typeof l == "string") return rg(l, i);
    var r = {}.toString.call(l).slice(8, -1);
    return r === "Object" && l.constructor && (r = l.constructor.name), r === "Map" || r === "Set" ? Array.from(l) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? rg(l, i) : void 0;
  }
}
const Yg = Object.entries, D1 = Object.keys, lg = Object.setPrototypeOf, z1 = Object.isFrozen, Vg = Object.getPrototypeOf, Kg = Object.getOwnPropertyDescriptor;
let In = Object.freeze, hn = Object.seal, Sl = Object.create, Gg = typeof Reflect < "u" && Reflect, mf = Gg.apply, um = Gg.construct;
In || (In = function(i) {
  return i;
});
hn || (hn = function(i) {
  return i;
});
mf || (mf = function(i, r) {
  for (var u = arguments.length, d = new Array(u > 2 ? u - 2 : 0), m = 2; m < u; m++) d[m - 2] = arguments[m];
  return i.apply(r, d);
});
um || (um = function(i) {
  for (var r = arguments.length, u = new Array(r > 1 ? r - 1 : 0), d = 1; d < r; d++) u[d - 1] = arguments[d];
  return new i(...u);
});
const ji = Jt(Array.prototype.forEach), I1 = Jt(Array.prototype.lastIndexOf), sg = Jt(Array.prototype.pop), vo = Jt(Array.prototype.push), ug = Jt(Array.prototype.slice), j1 = Jt(Array.prototype.splice), lu = Array.isArray, Hh = hm(Set), qh = Jt(Set.prototype.add), yo = Jt(Set.prototype.has), B1 = Jt(Set.prototype.delete), U1 = hm(Map), og = Jt(Map.prototype.get), cg = Jt(Map.prototype.set), Rr = Jt(String.prototype.toLowerCase), Yh = Jt(String.prototype.toString), L1 = Jt(String.prototype.match), go = Jt(String.prototype.replace), Vh = Jt(String.prototype.indexOf), H1 = Jt(String.prototype.trim), q1 = Jt(Number.prototype.toString), Y1 = Jt(Boolean.prototype.toString), fg = typeof BigInt > "u" ? null : Jt(BigInt.prototype.toString), dg = typeof Symbol > "u" ? null : Jt(Symbol.prototype.toString), oa = Jt(Object.prototype.hasOwnProperty), bo = Jt(Object.prototype.toString), V1 = RegExp.prototype.test, An = function(i, r) {
  return i instanceof RegExp && (i.lastIndex = 0), mf(V1, i, [r]);
}, er = hm(TypeError);
function Jt(l) {
  return function(i) {
    for (var r = arguments.length, u = new Array(r > 1 ? r - 1 : 0), d = 1; d < r; d++) u[d - 1] = arguments[d];
    return mf(l, i, u);
  };
}
function hm(l) {
  return function() {
    for (var i = arguments.length, r = new Array(i), u = 0; u < i; u++) r[u] = arguments[u];
    return um(l, r);
  };
}
function zt(l, i) {
  let r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Rr;
  if (lg && lg(l, null), !lu(i)) return l;
  let u = i.length;
  for (; u--; ) {
    let d = i[u];
    if (typeof d == "string") {
      const m = r(d);
      m !== d && (z1(i) || (i[u] = m), d = m);
    }
    l[d] = !0;
  }
  return l;
}
function K1(l) {
  for (let i = 0; i < l.length; i++) oa(l, i) || (l[i] = null);
  return l;
}
function pf(l) {
  const i = Sl(null);
  for (const u of Yg(l)) {
    var r = R1(u, 2);
    const d = r[0], m = r[1];
    oa(l, d) && (lu(m) ? i[d] = K1(m) : m && typeof m == "object" && m.constructor === Object ? i[d] = pf(m) : i[d] = m);
  }
  return i;
}
function xo(l) {
  const i = Sl(null), r = D1(l);
  let u = r.length;
  for (; u--; ) i[r[u]] = l[r[u]];
  return i;
}
function G1(l) {
  switch (typeof l) {
    case "string":
      return l;
    case "number":
      return q1(l);
    case "boolean":
      return Y1(l);
    case "bigint":
      return fg ? fg(l) : "0";
    case "symbol":
      return dg ? dg(l) : "Symbol()";
    case "undefined":
      return bo(l);
    case "function":
    case "object": {
      if (l === null) return bo(l);
      const i = l, r = Fa(i, "toString");
      if (typeof r == "function") {
        const u = r(i);
        return typeof u == "string" ? u : bo(u);
      }
      return bo(l);
    }
    default:
      return bo(l);
  }
}
function Fa(l, i) {
  for (; l !== null; ) {
    const u = Kg(l, i);
    if (u) {
      if (u.get) return Jt(u.get);
      if (typeof u.value == "function") return Jt(u.value);
    }
    l = Vg(l);
  }
  function r() {
    return null;
  }
  return r;
}
function X1(l, i) {
  for (; l !== null; ) {
    const r = Kg(l, i);
    if (r) return r.get ? Jt(r.get) : null;
    l = Vg(l);
  }
  return null;
}
function Z1(l) {
  if (!l) return !1;
  try {
    return An(l, ""), !0;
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
]), Q1 = In([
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
]), $1 = In([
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
]), P1 = hn(/{{[\\w\\W]*|^[\\w\\W]*}}/g), F1 = hn(/<%[\\w\\W]*|^[\\w\\W]*%>/g), J1 = hn(/\\\${[\\w\\W]*/g), yg = hn(/{{|}}|\\\${|<%|%>/), W1 = hn(/[^\\t\\n\\f\\r ]/), gg = hn(/\\u0000/g), eS = hn(/^data-[\\-\\w.\\u00B7-\\uFFFF]+$/), tS = hn(/^aria-[\\-\\w]+$/), bg = hn(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\\-]+(?:[^a-z+.\\-:]|$))/i), nS = hn(/^(?:\\w+script|data):/i), aS = hn(/[\\u0000-\\u0020\\u00A0\\u1680\\u180E\\u2000-\\u2029\\u205F\\u3000]/g), iS = hn(/^html$/i), rS = hn(/^[a-z][.\\w]*(-[.\\w]+)+$/i), Qh = hn(/<[/\\w!]/g), lS = hn(/<[/\\w]/g), sS = hn(/<[/\\w]|^-?>|--!?>|<!-$/g), uS = hn(/<\\/no(script|embed|frames)/i), _g = hn(/\\/>/i), oS = hn(/((--!?|])>)|<\\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), cS = hn(/^[\\r\\n\\t ]+/), sn = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, fS = In(zt({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), dS = In(zt({}, ["textarea", "title"])), hS = In(zt({}, [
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
])), mS = function() {
  return typeof window > "u" ? null : window;
}, pS = function(i, r) {
  if (typeof i != "object" || typeof i.createPolicy != "function") return null;
  let u = null;
  const d = "data-tt-policy-suffix";
  r && r.hasAttribute(d) && (u = r.getAttribute(d));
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
}, bl = function(i, r, u, d) {
  return oa(i, r) && lu(i[r]) ? zt(d.base ? xo(d.base) : {}, i[r], d.transform) : u;
}, $h = function(i, r, u) {
  const d = oa(i, r) ? i[r] : void 0;
  return d && typeof d == "object" ? pf(d) : u;
};
function Xg() {
  let l = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : mS();
  const i = (Se) => Xg(Se);
  if (i.version = "3.5.0", i.removed = [], !l || !l.document || l.document.nodeType !== sn.document || !l.Element)
    return i.isSupported = !1, i;
  let r = l.document;
  const u = r, d = u.currentScript, m = l.HTMLTemplateElement, y = l.Node, b = l.Element, E = l.NodeFilter, M = l.DOMParser, R = l.trustedTypes, _ = b.prototype, C = Fa(_, "cloneNode"), z = Fa(_, "remove"), w = Fa(_, "removeChild"), K = Fa(_, "removeAttributeNode"), fe = Fa(_, "nextSibling"), me = Fa(_, "childNodes"), oe = Fa(_, "parentNode"), J = Fa(_, "shadowRoot"), xe = Fa(_, "attributes"), Ce = y && y.prototype ? Fa(y.prototype, "nodeType") : null, Ie = y && y.prototype ? Fa(y.prototype, "nodeName") : null, Te = y && y.prototype ? Fa(y.prototype, "ownerDocument") : null, ye = function(T) {
    return Ce ? Ce(T) : T.nodeType;
  }, He = function(T) {
    return Ie ? Ie(T) : T.nodeName;
  }, he = X1(_, "namespaceURI"), Ze = function(T) {
    return he ? he(T) : T.namespaceURI;
  }, ot = function(T) {
    return ye(T) === sn.element ? xe(T) : null;
  };
  if (typeof m == "function") {
    const Se = r.createElement("template");
    Se.content && Se.content.ownerDocument && (r = Se.content.ownerDocument);
  }
  let ht, jt = "", _t, _e = !1, we = 0;
  const L = function() {
    if (we > 0) throw er('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, pe = function(T) {
    L(), we++;
    try {
      return ht.createHTML(T);
    } finally {
      we--;
    }
  }, Ye = function(T) {
    return ht && Tl ? pe(T) : T;
  }, nt = function(T) {
    L(), we++;
    try {
      return ht.createScriptURL(T);
    } finally {
      we--;
    }
  }, Wt = function() {
    return _e || (_t = pS(R, d), _e = !0), _t;
  }, Ut = r, j = Ut.implementation, ce = Ut.createNodeIterator, Ve = Ut.createDocumentFragment, je = Ut.getElementsByTagName, pt = u.importNode;
  let Pe = Sg();
  i.isSupported = typeof Yg == "function" && typeof oe == "function" && j && j.createHTMLDocument !== void 0;
  const St = P1, Be = F1, et = J1, En = eS, Bi = tS, ca = nS, un = aS, en = rS;
  let Nt = bg, ve = null;
  const Sa = zt({}, [
    ...hg,
    ...Kh,
    ...Gh,
    ...Xh,
    ...mg
  ]);
  let Tt = null;
  const Lt = zt({}, [
    ...pg,
    ...Zh,
    ...vg,
    ...$c
  ]);
  let ft = null, mn = null, yi = null;
  const Qt = Object.seal(Sl(null, {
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
  let Re = null;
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
  ]), Ee = "http://www.w3.org/1998/Math/MathML", Ha = "http://www.w3.org/2000/svg", qn = "http://www.w3.org/1999/xhtml";
  let Qn = qn, ni = !1, Ti = null;
  const Br = zt({}, [
    Ee,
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
  let at = null, $t = null, sr = null;
  const ra = r.createElement("form"), nn = function(T) {
    return T instanceof RegExp || T instanceof Function;
  }, on = function() {
    let T = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!T || typeof T != "object") && (T = {}), T = pf(T), Ai = os.indexOf(T.PARSER_MEDIA_TYPE) === -1 ? Hi : T.PARSER_MEDIA_TYPE, at = Ai === "application/xhtml+xml" ? Yh : Rr, ve = bl(T, "ALLOWED_TAGS", Sa, { transform: at }), Tt = bl(T, "ALLOWED_ATTR", Lt, { transform: at }), Ti = bl(T, "ALLOWED_NAMESPACES", Br, { transform: Yh }), ti = bl(T, "ADD_URI_SAFE_ATTR", lr, {
      transform: at,
      base: lr
    }), Re = bl(T, "ADD_DATA_URI_TAGS", Li, {
      transform: at,
      base: Li
    }), tn = bl(T, "FORBID_CONTENTS", bn, { transform: at }), mn = bl(T, "FORBID_TAGS", Sl(null), { transform: at }), yi = bl(T, "FORBID_ATTR", Sl(null), { transform: at }), Zn = oa(T, "USE_PROFILES") ? T.USE_PROFILES && typeof T.USE_PROFILES == "object" ? pf(T.USE_PROFILES) : T.USE_PROFILES : !1, gi = T.ALLOW_ARIA_ATTR !== !1, bi = T.ALLOW_DATA_ATTR !== !1, na = T.ALLOW_UNKNOWN_PROTOCOLS || !1, Wa = T.ALLOW_SELF_CLOSE_IN_ATTR !== !1, Gn = T.SAFE_FOR_TEMPLATES || !1, Mn = T.SAFE_FOR_XML !== !1, Ua = T.WHOLE_DOCUMENT || !1, Si = T.RETURN_DOM || !1, kn = T.RETURN_DOM_FRAGMENT || !1, Tl = T.RETURN_TRUSTED_TYPE || !1, jr = T.FORCE_BODY || !1, La = T.SANITIZE_DOM !== !1, ir = T.SANITIZE_NAMED_PROPS || !1, xi = T.KEEP_CONTENT !== !1, Ui = T.IN_PLACE || !1, Nt = Z1(T.ALLOWED_URI_REGEXP) ? T.ALLOWED_URI_REGEXP : bg, Qn = typeof T.NAMESPACE == "string" ? T.NAMESPACE : qn, Ur = $h(T, "MATHML_TEXT_INTEGRATION_POINTS", ou), ia = $h(T, "HTML_INTEGRATION_POINTS", ai);
    const B = $h(T, "CUSTOM_ELEMENT_HANDLING", Al);
    if (ft = Sl(null), oa(B, "tagNameCheck") && nn(B.tagNameCheck) && (ft.tagNameCheck = B.tagNameCheck), oa(B, "attributeNameCheck") && nn(B.attributeNameCheck) && (ft.attributeNameCheck = B.attributeNameCheck), oa(B, "allowCustomizedBuiltInElements") && typeof B.allowCustomizedBuiltInElements == "boolean" && (ft.allowCustomizedBuiltInElements = B.allowCustomizedBuiltInElements), hn(ft), Gn && (bi = !1), kn && (Si = !0), Zn && ((oa(T, "ALLOWED_TAGS") || oa(T, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), ve = zt({}, mg), Tt = Sl(null), Zn.html === !0 && (zt(ve, hg), zt(Tt, pg)), Zn.svg === !0 && (zt(ve, Kh), zt(Tt, Zh), zt(Tt, $c)), Zn.svgFilters === !0 && (zt(ve, Gh), zt(Tt, Zh), zt(Tt, $c)), Zn.mathMl === !0 && (zt(ve, Xh), zt(Tt, vg), zt(Tt, $c))), Qt.tagCheck = null, Qt.attributeCheck = null, oa(T, "ADD_TAGS") && (typeof T.ADD_TAGS == "function" ? Qt.tagCheck = T.ADD_TAGS : lu(T.ADD_TAGS) && (ve === Sa && (ve = xo(ve)), zt(ve, T.ADD_TAGS, at))), oa(T, "ADD_ATTR") && (typeof T.ADD_ATTR == "function" ? Qt.attributeCheck = T.ADD_ATTR : lu(T.ADD_ATTR) && (Tt === Lt && (Tt = xo(Tt)), zt(Tt, T.ADD_ATTR, at))), oa(T, "ADD_FORBID_CONTENTS") && lu(T.ADD_FORBID_CONTENTS) && (tn === bn && (tn = xo(tn)), zt(tn, T.ADD_FORBID_CONTENTS, at)), xi && (ve["#text"] = !0), Ua && zt(ve, [
      "html",
      "head",
      "body"
    ]), ve.table && (ve.tbody = !0, delete mn.tbody), T.TRUSTED_TYPES_POLICY) {
      if (typeof T.TRUSTED_TYPES_POLICY.createHTML != "function") throw er('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof T.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw er('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const P = ht;
      ht = T.TRUSTED_TYPES_POLICY;
      try {
        jt = pe("");
      } catch (ae) {
        throw ht = P, ae;
      }
    } else T.TRUSTED_TYPES_POLICY === null ? (ht = void 0, jt = "") : (ht === void 0 && (ht = Wt()), ht && typeof jt == "string" && (jt = pe("")));
    $t = In(T);
  }, Ei = zt({}, [
    ...Kh,
    ...Gh,
    ...Q1
  ]), Ta = zt({}, [...Xh, ...$1]), qi = function(T, B, P) {
    return B === qn ? T === "svg" : B === Ee ? T === "svg" && (P === "annotation-xml" || Ur[P]) : !!Ei[T];
  }, ii = function(T, B, P) {
    return B === qn ? T === "math" : B === Ha ? T === "math" && ia[P] : !!Ta[T];
  }, ur = function(T, B, P) {
    return B === Ha && !ia[P] || B === Ee && !Ur[P] ? !1 : !Ta[T] && (us[T] || !Ei[T]);
  }, or = function(T) {
    const B = Ze(T), P = Rr(He(T)), ae = oe(T);
    let Me = Qn, Qe = "template";
    return ae && ye(ae) === sn.element && (Me = Ze(ae), Qe = Rr(He(ae))), Ti[B] ? B === Ha ? qi(P, Me, Qe) : B === Ee ? ii(P, Me, Qe) : B === qn ? ur(P, Me, Qe) : Ai === "application/xhtml+xml" : !1;
  }, fa = function(T) {
    vo(i.removed, { element: T }), Lr(T);
    try {
      oe(T).removeChild(T);
    } catch {
      if (z(T), !oe(T)) throw er("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, la = function(T, B, P) {
    try {
      K(T, B);
    } catch {
      try {
        T.removeAttribute(P);
      } catch {
      }
    }
  }, ri = function(T) {
    mt(T);
    const B = me(T);
    B && ji(ug(B), (P) => {
      try {
        w(T, P);
      } catch {
      }
    }), ye(T) === sn.element && li(T, !1);
  }, _n = function(T, B, P) {
    if (!P) try {
      P = B.getAttributeNode(T);
    } catch {
      P = null;
    }
    if (vo(i.removed, {
      attribute: P || null,
      from: B
    }), P) la(B, P, T);
    else try {
      B.removeAttribute(T);
    } catch {
    }
    if (T === "is")
      if (Si || kn) try {
        fa(B);
      } catch {
      }
      else try {
        B.setAttribute(T, "");
      } catch {
      }
  }, li = function(T, B) {
    const P = xe(T);
    if (P)
      for (let ae = P.length - 1; ae >= 0; --ae) {
        const Me = P[ae], Qe = Me && Me.name;
        typeof Qe == "string" && !(B && Tt[at(Qe)]) && la(T, Me, Qe);
      }
  }, Aa = function(T, B) {
    let P = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const ae = [T];
    for (; ae.length > 0; ) {
      const Me = ae.pop();
      if (B(Me) === !1) continue;
      if (P && ye(Me) === sn.element) {
        const Ue = J(Me);
        Ya(Ue) && ae.push(Ue);
      }
      const Qe = me(Me);
      if (Qe) for (let Ue = Qe.length - 1; Ue >= 0; --Ue) ae.push(Qe[Ue]);
    }
  }, mt = function(T) {
    Aa(T, (B) => {
      ye(B) === sn.element && li(B, !0);
    });
  }, Yi = function(T) {
    const B = [];
    return Aa(T, (P) => {
      B.push(P);
    }, !0), B;
  }, El = function(T, B) {
    const P = Hh();
    ji(Yi(T), (ae) => {
      ye(ae) === sn.element && qh(P, ae);
    }), ji(B, (ae) => {
      ye(ae) === sn.element && !yo(P, ae) && li(ae, !0);
    });
  }, qa = function(T, B) {
    let P = !1;
    return ji(i.removed, (ae) => {
      ae.element && (P = P || ae.element === T, mt(ae.element));
    }), El(T, B), P;
  }, da = function(T, B) {
    ri(T), qa(T, B);
  }, jn = 8, cs = function(T, B) {
    const P = aa;
    let ae = null;
    const Me = () => (ae || (ae = Hh(), ji(B, (Qe) => {
      qh(ae, Qe);
    })), ae);
    for (let Qe = 0; ; Qe++) {
      const Ue = Yi(T), Ot = [T];
      let Bn = !1;
      if (ji(Ue, (Un) => {
        ye(Un) === sn.documentFragment ? vo(Ot, Un) : !Bn && !yo(P, Un) && (Bn = yo(Me(), Un));
      }), !Bn) return;
      if (Qe >= jn) throw er("the tree kept changing during in-place sanitization; refusing to return it");
      ji(Ot, (Un, pn) => {
        Ml(Un, pn > 0, T, Me());
      });
    }
  }, Ml = function(T, B, P, ae) {
    const Me = Ea(T);
    let Qe;
    for (; Qe = Me.nextNode(); )
      !yo(ae, Qe) || yo(aa, Qe) || (B && On(Pe.uponSanitizeShadowNode, Qe, null), oi(Qe, P));
  }, cr = function(T) {
    if (!aa) return;
    qh(aa, T);
    const B = og(Xn, T);
    if (B !== void 0) {
      if (B >= jn) throw er("the tree kept changing during in-place sanitization; refusing to return it");
      cg(Xn, T, B + 1);
    }
  }, Lr = function(T) {
    aa && (B1(aa, T), og(Xn, T) === void 0 && cg(Xn, T, 0));
  }, xt = function(T, B) {
    return Mn ? T === "patchsrc" ? !0 : T === "for" && B !== "label" && B !== "output" : !1;
  }, si = function(T) {
    Mn && Aa(T, (B) => {
      const P = ye(B);
      if (P === sn.processingInstruction || P === sn.comment && An(lS, B.data)) {
        try {
          z(B);
        } catch {
        }
        return !1;
      }
      if (P === sn.element) {
        const ae = B, Me = at(He(B));
        try {
          ae.hasAttribute && ae.hasAttribute("patchsrc") && ae.removeAttribute("patchsrc"), ae.hasAttribute && ae.hasAttribute("for") && xt("for", Me) && ae.removeAttribute("for");
        } catch {
        }
      }
      return !0;
    });
  }, Vi = function(T) {
    let B = null, P = null;
    if (jr) T = "<remove></remove>" + T;
    else {
      const Qe = L1(T, cS);
      P = Qe && Qe[0];
    }
    Ai === "application/xhtml+xml" && Qn === qn && (T = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + T + "</body></html>");
    const ae = ht ? pe(T) : T;
    if (Qn === qn) try {
      B = new M().parseFromString(ae, Ai);
    } catch {
    }
    if (!B || !B.documentElement) {
      B = j.createDocument(Qn, "template", null);
      try {
        B.documentElement.innerHTML = ni ? jt : ae;
      } catch {
      }
    }
    const Me = B.body || B.documentElement;
    return T && P && Me.insertBefore(r.createTextNode(P), Me.childNodes[0] || null), Qn === qn ? je.call(B, Ua ? "html" : "body")[0] : Ua ? B.documentElement : Me;
  }, Ea = function(T) {
    let B = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const P = Te ? Te(T) : T.ownerDocument;
    return ce.call(P || T, T, (B ? 0 : E.SHOW_ELEMENT) | E.SHOW_COMMENT | E.SHOW_TEXT | E.SHOW_PROCESSING_INSTRUCTION | E.SHOW_CDATA_SECTION, null);
  }, $n = function(T) {
    return T = go(T, St, " "), T = go(T, Be, " "), T = go(T, et, " "), T;
  }, tt = function(T) {
    var B;
    fr(T);
    const P = (B = T.querySelectorAll) === null || B === void 0 ? void 0 : B.call(T, "template");
    P && ji(P, (ae) => {
      Ya(ae.content) && tt(ae.content);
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
  ]), Hr = function(T) {
    var B;
    if (Ai === "application/xhtml+xml") return;
    const P = (B = T.querySelectorAll) === null || B === void 0 ? void 0 : B.call(T, fs);
    !P || P.length === 0 || ji(P, (ae) => {
      ji(ug(me(ae)), (Me) => {
        const Qe = ye(Me);
        if (!(Qe === sn.text ? An(W1, Me.data) : Qe === sn.element && !cu[Rr(He(Me))])) return;
        let Ue = ae;
        for (; Ue && Rr(He(Ue)) !== "table"; ) Ue = Ue === T ? null : oe(Ue);
        const Ot = Ue && Ue !== T ? oe(Ue) : null;
        if (Ot) try {
          Ot.insertBefore(Me, Ue);
        } catch {
        }
      });
    });
  }, fr = function(T) {
    Hr(T), T.normalize();
    const B = Ea(T, !0);
    let P = null, ae = B.nextNode();
    for (; ae; ) {
      let Me = ae.data;
      if (An(gg, Me) && (Me = go(Me, gg, ""), ae.data = Me), An(yg, Me) && (Me = $n(Me), ae.data = Me), Me && ye(ae) === sn.text) {
        if (P) {
          const Qe = P.data, Ue = Qe[Qe.length - 1] + Me[0];
          An(yg, Ue) && (P.data = $n(Qe + Me[0]));
        }
        P = ae;
      }
      ae = B.nextNode();
    }
  }, Mi = function(T) {
    const B = Ie ? Ie(T) : null;
    return typeof B != "string" || at(B) !== "form" ? !1 : typeof T.nodeName != "string" || typeof T.textContent != "string" || typeof T.removeChild != "function" || T.attributes !== xe(T) || typeof T.removeAttribute != "function" || typeof T.removeAttributeNode != "function" || typeof T.getAttributeNode != "function" || typeof T.setAttribute != "function" || typeof T.namespaceURI != "string" || typeof T.insertBefore != "function" || typeof T.hasChildNodes != "function" || T.nodeType !== Ce(T) || T.childNodes !== me(T);
  }, Sn = function(T) {
    if (!Ce || typeof T != "object" || T === null) return null;
    try {
      const B = Ce(T);
      return typeof B == "number" ? B : null;
    } catch {
      return null;
    }
  }, Ya = function(T) {
    return Sn(T) === sn.documentFragment;
  }, ki = function(T) {
    return Sn(T) !== null;
  };
  function On(Se, T, B) {
    Se.length !== 0 && ji(Se, (P) => {
      P.call(i, T, B, $t);
    });
  }
  const Ma = function(T, B) {
    const P = !!hS[B], ae = !!fS[B];
    return !P && !ae && !dS[B] || Ze(T) !== qn ? !1 : P ? T.hasChildNodes() : ki(T.firstElementChild) ? !0 : ae && typeof T.textContent == "string" && An(Qh, T.textContent);
  }, ds = function(T, B, P) {
    return !!(Mn && P === sn.element && T.hasChildNodes() && !ki(T.firstElementChild) && An(Qh, T.textContent) && An(Qh, T.innerHTML) || Mn && P === sn.element && Ma(T, B) || P === sn.processingInstruction || Mn && P === sn.comment && An(sS, T.data));
  }, ka = function(T, B) {
    if (T instanceof RegExp) return An(T, B);
    if (T instanceof Function) {
      for (var P = arguments.length, ae = new Array(P > 2 ? P - 2 : 0), Me = 2; Me < P; Me++) ae[Me - 2] = arguments[Me];
      return !!T(B, ...ae);
    }
    return !1;
  }, ui = function(T, B, P) {
    if (!mn[B] && kl(B) && ka(ft.tagNameCheck, B)) return !1;
    if (xi && !tn[B] && !tn[Rr(B)]) {
      const ae = oe(T), Me = me(T);
      if (Me && ae) {
        const Qe = Me.length;
        for (let Ue = Qe - 1; Ue >= 0; --Ue) {
          const Ot = T === P ? C(Me[Ue], !0) : Me[Ue];
          ae.insertBefore(Ot, fe(T));
        }
      }
    }
    return fa(T), !0;
  }, qr = function(T, B, P, ae) {
    return T.length === 0 ? B : B === P || B === ae ? xo(B) : B;
  }, Ki = function(T, B) {
    return T === B || oe(T) !== null ? !1 : (Ui && mt(T), Lr(T), !0);
  }, dr = function(T, B) {
    if (cr(T), On(Pe.beforeSanitizeElements, T, null), Ki(T, B)) return !0;
    if (Mi(T))
      return fa(T), !0;
    const P = at(He(T)), ae = ye(T);
    if (ve = qr(Pe.uponSanitizeElement, ve, Sa, _i), On(Pe.uponSanitizeElement, T, {
      tagName: P,
      allowedTags: ve
    }), Ki(T, B)) return !0;
    if (ds(T, P, ae))
      return fa(T), !0;
    if ((mn[P] || !(Qt.tagCheck instanceof Function && Qt.tagCheck(P)) && !ve[P]) && ui(T, P, B)) return !0;
    if (ae === sn.element && !or(T) || (P === "noscript" || P === "noembed" || P === "noframes") && An(uS, T.innerHTML))
      return fa(T), !0;
    if (Gn && ae === sn.text) {
      const Me = T.textContent, Qe = $n(Me);
      Me !== Qe && (vo(i.removed, { element: T.cloneNode() }), T.textContent = Qe);
    }
    return On(Pe.afterSanitizeElements, T, null), Ki(T, B);
  }, hr = function(T, B, P) {
    if (yi[B] || xt(B, T) || La && (B === "id" || B === "name") && (P in r || P in ra)) return !1;
    const ae = Tt[B] || Qt.attributeCheck instanceof Function && Qt.attributeCheck(B, T);
    if (bi && An(En, B) || gi && An(Bi, B)) return !0;
    if (!ae) return kl(T) && ka(ft.tagNameCheck, T) && ka(ft.attributeNameCheck, B, T) || B === "is" && ft.allowCustomizedBuiltInElements && ka(ft.tagNameCheck, P);
    if (ti[B]) return !0;
    const Me = go(P, un, "");
    return An(Nt, Me) || (B === "src" || B === "xlink:href" || B === "href") && T !== "script" && Vh(P, "data:") === 0 && Re[T] || na && !An(ca, Me) ? !0 : !P;
  }, Yr = zt({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), kl = function(T) {
    return !Yr[Rr(T)] && An(en, T);
  }, Vr = function(T, B, P, ae) {
    if (ht && typeof R == "object" && typeof R.getAttributeType == "function" && !P) switch (R.getAttributeType(T, B)) {
      case "TrustedHTML":
        return pe(ae);
      case "TrustedScriptURL":
        return nt(ae);
    }
    return ae;
  }, ha = function(T, B, P, ae) {
    try {
      return P ? T.setAttributeNS(P, B, ae) : T.setAttribute(B, ae), Mi(T) ? (fa(T), !1) : !0;
    } catch {
      return _n(B, T), !1;
    }
  }, Kr = function(T, B) {
    return Mn && An(oS, B) ? !0 : Rr(T) === "attributename" && Vh(B, "href") !== -1;
  }, Ol = function(T, B) {
    if (On(Pe.beforeSanitizeAttributes, T, null), Ki(T, B)) return;
    const P = ot(T);
    if (!P || Mi(T)) return;
    Tt = qr(Pe.uponSanitizeAttribute, Tt, Lt, ei);
    const ae = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: Tt,
      forceKeepAttr: void 0
    };
    let Me = P.length;
    const Qe = at(He(T));
    for (; Me--; ) {
      const Ue = P[Me];
      if (!Ue) continue;
      const Ot = Ue.name, Bn = Ue.namespaceURI, Un = Ue.value, pn = at(Ot), an = Un;
      let Bt = Ot === "value" ? an : H1(an), Oa = !1;
      if (ae.attrName = pn, ae.attrValue = Bt, ae.keepAttr = !0, ae.forceKeepAttr = void 0, On(Pe.uponSanitizeAttribute, T, ae), Bt = ae.attrValue, ir && (pn === "id" || pn === "name") && Vh(Bt, rr) !== 0 && (_n(Ot, T, Ue), Bt = rr + Bt, Oa = !0), Kr(Ot, Bt)) {
        _n(Ot, T, Ue);
        continue;
      }
      if (!ae.forceKeepAttr) {
        if (!ae.keepAttr) {
          _n(Ot, T, Ue);
          continue;
        }
        if (!Wa && An(_g, Bt)) {
          _n(Ot, T, Ue);
          continue;
        }
        if (Gn && (Bt = $n(Bt)), !hr(Qe, pn, Bt)) {
          _n(Ot, T, Ue);
          continue;
        }
        Bt = Vr(Qe, pn, Bn, Bt), Bt !== an && ha(T, Ot, Bn, Bt) && Oa && sg(i.removed);
      }
    }
    On(Pe.afterSanitizeAttributes, T, null), Ki(T, B);
  }, oi = function(T, B) {
    dr(T, B), Ol(T, B), Ya(T.content) && cn(T.content);
  }, cn = function(T) {
    let B = null;
    const P = Ea(T);
    for (On(Pe.beforeSanitizeShadowDOM, T, null); B = P.nextNode(); )
      if (On(Pe.uponSanitizeShadowNode, B, null), oi(B, T), ye(B) === sn.element) {
        const ae = J(B);
        Ya(ae) && (Va(ae), cn(ae));
      }
    Gn && fr(T), On(Pe.afterSanitizeShadowDOM, T, null);
  }, Va = function(T) {
    const B = [{
      node: T,
      shadow: null
    }];
    for (; B.length > 0; ) {
      const P = B.pop();
      if (P.shadow) {
        cn(P.shadow);
        continue;
      }
      const ae = P.node, Me = ye(ae) === sn.element, Qe = me(ae);
      if (Qe) for (let Ue = Qe.length - 1; Ue >= 0; --Ue) B.push({
        node: Qe[Ue],
        shadow: null
      });
      if (Me) {
        const Ue = Ie ? Ie(ae) : null;
        if (typeof Ue == "string" && at(Ue) === "template") {
          const Ot = ae.content;
          Ya(Ot) && B.push({
            node: Ot,
            shadow: null
          });
        }
      }
      if (Me) {
        const Ue = J(ae);
        Ya(Ue) && B.push({
          node: null,
          shadow: Ue
        }, {
          node: Ue,
          shadow: null
        });
      }
    }
  }, wl = function(T) {
    let B = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, P = null, ae = null, Me = null, Qe = null;
    if (ni = !T, ni && (T = "<!-->"), typeof T != "string" && !ki(T) && (T = G1(T), typeof T != "string"))
      throw er("dirty is not a string, aborting");
    if (!i.isSupported) return T;
    xa ? (ve = _i, Tt = ei) : on(B), sr = $t, i.removed = [];
    const Ue = Ui && typeof T != "string" && ki(T);
    let Ot = [];
    const Bn = aa, Un = Xn;
    if (Ue) {
      si(T), Ot = Yi(T);
      const Bt = He(T);
      if (typeof Bt == "string") {
        const Oa = at(Bt);
        if (!ve[Oa] || mn[Oa])
          throw da(T, Ot), er("root node is forbidden and cannot be sanitized in-place");
      }
      if (Mi(T))
        throw da(T, Ot), er("root node is clobbered and cannot be sanitized in-place");
      aa = Hh(), Xn = U1();
    } else if (ki(T))
      P = Vi("<!---->"), ae = P.ownerDocument.importNode(T, !0), ae.nodeType === sn.element && ae.nodeName === "BODY" || ae.nodeName === "HTML" ? P = ae : P.appendChild(ae), Va(P);
    else {
      if (!Si && !Gn && !Ua && T.indexOf("<") === -1) return Ye(T);
      if (P = Vi(T), !P) return Si ? null : Tl ? jt : "";
    }
    P && jr && fa(P.firstChild);
    const pn = Ue ? T : P;
    try {
      Ue && Va(T);
      const Bt = Ea(pn);
      for (; Me = Bt.nextNode(); ) oi(Me, pn);
      Ue && cs(T, Ot);
    } catch (Bt) {
      throw Ue && da(T, Ot), Bt;
    } finally {
      aa = Bn, Xn = Un;
    }
    if (Ue) {
      if (qa(T, Ot)) throw er("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return Gn && tt(T), T;
    }
    if (Si) {
      if (Gn && tt(P), kn)
        for (Qe = Ve.call(P.ownerDocument); P.firstChild; ) Qe.appendChild(P.firstChild);
      else Qe = P;
      return (Tt.shadowroot || Tt.shadowrootmode) && (Qe = pt.call(u, Qe, !0)), Qe;
    }
    Gn && fr(P);
    let an = Ua ? P.outerHTML : P.innerHTML;
    return Ua && ve["!doctype"] && P.ownerDocument && P.ownerDocument.doctype && P.ownerDocument.doctype.name && An(iS, P.ownerDocument.doctype.name) && (an = "<!DOCTYPE " + P.ownerDocument.doctype.name + \`>
\` + an), Ye(an);
  };
  return i.sanitize = function(Se) {
    let T = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const B = sr, P = ve, ae = Tt, Me = i.removed;
    sr = null;
    try {
      return wl(Se, T);
    } finally {
      sr = B, B && (xa || on(B), ve = P, Tt = ae, i.removed = Me);
    }
  }, i.setConfig = function() {
    let Se = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    on(Se), xa = !0, _i = ve, ei = Tt;
  }, i.clearConfig = function() {
    $t = null, xa = !1, _i = null, ei = null, ht = _t, jt = "";
  }, i.isValidAttribute = function(Se, T, B) {
    $t || on({});
    const P = at(Se), ae = at(T);
    return typeof B == "string" && (Kr(T, B) || !Wa && An(_g, B)) ? !1 : hr(P, ae, B);
  }, i.addHook = function(Se, T) {
    typeof T == "function" && oa(Pe, Se) && vo(Pe[Se], T);
  }, i.removeHook = function(Se, T) {
    if (oa(Pe, Se)) {
      if (T !== void 0) {
        const B = I1(Pe[Se], T);
        return B === -1 ? void 0 : j1(Pe[Se], B, 1)[0];
      }
      return sg(Pe[Se]);
    }
  }, i.removeHooks = function(Se) {
    oa(Pe, Se) && (Pe[Se] = []);
  }, i.removeAllHooks = function() {
    Pe = Sg();
  }, i;
}
Xg();
function vS(l, i) {
  const r = /<svg\\b([^>]*)>/i.exec(l), u = l.lastIndexOf("</svg>");
  if (!r || u < 0) return null;
  const d = r[1] ?? "";
  let m = l.slice(r.index + r[0].length, u), y = 0, b = 0;
  const E = /\\bviewBox\\s*=\\s*(['"])([^'"]+)\\1/i.exec(d);
  if (E) {
    const C = E[2].trim().split(/[\\s,]+/).map(Number);
    C.length === 4 && Number.isFinite(C[0]) && Number.isFinite(C[1]) && (y = -C[0], b = -C[1]);
  }
  const M = /* @__PURE__ */ new Set();
  if (m.replace(/\\bid\\s*=\\s*(['"])([^'"]+)\\1/gi, (C, z, w) => (M.add(w), C)), M.size > 0) {
    const C = i.replace(/[^a-zA-Z0-9_-]/g, "_");
    for (const z of M) {
      const w = z.replace(/[.*+?^\${}()|[\\]\\\\]/g, "\\\\$&"), K = \`\${C}_\${z}\`;
      m = m.replace(new RegExp(\`(\\\\bid\\\\s*=\\\\s*['"])\${w}(['"])\`, "g"), \`$1\${K}$2\`).replace(new RegExp(\`url\\\\(\\\\s*#\${w}\\\\s*\\\\)\`, "g"), \`url(#\${K})\`).replace(new RegExp(\`(\\\\b(?:xlink:)?href\\\\s*=\\\\s*['"])#\${w}(['"])\`, "g"), \`$1#\${K}$2\`);
    }
  }
  const R = /\\bfill\\s*=\\s*(['"])([^'"]+)\\1/i.exec(d), _ = /\\bstyle\\s*=\\s*(['"])([^'"]+)\\1/i.exec(d);
  return {
    innerHtml: m,
    translateX: y,
    translateY: b,
    rootFill: R?.[2],
    rootStyle: _?.[2]
  };
}
const _o = /* @__PURE__ */ new Map();
function yS(l, i) {
  if (!l.sourceSvg) return null;
  const r = \`\${l.id}:\${l.revision}:\${i}\`;
  if (_o.has(r))
    return _o.get(r) ?? null;
  const u = vS(l.sourceSvg, i);
  return _o.size > 400 && _o.clear(), _o.set(r, u), u;
}
function gS(l, i, r, u) {
  if (i.kind !== "character" && i.kind !== "artwork" && i.kind !== "image")
    return;
  if (u && u.objectId === i.id && l.poses[u.poseId])
    return u.poseId;
  if (r?.poseId && l.poses[r.poseId])
    return r.poseId;
  if ("poseOverrideId" in i && i.poseOverrideId && l.poses[i.poseOverrideId])
    return i.poseOverrideId;
  const d = l.assets[r?.overrideAssetId ?? i.assetId];
  if (d && (d.kind === "character" || d.kind === "artwork" || d.kind === "image"))
    return d.defaultPoseId;
}
function bS(l, i, r) {
  if (r) {
    if (r.artworkId) {
      const u = l.artworks[r.artworkId];
      return u ? { kind: "artwork", artwork: u, pose: r } : { kind: "missing", reason: \`Missing artwork for pose "\${r.name}"\` };
    }
    return r.imageSource ? {
      kind: "image",
      source: r.imageSource,
      intrinsicSize: r.intrinsicSize,
      pose: r
    } : { kind: "missing", reason: \`Pose "\${r.name}" has no artwork source\` };
  }
  if (i?.kind === "character") {
    const u = l.artworks[i.originalArtworkId];
    return u ? { kind: "artwork", artwork: u } : { kind: "missing", reason: \`Missing original artwork for \${i.name}\` };
  }
  if (i?.kind === "artwork") {
    const u = l.artworks[i.artworkId];
    return u ? { kind: "artwork", artwork: u } : { kind: "missing", reason: \`Missing artwork for \${i.name}\` };
  }
  return i?.kind === "image" ? {
    kind: "image",
    source: i.source,
    intrinsicSize: i.intrinsicSize
  } : { kind: "missing", reason: "Missing asset" };
}
function xg(l, i) {
  return l ? l.kind === "solid" ? l.color : "url(#" + i + ")" : "none";
}
function Tg(l, i, r, u) {
  if (!l || l.kind === "solid") return null;
  const d = [...l.stops].sort((y, b) => y.offset - b.offset).map((y) => /* @__PURE__ */ G.jsx(
    "stop",
    {
      offset: y.offset,
      stopColor: y.color,
      stopOpacity: y.opacity
    },
    y.id
  )), m = l.units === "objectBoundingBox";
  return l.kind === "linearGradient" ? /* @__PURE__ */ G.jsx(
    "linearGradient",
    {
      id: i,
      gradientUnits: m ? "objectBoundingBox" : "userSpaceOnUse",
      x1: m ? l.start.x : r + l.start.x,
      y1: m ? l.start.y : u + l.start.y,
      x2: m ? l.end.x : r + l.end.x,
      y2: m ? l.end.y : u + l.end.y,
      children: d
    }
  ) : /* @__PURE__ */ G.jsx(
    "radialGradient",
    {
      id: i,
      gradientUnits: m ? "objectBoundingBox" : "userSpaceOnUse",
      cx: m ? l.start.x : r + l.start.x,
      cy: m ? l.start.y : u + l.start.y,
      r: Math.max(
        1e-3,
        Math.hypot(l.end.x - l.start.x, l.end.y - l.start.y)
      ),
      children: d
    }
  );
}
const Zg = ({
  artwork: l,
  onSelectNode: i,
  selectedNodeIds: r = [],
  editingNodeId: u,
  onDoubleClickNode: d,
  renderEditingTextNode: m,
  opacity: y = 1
}) => {
  const b = Fc.useId();
  if (l.sourceSvg && l.revision === 1 && !i) {
    const M = yS(l, b);
    if (M) {
      const R = M.translateX !== 0 || M.translateY !== 0 ? \`translate(\${M.translateX} \${M.translateY})\` : void 0;
      return /* @__PURE__ */ G.jsx(
        "g",
        {
          opacity: y,
          transform: R,
          fill: M.rootFill,
          dangerouslySetInnerHTML: { __html: M.innerHtml }
        },
        \`svg-\${l.id}-\${l.revision}-\${b}\`
      );
    }
  }
  const E = (M, R = y) => {
    const _ = l.nodes[M];
    if (!_ || !_.visible) return null;
    const C = b + "-fill-" + _.id, z = b + "-stroke-" + _.id, w = _.appearance.fills.find((L) => L.enabled), K = w ? xg(w.paint, C) : "none", fe = w ? w.paint.opacity : 1, me = _.appearance.strokes.find(
      (L) => L.enabled !== !1
    ), oe = me ? xg(me.paint, z) : "none", J = me ? me.width : 0, { x: xe, y: Ce } = _.transform.position, { width: Ie, height: Te } = _.transform.size, ye = xe + Ie / 2, He = Ce + Te / 2, he = _.transform.rotationDeg, Ze = (_.transform.flipX ? -1 : 1) * (_.transform.scale?.x ?? 1), ot = (_.transform.flipY ? -1 : 1) * (_.transform.scale?.y ?? 1), ht = [];
    _.svgTransform && ht.push(_.svgTransform), he && ht.push(\`rotate(\${he} \${ye} \${He})\`), (Ze !== 1 || ot !== 1) && ht.push(
      \`translate(\${ye} \${He}) scale(\${Ze} \${ot}) translate(\${-ye} \${-He})\`
    );
    const jt = ht.length > 0 ? ht.join(" ") : void 0, _t = r.includes(_.id), _e = i ? (L) => {
      L.stopPropagation(), i(_.id, L);
    } : void 0;
    if (_.kind === "group")
      return /* @__PURE__ */ G.jsx(
        "g",
        {
          transform: jt,
          opacity: _.appearance.opacity * R,
          onMouseDown: _e,
          children: _.childIds.map((L) => E(L, 1))
        },
        _.id
      );
    let we = null;
    if (_.kind === "shape") {
      const L = _.geometry;
      if (L.kind === "rectangle")
        we = /* @__PURE__ */ G.jsx(
          "rect",
          {
            x: xe,
            y: Ce,
            width: Ie,
            height: Te,
            rx: L.radius,
            fill: K,
            fillOpacity: fe,
            stroke: oe,
            strokeWidth: J
          }
        );
      else if (L.kind === "ellipse")
        we = /* @__PURE__ */ G.jsx(
          "ellipse",
          {
            cx: ye,
            cy: He,
            rx: Ie / 2,
            ry: Te / 2,
            fill: K,
            fillOpacity: fe,
            stroke: oe,
            strokeWidth: J
          }
        );
      else if (L.kind === "polygon") {
        const pe = L.points.map((Ye) => \`\${xe + Ye.x},\${Ce + Ye.y}\`).join(" ");
        we = /* @__PURE__ */ G.jsx(
          "polygon",
          {
            points: pe,
            fill: K,
            fillOpacity: fe,
            stroke: oe,
            strokeWidth: J,
            strokeLinejoin: "round"
          }
        );
      } else if (L.kind === "star") {
        const pe = [], Ye = Math.max(3, L.points), nt = Math.min(Ie, Te) / 2, Wt = nt * L.innerRatio;
        for (let Ut = 0; Ut < Ye * 2; Ut++) {
          const j = Ut % 2 === 0 ? nt : Wt, ce = Math.PI / Ye * Ut - Math.PI / 2;
          pe.push(\`\${ye + Math.cos(ce) * j},\${He + Math.sin(ce) * j}\`);
        }
        we = /* @__PURE__ */ G.jsx(
          "polygon",
          {
            points: pe.join(" "),
            fill: K,
            fillOpacity: fe,
            stroke: oe,
            strokeWidth: J,
            strokeLinejoin: "round"
          }
        );
      } else if (L.kind === "line")
        we = /* @__PURE__ */ G.jsx(
          "line",
          {
            x1: xe + L.from.x,
            y1: Ce + L.from.y,
            x2: xe + L.to.x,
            y2: Ce + L.to.y,
            stroke: oe !== "none" ? oe : K,
            strokeWidth: J || 4,
            strokeLinecap: "round"
          }
        );
      else if (L.kind === "path") {
        const pe = L.segments.map((Ye) => {
          const nt = Ye.command;
          return nt.kind === "M" ? \`M \${xe + nt.to.x} \${Ce + nt.to.y}\` : nt.kind === "L" ? \`L \${xe + nt.to.x} \${Ce + nt.to.y}\` : nt.kind === "Q" ? \`Q \${xe + nt.control.x} \${Ce + nt.control.y} \${xe + nt.to.x} \${Ce + nt.to.y}\` : nt.kind === "C" ? \`C \${xe + nt.control1.x} \${Ce + nt.control1.y} \${xe + nt.control2.x} \${Ce + nt.control2.y} \${xe + nt.to.x} \${Ce + nt.to.y}\` : "Z";
        }).join(" ");
        we = /* @__PURE__ */ G.jsx(
          "path",
          {
            d: pe,
            fill: K,
            fillOpacity: fe,
            fillRule: L.fillRule,
            stroke: oe,
            strokeWidth: J,
            strokeLinecap: me?.cap ?? "round",
            strokeLinejoin: me?.join ?? "round"
          }
        );
      }
    } else _.kind === "text" && (u === _.id && m ? we = m(_, { x: xe, y: Ce, width: Ie, height: Te, color: K }) : we = /* @__PURE__ */ G.jsx(
      "text",
      {
        x: ye,
        y: He,
        textAnchor: "middle",
        dominantBaseline: "central",
        fontFamily: _.style.fontFamily,
        fontSize: _.style.fontSize,
        fontWeight: _.style.fontWeight,
        fontStyle: _.style.italic ? "italic" : "normal",
        textDecoration: _.style.underline ? "underline" : void 0,
        letterSpacing: _.style.letterSpacing || void 0,
        fill: K,
        children: _.text.split(\`
\`).map((L, pe, Ye) => /* @__PURE__ */ G.jsx(
          "tspan",
          {
            x: ye,
            dy: pe ? _.style.fontSize * _.style.lineHeight : -(Ye.length - 1) * _.style.fontSize * _.style.lineHeight / 2,
            children: L || " "
          },
          pe
        ))
      }
    ));
    return /* @__PURE__ */ G.jsxs(
      "g",
      {
        transform: jt,
        opacity: _.appearance.opacity * R,
        strokeOpacity: me?.paint.opacity,
        onMouseDown: _e,
        onDoubleClick: d ? (L) => d(_.id, L) : void 0,
        children: [
          (w?.paint.kind && w.paint.kind !== "solid" || me?.paint.kind && me.paint.kind !== "solid") && /* @__PURE__ */ G.jsxs("defs", { children: [
            Tg(w?.paint, C, xe, Ce),
            Tg(me?.paint, z, xe, Ce)
          ] }),
          we,
          _t && /* @__PURE__ */ G.jsx(
            "rect",
            {
              x: xe - 2,
              y: Ce - 2,
              width: Ie + 4,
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
  return /* @__PURE__ */ G.jsx("g", { children: l.rootNodeIds.map((M) => E(M, y)) });
}, Ag = (l) => {
  let i;
  const r = /* @__PURE__ */ new Set(), u = (M, R) => {
    const _ = typeof M == "function" ? M(i) : M;
    if (!Object.is(_, i)) {
      const C = i;
      i = R ?? (typeof _ != "object" || _ === null) ? _ : Object.assign({}, i, _), r.forEach((z) => z(i, C));
    }
  }, d = () => i, b = { setState: u, getState: d, getInitialState: () => E, subscribe: (M) => (r.add(M), () => r.delete(M)) }, E = i = l(u, d, b);
  return b;
}, _S = ((l) => l ? Ag(l) : Ag), SS = (l) => l;
function xS(l, i = SS) {
  const r = Fc.useSyncExternalStore(
    l.subscribe,
    Fc.useCallback(() => i(l.getState()), [l, i]),
    () => i(l.getInitialState())
  );
  return Fc.useDebugValue(r), r;
}
const Eg = (l) => {
  const i = _S(l), r = (u) => xS(i, u);
  return Object.assign(r, i), r;
}, TS = ((l) => l ? Eg(l) : Eg);
var Jc = { exports: {} }, AS = Jc.exports, Mg;
function ES() {
  return Mg || (Mg = 1, (function(l, i) {
    (function(r, u) {
      l.exports = u();
    })(AS, (function() {
      var r = function(c, f) {
        return r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(h, p) {
          h.__proto__ = p;
        } || function(h, p) {
          for (var g in p) Object.prototype.hasOwnProperty.call(p, g) && (h[g] = p[g]);
        }, r(c, f);
      };
      function u(c, f) {
        if (typeof f != "function" && f !== null)
          throw new TypeError("Class extends value " + String(f) + " is not a constructor or null");
        r(c, f);
        function h() {
          this.constructor = c;
        }
        c.prototype = f === null ? Object.create(f) : (h.prototype = f.prototype, new h());
      }
      var d = function() {
        return d = Object.assign || function(f) {
          for (var h, p = 1, g = arguments.length; p < g; p++) {
            h = arguments[p];
            for (var S in h) Object.prototype.hasOwnProperty.call(h, S) && (f[S] = h[S]);
          }
          return f;
        }, d.apply(this, arguments);
      };
      function m(c, f, h) {
        for (var p = 0, g = f.length, S; p < g; p++)
          (S || !(p in f)) && (S || (S = Array.prototype.slice.call(f, 0, p)), S[p] = f[p]);
        return c.concat(S || Array.prototype.slice.call(f));
      }
      typeof SuppressedError == "function" && SuppressedError;
      var y = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : jb, b = Object.keys, E = Array.isArray;
      typeof Promise < "u" && !y.Promise && (y.Promise = Promise);
      function M(c, f) {
        return typeof f != "object" || b(f).forEach(function(h) {
          c[h] = f[h];
        }), c;
      }
      var R = Object.getPrototypeOf, _ = {}.hasOwnProperty;
      function C(c, f) {
        return _.call(c, f);
      }
      function z(c, f) {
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
      function fe(c) {
        return {
          from: function(f) {
            return c.prototype = Object.create(f.prototype), K(c.prototype, "constructor", c), {
              extend: z.bind(null, c.prototype)
            };
          }
        };
      }
      var me = Object.getOwnPropertyDescriptor;
      function oe(c, f) {
        var h = me(c, f), p;
        return h || (p = R(c)) && oe(p, f);
      }
      var J = [].slice;
      function xe(c, f, h) {
        return J.call(c, f, h);
      }
      function Ce(c, f) {
        return f(c);
      }
      function Ie(c) {
        if (!c)
          throw new Error("Assertion Failed");
      }
      function Te(c) {
        y.setImmediate ? setImmediate(c) : setTimeout(c, 0);
      }
      function ye(c, f) {
        return c.reduce(function(h, p, g) {
          var S = f(p, g);
          return S && (h[S[0]] = S[1]), h;
        }, {});
      }
      function He(c, f) {
        if (typeof f == "string" && C(c, f))
          return c[f];
        if (!f)
          return c;
        if (typeof f != "string") {
          for (var h = [], p = 0, g = f.length; p < g; ++p) {
            var S = He(c, f[p]);
            h.push(S);
          }
          return h;
        }
        var A = f.indexOf(".");
        if (A !== -1) {
          var k = c[f.substr(0, A)];
          return k == null ? void 0 : He(k, f.substr(A + 1));
        }
      }
      function he(c, f, h) {
        if (!(!c || f === void 0) && !("isFrozen" in Object && Object.isFrozen(c)))
          if (typeof f != "string" && "length" in f) {
            Ie(typeof h != "string" && "length" in h);
            for (var p = 0, g = f.length; p < g; ++p)
              he(c, f[p], h[p]);
          } else {
            var S = f.indexOf(".");
            if (S !== -1) {
              var A = f.substr(0, S), k = f.substr(S + 1);
              if (k === "")
                h === void 0 ? E(c) && !isNaN(parseInt(A)) ? c.splice(A, 1) : delete c[A] : c[A] = h;
              else {
                var O = c[A];
                if (!O || !C(c, A)) {
                  if (h === void 0)
                    return;
                  O = c[A] = {};
                }
                he(O, k, h);
              }
            } else
              h === void 0 ? E(c) && !isNaN(parseInt(f)) ? c.splice(f, 1) : delete c[f] : c[f] = h;
          }
      }
      function Ze(c, f) {
        typeof f == "string" ? he(c, f, void 0) : "length" in f && [].map.call(f, function(h) {
          he(c, h, void 0);
        });
      }
      function ot(c) {
        var f = {};
        for (var h in c)
          C(c, h) && (f[h] = c[h]);
        return f;
      }
      var ht = [].concat;
      function jt(c) {
        return ht.apply([], c);
      }
      var _t = "BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(jt([8, 16, 32, 64].map(function(c) {
        return ["Int", "Uint", "Float"].map(function(f) {
          return f + c + "Array";
        });
      }))).filter(function(c) {
        return y[c];
      }), _e = new Set(_t.map(function(c) {
        return y[c];
      }));
      function we(c) {
        var f = {};
        for (var h in c)
          if (C(c, h)) {
            var p = c[h];
            f[h] = !p || typeof p != "object" || _e.has(p.constructor) ? p : we(p);
          }
        return f;
      }
      var L = null;
      function pe(c) {
        L = /* @__PURE__ */ new WeakMap();
        var f = Ye(c);
        return L = null, f;
      }
      function Ye(c) {
        if (!c || typeof c != "object")
          return c;
        var f = L.get(c);
        if (f)
          return f;
        if (E(c)) {
          f = [], L.set(c, f);
          for (var h = 0, p = c.length; h < p; ++h)
            f.push(Ye(c[h]));
        } else if (_e.has(c.constructor))
          f = c;
        else {
          var g = R(c);
          f = g === Object.prototype ? {} : Object.create(g), L.set(c, f);
          for (var S in c)
            C(c, S) && (f[S] = Ye(c[S]));
        }
        return f;
      }
      var nt = {}.toString;
      function Wt(c) {
        return nt.call(c).slice(8, -1);
      }
      var Ut = typeof Symbol < "u" ? Symbol.iterator : "@@iterator", j = typeof Ut == "symbol" ? function(c) {
        var f;
        return c != null && (f = c[Ut]) && f.apply(c);
      } : function() {
        return null;
      };
      function ce(c, f) {
        var h = c.indexOf(f);
        return h >= 0 && c.splice(h, 1), h >= 0;
      }
      var Ve = {};
      function je(c) {
        var f, h, p, g;
        if (arguments.length === 1) {
          if (E(c))
            return c.slice();
          if (this === Ve && typeof c == "string")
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
      var pt = typeof Symbol < "u" ? function(c) {
        return c[Symbol.toStringTag] === "AsyncFunction";
      } : function() {
        return !1;
      }, Pe = [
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
      ], St = [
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
      ], Be = Pe.concat(St), et = {
        VersionChanged: "Database version changed by other database connection",
        DatabaseClosed: "Database has been closed",
        Abort: "Transaction aborted",
        TransactionInactive: "Transaction has already completed or failed",
        MissingAPI: "IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"
      };
      function En(c, f) {
        this.name = c, this.message = f;
      }
      fe(En).from(Error).extend({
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
      fe(ca).from(En);
      function un(c, f) {
        this.name = "BulkError", this.failures = Object.keys(f).map(function(h) {
          return f[h];
        }), this.failuresByPos = f, this.message = Bi(c, this.failures);
      }
      fe(un).from(En);
      var en = Be.reduce(function(c, f) {
        return c[f] = f + "Error", c;
      }, {}), Nt = En, ve = Be.reduce(function(c, f) {
        var h = f + "Error";
        function p(g, S) {
          this.name = h, g ? typeof g == "string" ? (this.message = "".concat(g).concat(S ? \`
 \` + S : ""), this.inner = S || null) : typeof g == "object" && (this.message = "".concat(g.name, " ").concat(g.message), this.inner = g) : (this.message = et[f] || h, this.inner = null);
        }
        return fe(p).from(Nt), c[f] = p, c;
      }, {});
      ve.Syntax = SyntaxError, ve.Type = TypeError, ve.Range = RangeError;
      var Sa = St.reduce(function(c, f) {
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
      var Lt = Be.reduce(function(c, f) {
        return ["Syntax", "Type", "Range"].indexOf(f) === -1 && (c[f + "Error"] = ve[f]), c;
      }, {});
      Lt.ModifyError = ca, Lt.DexieError = En, Lt.BulkError = un;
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
      function Qt(c, f) {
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
          var S = f.apply(this, arguments);
          return p && (this.onsuccess = this.onsuccess ? Qt(p, this.onsuccess) : p), g && (this.onerror = this.onerror ? Qt(g, this.onerror) : g), S !== void 0 ? S : h;
        };
      }
      function bi(c, f) {
        return c === ft ? f : function() {
          c.apply(this, arguments);
          var h = this.onsuccess, p = this.onerror;
          this.onsuccess = this.onerror = null, f.apply(this, arguments), h && (this.onsuccess = this.onsuccess ? Qt(h, this.onsuccess) : h), p && (this.onerror = this.onerror ? Qt(p, this.onerror) : p);
        };
      }
      function na(c, f) {
        return c === ft ? f : function() {
          var h = c.apply(this, arguments), p = arguments[0];
          M(p, h);
          var g = this.onsuccess, S = this.onerror;
          this.onsuccess = null, this.onerror = null;
          var A = f.apply(this, arguments);
          return g && (this.onsuccess = this.onsuccess ? Qt(g, this.onsuccess) : g), S && (this.onerror = this.onerror ? Qt(S, this.onerror) : S), h === void 0 ? A === void 0 ? void 0 : A : M(h, A);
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
            for (var p = this, g = arguments.length, S = new Array(g); g--; )
              S[g] = arguments[g];
            return h.then(function() {
              return f.apply(p, S);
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
      }, Re = bn, Li = [], ti = 0, lr = [];
      function Ee(c) {
        if (typeof this != "object")
          throw new TypeError("Promises must be constructed via new");
        this._listeners = [], this._lib = !1;
        var f = this._PSD = Re;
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
          var c = Re, f = on;
          function h(p, g) {
            var S = this, A = !c.global && (c !== Re || f !== on), k = A && !ii(), O = new Ee(function(D, V) {
              Br(S, new qn(li(p, c, A, k), li(g, c, A, k), D, V, c));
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
      z(Ee.prototype, {
        then: Ha,
        _then: function(c, f) {
          Br(this, new qn(null, null, c, f, Re));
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
            return Ee.resolve(c()).then(function() {
              return f;
            });
          }, function(f) {
            return Ee.resolve(c()).then(function() {
              return Hi(f);
            });
          });
        },
        timeout: function(c, f) {
          var h = this;
          return c < 1 / 0 ? new Ee(function(p, g) {
            var S = setTimeout(function() {
              return g(new ve.Timeout(f));
            }, c);
            h.then(p, g).finally(clearTimeout.bind(null, S));
          }) : this;
        }
      }), typeof Symbol < "u" && Symbol.toStringTag && K(Ee.prototype, Symbol.toStringTag, "Dexie.Promise"), bn.env = ri();
      function qn(c, f, h, p, g) {
        this.onFulfilled = typeof c == "function" ? c : null, this.onRejected = typeof f == "function" ? f : null, this.resolve = h, this.reject = p, this.psd = g;
      }
      z(Ee, {
        all: function() {
          var c = je.apply(null, arguments).map(ur);
          return new Ee(function(f, h) {
            c.length === 0 && f([]);
            var p = c.length;
            c.forEach(function(g, S) {
              return Ee.resolve(g).then(function(A) {
                c[S] = A, --p || f(c);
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
          var f = new Ee(xa, !0, c);
          return f;
        },
        reject: Hi,
        race: function() {
          var c = je.apply(null, arguments).map(ur);
          return new Ee(function(f, h) {
            c.map(function(p) {
              return Ee.resolve(p).then(f, h);
            });
          });
        },
        PSD: {
          get: function() {
            return Re;
          },
          set: function(c) {
            return Re = c;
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
          return new Ee(function(h, p) {
            return Ta(function(g, S) {
              var A = Re;
              A.unhandleds = [], A.onunhandled = S, A.finalize = Qt(function() {
                var k = this;
                us(function() {
                  k.unhandleds.length === 0 ? g() : S(k.unhandleds[0]);
                });
              }, A.finalize), c();
            }, f, h, p);
          });
        }
      }), La && (La.allSettled && K(Ee, "allSettled", function() {
        var c = je.apply(null, arguments).map(ur);
        return new Ee(function(f) {
          c.length === 0 && f([]);
          var h = c.length, p = new Array(h);
          c.forEach(function(g, S) {
            return Ee.resolve(g).then(function(A) {
              return p[S] = { status: "fulfilled", value: A };
            }, function(A) {
              return p[S] = { status: "rejected", reason: A };
            }).then(function() {
              return --h || f(p);
            });
          });
        });
      }), La.any && typeof AggregateError < "u" && K(Ee, "any", function() {
        var c = je.apply(null, arguments).map(ur);
        return new Ee(function(f, h) {
          c.length === 0 && h(new AggregateError([]));
          var p = c.length, g = new Array(p);
          c.forEach(function(S, A) {
            return Ee.resolve(S).then(function(k) {
              return f(k);
            }, function(k) {
              g[A] = k, --p || h(new AggregateError(g));
            });
          });
        });
      }), La.withResolvers && (Ee.withResolvers = La.withResolvers));
      function Qn(c, f) {
        try {
          f(function(h) {
            if (c._state === null) {
              if (h === c)
                throw new TypeError("A promise cannot be resolved with itself.");
              var p = c._lib && ai();
              h && typeof h.then == "function" ? Qn(c, function(g, S) {
                h instanceof Ee ? h._then(g, S) : h.then(g, S);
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
        } catch (S) {
          h.reject(S);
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
        return new Ee(xa, !1, c);
      }
      function at(c, f) {
        var h = Re;
        return function() {
          var p = ai(), g = Re;
          try {
            return la(h, !0), c.apply(this, arguments);
          } catch (S) {
            f && f(S);
          } finally {
            la(g, !1), p && ia();
          }
        };
      }
      var $t = { awaits: 0, echoes: 0, id: 0 }, sr = 0, ra = [], nn = 0, on = 0, Ei = 0;
      function Ta(c, f, h, p) {
        var g = Re, S = Object.create(g);
        S.parent = g, S.ref = 0, S.global = !1, S.id = ++Ei, bn.env, S.env = ir ? {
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
        } : {}, f && M(S, f), ++g.ref, S.finalize = function() {
          --this.parent.ref || this.parent.finalize();
        };
        var A = _n(S, c, h, p);
        return S.ref === 0 && S.finalize(), A;
      }
      function qi() {
        return $t.id || ($t.id = ++sr), ++$t.awaits, $t.echoes += _i, $t.id;
      }
      function ii() {
        return $t.awaits ? (--$t.awaits === 0 && ($t.id = 0), $t.echoes = $t.awaits * _i, !0) : !1;
      }
      ("" + Tl).indexOf("[native code]") === -1 && (qi = ii = ft);
      function ur(c) {
        return $t.echoes && c && c.constructor === La ? (qi(), c.then(function(f) {
          return ii(), f;
        }, function(f) {
          return ii(), mt(f);
        })) : c;
      }
      function or(c) {
        ++on, (!$t.echoes || --$t.echoes === 0) && ($t.echoes = $t.awaits = $t.id = 0), ra.push(Re), la(c, !0);
      }
      function fa() {
        var c = ra[ra.length - 1];
        ra.pop(), la(c, !1);
      }
      function la(c, f) {
        var h = Re;
        if ((f ? $t.echoes && (!nn++ || c !== Re) : nn && (!--nn || c !== Re)) && queueMicrotask(f ? or.bind(null, c) : fa), c !== Re && (Re = c, h === bn && (bn.env = ri()), ir)) {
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
        var S = Re;
        try {
          return la(c, !0), f(h, p, g);
        } finally {
          la(S, !1);
        }
      }
      function li(c, f, h, p) {
        return typeof c != "function" ? c : function() {
          var g = Re;
          h && qi(), la(f, !0);
          try {
            return c.apply(this, arguments);
          } finally {
            la(g, !1), p && queueMicrotask(ii);
          }
        };
      }
      function Aa(c) {
        Promise === La && $t.echoes === 0 ? nn === 0 ? c() : enqueueNativeMicroTask(c) : setTimeout(c, 0);
      }
      var mt = Ee.reject;
      function Yi(c, f, h, p) {
        if (!c.idbdb || !c._state.openComplete && !Re.letThrough && !c._vip) {
          if (c._state.openComplete)
            return mt(new ve.DatabaseClosed(c._state.dbOpenError));
          if (!c._state.isBeingOpened) {
            if (!c._state.autoOpen)
              return mt(new ve.DatabaseClosed());
            c.open().catch(ft);
          }
          return c._state.dbReadyPromise.then(function() {
            return Yi(c, f, h, p);
          });
        } else {
          var g = c._createTransaction(f, h, c._dbSchema);
          try {
            g.create(), c._state.PR1398_maxLoop = 3;
          } catch (S) {
            return S.name === en.InvalidState && c.isOpen() && --c._state.PR1398_maxLoop > 0 ? (console.warn("Dexie: Need to reopen db"), c.close({ disableAutoOpen: !1 }), c.open().then(function() {
              return Yi(c, f, h, p);
            })) : mt(S);
          }
          return g._promise(f, function(S, A) {
            return Ta(function() {
              return Re.trans = g, p(S, A, g);
            });
          }).then(function(S) {
            if (f === "readwrite")
              try {
                g.idbtrans.commit();
              } catch {
              }
            return f === "readonly" ? S : g._completion.then(function() {
              return S;
            });
          });
        }
      }
      var El = "4.4.7", qa = "￿", da = -1 / 0, jn = "Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.", cs = "String expected.", Ml = 1e3, cr = "__dbnames", Lr = "readonly", xt = "readwrite";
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
          return f[c] === void 0 && c in f && (f = pe(f), delete f[c]), f;
        } : function(f) {
          return f;
        };
      }
      function $n() {
        throw ve.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.");
      }
      function tt(c, f) {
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
        for (var h = c.length, p = f.length, g = h < p ? h : p, S = 0; S < g; ++S) {
          var A = tt(c[S], f[S]);
          if (A !== 0)
            return A;
        }
        return h === p ? 0 : h < p ? -1 : 1;
      }
      function cu(c, f) {
        for (var h = c.length, p = f.length, g = h < p ? h : p, S = 0; S < g; ++S)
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
        var h = Wt(c);
        return h === "ArrayBuffer" ? "binary" : h;
      }
      function fr(c) {
        return c instanceof Uint8Array ? c : ArrayBuffer.isView(c) ? new Uint8Array(c.buffer, c.byteOffset, c.byteLength) : new Uint8Array(c);
      }
      function Mi(c, f, h) {
        var p = c.schema.yProps;
        return p ? (f && h.numFailures > 0 && (f = f.filter(function(g, S) {
          return !h.failures[S];
        })), Promise.all(p.map(function(g) {
          var S = g.updatesTable;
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
            var g = p.add;
            if (E(g))
              return m(m([], E(f) ? f : [], !0), g).sort();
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
            var S = p.remove;
            if (E(S))
              return E(f) ? f.filter(function(k) {
                return !S.includes(k);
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
          var A = (h = p.replacePrefix) === null || h === void 0 ? void 0 : h[0];
          return A && typeof f == "string" && f.startsWith(A) ? p.replacePrefix[1] + f.substring(A.length) : f;
        }, c;
      })();
      function Ya(c, f) {
        for (var h = b(f), p = h.length, g = !1, S = 0; S < p; ++S) {
          var A = h[S], k = f[A], O = He(c, A);
          k instanceof Sn ? (he(c, A, k.execute(O)), g = !0) : O !== k && (he(c, A, k), g = !0);
        }
        return g;
      }
      var ki = (function() {
        function c() {
        }
        return c.prototype._trans = function(f, h, p) {
          var g = this._tx || Re.trans, S = this.name, A = Mn && typeof console < "u" && console.createTask && console.createTask("Dexie: ".concat(f === "readonly" ? "read" : "write", " ").concat(this.name));
          function k(V, Z, W) {
            if (!W.schema[S])
              throw new ve.NotFound("Table " + S + " not part of transaction");
            return h(W.idbtrans, W);
          }
          var O = ai();
          try {
            var D = g && g.db._novip === this.db._novip ? g === Re.trans ? g._promise(f, k, p) : Ta(function() {
              return g._promise(f, k, p);
            }, { trans: g, transless: Re.transless || Re }) : Yi(this.db, f, [this.name], k);
            return A && (D._consoleTask = A, D = D.catch(function(V) {
              return console.trace(V), mt(V);
            })), D;
          } finally {
            O && ia();
          }
        }, c.prototype.get = function(f, h) {
          var p = this;
          return f && f.constructor === Object ? this.where(f).first(h) : f == null ? mt(new ve.Type("Invalid argument to Table.get()")) : this._trans("readonly", function(g) {
            return p.core.get({ trans: g, key: f }).then(function(S) {
              return p.hook.reading.fire(S);
            });
          }).then(h);
        }, c.prototype.where = function(f) {
          if (typeof f == "string")
            return new this.db.WhereClause(this, f);
          if (E(f))
            return new this.db.WhereClause(this, "[".concat(f.join("+"), "]"));
          var h = b(f);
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
          if (p && this.db._maxKey !== qa) {
            var g = p.keyPath.slice(0, h.length);
            return this.where(g).equals(g.map(function(V) {
              return f[V];
            }));
          }
          !p && Mn && console.warn("The query ".concat(JSON.stringify(f), " on ").concat(this.name, " would benefit from a ") + "compound index [".concat(h.join("+"), "]"));
          var S = this.schema.idxByName;
          function A(V, Z) {
            return tt(V, Z) === 0;
          }
          var k = h.reduce(function(V, Z) {
            var W = V[0], ue = V[1], Y = S[Z], $ = f[Z];
            return [
              W || Y,
              W || !Y ? si(ue, Y && Y.multi ? function(te) {
                var ee = He(te, Z);
                return E(ee) && ee.some(function(de) {
                  return A($, de);
                });
              } : function(te) {
                return A($, He(te, Z));
              }) : ue
            ];
          }, [null, null]), O = k[0], D = k[1];
          return O ? this.where(O.name).equals(f[O.keyPath]).filter(D) : p ? this.filter(D) : this.where(h).equals("");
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
          return new this.db.Collection(new this.db.WhereClause(this, E(f) ? "[".concat(f.join("+"), "]") : f));
        }, c.prototype.reverse = function() {
          return this.toCollection().reverse();
        }, c.prototype.mapToClass = function(f) {
          var h = this, p = h.db, g = h.name;
          this.schema.mappedClass = f, f.prototype instanceof $n && (f = (function(O) {
            u(D, O);
            function D() {
              return O !== null && O.apply(this, arguments) || this;
            }
            return Object.defineProperty(D.prototype, "db", {
              get: function() {
                return p;
              },
              enumerable: !1,
              configurable: !0
            }), D.prototype.table = function() {
              return g;
            }, D;
          })(f));
          for (var S = /* @__PURE__ */ new Set(), A = f.prototype; A; A = R(A))
            Object.getOwnPropertyNames(A).forEach(function(O) {
              return S.add(O);
            });
          var k = function(O) {
            if (!O)
              return O;
            var D = Object.create(f.prototype);
            for (var V in O)
              if (!S.has(V))
                try {
                  D[V] = O[V];
                } catch {
                }
            return D;
          };
          return this.schema.readHook && this.hook.reading.unsubscribe(this.schema.readHook), this.schema.readHook = k, this.hook("reading", k), f;
        }, c.prototype.defineClass = function() {
          function f(h) {
            M(this, h);
          }
          return this.mapToClass(f);
        }, c.prototype.add = function(f, h) {
          var p = this, g = this.schema.primKey, S = g.auto, A = g.keyPath, k = f;
          return A && S && (k = Ea(A)(f)), this._trans("readwrite", function(O) {
            return p.core.mutate({
              trans: O,
              type: "add",
              keys: h != null ? [h] : null,
              values: [k]
            });
          }).then(function(O) {
            return O.numFailures ? Ee.reject(O.failures[0]) : O.lastResult;
          }).then(function(O) {
            if (A)
              try {
                he(f, A, O);
              } catch {
              }
            return O;
          });
        }, c.prototype.upsert = function(f, h) {
          var p = this, g = this.schema.primKey.keyPath;
          return this._trans("readwrite", function(S) {
            return p.core.get({ trans: S, key: f }).then(function(A) {
              var k = A ?? {};
              return Ya(k, h), g && he(k, g, f), p.core.mutate({
                trans: S,
                type: "put",
                values: [k],
                keys: [f],
                upsert: !0,
                updates: { keys: [f], changeSpecs: [h] }
              }).then(function(O) {
                return O.numFailures ? Ee.reject(O.failures[0]) : !!A;
              });
            });
          });
        }, c.prototype.update = function(f, h) {
          if (typeof f == "object" && !E(f)) {
            var p = He(f, this.schema.primKey.keyPath);
            return p === void 0 ? mt(new ve.InvalidArgument("Given object does not contain its primary key")) : this.where(":id").equals(p).modify(h);
          } else
            return this.where(":id").equals(f).modify(h);
        }, c.prototype.put = function(f, h) {
          var p = this, g = this.schema.primKey, S = g.auto, A = g.keyPath, k = f;
          return A && S && (k = Ea(A)(f)), this._trans("readwrite", function(O) {
            return p.core.mutate({
              trans: O,
              type: "put",
              values: [k],
              keys: h != null ? [h] : null
            });
          }).then(function(O) {
            return O.numFailures ? Ee.reject(O.failures[0]) : O.lastResult;
          }).then(function(O) {
            if (A)
              try {
                he(f, A, O);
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
              return g.numFailures ? Ee.reject(g.failures[0]) : void 0;
            });
          });
        }, c.prototype.clear = function() {
          var f = this;
          return this._trans("readwrite", function(h) {
            return f.core.mutate({ trans: h, type: "deleteRange", range: Vi }).then(function(p) {
              return Mi(f, null, p);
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
            }).then(function(g) {
              return g.map(function(S) {
                return h.hook.reading.fire(S);
              });
            });
          });
        }, c.prototype.bulkAdd = function(f, h, p) {
          var g = this, S = Array.isArray(h) ? h : void 0;
          p = p || (S ? void 0 : h);
          var A = p ? p.allKeys : void 0;
          return this._trans("readwrite", function(k) {
            var O = g.schema.primKey, D = O.auto, V = O.keyPath;
            if (V && S)
              throw new ve.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");
            if (S && S.length !== f.length)
              throw new ve.InvalidArgument("Arguments objects and keys must have the same length");
            var Z = f.length, W = V && D ? f.map(Ea(V)) : f;
            return g.core.mutate({
              trans: k,
              type: "add",
              keys: S,
              values: W,
              wantResults: A
            }).then(function(ue) {
              var Y = ue.numFailures, $ = ue.results, te = ue.lastResult, ee = ue.failures, de = A ? $ : te;
              if (Y === 0)
                return de;
              throw new un("".concat(g.name, ".bulkAdd(): ").concat(Y, " of ").concat(Z, " operations failed"), ee);
            });
          });
        }, c.prototype.bulkPut = function(f, h, p) {
          var g = this, S = Array.isArray(h) ? h : void 0;
          p = p || (S ? void 0 : h);
          var A = p ? p.allKeys : void 0;
          return this._trans("readwrite", function(k) {
            var O = g.schema.primKey, D = O.auto, V = O.keyPath;
            if (V && S)
              throw new ve.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");
            if (S && S.length !== f.length)
              throw new ve.InvalidArgument("Arguments objects and keys must have the same length");
            var Z = f.length, W = V && D ? f.map(Ea(V)) : f;
            return g.core.mutate({
              trans: k,
              type: "put",
              keys: S,
              values: W,
              wantResults: A
            }).then(function(ue) {
              var Y = ue.numFailures, $ = ue.results, te = ue.lastResult, ee = ue.failures, de = A ? $ : te;
              if (Y === 0)
                return de;
              throw new un("".concat(g.name, ".bulkPut(): ").concat(Y, " of ").concat(Z, " operations failed"), ee);
            });
          });
        }, c.prototype.bulkUpdate = function(f) {
          var h = this, p = f.map(function(A) {
            return A.key;
          }), g = f.map(function(A) {
            return A.changes;
          }), S = [];
          return this._trans("readwrite", function(A) {
            var k = h.core;
            return k.getMany({ trans: A, keys: p, cache: "clone" }).then(function(O) {
              var D = k.schema.primaryKey, V = D.outbound, Z = D.extractKey, W = [], ue = [];
              f.forEach(function($, te) {
                var ee = $.key, de = $.changes, ie = O[te];
                if (ie) {
                  for (var ne = 0, re = Object.keys(de); ne < re.length; ne++) {
                    var ke = re[ne];
                    he(ie, ke, de[ke]);
                  }
                  if (!V && tt(Z(ie), ee) !== 0)
                    throw new ve.Constraint("Cannot update primary key in bulkUpdate()");
                  S.push(te), W.push(ee), ue.push(ie);
                }
              });
              var Y = W.length;
              return k.mutate({
                trans: A,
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
                  return Y;
                for (var de = 0, ie = Object.keys(ee); de < ie.length; de++) {
                  var ne = ie[de], re = S[Number(ne)];
                  if (re != null) {
                    var ke = ee[ne];
                    delete ee[ne], ee[re] = ke;
                  }
                }
                throw new un("".concat(h.name, ".bulkUpdate(): ").concat(te, " of ").concat(Y, " operations failed"), ee);
              });
            });
          });
        }, c.prototype.bulkDelete = function(f) {
          var h = this, p = f.length;
          return this._trans("readwrite", function(g) {
            return h.core.mutate({ trans: g, type: "delete", keys: f }).then(function(S) {
              return Mi(h, f, S);
            });
          }).then(function(g) {
            var S = g.numFailures, A = g.lastResult, k = g.failures;
            if (S === 0)
              return A;
            throw new un("".concat(h.name, ".bulkDelete(): ").concat(S, " of ").concat(p, " operations failed"), k);
          });
        }, c;
      })();
      function On(c) {
        var f = {}, h = function(k, O) {
          if (O) {
            for (var D = arguments.length, V = new Array(D - 1); --D; )
              V[D - 1] = arguments[D];
            return f[k].subscribe.apply(null, V), c;
          } else if (typeof k == "string")
            return f[k];
        };
        h.addEventType = S;
        for (var p = 1, g = arguments.length; p < g; ++p)
          S(arguments[p]);
        return h;
        function S(k, O, D) {
          if (typeof k == "object")
            return A(k);
          O || (O = Wa), D || (D = ft);
          var V = {
            subscribers: [],
            fire: D,
            subscribe: function(Z) {
              V.subscribers.indexOf(Z) === -1 && (V.subscribers.push(Z), V.fire = O(V.fire, Z));
            },
            unsubscribe: function(Z) {
              V.subscribers = V.subscribers.filter(function(W) {
                return W !== Z;
              }), V.fire = V.subscribers.reduce(O, D);
            }
          };
          return f[k] = h[k] = V, V;
        }
        function A(k) {
          b(k).forEach(function(O) {
            var D = k[O];
            if (E(D))
              S(O, k[O][0], k[O][1]);
            else if (D === "asap")
              var V = S(O, mn, function() {
                for (var W = arguments.length, ue = new Array(W); W--; )
                  ue[W] = arguments[W];
                V.subscribers.forEach(function(Y) {
                  Te(function() {
                    Y.apply(null, ue);
                  });
                });
              });
            else
              throw new ve.InvalidArgument("Invalid event config");
          });
        }
      }
      function Ma(c, f) {
        return fe(f).from({ prototype: c }), f;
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
          var S = {}, A = function(k, O, D) {
            if (!g || g(O, D, function(W) {
              return O.stop(W);
            }, function(W) {
              return O.fail(W);
            })) {
              var V = O.primaryKey, Z = "" + V;
              Z === "[object ArrayBuffer]" && (Z = "" + new Uint8Array(V)), C(S, Z) || (S[Z] = !0, f(k, O, D));
            }
          };
          return Promise.all([
            c.or._iterate(A, h),
            kl(hr(c, p, h), c.algorithm, A, !c.keysOnly && c.valueMapper)
          ]);
        } else
          return kl(hr(c, p, h), si(c.algorithm, g), f, !c.keysOnly && c.valueMapper);
      }
      function kl(c, f, h, p) {
        var g = p ? function(A, k, O) {
          return h(p(A), k, O);
        } : h, S = at(g);
        return c.then(function(A) {
          if (A)
            return A.start(function() {
              var k = function() {
                return A.continue();
              };
              (!f || f(A, function(O) {
                return k = O;
              }, function(O) {
                A.stop(O), k = ft;
              }, function(O) {
                A.fail(O), k = ft;
              })) && S(A.value, A, function(O) {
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
          return p.error ? p.table._trans(null, mt.bind(null, p.error)) : p.table._trans("readonly", f).then(h);
        }, c.prototype._write = function(f) {
          var h = this._ctx;
          return h.error ? h.table._trans(null, mt.bind(null, h.error)) : h.table._trans("readwrite", f, "locked");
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
            var g = h._ctx, S = g.table.core;
            if (ka(g, !0))
              return S.count({
                trans: p,
                query: {
                  index: dr(g, S.schema),
                  range: g.range
                }
              }).then(function(k) {
                return Math.min(k, g.limit);
              });
            var A = 0;
            return Yr(g, function() {
              return ++A, !1;
            }, p, S).then(function() {
              return A;
            });
          }).then(f);
        }, c.prototype.sortBy = function(f, h) {
          var p = f.split(".").reverse(), g = p[0], S = p.length - 1;
          function A(D, V) {
            return V ? A(D[p[V]], V - 1) : D[g];
          }
          var k = this._ctx.dir === "next" ? 1 : -1;
          function O(D, V) {
            var Z = A(D, S), W = A(V, S);
            return tt(Z, W) * k;
          }
          return this.toArray(function(D) {
            return D.slice().sort(O);
          }).then(h);
        }, c.prototype.toArray = function(f) {
          var h = this;
          return this._read(function(p) {
            var g = h._ctx;
            if (ka(g, !0) && g.limit > 0) {
              var S = g.valueMapper, A = dr(g, g.table.core.schema);
              return g.table.core.query({
                trans: p,
                limit: g.limit,
                values: !0,
                direction: g.dir === "prev" ? "prev" : void 0,
                query: {
                  index: A,
                  range: g.range
                }
              }).then(function(O) {
                var D = O.result;
                return S ? D.map(S) : D;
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
            return function(g, S) {
              return p === 0 ? !0 : p === 1 ? (--p, !1) : (S(function() {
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
            return function(p, g, S) {
              return --h <= 0 && g(S), h >= 0;
            };
          }, !0), this;
        }, c.prototype.until = function(f, h) {
          return ui(this._ctx, function(p, g, S) {
            return f(p.value) ? (g(S), h) : !0;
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
          return this.each(function(g, S) {
            p.push(S.key);
          }).then(function() {
            return p;
          }).then(f);
        }, c.prototype.primaryKeys = function(f) {
          var h = this._ctx;
          if (ka(h, !0) && h.limit > 0)
            return this._read(function(g) {
              var S = dr(h, h.table.core.schema);
              return h.table.core.query({
                trans: g,
                values: !1,
                limit: h.limit,
                direction: h.dir === "prev" ? "prev" : void 0,
                query: {
                  index: S,
                  range: h.range
                }
              });
            }).then(function(g) {
              var S = g.result;
              return S;
            }).then(f);
          h.keysOnly = !h.isMatch;
          var p = [];
          return this.each(function(g, S) {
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
          return ui(this._ctx, function(g) {
            var S = g.primaryKey.toString(), A = C(p, S);
            return p[S] = !0, !A;
          }), this;
        }, c.prototype.modify = function(f) {
          var h = this, p = this._ctx;
          return this._write(function(g) {
            var S;
            typeof f == "function" ? S = f : S = function(ee) {
              return Ya(ee, f);
            };
            var A = p.table.core, k = A.schema.primaryKey, O = k.outbound, D = k.extractKey, V = 200, Z = h.db._options.modifyChunkSize;
            Z && (typeof Z == "object" ? V = Z[A.name] || Z["*"] || 200 : V = Z);
            var W = [], ue = 0, Y = [], $ = function(ee, de) {
              var ie = de.failures, ne = de.numFailures;
              ue += ee - ne;
              for (var re = 0, ke = b(ie); re < ke.length; re++) {
                var Ae = ke[re];
                W.push(ie[Ae]);
              }
            }, te = f === ha;
            return h.clone().primaryKeys().then(function(ee) {
              var de = ka(p) && p.limit === 1 / 0 && (typeof f != "function" || te) && {
                index: p.index,
                range: p.range
              }, ie = function(ne) {
                var re = Math.min(V, ee.length - ne), ke = ee.slice(ne, ne + re);
                return (te ? Promise.resolve([]) : A.getMany({
                  trans: g,
                  keys: ke,
                  cache: "immutable"
                })).then(function(Ae) {
                  var be = [], ze = [], dt = O ? [] : null, Ke = te ? ke : [];
                  if (!te)
                    for (var Le = 0; Le < re; ++Le) {
                      var Je = Ae[Le], it = {
                        value: pe(Je),
                        primKey: ee[ne + Le]
                      };
                      S.call(it, it.value, it) !== !1 && (it.value == null ? Ke.push(ee[ne + Le]) : !O && tt(D(Je), D(it.value)) !== 0 ? (Ke.push(ee[ne + Le]), be.push(it.value)) : (ze.push(it.value), O && dt.push(ee[ne + Le])));
                    }
                  return Promise.resolve(be.length > 0 && A.mutate({ trans: g, type: "add", values: be }).then(function(Ht) {
                    for (var Fe in Ht.failures)
                      Ke.splice(parseInt(Fe), 1);
                    $(be.length, Ht);
                  })).then(function() {
                    return (ze.length > 0 || de && typeof f == "object") && A.mutate({
                      trans: g,
                      type: "put",
                      keys: dt,
                      values: ze,
                      criteria: de,
                      changeSpec: typeof f != "function" && f,
                      isAdditionalChunk: ne > 0
                    }).then(function(Ht) {
                      return $(ze.length, Ht);
                    });
                  }).then(function() {
                    return (Ke.length > 0 || de && te) && A.mutate({
                      trans: g,
                      type: "delete",
                      keys: Ke,
                      criteria: de,
                      isAdditionalChunk: ne > 0
                    }).then(function(Ht) {
                      return Mi(p.table, Ke, Ht);
                    }).then(function(Ht) {
                      return $(Ke.length, Ht);
                    });
                  }).then(function() {
                    return ee.length > ne + re && ie(ne + V);
                  });
                });
              };
              return ie(0).then(function() {
                if (W.length > 0)
                  throw new ca("Error modifying one or more objects", W, ue, Y);
                return ee.length;
              });
            });
          });
        }, c.prototype.delete = function() {
          var f = this._ctx, h = f.range;
          return ka(f) && !f.table.schema.yProps && (f.isPrimKey || h.type === 3) ? this._write(function(p) {
            var g = f.table.core.schema.primaryKey, S = h;
            return f.table.core.count({ trans: p, query: { index: g, range: S } }).then(function(A) {
              return f.table.core.mutate({ trans: p, type: "deleteRange", range: S }).then(function(k) {
                var O = k.failures, D = k.numFailures;
                if (D)
                  throw new ca("Could not delete some values", Object.keys(O).map(function(V) {
                    return O[V];
                  }), A - D);
                return A - D;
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
          var g = Vi, S = null;
          if (p)
            try {
              g = p();
            } catch (D) {
              S = D;
            }
          var A = h._ctx, k = A.table, O = k.hook.reading.fire;
          this._ctx = {
            table: k,
            index: A.index,
            isPrimKey: !A.index || k.schema.primKey.keyPath && A.index === k.schema.primKey.name,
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
            error: S,
            or: A.or,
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
        var p = c instanceof Me ? new c.Collection(c) : c;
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
      function Se(c) {
        return c === "next" ? function(f) {
          return f.toLowerCase();
        } : function(f) {
          return f.toUpperCase();
        };
      }
      function T(c, f, h, p, g, S) {
        for (var A = Math.min(c.length, p.length), k = -1, O = 0; O < A; ++O) {
          var D = f[O];
          if (D !== p[O])
            return g(c[O], h[O]) < 0 ? c.substr(0, O) + h[O] + h.substr(O + 1) : g(c[O], p[O]) < 0 ? c.substr(0, O) + p[O] + h.substr(O + 1) : k >= 0 ? c.substr(0, k) + f[k] + h.substr(k + 1) : null;
          g(c[O], D) < 0 && (k = O);
        }
        return A < p.length && S === "next" ? c + h.substr(c.length) : A < c.length && S === "prev" ? c.substr(0, h.length) : k < 0 ? null : c.substr(0, k) + p[k] + h.substr(k + 1);
      }
      function B(c, f, h, p) {
        var g, S, A, k, O, D, V, Z = h.length;
        if (!h.every(function($) {
          return typeof $ == "string";
        }))
          return cn(c, cs);
        function W($) {
          g = wl($), S = Se($), A = $ === "next" ? Ol : oi;
          var te = h.map(function(ee) {
            return { lower: S(ee), upper: g(ee) };
          }).sort(function(ee, de) {
            return A(ee.lower, de.lower);
          });
          k = te.map(function(ee) {
            return ee.upper;
          }), O = te.map(function(ee) {
            return ee.lower;
          }), D = $, V = $ === "next" ? "" : p;
        }
        W("next");
        var ue = new c.Collection(c, function() {
          return P(k[0], O[Z - 1] + p);
        });
        ue._ondirectionchange = function($) {
          W($);
        };
        var Y = 0;
        return ue._addAlgorithm(function($, te, ee) {
          var de = $.key;
          if (typeof de != "string")
            return !1;
          var ie = S(de);
          if (f(ie, O, Y))
            return !0;
          for (var ne = null, re = Y; re < Z; ++re) {
            var ke = T(de, ie, k[re], O[re], A, D);
            ke === null && ne === null ? Y = re + 1 : (ne === null || A(ne, ke) > 0) && (ne = ke);
          }
          return te(ne !== null ? function() {
            $.continue(ne + V);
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
      var Me = (function() {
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
          var f = je.apply(Ve, arguments);
          return f.length === 0 ? Va(this) : B(this, function(h, p) {
            return p.indexOf(h) !== -1;
          }, f, "");
        }, c.prototype.startsWithAnyOfIgnoreCase = function() {
          var f = je.apply(Ve, arguments);
          return f.length === 0 ? Va(this) : B(this, function(h, p) {
            return p.some(function(g) {
              return h.indexOf(g) === 0;
            });
          }, f, qa);
        }, c.prototype.anyOf = function() {
          var f = this, h = je.apply(Ve, arguments), p = this._cmp;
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
          g._ondirectionchange = function(A) {
            p = A === "next" ? f._ascending : f._descending, h.sort(p);
          };
          var S = 0;
          return g._addAlgorithm(function(A, k, O) {
            for (var D = A.key; p(D, h[S]) > 0; )
              if (++S, S === h.length)
                return k(O), !1;
            return p(D, h[S]) === 0 ? !0 : (k(function() {
              A.continue(h[S]);
            }), !1);
          }), g;
        }, c.prototype.notEqual = function(f) {
          return this.inAnyRange([
            [da, f],
            [f, this.db._maxKey]
          ], { includeLowers: !1, includeUppers: !1 });
        }, c.prototype.noneOf = function() {
          var f = je.apply(Ve, arguments);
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
          var p = this, g = this._cmp, S = this._ascending, A = this._descending, k = this._min, O = this._max;
          if (f.length === 0)
            return Va(this);
          if (!f.every(function(re) {
            return re[0] !== void 0 && re[1] !== void 0 && S(re[0], re[1]) <= 0;
          }))
            return cn(this, "First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower", ve.InvalidArgument);
          var D = !h || h.includeLowers !== !1, V = h && h.includeUppers === !0;
          function Z(re, ke) {
            for (var Ae = 0, be = re.length; Ae < be; ++Ae) {
              var ze = re[Ae];
              if (g(ke[0], ze[1]) < 0 && g(ke[1], ze[0]) > 0) {
                ze[0] = k(ze[0], ke[0]), ze[1] = O(ze[1], ke[1]);
                break;
              }
            }
            return Ae === be && re.push(ke), re;
          }
          var W = S;
          function ue(re, ke) {
            return W(re[0], ke[0]);
          }
          var Y;
          try {
            Y = f.reduce(Z, []), Y.sort(ue);
          } catch {
            return cn(this, jn);
          }
          var $ = 0, te = V ? function(re) {
            return S(re, Y[$][1]) > 0;
          } : function(re) {
            return S(re, Y[$][1]) >= 0;
          }, ee = D ? function(re) {
            return A(re, Y[$][0]) > 0;
          } : function(re) {
            return A(re, Y[$][0]) >= 0;
          };
          function de(re) {
            return !te(re) && !ee(re);
          }
          var ie = te, ne = new this.Collection(this, function() {
            return P(Y[0][0], Y[Y.length - 1][1], !D, !V);
          });
          return ne._ondirectionchange = function(re) {
            re === "next" ? (ie = te, W = S) : (ie = ee, W = A), Y.sort(ue);
          }, ne._addAlgorithm(function(re, ke, Ae) {
            for (var be = re.key; ie(be); )
              if (++$, $ === Y.length)
                return ke(Ae), !1;
            return de(be) ? !0 : (p._cmp(be, Y[$][1]) === 0 || p._cmp(be, Y[$][0]) === 0 || ke(function() {
              W === S ? re.continue(Y[$][0]) : re.continue(Y[$][1]);
            }), !1);
          }), ne;
        }, c.prototype.startsWithAnyOf = function() {
          var f = je.apply(Ve, arguments);
          return f.every(function(h) {
            return typeof h == "string";
          }) ? f.length === 0 ? Va(this) : this.inAnyRange(f.map(function(h) {
            return [h, h + qa];
          })) : cn(this, "startsWithAnyOf() only works with strings");
        }, c;
      })();
      function Qe(c) {
        return Ma(Me.prototype, function(h, p, g) {
          if (this.db = c, this._ctx = {
            table: h,
            index: p === ":id" ? null : p,
            or: g
          }, this._cmp = this._ascending = tt, this._descending = function(S, A) {
            return tt(A, S);
          }, this._max = function(S, A) {
            return tt(S, A) > 0 ? S : A;
          }, this._min = function(S, A) {
            return tt(S, A) < 0 ? S : A;
          }, this._IDBKeyRange = c._deps.IDBKeyRange, !this._IDBKeyRange)
            throw new ve.MissingAPI();
        });
      }
      function Ue(c) {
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
          return Ie(!Re.global), ++this._reculock, this._reculock === 1 && !Re.global && (Re.lockOwnerFor = this), this;
        }, c.prototype._unlock = function() {
          if (Ie(!Re.global), --this._reculock === 0)
            for (Re.global || (Re.lockOwnerFor = null); this._blockedFuncs.length > 0 && !this._locked(); ) {
              var f = this._blockedFuncs.shift();
              try {
                _n(f[1], f[0]);
              } catch {
              }
            }
          return this;
        }, c.prototype._locked = function() {
          return this._reculock && Re.lockOwnerFor !== this;
        }, c.prototype.create = function(f) {
          var h = this;
          if (!this.mode)
            return this;
          var p = this.db.idbdb, g = this.db._state.dbOpenError;
          if (Ie(!this.idbtrans), !f && !p)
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
          return Ie(this._completion._state === null), f = this.idbtrans = f || (this.db.core ? this.db.core.transaction(this.storeNames, this.mode, { durability: this.chromeTransactionDurability }) : p.transaction(this.storeNames, this.mode, {
            durability: this.chromeTransactionDurability
          })), f.onerror = at(function(S) {
            Ot(S), h._reject(f.error);
          }), f.onabort = at(function(S) {
            Ot(S), h.active && h._reject(new ve.Abort(f.error)), h.active = !1, h.on("abort").fire(S);
          }), f.oncomplete = at(function() {
            h.active = !1, h._resolve(), "mutatedParts" in f && pn.storagemutated.fire(f.mutatedParts);
          }), this;
        }, c.prototype._promise = function(f, h, p) {
          var g = this;
          if (f === "readwrite" && this.mode !== "readwrite")
            return mt(new ve.ReadOnly("Transaction is readonly"));
          if (!this.active)
            return mt(new ve.TransactionInactive());
          if (this._locked())
            return new Ee(function(A, k) {
              g._blockedFuncs.push([
                function() {
                  g._promise(f, h, p).then(A, k);
                },
                Re
              ]);
            });
          if (p)
            return Ta(function() {
              var A = new Ee(function(k, O) {
                g._lock();
                var D = h(k, O, g);
                D && D.then && D.then(k, O);
              });
              return A.finally(function() {
                return g._unlock();
              }), A._lib = !0, A;
            });
          var S = new Ee(function(A, k) {
            var O = h(A, k, g);
            O && O.then && O.then(A, k);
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
            var g = h.idbtrans.objectStore(h.storeNames[0]);
            (function A() {
              for (++h._spinCount; h._waitingQueue.length; )
                h._waitingQueue.shift()();
              h._waitingFor && (g.get(-1 / 0).onsuccess = A);
            })();
          }
          var S = h._waitingFor;
          return new Ee(function(A, k) {
            p.then(function(O) {
              return h._waitingQueue.push(at(A.bind(null, O)));
            }, function(O) {
              return h._waitingQueue.push(at(k.bind(null, O)));
            }).finally(function() {
              h._waitingFor === S && (h._waitingFor = null);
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
      function Bt(c) {
        return Ma(an.prototype, function(h, p, g, S, A) {
          var k = this;
          h !== "readonly" && p.forEach(function(O) {
            var D, V = (D = g[O]) === null || D === void 0 ? void 0 : D.yProps;
            V && (p = p.concat(V.map(function(Z) {
              return Z.updatesTable;
            })));
          }), this.db = c, this.mode = h, this.storeNames = p, this.schema = g, this.chromeTransactionDurability = S, this.idbtrans = null, this.on = On(this, "complete", "error", "abort"), this.parent = A || null, this.active = !0, this._reculock = 0, this._blockedFuncs = [], this._resolve = null, this._reject = null, this._waitingFor = null, this._waitingQueue = null, this._spinCount = 0, this._completion = new Ee(function(O, D) {
            k._resolve = O, k._reject = D;
          }), this._completion.then(function() {
            k.active = !1, k.on.complete.fire();
          }, function(O) {
            var D = k.active;
            return k.active = !1, k.on.error.fire(O), k.parent ? k.parent._reject(O) : D && k.idbtrans && k.idbtrans.abort(), mt(O);
          });
        });
      }
      function Oa(c, f, h, p, g, S, A, k) {
        return {
          name: c,
          keyPath: f,
          unique: h,
          multi: p,
          auto: g,
          compound: S,
          src: (h && !A ? "&" : "") + (p ? "*" : "") + (g ? "++" : "") + Gr(f),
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
          idxByName: ye(h, function(p) {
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
          return He(f, c);
        };
      }
      function hs(c) {
        var f = c.split(".");
        return f.length === 1 ? function(h) {
          return h[c];
        } : function(h) {
          return He(h, c);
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
          var Y = hu(W.objectStoreNames), $ = Y.length > 0 ? ue.objectStore(Y[0]) : {};
          return {
            schema: {
              name: W.name,
              tables: Y.map(function(te) {
                return ue.objectStore(te);
              }).map(function(te) {
                var ee = te.keyPath, de = te.autoIncrement, ie = E(ee), ne = ee == null, re = {}, ke = {
                  name: te.name,
                  primaryKey: {
                    name: null,
                    isPrimaryKey: !0,
                    outbound: ne,
                    compound: ie,
                    keyPath: ee,
                    autoIncrement: de,
                    unique: !0,
                    extractKey: pr(ee)
                  },
                  indexes: hu(te.indexNames).map(function(Ae) {
                    return te.index(Ae);
                  }).map(function(Ae) {
                    var be = Ae.name, ze = Ae.unique, dt = Ae.multiEntry, Ke = Ae.keyPath, Le = E(Ke), Je = {
                      name: be,
                      compound: Le,
                      keyPath: Ke,
                      unique: ze,
                      multiEntry: dt,
                      extractKey: pr(Ke)
                    };
                    return re[Cl(Ke)] = Je, Je;
                  }),
                  getIndexByKeyPath: function(Ae) {
                    return re[Cl(Ae)];
                  }
                };
                return re[":id"] = ke.primaryKey, ee != null && (re[Cl(ee)] = ke.primaryKey), ke;
              })
            },
            hasGetAll: Y.length > 0 && "getAll" in $ && !(typeof navigator < "u" && /Safari/.test(navigator.userAgent) && !/(Chrome\\/|Edge\\/)/.test(navigator.userAgent) && [].concat(navigator.userAgent.match(/Safari\\/(\\d*)/))[1] < 604),
            hasIdb3Features: "getAllRecords" in $
          };
        }
        function g(W) {
          if (W.type === 3)
            return null;
          if (W.type === 4)
            throw new Error("Cannot convert never type to IDBKeyRange");
          var ue = W.lower, Y = W.upper, $ = W.lowerOpen, te = W.upperOpen, ee = ue === void 0 ? Y === void 0 ? null : f.upperBound(Y, !!te) : Y === void 0 ? f.lowerBound(ue, !!$) : f.bound(ue, Y, !!$, !!te);
          return ee;
        }
        function S(W) {
          var ue = W.name;
          function Y(ee) {
            var de = ee.trans, ie = ee.type, ne = ee.keys, re = ee.values, ke = ee.range;
            return new Promise(function(Ae, be) {
              Ae = at(Ae);
              var ze = de.objectStore(ue), dt = ze.keyPath == null, Ke = ie === "put" || ie === "add";
              if (!Ke && ie !== "delete" && ie !== "deleteRange")
                throw new Error("Invalid operation type: " + ie);
              var Le = (ne || re || { length: 1 }).length;
              if (ne && re && ne.length !== re.length)
                throw new Error("Given keys array must have same length as given values array.");
              if (Le === 0)
                return Ae({
                  numFailures: 0,
                  failures: {},
                  results: [],
                  lastResult: void 0
                });
              var Je, it = [], Ht = [], Fe = 0, vn = function(xn) {
                ++Fe, Ot(xn);
              };
              if (ie === "deleteRange") {
                if (ke.type === 4)
                  return Ae({
                    numFailures: Fe,
                    failures: Ht,
                    results: [],
                    lastResult: void 0
                  });
                ke.type === 3 ? it.push(Je = ze.clear()) : it.push(Je = ze.delete(g(ke)));
              } else {
                var qt = Ke ? dt ? [re, ne] : [re, null] : [ne, null], vt = qt[0], lt = qt[1];
                if (Ke)
                  for (var rn = 0; rn < Le; ++rn)
                    it.push(Je = lt && lt[rn] !== void 0 ? ze[ie](vt[rn], lt[rn]) : ze[ie](vt[rn])), Je.onerror = vn;
                else
                  for (var rn = 0; rn < Le; ++rn)
                    it.push(Je = ze[ie](vt[rn])), Je.onerror = vn;
              }
              var ln = function(xn) {
                var sa = xn.target.result;
                it.forEach(function(Ca, _r) {
                  return Ca.error != null && (Ht[_r] = Ca.error);
                }), Ae({
                  numFailures: Fe,
                  failures: Ht,
                  results: ie === "delete" ? ne : it.map(function(Ca) {
                    return Ca.result;
                  }),
                  lastResult: sa
                });
              };
              Je.onerror = function(xn) {
                vn(xn), ln(xn);
              }, Je.onsuccess = ln;
            });
          }
          function $(ee) {
            var de = ee.trans, ie = ee.values, ne = ee.query, re = ee.reverse, ke = ee.unique;
            return new Promise(function(Ae, be) {
              Ae = at(Ae);
              var ze = ne.index, dt = ne.range, Ke = de.objectStore(ue), Le = ze.isPrimaryKey ? Ke : Ke.index(ze.name), Je = re ? ke ? "prevunique" : "prev" : ke ? "nextunique" : "next", it = ie || !("openKeyCursor" in Le) ? Le.openCursor(g(dt), Je) : Le.openKeyCursor(g(dt), Je);
              it.onerror = Ue(be), it.onsuccess = at(function(Ht) {
                var Fe = it.result;
                if (!Fe) {
                  Ae(null);
                  return;
                }
                Fe.___id = ++yf, Fe.done = !1;
                var vn = Fe.continue.bind(Fe), qt = Fe.continuePrimaryKey;
                qt && (qt = qt.bind(Fe));
                var vt = Fe.advance.bind(Fe), lt = function() {
                  throw new Error("Cursor not started");
                }, rn = function() {
                  throw new Error("Cursor not stopped");
                };
                Fe.trans = de, Fe.stop = Fe.continue = Fe.continuePrimaryKey = Fe.advance = lt, Fe.fail = at(be), Fe.next = function() {
                  var ln = this, xn = 1;
                  return this.start(function() {
                    return xn-- ? ln.continue() : ln.stop();
                  }).then(function() {
                    return ln;
                  });
                }, Fe.start = function(ln) {
                  var xn = new Promise(function(Ca, _r) {
                    Ca = at(Ca), it.onerror = Ue(_r), Fe.fail = _r, Fe.stop = function(Fr) {
                      Fe.stop = Fe.continue = Fe.continuePrimaryKey = Fe.advance = rn, Ca(Fr);
                    };
                  }), sa = function() {
                    if (it.result)
                      try {
                        ln();
                      } catch (Ca) {
                        Fe.fail(Ca);
                      }
                    else
                      Fe.done = !0, Fe.start = function() {
                        throw new Error("Cursor behind last entry");
                      }, Fe.stop();
                  };
                  return it.onsuccess = at(function(Ca) {
                    it.onsuccess = sa, sa();
                  }), Fe.continue = vn, Fe.continuePrimaryKey = qt, Fe.advance = vt, sa(), xn;
                }, Ae(Fe);
              }, be);
            });
          }
          function te(ee, de) {
            return function(ie) {
              return new Promise(function(ne, re) {
                var ke;
                ne = at(ne);
                var Ae = ie.trans, be = ie.values, ze = ie.limit, dt = ie.query, Ke = (ke = ie.direction) !== null && ke !== void 0 ? ke : "next", Le = ze === 1 / 0 ? void 0 : ze, Je = dt.index, it = dt.range, Ht = Ae.objectStore(ue), Fe = Je.isPrimaryKey ? Ht : Ht.index(Je.name), vn = g(it);
                if (ze === 0)
                  return ne({ result: [] });
                if (de) {
                  var qt = {
                    query: vn,
                    count: Le,
                    direction: Ke
                  }, vt = be ? Fe.getAll(qt) : Fe.getAllKeys(qt);
                  vt.onsuccess = function(xn) {
                    return ne({ result: xn.target.result });
                  }, vt.onerror = Ue(re);
                } else if (ee && Ke === "next") {
                  var vt = be ? Fe.getAll(vn, Le) : Fe.getAllKeys(vn, Le);
                  vt.onsuccess = function(sa) {
                    return ne({ result: sa.target.result });
                  }, vt.onerror = Ue(re);
                } else {
                  var lt = 0, rn = be || !("openKeyCursor" in Fe) ? Fe.openCursor(vn, Ke) : Fe.openKeyCursor(vn, Ke), ln = [];
                  rn.onsuccess = function() {
                    var xn = rn.result;
                    if (!xn)
                      return ne({ result: ln });
                    if (ln.push(be ? xn.value : xn.primaryKey), ++lt === ze)
                      return ne({ result: ln });
                    xn.continue();
                  }, rn.onerror = Ue(re);
                }
              });
            };
          }
          return {
            name: ue,
            schema: W,
            mutate: Y,
            getMany: function(ee) {
              var de = ee.trans, ie = ee.keys;
              return new Promise(function(ne, re) {
                ne = at(ne);
                for (var ke = de.objectStore(ue), Ae = ie.length, be = new Array(Ae), ze = 0, dt = 0, Ke, Le = function(Fe) {
                  var vn = Fe.target;
                  (be[vn._pos] = vn.result) != null, ++dt === ze && ne(be);
                }, Je = Ue(re), it = 0; it < Ae; ++it) {
                  var Ht = ie[it];
                  Ht != null && (Ke = ke.get(ie[it]), Ke._pos = it, Ke.onsuccess = Le, Ke.onerror = Je, ++ze);
                }
                ze === 0 && ne(be);
              });
            },
            get: function(ee) {
              var de = ee.trans, ie = ee.key;
              return new Promise(function(ne, re) {
                ne = at(ne);
                var ke = de.objectStore(ue), Ae = ke.get(ie);
                Ae.onsuccess = function(be) {
                  return ne(be.target.result);
                }, Ae.onerror = Ue(re);
              });
            },
            query: te(O, D),
            openCursor: $,
            count: function(ee) {
              var de = ee.query, ie = ee.trans, ne = de.index, re = de.range;
              return new Promise(function(ke, Ae) {
                var be = ie.objectStore(ue), ze = ne.isPrimaryKey ? be : be.index(ne.name), dt = g(re), Ke = dt ? ze.count(dt) : ze.count();
                Ke.onsuccess = at(function(Le) {
                  return ke(Le.target.result);
                }), Ke.onerror = Ue(Ae);
              });
            }
          };
        }
        var A = p(c, h), k = A.schema, O = A.hasGetAll, D = A.hasIdb3Features, V = k.tables.map(function(W) {
          return S(W);
        }), Z = {};
        return V.forEach(function(W) {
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
        var S = mu(gf(f, g, p), c.dbcore);
        return {
          dbcore: S
        };
      }
      function ms(c, f) {
        var h = f.db, p = bf(c._middlewares, h, c._deps, f);
        c.core = p.dbcore, c.tables.forEach(function(g) {
          var S = g.name;
          c.core.schema.tables.some(function(A) {
            return A.name === S;
          }) && (g.core = c.core.table(S), c[S] instanceof c.Table && (c[S].core = g.core));
        });
      }
      function ps(c, f, h, p) {
        h.forEach(function(g) {
          var S = p[g];
          f.forEach(function(A) {
            var k = oe(A, g);
            (!k || "value" in k && k.value === void 0) && (A === c.Transaction.prototype || A instanceof c.Transaction ? K(A, g, {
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
            }) : A[g] = new c.Table(g, S));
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
        var S = c._createTransaction("readwrite", c._storeNames, g);
        S.create(h), S._completion.catch(p);
        var A = S._reject.bind(S), k = Re.transless || Re;
        Ta(function() {
          if (Re.trans = S, Re.transless = k, f === 0)
            b(g).forEach(function(O) {
              Rl(h, O, g[O].primKey, g[O].indexes);
            }), ms(c, h), Ee.follow(function() {
              return c.on.populate.fire(S);
            }).catch(A);
          else
            return ms(c, h), xf(c, S, f).then(function(O) {
              return Tf(c, O, S, h);
            }).catch(A);
        });
      }
      function Sf(c, f) {
        No(c._dbSchema, f), f.db.version % 10 === 0 && !f.objectStoreNames.contains("$meta") && f.db.createObjectStore("$meta").add(Math.ceil(f.db.version / 10 - 1), "version");
        var h = Nl(c, c.idbdb, f);
        ys(c, c._dbSchema, f);
        for (var p = vu(h, c._dbSchema), g = function(D) {
          if (D.change.length || D.recreate)
            return console.warn("Unable to patch indexes of table ".concat(D.name, " because it has changes on the type of index or primary key.")), { value: void 0 };
          var V = f.objectStore(D.name);
          D.add.forEach(function(Z) {
            Mn && console.debug("Dexie upgrade patch: Creating missing index ".concat(D.name, ".").concat(Z.src)), vs(V, Z);
          });
        }, S = 0, A = p.change; S < A.length; S++) {
          var k = A[S], O = g(k);
          if (typeof O == "object")
            return O.value;
        }
      }
      function xf(c, f, h) {
        return f.storeNames.includes("$meta") ? f.table("$meta").get("version").then(function(p) {
          return p ?? h;
        }) : Ee.resolve(h);
      }
      function Tf(c, f, h, p) {
        var g = [], S = c._versions, A = c._dbSchema = Nl(c, c.idbdb, p), k = S.filter(function(D) {
          return D._cfg.version >= f;
        });
        if (k.length === 0)
          return Ee.resolve();
        k.forEach(function(D) {
          g.push(function() {
            var V = A, Z = D._cfg.dbschema;
            ys(c, V, p), ys(c, Z, p), A = c._dbSchema = Z;
            var W = vu(V, Z);
            W.add.forEach(function(de) {
              Rl(p, de[0], de[1].primKey, de[1].indexes);
            }), W.change.forEach(function(de) {
              if (de.recreate)
                throw new ve.Upgrade("Not yet support for changing primary key");
              var ie = p.objectStore(de.name);
              de.add.forEach(function(ne) {
                return vs(ie, ne);
              }), de.change.forEach(function(ne) {
                ie.deleteIndex(ne.name), vs(ie, ne);
              }), de.del.forEach(function(ne) {
                return ie.deleteIndex(ne);
              });
            });
            var ue = D._cfg.contentUpgrade;
            if (ue && D._cfg.version > f) {
              ms(c, p), h._memoizedTables = {};
              var Y = ot(Z);
              W.del.forEach(function(de) {
                Y[de] = V[de];
              }), pu(c, [c.Transaction.prototype]), ps(c, [c.Transaction.prototype], b(Y), Y), h.schema = Y;
              var $ = pt(ue);
              $ && qi();
              var te, ee = Ee.follow(function() {
                if (te = ue(h), te && $) {
                  var de = ii.bind(null, null);
                  te.then(de, de);
                }
              });
              return te && typeof te.then == "function" ? Ee.resolve(te) : ee.then(function() {
                return te;
              });
            }
          }), g.push(function(V) {
            var Z = D._cfg.dbschema;
            Af(Z, V), pu(c, [c.Transaction.prototype]), ps(c, [c.Transaction.prototype], c._storeNames, c._dbSchema), h.schema = c._dbSchema;
          }), g.push(function(V) {
            c.idbdb.objectStoreNames.contains("$meta") && (Math.ceil(c.idbdb.version / 10) === D._cfg.version ? (c.idbdb.deleteObjectStore("$meta"), delete c._dbSchema.$meta, c._storeNames = c._storeNames.filter(function(Z) {
              return Z !== "$meta";
            })) : V.objectStore("$meta").put(D._cfg.version, "version"));
          });
        });
        function O() {
          return g.length ? Ee.resolve(g.shift()(h.idbtrans)).then(O) : Ee.resolve();
        }
        return O().then(function() {
          No(A, p);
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
          var g = c[p], S = f[p];
          if (!g)
            h.add.push([p, S]);
          else {
            var A = {
              name: p,
              def: S,
              recreate: !1,
              del: [],
              add: [],
              change: []
            };
            if ("" + (g.primKey.keyPath || "") != "" + (S.primKey.keyPath || "") || g.primKey.auto !== S.primKey.auto)
              A.recreate = !0, h.change.push(A);
            else {
              var k = g.idxByName, O = S.idxByName, D = void 0;
              for (D in k)
                O[D] || A.del.push(D);
              for (D in O) {
                var V = k[D], Z = O[D];
                V ? V.src !== Z.src && A.change.push(Z) : A.add.push(Z);
              }
              (A.del.length > 0 || A.add.length > 0 || A.change.length > 0) && h.change.push(A);
            }
          }
        }
        return h;
      }
      function Rl(c, f, h, p) {
        var g = c.db.createObjectStore(f, h.keyPath ? { keyPath: h.keyPath, autoIncrement: h.auto } : { autoIncrement: h.auto });
        return p.forEach(function(S) {
          return vs(g, S);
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
        var p = {}, g = xe(f.objectStoreNames, 0);
        return g.forEach(function(S) {
          for (var A = h.objectStore(S), k = A.keyPath, O = Oa(Gr(k), k || "", !0, !1, !!A.autoIncrement, k && typeof k != "string", !0), D = [], V = 0; V < A.indexNames.length; ++V) {
            var Z = A.index(A.indexNames[V]);
            k = Z.keyPath;
            var W = Oa(Z.name, k, !!Z.unique, !!Z.multiEntry, !1, k && typeof k != "string", !1);
            D.push(W);
          }
          p[S] = fu(S, O, D);
        }), p;
      }
      function Ef(c, f, h) {
        c.verno = f.version / 10;
        var p = c._dbSchema = Nl(c, f, h);
        c._storeNames = xe(f.objectStoreNames, 0), ps(c, [c._allTables], b(p), p);
      }
      function Mf(c, f) {
        var h = Nl(c, c.idbdb, f), p = vu(h, c._dbSchema);
        return !(p.add.length || p.change.some(function(g) {
          return g.add.length || g.change.length;
        }));
      }
      function ys(c, f, h) {
        for (var p = h.db.objectStoreNames, g = 0; g < p.length; ++g) {
          var S = p[g], A = h.objectStore(S);
          c._hasGetAll = "getAll" in A;
          for (var k = 0; k < A.indexNames.length; ++k) {
            var O = A.indexNames[k], D = A.index(O).keyPath, V = typeof D == "string" ? D : "[" + xe(D).join("+") + "]";
            if (f[S]) {
              var Z = f[S].idxByName[V];
              Z && (Z.name = O, delete f[S].idxByName[V], f[S].idxByName[O] = Z);
            }
          }
        }
        typeof navigator < "u" && /Safari/.test(navigator.userAgent) && !/(Chrome\\/|Edge\\/)/.test(navigator.userAgent) && y.WorkerGlobalScope && y instanceof y.WorkerGlobalScope && [].concat(navigator.userAgent.match(/Safari\\/(\\d*)/))[1] < 604 && (c._hasGetAll = !1);
      }
      function Do(c) {
        return c.split(",").map(function(f, h) {
          var p, g = f.split(":"), S = (p = g[1]) === null || p === void 0 ? void 0 : p.trim();
          f = g[0].trim();
          var A = f.replace(/([&*]|\\+\\+)/g, ""), k = /^\\[/.test(A) ? A.match(/^\\[(.*)\\]$/)[1].split("+") : A;
          return Oa(A, k || null, /\\&/.test(f), /\\*/.test(f), /\\+\\+/.test(f), E(k), h === 0, S);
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
              var S = p._parseIndexSyntax(f[g]), A = S.shift();
              if (!A)
                throw new ve.Schema("Invalid schema for table " + g + ": " + f[g]);
              if (A.unique = !0, A.multi)
                throw new ve.Schema("Primary key cannot be multiEntry*");
              S.forEach(function(O) {
                if (O.auto)
                  throw new ve.Schema("Only primary key can be marked as autoIncrement (++)");
                if (!O.keyPath)
                  throw new ve.Schema("Index must have a name and cannot be an empty string");
              });
              var k = p._createTableSchema(g, A, S);
              h[g] = k;
            }
          });
        }, c.prototype.stores = function(f) {
          var h = this.db;
          this._cfg.storesSource = this._cfg.storesSource ? M(this._cfg.storesSource, f) : f;
          var p = h._versions, g = {}, S = {};
          return p.forEach(function(A) {
            M(g, A._cfg.storesSource), S = A._cfg.dbschema = {}, A._parseStoresSpec(g, S);
          }), h._dbSchema = S, pu(h, [h._allTables, h, h.Transaction.prototype]), ps(h, [h._allTables, h, h.Transaction.prototype, this._cfg.tables], b(S), S), h._storeNames = b(S), this;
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
          var c = /* @__PURE__ */ new Set(), f = new FinalizationRegistry(function(A) {
            c.delete(A);
          }), h = function() {
            return Array.from(c).map(function(A) {
              return A.deref();
            }).filter(function(A) {
              return A !== void 0;
            });
          }, p = function(A) {
            var k = new WeakRef(A._novip);
            if (c.add(k), f.register(A._novip, k, k), c.size > A._options.maxConnections) {
              var O = c.values().next().value;
              c.delete(O), f.unregister(O);
            }
          }, g = function(A) {
            if (A)
              for (var k = c.values(), O = k.next(); !O.done; ) {
                var D = O.value;
                if (D.deref() === A._novip) {
                  c.delete(D), f.unregister(D);
                  return;
                }
                O = k.next();
              }
          };
          return { toArray: h, add: p, remove: g };
        } else {
          var S = [], h = function() {
            return S;
          }, p = function(D) {
            S.push(D._novip);
          }, g = function(D) {
            if (D) {
              var V = S.indexOf(D._novip);
              V !== -1 && S.splice(V, 1);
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
          return Re.letThrough = !0, c();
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
      z(Ln.prototype, (gs = {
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
          return f && tt(f.from, c) <= 0 && tt(f.to, c) >= 0;
        }
      }, gs[Ut] = function() {
        return _s(this);
      }, gs));
      function Xr(c, f, h) {
        var p = tt(f, h);
        if (!isNaN(p)) {
          if (p > 0)
            throw RangeError();
          if (bs(c))
            return M(c, { from: f, to: h, d: 1 });
          var g = c.l, S = c.r;
          if (tt(h, c.from) < 0)
            return g ? Xr(g, f, h) : c.l = { from: f, to: h, d: 1, l: null, r: null }, jo(c);
          if (tt(f, c.to) > 0)
            return S ? Xr(S, f, h) : c.r = { from: f, to: h, d: 1, l: null, r: null }, jo(c);
          tt(f, c.from) < 0 && (c.from = f, c.l = null, c.d = S ? S.d + 1 : 1), tt(h, c.to) > 0 && (c.to = h, c.r = null, c.d = c.l ? c.l.d + 1 : 1);
          var A = !c.r;
          g && !c.l && ci(c, g), S && A && ci(c, S);
        }
      }
      function ci(c, f) {
        function h(p, g) {
          var S = g.from, A = g.to, k = g.l, O = g.r;
          Xr(p, S, A), k && h(p, k), O && h(p, O);
        }
        bs(f) || h(c, f);
      }
      function Io(c, f) {
        var h = _s(f), p = h.next();
        if (p.done)
          return !1;
        for (var g = p.value, S = _s(c), A = S.next(g.from), k = A.value; !p.done && !A.done; ) {
          if (tt(k.from, g.to) <= 0 && tt(k.to, g.from) >= 0)
            return !0;
          tt(g.from, k.from) < 0 ? g = (p = h.next(k.from)).value : k = (A = S.next(g.from)).value;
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
                    for (; f.n.l && tt(h, f.n.from) < 0; )
                      f = { up: f, n: f.n.l, s: 1 };
                  else
                    for (; f.n.l; )
                      f = { up: f, n: f.n.l, s: 1 };
                case 1:
                  if (f.s = 2, !p || tt(h, f.n.to) <= 0)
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
          var S = g === "r" ? "l" : "r", A = d({}, c), k = c[g];
          c.from = k.from, c.to = k.to, c[g] = k[g], A[g] = k[S], c[S] = A, A.d = Su(A);
        }
        c.d = Su(c);
      }
      function Su(c) {
        var f = c.r, h = c.l;
        return (f ? h ? Math.max(f.d, h.d) : f.d : h ? h.d : 0) + 1;
      }
      function Il(c, f) {
        return b(f).forEach(function(h) {
          c[h] ? ci(c[h], f[h]) : c[h] = we(f[h]);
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
            var S = g[p];
            xs(S, c, h, f);
          }
        else
          for (var A in c) {
            var k = /^idb\\:\\/\\/(.*)\\/(.*)\\//.exec(A);
            if (k) {
              var O = k[1], D = k[2], S = Ka["idb://".concat(O, "/").concat(D)];
              S && xs(S, c, h, f);
            }
          }
        h.forEach(function(V) {
          return V();
        });
      }
      function xs(c, f, h, p) {
        for (var g = [], S = 0, A = Object.entries(c.queries.query); S < A.length; S++) {
          for (var k = A[S], O = k[0], D = k[1], V = [], Z = 0, W = D; Z < W.length; Z++) {
            var ue = W[Z];
            vr(f, ue.obsSet) ? ue.subscribers.forEach(function(ee) {
              return h.add(ee);
            }) : p && V.push(ue);
          }
          p && g.push([O, V]);
        }
        if (p)
          for (var Y = 0, $ = g; Y < $.length; Y++) {
            var te = $[Y], O = te[0], V = te[1];
            c.queries.query[O] = V;
          }
      }
      function Tu(c) {
        var f = c._state, h = c._deps.indexedDB;
        if (f.isBeingOpened || c.idbdb)
          return f.dbReadyPromise.then(function() {
            return f.dbOpenError ? mt(f.dbOpenError) : c;
          });
        f.isBeingOpened = !0, f.dbOpenError = null, f.openComplete = !1;
        var p = f.openCanceller, g = Math.round(c.verno * 10), S = !1;
        function A() {
          if (f.openCanceller !== p)
            throw new ve.DatabaseClosed("db.open() was cancelled");
        }
        var k = f.dbReadyResolve, O = null, D = !1, V = function() {
          return new Ee(function(W, ue) {
            if (A(), !h)
              throw new ve.MissingAPI();
            var Y = c.name, $ = f.autoSchema || !g ? h.open(Y) : h.open(Y, g);
            if (!$)
              throw new ve.MissingAPI();
            $.onerror = Ue(ue), $.onblocked = at(c._fireOnBlocked), $.onupgradeneeded = at(function(te) {
              if (O = $.transaction, f.autoSchema && !c._options.allowEmptyDB) {
                $.onerror = Ot, O.abort(), $.result.close();
                var ee = h.deleteDatabase(Y);
                ee.onsuccess = ee.onerror = at(function() {
                  ue(new ve.NoSuchDatabase("Database ".concat(Y, " doesnt exist")));
                });
              } else {
                O.onerror = Ue(ue);
                var de = te.oldVersion > Math.pow(2, 62) ? 0 : te.oldVersion;
                D = de < 1, c.idbdb = $.result, S && Sf(c, O), Ro(c, de / 10, O, ue);
              }
            }, ue), $.onsuccess = at(function() {
              O = null;
              var te = c.idbdb = $.result, ee = xe(te.objectStoreNames);
              if (ee.length > 0)
                try {
                  var de = te.transaction(du(ee), "readonly");
                  if (f.autoSchema)
                    Ef(c, te, de);
                  else if (ys(c, c._dbSchema, de), !Mf(c, de) && !S)
                    return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."), te.close(), g = te.version + 1, S = !0, W(V());
                  ms(c, de);
                } catch {
                }
              Dl.add(c), te.onversionchange = at(function(ie) {
                f.vcFired = !0, c.on("versionchange").fire(ie);
              }), te.onclose = at(function() {
                c.close({ disableAutoOpen: !1 });
              }), D && bu(c._deps, Y), W();
            }, ue);
          }).catch(function(W) {
            switch (W?.name) {
              case "UnknownError":
                if (f.PR1398_maxLoop > 0)
                  return f.PR1398_maxLoop--, console.warn("Dexie: Workaround for Chrome UnknownError on open()"), V();
                break;
              case "VersionError":
                if (g > 0)
                  return g = 0, V();
                break;
            }
            return Ee.reject(W);
          });
        }, Z = typeof navigator < "u" && !!h && h === y.indexedDB;
        return Ee.race([
          p,
          (Z ? zo() : Ee.resolve()).then(V)
        ]).then(function() {
          return A(), f.onReadyBeingFired = [], Ee.resolve(_u(function() {
            return c.on.ready.fire(c.vip);
          })).then(function W() {
            if (f.onReadyBeingFired.length > 0) {
              var ue = f.onReadyBeingFired.reduce(Gn, ft);
              return f.onReadyBeingFired = [], Ee.resolve(_u(function() {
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
          return p === f.openCanceller && c._close(), mt(W);
        }).finally(function() {
          f.openComplete = !0, k();
        }).then(function() {
          if (D) {
            var W = {};
            c.tables.forEach(function(ue) {
              ue.schema.indexes.forEach(function(Y) {
                Y.name && (W["idb://".concat(c.name, "/").concat(ue.name, "/").concat(Y.name)] = new Ln(-1 / 0, [[[]]]));
              }), W["idb://".concat(c.name, "/").concat(ue.name, "/")] = W["idb://".concat(c.name, "/").concat(ue.name, "/:dels")] = new Ln(-1 / 0, [[[]]]);
            }), pn(Bn).fire(W), Ss(W, !0);
          }
          return c;
        });
      }
      function Ts(c) {
        var f = function(A) {
          return c.next(A);
        }, h = function(A) {
          return c.throw(A);
        }, p = S(f), g = S(h);
        function S(A) {
          return function(k) {
            var O = A(k), D = O.value;
            return O.done ? D : !D || typeof D.then != "function" ? E(D) ? Promise.all(D).then(p, g) : p(D) : D.then(p, g);
          };
        }
        return S(f)();
      }
      function Bo(c, f, h) {
        var p = arguments.length;
        if (p < 2)
          throw new ve.InvalidArgument("Too few arguments");
        for (var g = new Array(p - 1); --p; )
          g[p - 1] = arguments[p];
        h = g.pop();
        var S = jt(g);
        return [c, S, h];
      }
      function Au(c, f, h, p, g) {
        return Ee.resolve().then(function() {
          var S = Re.transless || Re, A = c._createTransaction(f, h, c._dbSchema, p);
          A.explicit = !0;
          var k = {
            trans: A,
            transless: S
          };
          if (p)
            A.idbtrans = p.idbtrans;
          else
            try {
              A.create(), A.idbtrans._explicit = !0, c._state.PR1398_maxLoop = 3;
            } catch (Z) {
              return Z.name === en.InvalidState && c.isOpen() && --c._state.PR1398_maxLoop > 0 ? (console.warn("Dexie: Need to reopen db"), c.close({ disableAutoOpen: !1 }), c.open().then(function() {
                return Au(c, f, h, null, g);
              })) : mt(Z);
            }
          var O = pt(g);
          O && qi();
          var D, V = Ee.follow(function() {
            if (D = g.call(A, A), D)
              if (O) {
                var Z = ii.bind(null, null);
                D.then(Z, Z);
              } else typeof D.next == "function" && typeof D.throw == "function" && (D = Ts(D));
          }, k);
          return (D && typeof D.then == "function" ? Ee.resolve(D).then(function(Z) {
            return A.active ? Z : mt(new ve.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"));
          }) : V.then(function() {
            return D;
          })).then(function(Z) {
            return p && A._resolve(), A._completion.then(function() {
              return Z;
            });
          }).catch(function(Z) {
            return A._reject(Z), mt(Z);
          });
        });
      }
      function As(c, f, h) {
        for (var p = E(c) ? c.slice() : [c], g = 0; g < h; ++g)
          p.push(f);
        return p;
      }
      function Rf(c) {
        return d(d({}, c), { table: function(f) {
          var h = c.table(f), p = h.schema, g = /* @__PURE__ */ Object.create(null), S = [];
          function A($, te, ee) {
            var de = Cl($), ie = g[de] = g[de] || [], ne = $ == null ? 0 : typeof $ == "string" ? 1 : $.length, re = te > 0, ke = d(d({}, ee), { name: re ? "".concat(de, "(virtual-from:").concat(ee.name, ")") : ee.name, lowLevelIndex: ee, isVirtual: re, keyTail: te, keyLength: ne, extractKey: pr($), unique: !re && ee.unique });
            if (ie.push(ke), ke.isPrimaryKey || S.push(ke), ne > 1) {
              var Ae = ne === 2 ? $[0] : $.slice(0, ne - 1);
              A(Ae, te + 1, ee);
            }
            return ie.sort(function(be, ze) {
              return be.keyTail - ze.keyTail;
            }), ke;
          }
          var k = A(p.primaryKey.keyPath, 0, p.primaryKey);
          g[":id"] = [k];
          for (var O = 0, D = p.indexes; O < D.length; O++) {
            var V = D[O];
            A(V.keyPath, 0, V);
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
          var Y = d(d({}, h), { schema: d(d({}, p), { primaryKey: k, indexes: S, getIndexByKeyPath: Z }), count: function($) {
            return h.count(ue($));
          }, query: function($) {
            return h.query(ue($));
          }, openCursor: function($) {
            var te = $.query.index, ee = te.keyTail, de = te.isVirtual, ie = te.keyLength;
            if (!de)
              return h.openCursor($);
            function ne(re) {
              function ke(be) {
                be != null ? re.continue(As(be, $.reverse ? c.MAX_KEY : c.MIN_KEY, ee)) : $.unique ? re.continue(re.key.slice(0, ie).concat($.reverse ? c.MIN_KEY : c.MAX_KEY, ee)) : re.continue();
              }
              var Ae = Object.create(re, {
                continue: { value: ke },
                continuePrimaryKey: {
                  value: function(be, ze) {
                    re.continuePrimaryKey(As(be, c.MAX_KEY, ee), ze);
                  }
                },
                primaryKey: {
                  get: function() {
                    return re.primaryKey;
                  }
                },
                key: {
                  get: function() {
                    var be = re.key;
                    return ie === 1 ? be[0] : be.slice(0, ie);
                  }
                },
                value: {
                  get: function() {
                    return re.value;
                  }
                }
              });
              return Ae;
            }
            return h.openCursor(ue($)).then(function(re) {
              return re && ne(re);
            });
          } });
          return Y;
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
            var S = c[g], A = f[g];
            if (typeof S == "object" && typeof A == "object" && S && A) {
              var k = Wt(S), O = Wt(A);
              k !== O ? h[p + g] = f[g] : k === "Object" ? Eu(S, A, h, p + g + ".") : S !== A && (h[p + g] = f[g]);
            } else S !== A && (h[p + g] = f[g]);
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
            var h = c.table(f), p = h.schema.primaryKey, g = d(d({}, h), { mutate: function(S) {
              var A = Re.trans, k = A.table(f).hook, O = k.deleting, D = k.creating, V = k.updating;
              switch (S.type) {
                case "add":
                  if (D.fire === ft)
                    break;
                  return A._promise("readwrite", function() {
                    return Z(S);
                  }, !0);
                case "put":
                  if (D.fire === ft && V.fire === ft)
                    break;
                  return A._promise("readwrite", function() {
                    return Z(S);
                  }, !0);
                case "delete":
                  if (O.fire === ft)
                    break;
                  return A._promise("readwrite", function() {
                    return Z(S);
                  }, !0);
                case "deleteRange":
                  if (O.fire === ft)
                    break;
                  return A._promise("readwrite", function() {
                    return W(S);
                  }, !0);
              }
              return h.mutate(S);
              function Z(Y) {
                var $ = Re.trans, te = Y.keys || Mu(p, Y);
                if (!te)
                  throw new Error("Keys missing");
                return Y = Y.type === "add" || Y.type === "put" ? d(d({}, Y), { keys: te }) : d({}, Y), Y.type !== "delete" && (Y.values = m([], Y.values)), Y.keys && (Y.keys = m([], Y.keys)), Bl(h, Y, te).then(function(ee) {
                  var de = te.map(function(ie, ne) {
                    var re = ee[ne], ke = { onerror: null, onsuccess: null };
                    if (Y.type === "delete")
                      O.fire.call(ke, ie, re, $);
                    else if (Y.type === "add" || re === void 0) {
                      var Ae = D.fire.call(ke, ie, Y.values[ne], $);
                      ie == null && Ae != null && (ie = Ae, Y.keys[ne] = ie, p.outbound || he(Y.values[ne], p.keyPath, ie));
                    } else {
                      var be = Eu(re, Y.values[ne]), ze = V.fire.call(ke, be, ie, re, $);
                      if (ze) {
                        var dt = Y.values[ne];
                        Object.keys(ze).forEach(function(Ke) {
                          C(dt, Ke) ? dt[Ke] = ze[Ke] : he(dt, Ke, ze[Ke]);
                        });
                      }
                    }
                    return ke;
                  });
                  return h.mutate(Y).then(function(ie) {
                    for (var ne = ie.failures, re = ie.results, ke = ie.numFailures, Ae = ie.lastResult, be = 0; be < te.length; ++be) {
                      var ze = re ? re[be] : te[be], dt = de[be];
                      ze == null ? dt.onerror && dt.onerror(ne[be]) : dt.onsuccess && dt.onsuccess(
                        Y.type === "put" && ee[be] ? Y.values[be] : ze
                      );
                    }
                    return { failures: ne, results: re, numFailures: ke, lastResult: Ae };
                  }).catch(function(ie) {
                    return de.forEach(function(ne) {
                      return ne.onerror && ne.onerror(ie);
                    }), Promise.reject(ie);
                  });
                });
              }
              function W(Y) {
                return ue(Y.trans, Y.range, 1e4);
              }
              function ue(Y, $, te) {
                return h.query({
                  trans: Y,
                  values: !1,
                  query: { index: p, range: $ },
                  limit: te
                }).then(function(ee) {
                  var de = ee.result;
                  return Z({
                    type: "delete",
                    keys: de,
                    trans: Y
                  }).then(function(ie) {
                    return ie.numFailures > 0 ? Promise.reject(ie.failures[0]) : de.length < te ? {
                      failures: [],
                      numFailures: 0,
                      lastResult: void 0
                    } : ue(Y, d(d({}, $), { lower: de[de.length - 1], lowerOpen: !0 }), te);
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
          for (var p = [], g = 0, S = 0; g < f.keys.length && S < c.length; ++g)
            tt(f.keys[g], c[S]) === 0 && (p.push(h ? pe(f.values[g]) : f.values[g]), ++S);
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
                return g ? Ee.resolve(g) : h.getMany(p).then(function(S) {
                  return p.trans._cache = {
                    keys: p.keys,
                    values: p.cache === "clone" ? pe(S) : S
                  }, S;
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
          return d(d({}, c), { transaction: function(p, g, S) {
            if (Re.subscr && g !== "readonly")
              throw new ve.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(Re.querier));
            return c.transaction(p, g, S);
          }, table: function(p) {
            var g = c.table(p), S = g.schema, A = S.primaryKey, k = S.indexes, O = A.extractKey, D = A.outbound, V = A.autoIncrement && k.filter(function(Y) {
              return Y.compound && Y.keyPath.includes(A.keyPath);
            }), Z = d(d({}, g), { mutate: function(Y) {
              var $, te, ee = Y.trans, de = Y.mutatedParts || (Y.mutatedParts = {}), ie = function(Je) {
                var it = "idb://".concat(f, "/").concat(p, "/").concat(Je);
                return de[it] || (de[it] = new Ln());
              }, ne = ie(""), re = ie(":dels"), ke = Y.type, Ae = Y.type === "deleteRange" ? [Y.range] : Y.type === "delete" ? [Y.keys] : Y.values.length < 50 ? [
                Mu(A, Y).filter(function(Je) {
                  return Je != null;
                }),
                Y.values
              ] : [], be = Ae[0], ze = Ae[1], dt = Y.trans._cache;
              if (E(be)) {
                ne.addKeys(be);
                var Ke = ke === "delete" || be.length === ze.length ? Es(be, dt) : null;
                Ke || re.addKeys(be), (Ke || ze) && wu(ie, S, Ke, ze);
              } else if (be) {
                var Le = {
                  from: ($ = be.lower) !== null && $ !== void 0 ? $ : c.MIN_KEY,
                  to: (te = be.upper) !== null && te !== void 0 ? te : c.MAX_KEY
                };
                re.add(Le), ne.add(Le);
              } else
                ne.add(h), re.add(h), S.indexes.forEach(function(Je) {
                  return ie(Je.name).add(h);
                });
              return g.mutate(Y).then(function(Je) {
                return be && (Y.type === "add" || Y.type === "put") && (ne.addKeys(Je.results), V && V.forEach(function(it) {
                  for (var Ht = Y.values.map(function(vt) {
                    return it.extractKey(vt);
                  }), Fe = it.keyPath.findIndex(function(vt) {
                    return vt === A.keyPath;
                  }), vn = 0, qt = Je.results.length; vn < qt; ++vn)
                    Ht[vn][Fe] = Je.results[vn];
                  ie(it.name).addKeys(Ht);
                })), ee.mutatedParts = Il(ee.mutatedParts || {}, de), Je;
              });
            } }), W = function(Y) {
              var $, te, ee = Y.query, de = ee.index, ie = ee.range;
              return [
                de,
                new Ln(($ = ie.lower) !== null && $ !== void 0 ? $ : c.MIN_KEY, (te = ie.upper) !== null && te !== void 0 ? te : c.MAX_KEY)
              ];
            }, ue = {
              get: function(Y) {
                return [A, new Ln(Y.key)];
              },
              getMany: function(Y) {
                return [A, new Ln().addKeys(Y.keys)];
              },
              count: W,
              query: W,
              openCursor: W
            };
            return b(ue).forEach(function(Y) {
              Z[Y] = function($) {
                var te = Re.subscr, ee = !!te, de = ku(Re, g) && Ou(Y, $), ie = de ? $.obsSet = {} : te;
                if (ee) {
                  var ne = function(Ke) {
                    var Le = "idb://".concat(f, "/").concat(p, "/").concat(Ke);
                    return ie[Le] || (ie[Le] = new Ln());
                  }, re = ne(""), ke = ne(":dels"), Ae = ue[Y]($), be = Ae[0], ze = Ae[1];
                  if (Y === "query" && be.isPrimaryKey && !$.values ? ke.add(ze) : ne(be.name || "").add(ze), !be.isPrimaryKey)
                    if (Y === "count")
                      ke.add(h);
                    else {
                      var dt = Y === "query" && D && $.values && g.query(d(d({}, $), { values: !1 }));
                      return g[Y].apply(this, arguments).then(function(Ke) {
                        if (Y === "query") {
                          if (D && $.values)
                            return dt.then(function(Ht) {
                              var Fe = Ht.result;
                              return re.addKeys(Fe), Ke;
                            });
                          var Le = $.values ? Ke.result.map(O) : Ke.result;
                          $.values ? re.addKeys(Le) : ke.addKeys(Le);
                        } else if (Y === "openCursor") {
                          var Je = Ke, it = $.values;
                          return Je && Object.create(Je, {
                            key: {
                              get: function() {
                                return ke.addKey(Je.primaryKey), Je.key;
                              }
                            },
                            primaryKey: {
                              get: function() {
                                var Ht = Je.primaryKey;
                                return ke.addKey(Ht), Ht;
                              }
                            },
                            value: {
                              get: function() {
                                return it && re.addKey(Je.primaryKey), Je.value;
                              }
                            }
                          });
                        }
                        return Ke;
                      });
                    }
                }
                return g[Y].apply(this, arguments);
              };
            }), Z;
          } });
        }
      };
      function wu(c, f, h, p) {
        function g(S) {
          var A = c(S.name || "");
          function k(D) {
            return D != null ? S.extractKey(D) : null;
          }
          var O = function(D) {
            return S.multiEntry && E(D) ? D.forEach(function(V) {
              return A.addKey(V);
            }) : A.addKey(D);
          };
          (h || p).forEach(function(D, V) {
            var Z = h && k(h[V]), W = p && k(p[V]);
            tt(Z, W) !== 0 && (Z != null && O(Z), W != null && O(W));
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
        return E(g.keys) && (g.keys = g.keys.filter(function(S, A) {
          return !(A in h.failures);
        })), "values" in g && E(g.values) && (g.values = g.values.filter(function(S, A) {
          return !(A in h.failures);
        })), g;
      }
      function Qr(c, f) {
        return f.lower === void 0 ? !0 : f.lowerOpen ? tt(c, f.lower) > 0 : tt(c, f.lower) >= 0;
      }
      function Cu(c, f) {
        return f.upper === void 0 ? !0 : f.upperOpen ? tt(c, f.upper) < 0 : tt(c, f.upper) <= 0;
      }
      function yr(c, f) {
        return Qr(c, f) && Cu(c, f);
      }
      function Ms(c, f, h, p, g, S) {
        if (!h || h.length === 0)
          return c;
        var A = f.query.index, k = A.multiEntry, O = f.query.range, D = p.schema.primaryKey, V = D.extractKey, Z = A.extractKey, W = (A.lowLevelIndex || A).extractKey, ue = h.reduce(function($, te) {
          var ee = $, de = [];
          if (te.type === "add" || te.type === "put")
            for (var ie = new Ln(), ne = te.values.length - 1; ne >= 0; --ne) {
              var re = te.values[ne], ke = V(re);
              if (!ie.hasKey(ke)) {
                var Ae = Z(re);
                (k && E(Ae) ? Ae.some(function(Le) {
                  return yr(Le, O);
                }) : yr(Ae, O)) && (ie.addKey(ke), de.push(re));
              }
            }
          switch (te.type) {
            case "add": {
              var be = new Ln().addKeys(f.values ? $.map(function(Le) {
                return V(Le);
              }) : $);
              ee = $.concat(f.values ? de.filter(function(Le) {
                var Je = V(Le);
                return be.hasKey(Je) ? !1 : (be.addKey(Je), !0);
              }) : de.map(function(Le) {
                return V(Le);
              }).filter(function(Le) {
                return be.hasKey(Le) ? !1 : (be.addKey(Le), !0);
              }));
              break;
            }
            case "put": {
              var ze = new Ln().addKeys(te.values.map(function(Le) {
                return V(Le);
              }));
              ee = $.filter(
                function(Le) {
                  return !ze.hasKey(f.values ? V(Le) : Le);
                }
              ).concat(
                f.values ? de : de.map(function(Le) {
                  return V(Le);
                })
              );
              break;
            }
            case "delete":
              var dt = new Ln().addKeys(te.keys);
              ee = $.filter(function(Le) {
                return !dt.hasKey(f.values ? V(Le) : Le);
              });
              break;
            case "deleteRange":
              var Ke = te.range;
              ee = $.filter(function(Le) {
                return !yr(V(Le), Ke);
              });
              break;
          }
          return ee;
        }, c);
        if (ue === c)
          return c;
        var Y = function($, te) {
          return tt(W($), W(te)) || tt(V($), V(te));
        };
        return ue.sort(f.direction === "prev" || f.direction === "prevunique" ? function($, te) {
          return Y(te, $);
        } : Y), f.limit && f.limit < 1 / 0 && (ue.length > f.limit ? ue.length = f.limit : c.length === f.limit && ue.length < f.limit && (g.dirty = !0)), S ? Object.freeze(ue) : ue;
      }
      function Ru(c, f) {
        return tt(c.lower, f.lower) === 0 && tt(c.upper, f.upper) === 0 && !!c.lowerOpen == !!f.lowerOpen && !!c.upperOpen == !!f.upperOpen;
      }
      function gr(c, f, h, p) {
        if (c === void 0)
          return f !== void 0 ? -1 : 0;
        if (f === void 0)
          return 1;
        var g = tt(c, f);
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
        var g = tt(c, f);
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
        var g, S = Ka["idb://".concat(c, "/").concat(f)];
        if (!S)
          return [];
        var A = S.queries[h];
        if (!A)
          return [null, !1, S, null];
        var k = p.query ? p.query.index.name : null, O = A[k || ""];
        if (!O)
          return [null, !1, S, null];
        switch (h) {
          case "query":
            var D = (g = p.direction) !== null && g !== void 0 ? g : "next", V = O.find(function(ue) {
              var Y;
              return ue.req.limit === p.limit && ue.req.values === p.values && ((Y = ue.req.direction) !== null && Y !== void 0 ? Y : "next") === D && Ru(ue.req.query.range, p.query.range);
            });
            if (V)
              return [
                V,
                !0,
                S,
                O
              ];
            var Z = O.find(function(ue) {
              var Y, $ = "limit" in ue.req ? ue.req.limit : 1 / 0;
              return $ >= p.limit && ((Y = ue.req.direction) !== null && Y !== void 0 ? Y : "next") === D && (p.values ? ue.req.values : !0) && Nu(ue.req.query.range, p.query.range);
            });
            return [Z, !1, S, O];
          case "count":
            var W = O.find(function(ue) {
              return Ru(ue.req.query.range, p.query.range);
            });
            return [W, !!W, S, O];
        }
      }
      function br(c, f, h, p) {
        c.subscribers.add(h), p.addEventListener("abort", function() {
          c.subscribers.delete(h), c.subscribers.size === 0 && Yo(c, f);
        });
      }
      function Yo(c, f) {
        setTimeout(function() {
          c.subscribers.size === 0 && ce(f, c);
        }, 3e3);
      }
      var Vo = {
        stack: "dbcore",
        level: 0,
        name: "Cache",
        create: function(c) {
          var f = c.schema.name, h = d(d({}, c), { transaction: function(p, g, S) {
            var A = c.transaction(p, g, S);
            if (g === "readwrite") {
              var k = new AbortController(), O = k.signal, D = function(V) {
                return function() {
                  if (k.abort(), g === "readwrite") {
                    for (var Z = /* @__PURE__ */ new Set(), W = 0, ue = p; W < ue.length; W++) {
                      var Y = ue[W], $ = Ka["idb://".concat(f, "/").concat(Y)];
                      if ($) {
                        var te = c.table(Y), ee = $.optimisticOps.filter(function(it) {
                          return it.trans === A;
                        });
                        if (A._explicit && V && A.mutatedParts)
                          for (var de = 0, ie = Object.values($.queries.query); de < ie.length; de++)
                            for (var ne = ie[de], re = 0, ke = ne.slice(); re < ke.length; re++) {
                              var Ae = ke[re];
                              vr(Ae.obsSet, A.mutatedParts) && (ce(ne, Ae), Ae.subscribers.forEach(function(it) {
                                return Z.add(it);
                              }));
                            }
                        else if (ee.length > 0) {
                          $.optimisticOps = $.optimisticOps.filter(function(it) {
                            return it.trans !== A;
                          });
                          for (var be = 0, ze = Object.values($.queries.query); be < ze.length; be++)
                            for (var ne = ze[be], dt = 0, Ke = ne.slice(); dt < Ke.length; dt++) {
                              var Ae = Ke[dt];
                              if (Ae.res != null && A.mutatedParts)
                                if (V && !Ae.dirty) {
                                  var Le = Object.isFrozen(Ae.res), Je = Ms(Ae.res, Ae.req, ee, te, Ae, Le);
                                  Ae.dirty ? (ce(ne, Ae), Ae.subscribers.forEach(function(Fe) {
                                    return Z.add(Fe);
                                  })) : Je !== Ae.res && (Ae.res = Je, Ae.promise = Ee.resolve({
                                    result: Je
                                  }));
                                } else
                                  Ae.dirty && ce(ne, Ae), Ae.subscribers.forEach(function(Fe) {
                                    return Z.add(Fe);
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
              A.addEventListener("abort", D(!1), {
                signal: O
              }), A.addEventListener("error", D(!1), {
                signal: O
              }), A.addEventListener("complete", D(!0), {
                signal: O
              });
            }
            return A;
          }, table: function(p) {
            var g = c.table(p), S = g.schema.primaryKey, A = d(d({}, g), { mutate: function(k) {
              var O = Re.trans;
              if (S.outbound || O.db._options.cache === "disabled" || O.explicit || O.idbtrans.mode !== "readwrite")
                return g.mutate(k);
              var D = Ka["idb://".concat(f, "/").concat(p)];
              if (!D)
                return g.mutate(k);
              var V = g.mutate(k);
              return (k.type === "add" || k.type === "put") && (k.values.length >= 50 || Mu(S, k).some(function(Z) {
                return Z == null;
              })) ? V.then(function(Z) {
                var W = d(d({}, k), { values: k.values.map(function(Y, $) {
                  var te;
                  if (Z.failures[$])
                    return Y;
                  var ee = !((te = S.keyPath) === null || te === void 0) && te.includes(".") ? pe(Y) : d({}, Y);
                  return he(ee, S.keyPath, Z.results[$]), ee;
                }) }), ue = Ho(D, W, Z);
                D.optimisticOps.push(ue), queueMicrotask(function() {
                  return k.mutatedParts && jl(k.mutatedParts);
                });
              }) : (D.optimisticOps.push(k), k.mutatedParts && jl(k.mutatedParts), V.then(function(Z) {
                if (Z.numFailures > 0) {
                  ce(D.optimisticOps, k);
                  var W = Ho(D, k, Z);
                  W && D.optimisticOps.push(W), k.mutatedParts && jl(k.mutatedParts);
                }
              }), V.catch(function() {
                ce(D.optimisticOps, k), k.mutatedParts && jl(k.mutatedParts);
              })), V;
            }, query: function(k) {
              var O;
              if (!ku(Re, g) || !Ou("query", k))
                return g.query(k);
              var D = ((O = Re.trans) === null || O === void 0 ? void 0 : O.db._options.cache) === "immutable", V = Re, Z = V.requery, W = V.signal, ue = qo(f, p, "query", k), Y = ue[0], $ = ue[1], te = ue[2], ee = ue[3];
              if (Y && $)
                Y.obsSet = k.obsSet;
              else {
                var de = g.query(k).then(function(ie) {
                  var ne = ie.result;
                  if (Y && (Y.res = ne), D) {
                    for (var re = 0, ke = ne.length; re < ke; ++re)
                      Object.freeze(ne[re]);
                    Object.freeze(ne);
                  }
                  return ie;
                }).catch(function(ie) {
                  return ee && Y && ce(ee, Y), Promise.reject(ie);
                });
                Y = {
                  obsSet: k.obsSet,
                  promise: de,
                  subscribers: /* @__PURE__ */ new Set(),
                  type: "query",
                  req: k,
                  dirty: !1
                }, ee ? ee.push(Y) : (ee = [Y], te || (te = Ka["idb://".concat(f, "/").concat(p)] = {
                  queries: {
                    query: {},
                    count: {}
                  },
                  objs: /* @__PURE__ */ new Map(),
                  optimisticOps: [],
                  unsignaledParts: {}
                }), te.queries.query[k.query.index.name || ""] = ee);
              }
              return br(Y, ee, Z, W), Y.promise.then(function(ie) {
                var ne = Ms(ie.result, k, te?.optimisticOps, g, Y, D);
                return {
                  result: D ? ne : pe(ne)
                };
              });
            } });
            return A;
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
          var S = h.addons;
          this._dbSchema = {}, this._versions = [], this._storeNames = [], this._allTables = {}, this.idbdb = null, this._novip = this;
          var A = {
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
          A.dbReadyPromise = new Ee(function(O) {
            A.dbReadyResolve = O;
          }), A.openCanceller = new Ee(function(O, D) {
            A.cancelOpen = D;
          }), this._state = A, this.name = f, this.on = On(this, "populate", "blocked", "versionchange", "close", {
            ready: [Gn, ft]
          }), this.once = function(O, D) {
            var V = function() {
              for (var Z = [], W = 0; W < arguments.length; W++)
                Z[W] = arguments[W];
              p.on(O).unsubscribe(V), D.apply(p, Z);
            };
            return p.on(O, V);
          }, this.on.ready.subscribe = Ce(this.on.ready.subscribe, function(O) {
            return function(D, V) {
              c.vip(function() {
                var Z = p._state;
                if (Z.openComplete)
                  Z.dbOpenError || Ee.resolve().then(D), V && O(D);
                else if (Z.onReadyBeingFired)
                  Z.onReadyBeingFired.push(D), V && O(D);
                else {
                  O(D);
                  var W = p;
                  V || O(function ue() {
                    W.on.ready.unsubscribe(D), W.on.ready.unsubscribe(ue);
                  });
                }
              });
            };
          }), this.Collection = Kr(this), this.Table = ds(this), this.Transaction = Bt(this), this.Version = Of(this), this.WhereClause = Qe(this), this.on("versionchange", function(O) {
            O.newVersion > 0 ? console.warn("Another connection wants to upgrade database '".concat(p.name, "'. Closing db now to resume the upgrade.")) : console.warn("Another connection wants to delete database '".concat(p.name, "'. Closing db now to resume the delete request.")), p.close({ disableAutoOpen: !1 });
          }), this.on("blocked", function(O) {
            !O.newVersion || O.newVersion < O.oldVersion ? console.warn("Dexie.delete('".concat(p.name, "') was blocked")) : console.warn("Upgrade '".concat(p.name, "' blocked by other connection holding version ").concat(O.oldVersion / 10));
          }), this._maxKey = mr(h.IDBKeyRange), this._createTransaction = function(O, D, V, Z) {
            return new p.Transaction(O, D, V, p._options.chromeTransactionDurability, Z);
          }, this._fireOnBlocked = function(O) {
            p.on("blocked").fire(O), Dl.toArray().filter(function(D) {
              return D.name === p.name && D !== p && !D._state.vcFired;
            }).map(function(D) {
              return D.on("versionchange").fire(O);
            });
          }, this.use(Uo), this.use(Vo), this.use(Lo), this.use(Nf), this.use(ma);
          var k = new Proxy(this, {
            get: function(O, D, V) {
              if (D === "_vip")
                return !0;
              if (D === "table")
                return function(W) {
                  return Ul(p.table(W), k);
                };
              var Z = Reflect.get(O, D, V);
              return Z instanceof ki ? Ul(Z, k) : D === "tables" ? Z.map(function(W) {
                return Ul(W, k);
              }) : D === "_createTransaction" ? function() {
                var W = Z.apply(this, arguments);
                return Ul(W, k);
              } : Z;
            }
          });
          this.vip = k, S.forEach(function(O) {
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
          return this.idbdb && (this._state.openComplete || Re.letThrough || this._vip) ? f() : new Ee(function(p, g) {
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
          var h = f.stack, p = f.create, g = f.level, S = f.name;
          S && this.unuse({ stack: h, name: S });
          var A = this._middlewares[h] || (this._middlewares[h] = []);
          return A.push({
            stack: h,
            create: p,
            level: g ?? 10,
            name: S
          }), A.sort(function(k, O) {
            return k.level - O.level;
          }), this;
        }, c.prototype.unuse = function(f) {
          var h = f.stack, p = f.name, g = f.create;
          return h && this._middlewares[h] && (this._middlewares[h] = this._middlewares[h].filter(function(S) {
            return g ? S.create !== g : p ? S.name !== p : !1;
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
          f.isBeingOpened || (f.dbReadyPromise = new Ee(function(h) {
            f.dbReadyResolve = h;
          }), f.openCanceller = new Ee(function(h, p) {
            f.cancelOpen = p;
          }));
        }, c.prototype.close = function(f) {
          var h = f === void 0 ? { disableAutoOpen: !0 } : f, p = h.disableAutoOpen, g = this._state;
          p ? (g.isBeingOpened && g.cancelOpen(new ve.DatabaseClosed()), this._close(), g.autoOpen = !1, g.dbOpenError = new ve.DatabaseClosed()) : (this._close(), g.autoOpen = this._options.autoOpen || g.isBeingOpened, g.openComplete = !1, g.dbOpenError = null);
        }, c.prototype.delete = function(f) {
          var h = this;
          f === void 0 && (f = { disableAutoOpen: !0 });
          var p = arguments.length > 0 && typeof arguments[0] != "object", g = this._state;
          return new Ee(function(S, A) {
            var k = function() {
              h.close(f);
              var O = h._deps.indexedDB.deleteDatabase(h.name);
              O.onsuccess = at(function() {
                zl(h._deps, h.name), S();
              }), O.onerror = Ue(A), O.onblocked = h._fireOnBlocked;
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
          var g = this, S = Re.trans;
          (!S || S.db !== this || f.indexOf("!") !== -1) && (S = null);
          var A = f.indexOf("?") !== -1;
          f = f.replace("!", "").replace("?", "");
          var k, O;
          try {
            if (O = h.map(function(V) {
              var Z = V instanceof g.Table ? V.name : V;
              if (typeof Z != "string")
                throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");
              return Z;
            }), f == "r" || f === Lr)
              k = Lr;
            else if (f == "rw" || f == xt)
              k = xt;
            else
              throw new ve.InvalidArgument("Invalid transaction mode: " + f);
            if (S) {
              if (S.mode === Lr && k === xt)
                if (A)
                  S = null;
                else
                  throw new ve.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");
              S && O.forEach(function(V) {
                if (S && S.storeNames.indexOf(V) === -1)
                  if (A)
                    S = null;
                  else
                    throw new ve.SubTransaction("Table " + V + " not included in parent transaction.");
              }), A && S && !S.active && (S = null);
            }
          } catch (V) {
            return S ? S._promise(null, function(Z, W) {
              W(V);
            }) : mt(V);
          }
          var D = Au.bind(null, this, k, O, S, p);
          return S ? S._promise(k, D, "lock") : Re.trans ? _n(Re.transless, function() {
            return g._whenReady(D);
          }) : this._whenReady(D);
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
          var S = pt(c);
          function A(ee) {
            var de = ai();
            try {
              S && qi();
              var ie = Ta(c, ee);
              return S && (ie = ie.finally(ii)), ie;
            } finally {
              de && ia();
            }
          }
          var k = !1, O, D = {}, V = {}, Z = {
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
          function Y() {
            return vr(V, D);
          }
          var $ = function(ee) {
            Il(D, ee), Y() && ue();
          }, te = function() {
            if (!(k || !Ll.indexedDB)) {
              D = {};
              var ee = {};
              O && O.abort(), O = new AbortController();
              var de = {
                subscr: ee,
                signal: O.signal,
                requery: ue,
                querier: c,
                trans: null
              }, ie = A(de);
              W || (pn.storagemutated.subscribe($), W = !0), Promise.resolve(ie).then(function(ne) {
                f = !0, h = ne, !(k || de.signal.aborted) && (Y() ? ue() : (V = ee, Y() ? ue() : (D = {}, Aa(function() {
                  return !k && g.next && g.next(ne);
                }))));
              }, function(ne) {
                k || de.signal.aborted || (f = !1, ["DatabaseClosedError", "AbortError"].includes(ne?.name) || k || Aa(function() {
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
      z(wi, d(d({}, Lt), {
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
            return mt(new ve.MissingAPI());
          }
        },
        defineClass: function() {
          function c(f) {
            M(this, f);
          }
          return c;
        },
        ignoreTransaction: function(c) {
          return Re.trans ? _n(Re.transless || bn, c) : c();
        },
        vip: _u,
        async: function(c) {
          return function() {
            try {
              var f = Ts(c.apply(this, arguments));
              return !f || typeof f.then != "function" ? Ee.resolve(f) : f;
            } catch (h) {
              return mt(h);
            }
          };
        },
        spawn: function(c, f, h) {
          try {
            var p = Ts(c.apply(h, f || []));
            return !p || typeof p.then != "function" ? Ee.resolve(p) : p;
          } catch (g) {
            return mt(g);
          }
        },
        currentTransaction: {
          get: function() {
            return Re.trans || null;
          }
        },
        waitFor: function(c, f) {
          var h = Ee.resolve(typeof c == "function" ? wi.ignoreTransaction(c) : c).timeout(f || 6e4);
          return Re.trans ? Re.trans.waitFor(h) : h;
        },
        Promise: Ee,
        debug: {
          get: function() {
            return Mn;
          },
          set: function(c) {
            Ua(c);
          }
        },
        derive: fe,
        extend: M,
        props: z,
        override: Ce,
        Events: On,
        on: pn,
        liveQuery: Du,
        extendObservabilitySet: Il,
        getByKeyPath: He,
        setByKeyPath: he,
        delByKeyPath: Ze,
        shallowClone: ot,
        deepClone: pe,
        getObjectDiff: Eu,
        cmp: tt,
        asap: Te,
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
      Ee.rejectionMapper = Tt, Ua(Mn);
      var Pr = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        DEFAULT_MAX_CONNECTIONS: Ml,
        Dexie: Oi,
        Entity: $n,
        PropModification: Sn,
        RangeSet: Ln,
        add: Ci,
        cmp: tt,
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
var MS = ES();
const om = /* @__PURE__ */ Rg(MS), kg = /* @__PURE__ */ Symbol.for("Dexie"), vf = globalThis[kg] || (globalThis[kg] = om);
if (om.semVer !== vf.semVer)
  throw new Error(\`Two different versions of Dexie loaded in the same app: \${om.semVer} and \${vf.semVer}\`);
const {
  liveQuery: LS,
  mergeRanges: HS,
  rangesOverlap: qS,
  RangeSet: YS,
  cmp: VS,
  Entity: KS,
  PropModification: GS,
  replacePrefix: XS,
  add: ZS,
  remove: QS,
  DexieYProvider: $S
} = vf;
class kS extends vf {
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
new kS();
const Og = "canopy_studio_prefs_v1", Qg = [
  "duplicate",
  "group",
  "ungroup",
  "flipHorizontal",
  "flipVertical",
  "delete"
], Wc = {
  leftPanelWidth: 320,
  timelineHeight: 260,
  collapsedPanels: [],
  timelineZoom: 0.12,
  // px per ms (120px = 1 second)
  trackHeights: {},
  guidesVisible: !0,
  gridVisible: !1,
  canvasToolbarTools: [...Qg]
};
class OS {
  load() {
    try {
      const i = localStorage.getItem(Og);
      if (!i) return { ...Wc };
      const r = JSON.parse(i);
      return {
        ...Wc,
        ...r,
        canvasToolbarTools: Array.isArray(r.canvasToolbarTools) ? r.canvasToolbarTools : [...Qg]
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
const wg = new OS(), wS = TS((l, i) => ({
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
  preferences: typeof window < "u" ? wg.load() : { ...Wc },
  canvasPickRequest: null,
  setMode: (r) => l({ mode: r, hoverPreview: null, timelinePlaying: !1 }),
  setActiveScene: (r) => l({
    activeSceneId: r,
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
  selectObjects: (r, u = !1) => {
    const d = i().selectedObjectIds, m = u ? Array.from(/* @__PURE__ */ new Set([...d, ...r])) : r;
    l({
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
  selectActivity: (r) => l({
    selectedActivityId: r,
    selectedObjectIds: [],
    selectedClipId: null,
    selectedActionId: null,
    selectedPropertyTrack: null,
    selectedRuleId: null,
    leftPanel: r ? "properties" : i().leftPanel,
    leftPanelCollapsed: r ? !1 : i().leftPanelCollapsed
  }),
  selectClip: (r) => l(
    r ? {
      selectedClipId: r,
      selectedObjectIds: [],
      selectedActivityId: null,
      selectedActionId: null,
      selectedPropertyTrack: null,
      selectedRuleId: null,
      leftPanel: "properties",
      leftPanelCollapsed: !1
    } : { selectedClipId: null }
  ),
  selectAction: (r) => l(
    r ? {
      selectedActionId: r,
      selectedPropertyTrack: null,
      selectedRuleId: null,
      selectedClipId: null,
      selectedActivityId: null,
      leftPanel: "properties",
      leftPanelCollapsed: !1
    } : { selectedActionId: null }
  ),
  selectPropertyTrack: (r) => l(
    r ? {
      selectedPropertyTrack: r,
      selectedObjectIds: [r.ownerId],
      selectedActionId: null,
      selectedRuleId: null,
      selectedClipId: null,
      selectedActivityId: null,
      leftPanel: "properties",
      leftPanelCollapsed: !1
    } : { selectedPropertyTrack: null }
  ),
  selectRule: (r, u) => l(
    r ? {
      selectedRuleId: r,
      selectedObjectIds: u ? [u] : i().selectedObjectIds,
      selectedActionId: null,
      selectedPropertyTrack: null,
      selectedClipId: null,
      selectedActivityId: null
    } : { selectedRuleId: null }
  ),
  setInteractionState: (r) => l({ selectedInteractionState: r }),
  setActiveTool: (r) => l({ activeToolId: r }),
  setActiveShapeKind: (r) => l({ activeShapeKind: r }),
  setLeftPanel: (r) => l({ leftPanel: r, leftPanelCollapsed: !1 }),
  toggleLeftPanelCollapsed: () => l((r) => ({ leftPanelCollapsed: !r.leftPanelCollapsed })),
  setMappingExpanded: (r) => l({ mappingExpanded: r }),
  openObjectTimeline: (r) => l({ timeline: { kind: "object", objectId: r }, timelineCollapsed: !1 }),
  closeObjectTimeline: () => l({ timeline: { kind: "scene" } }),
  toggleTimelineCollapsed: () => l((r) => ({ timelineCollapsed: !r.timelineCollapsed })),
  toggleLayerExpanded: (r) => l((u) => ({
    expandedLayerIds: {
      ...u.expandedLayerIds,
      [r]: !u.expandedLayerIds[r]
    }
  })),
  setLayerExpanded: (r, u) => l((d) => ({
    expandedLayerIds: {
      ...d.expandedLayerIds,
      [r]: u
    }
  })),
  setTimelineLoop: (r) => l({ timelineLoop: r }),
  setTimelinePlaying: (r) => {
    r && mi.unlock(), l((u) => ({
      timelinePlaying: r,
      manualPoseInspection: r ? null : u.manualPoseInspection
    }));
  },
  toggleTimelinePlaying: () => l((r) => {
    const u = !r.timelinePlaying;
    return u && mi.unlock(), {
      timelinePlaying: u,
      manualPoseInspection: u ? null : r.manualPoseInspection
    };
  }),
  setTimelineSnap: (r) => l({ timelineSnap: r }),
  setShowMotionPath: (r) => l({ showMotionPath: r }),
  setMotionPathEditMode: (r) => l({ motionPathEditMode: r }),
  setPlayheadMs: (r) => l({ playheadMs: Math.max(0, Math.round(r)), manualPoseInspection: null }),
  setViewport: (r) => l((u) => ({ viewport: { ...u.viewport, ...r } })),
  setTransientTransform: (r, u) => l((d) => {
    const m = { ...d.transientTransforms };
    return u ? m[r] = u : delete m[r], { transientTransforms: m };
  }),
  clearTransientTransforms: () => l({ transientTransforms: {} }),
  setHoverPreview: (r) => l({ hoverPreview: r }),
  setManualPoseInspection: (r) => l({ manualPoseInspection: r }),
  setInlineTextDraft: (r) => l({ inlineTextDraft: r }),
  setEditingGroupId: (r) => l({ editingGroupId: r }),
  setAutoKeyframe: (r) => l({ autoKeyframe: r }),
  setScaleLinked: (r) => l({ scaleLinked: r }),
  setDimLinked: (r) => l({ dimLinked: r }),
  setSelectedKeys: (r) => l({ selectedKeys: r }),
  toggleKeySelection: (r, u) => l((d) => {
    const m = d.selectedKeys.some(
      (y) => y.actionId === r.actionId && y.property === r.property && y.keyId === r.keyId
    );
    return u ? m ? {
      selectedKeys: d.selectedKeys.filter(
        (y) => !(y.actionId === r.actionId && y.property === r.property && y.keyId === r.keyId)
      )
    } : { selectedKeys: [...d.selectedKeys, r] } : { selectedKeys: [r] };
  }),
  setCopiedKeys: (r) => l({ copiedKeys: r }),
  updatePreferences: (r) => l((u) => {
    const d = { ...u.preferences, ...r };
    return wg.save(d), { preferences: d };
  }),
  startCanvasPick: (r) => l({ canvasPickRequest: r }),
  cancelCanvasPick: () => l({ canvasPickRequest: null })
}));
function CS(l) {
  const { ev: i } = l, r = i?.appearanceBlend;
  if (!i || !r) return /* @__PURE__ */ G.jsx(Ph, { ...l });
  const u = r.kind === "pose" ? { ...i, poseId: r.from } : { ...i, overrideAssetId: r.from };
  return /* @__PURE__ */ G.jsxs("g", { "data-transition": "crossfade", children: [
    /* @__PURE__ */ G.jsx("g", { opacity: 1 - r.progress, children: /* @__PURE__ */ G.jsx(Ph, { ...l, ev: u }) }),
    /* @__PURE__ */ G.jsx("g", { opacity: r.progress, children: /* @__PURE__ */ G.jsx(Ph, { ...l }) })
  ] });
}
function Ph({ doc: l, obj: i, ev: r, transform: u, session: d }) {
  const m = wS(
    (J) => J.manualPoseInspection?.objectId === i.id ? J.manualPoseInspection : null
  ), y = i.kind === "character" || i.kind === "artwork" || i.kind === "image" ? l.assets[r?.overrideAssetId ?? i.assetId] : void 0, b = gS(l, i, r, m), E = b ? l.poses[b] : void 0, M = i.kind === "character" || i.kind === "artwork" || i.kind === "image" ? bS(l, y, E) : void 0, R = M?.kind === "image" ? M.source.blobId : void 0, _ = z_(R), { x: C, y: z } = u.position, { width: w, height: K } = u.size, fe = C + w / 2, me = z + K / 2;
  let oe = null;
  if (i.kind === "character" || i.kind === "artwork" || i.kind === "image") {
    const J = E?.registration ?? { x: 0.5, y: 1 }, xe = E?.offset ?? { x: 0, y: 0 }, Ce = E?.scale ?? 1, Ie = C + w * J.x, Te = z + K * J.y, ye = xe.x !== 0 || xe.y !== 0 || Ce !== 1 ? \`translate(\${xe.x} \${xe.y}) translate(\${Ie} \${Te}) scale(\${Ce}) translate(\${-Ie} \${-Te})\` : void 0, He = J.y >= 0.85 ? "xMidYMax meet" : J.y <= 0.15 ? "xMidYMin meet" : "xMidYMid meet";
    if (M?.kind === "artwork") {
      const he = M.artwork;
      oe = /* @__PURE__ */ G.jsx("g", { transform: ye, children: /* @__PURE__ */ G.jsx(
        "svg",
        {
          "aria-label": E ? \`\${i.name} · \${E.name}\` : i.name,
          x: C,
          y: z,
          width: w,
          height: K,
          viewBox: \`0 0 \${he.artboard.width} \${he.artboard.height}\`,
          preserveAspectRatio: He,
          children: /* @__PURE__ */ G.jsx(Zg, { artwork: he }, \`\${he.id}:\${he.revision}\`)
        },
        \`\${he.id}:\${he.revision}:\${b ?? "default"}\`
      ) });
    } else if (M?.kind === "image" && _) {
      const he = i.kind === "image" && i.fit === "stretch" ? "none" : i.kind === "image" && i.fit === "fill" ? "xMidYMid slice" : E ? He : "xMidYMid meet";
      oe = /* @__PURE__ */ G.jsx("g", { transform: ye, children: /* @__PURE__ */ G.jsx(
        "image",
        {
          href: _,
          x: C,
          y: z,
          width: w,
          height: K,
          preserveAspectRatio: he
        },
        M.source.blobId
      ) });
    }
  } else if (i.kind === "shape") {
    const J = i.appearance.fills[0], xe = r?.overrideColor ?? (J && J.enabled && J.paint.kind === "solid" ? J.paint.color : "none"), Ce = i.appearance.strokes[0], Ie = r?.overrideStrokeColor ?? (Ce && Ce.enabled !== !1 && Ce.paint.kind === "solid" ? Ce.paint.color : "none"), Te = r?.overrideStrokeWidth ?? (Ce && Ce.enabled !== !1 ? Ce.width : 0);
    if (i.geometry.kind === "ellipse")
      oe = /* @__PURE__ */ G.jsx(
        "ellipse",
        {
          cx: fe,
          cy: me,
          rx: w / 2,
          ry: K / 2,
          fill: xe,
          stroke: Ie,
          strokeWidth: Te
        }
      );
    else if (i.geometry.kind === "rectangle")
      oe = /* @__PURE__ */ G.jsx(
        "rect",
        {
          x: C,
          y: z,
          width: w,
          height: K,
          rx: r?.overrideCornerRadius ?? i.geometry.radius,
          fill: xe,
          stroke: Ie,
          strokeWidth: Te
        }
      );
    else if (i.geometry.kind === "star") {
      const ye = [], He = i.geometry.points, he = Math.min(w, K) / 2, Ze = he * i.geometry.innerRatio;
      for (let ot = 0; ot < He * 2; ot++) {
        const ht = ot % 2 === 0 ? he : Ze, jt = Math.PI / He * ot - Math.PI / 2;
        ye.push(\`\${fe + Math.cos(jt) * ht},\${me + Math.sin(jt) * ht}\`);
      }
      oe = /* @__PURE__ */ G.jsx(
        "polygon",
        {
          points: ye.join(" "),
          fill: xe,
          stroke: Ie,
          strokeWidth: Te
        }
      );
    } else if (i.geometry.kind === "polygon") {
      const ye = i.geometry.points.map((He) => \`\${C + He.x},\${z + He.y}\`).join(" ");
      oe = /* @__PURE__ */ G.jsx("polygon", { points: ye, fill: xe, stroke: Ie, strokeWidth: Te });
    }
  } else if (i.kind === "text") {
    const J = r?.overrideColor ?? (i.appearance.fills[0]?.paint.kind === "solid" ? i.appearance.fills[0].paint.color : "#1E293B"), xe = r?.overrideText ?? i.text, Ce = i.style.align === "left" ? C : i.style.align === "right" ? C + w : fe, Ie = i.style.align === "left" ? "start" : i.style.align === "right" ? "end" : "middle";
    if (r?.textUnits && r.textUnits.length > 0 && !r.overrideText) {
      const Te = xe.split(\`
\`), ye = i.style.fontSize * i.style.lineHeight, He = me - (Te.length - 1) * ye / 2, he = i.style.fontSize * 0.56 + i.style.letterSpacing, Ze = /* @__PURE__ */ new Map();
      for (const ot of r.textUnits) {
        const ht = Ze.get(ot.lineIndex) ?? [];
        ht.push(ot), Ze.set(ot.lineIndex, ht);
      }
      oe = /* @__PURE__ */ G.jsx("g", { "aria-label": xe, children: Te.map((ot, ht) => {
        const jt = Ze.get(ht) ?? [], _t = ot.length * he;
        let _e = i.style.align === "left" ? C : i.style.align === "right" ? C + w - _t : fe - _t / 2;
        const we = He + ht * ye;
        return /* @__PURE__ */ G.jsx("g", { children: jt.map((L, pe) => {
          const Ye = L.text.length * he, nt = _e + Ye / 2;
          return _e += Ye, /* @__PURE__ */ G.jsx(
            "text",
            {
              x: nt,
              y: we,
              textAnchor: "middle",
              dominantBaseline: "central",
              fontFamily: i.style.fontFamily,
              fontSize: i.style.fontSize,
              fontWeight: i.style.fontWeight,
              fontStyle: i.style.italic ? "italic" : "normal",
              textDecoration: i.style.underline ? "underline" : void 0,
              letterSpacing: i.style.letterSpacing || void 0,
              fill: J,
              opacity: L.opacity,
              transform: \`translate(\${L.offsetX} \${L.offsetY}) rotate(\${L.rotationDeg} \${nt} \${we}) translate(\${nt} \${we}) scale(\${L.scale}) translate(\${-nt} \${-we})\`,
              children: L.text
            },
            pe
          );
        }) }, ht);
      }) });
    } else
      oe = /* @__PURE__ */ G.jsx(
        "text",
        {
          x: Ce,
          y: me,
          textAnchor: Ie,
          dominantBaseline: "central",
          fontFamily: i.style.fontFamily,
          fontSize: i.style.fontSize,
          fontWeight: i.style.fontWeight,
          fontStyle: i.style.italic ? "italic" : "normal",
          textDecoration: i.style.underline ? "underline" : void 0,
          letterSpacing: i.style.letterSpacing || void 0,
          fill: J,
          children: xe.split(\`
\`).map((Te, ye, He) => /* @__PURE__ */ G.jsx(
            "tspan",
            {
              x: Ce,
              dy: ye ? i.style.fontSize * i.style.lineHeight : -(He.length - 1) * i.style.fontSize * i.style.lineHeight / 2,
              children: Te || " "
            },
            ye
          ))
        }
      );
  } else if (i.kind === "dataDisplay") {
    const J = i.appearance.fills[0]?.paint.kind === "solid" ? i.appearance.fills[0].paint.color : "#312E81", xe = d ? wo(i.binding, l, d) : void 0, Ce = i.binding.kind === "variable" ? l.variables[i.binding.variableId]?.initial : void 0, Ie = J_(
      xe?.ok ? xe.value : Ce,
      i.format.prefix,
      i.format.suffix
    );
    oe = /* @__PURE__ */ G.jsx(
      "text",
      {
        x: i.style.align === "right" ? C + w : i.style.align === "left" ? C : fe,
        y: me,
        textAnchor: i.style.align === "right" ? "end" : i.style.align === "left" ? "start" : "middle",
        dominantBaseline: "central",
        fontFamily: i.style.fontFamily,
        fontSize: i.style.fontSize,
        fontWeight: i.style.fontWeight,
        fontStyle: i.style.italic ? "italic" : "normal",
        textDecoration: i.style.underline ? "underline" : void 0,
        letterSpacing: i.style.letterSpacing || void 0,
        fill: J,
        children: Ie
      }
    );
  }
  return oe;
}
function RS(l) {
  return l.kind === "shape" || l.kind === "text" || l.kind === "dataDisplay" ? l.appearance.effects : l.appearanceOverride?.effects ?? [];
}
function Cg(l) {
  const i = (r) => Math.max(0, Math.min(255, Math.round(r))).toString(16).padStart(2, "0").toUpperCase();
  return \`#\${i(l.r)}\${i(l.g)}\${i(l.b)}\`;
}
function NS(l, i) {
  const r = RS(l), u = i?.effectParamOverrides;
  return u ? r.map((d) => {
    const m = u[d.id];
    return !m || !("params" in d) ? d : { ...d, params: m };
  }) : r;
}
function DS(l, i, r) {
  if (!l || l.enabled === !1) return;
  const { rotationX: u, rotationY: d, rotationZ: m, depth: y } = l.params;
  if (u === 0 && d === 0 && m === 0 && y === 0)
    return;
  const b = (he) => he * Math.PI / 180, E = Math.cos(b(u)), M = Math.sin(b(u)), R = Math.cos(b(d)), _ = Math.sin(b(d)), C = Math.cos(b(m)), z = Math.sin(b(m)), w = C * R, K = C * _ * M - z * E, fe = z * R, me = z * _ * M + C * E, oe = 1e3, J = oe / Math.max(100, oe - y), xe = w * J, Ce = fe * J, Ie = K * J, Te = me * J, ye = i - xe * i - Ie * r, He = r - Ce * i - Te * r;
  return \`matrix(\${xe.toFixed(5)} \${Ce.toFixed(5)} \${Ie.toFixed(5)} \${Te.toFixed(5)} \${ye.toFixed(3)} \${He.toFixed(3)})\`;
}
function $g(l) {
  return l.some(
    (i) => i.enabled !== !1 && (i.kind === "innerShadow" || i.kind === "dropShadow" || i.kind === "layerBlur" || i.kind === "noise" || i.kind === "texture")
  );
}
const zS = ({ filterId: l, effects: i }) => {
  const r = i.filter((y) => y.enabled !== !1);
  if (!$g(r)) return null;
  let u = 0, d = "SourceGraphic";
  const m = [];
  for (const y of r) {
    u += 1;
    const b = \`eff_\${u}\`;
    if (y.kind === "texture" && y.params.radius > 0) {
      const E = (0.04 / Math.max(0.1, y.params.size.x)).toFixed(4), M = (0.04 / Math.max(0.1, y.params.size.y)).toFixed(4), R = \`\${b}_tex\`, _ = \`\${b}_disp\`;
      m.push(
        /* @__PURE__ */ G.jsx(
          "feTurbulence",
          {
            type: "turbulence",
            baseFrequency: \`\${E} \${M}\`,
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
            result: y.params.clipToShape ? _ : b
          },
          \`\${b}_d\`
        )
      ), y.params.clipToShape && m.push(
        /* @__PURE__ */ G.jsx(
          "feComposite",
          {
            in: _,
            in2: "SourceAlpha",
            operator: "in",
            result: b
          },
          \`\${b}_c\`
        )
      ), d = b;
    } else if (y.kind === "layerBlur") {
      const E = y.params.mode === "uniform" ? y.params.radius : (y.params.start + y.params.end) / 2;
      E > 0 && (m.push(
        /* @__PURE__ */ G.jsx(
          "feGaussianBlur",
          {
            in: d,
            stdDeviation: E / 2,
            result: b
          },
          b
        )
      ), d = b);
    } else if (y.kind === "noise" && y.params.density > 0) {
      const E = (0.35 / Math.max(0.1, y.params.size.x)).toFixed(4), M = (0.35 / Math.max(0.1, y.params.size.y)).toFixed(4), R = y.params.mode === "multi" ? y.params.opacity * y.params.density : y.params.monoColor.a * y.params.density, _ = \`\${b}_n\`, C = \`\${b}_nc\`, z = \`\${b}_nm\`;
      if (m.push(
        /* @__PURE__ */ G.jsx(
          "feTurbulence",
          {
            type: "fractalNoise",
            baseFrequency: \`\${E} \${M}\`,
            numOctaves: 2,
            seed: y.params.seed,
            result: _
          },
          \`\${b}_t\`
        )
      ), y.params.mode === "multi")
        m.push(
          /* @__PURE__ */ G.jsx(
            "feColorMatrix",
            {
              in: _,
              type: "matrix",
              values: \`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 \${R.toFixed(3)} 0\`,
              result: C
            },
            \`\${b}_m\`
          )
        );
      else {
        const w = y.params.monoColor, K = (w.r / 255).toFixed(3), fe = (w.g / 255).toFixed(3), me = (w.b / 255).toFixed(3);
        m.push(
          /* @__PURE__ */ G.jsx(
            "feColorMatrix",
            {
              in: _,
              type: "matrix",
              values: \`0 0 0 0 \${K}  0 0 0 0 \${fe}  0 0 0 0 \${me}  0 0 0 \${R.toFixed(3)} 0\`,
              result: C
            },
            \`\${b}_m\`
          )
        );
      }
      m.push(
        /* @__PURE__ */ G.jsx("feComposite", { in: C, in2: "SourceAlpha", operator: "in", result: z }, \`\${b}_clip\`),
        /* @__PURE__ */ G.jsxs("feMerge", { result: b, children: [
          /* @__PURE__ */ G.jsx("feMergeNode", { in: d }),
          /* @__PURE__ */ G.jsx("feMergeNode", { in: z })
        ] }, \`\${b}_merge\`)
      ), d = b;
    } else if (y.kind === "innerShadow") {
      const E = Cg(y.params.color), M = \`\${b}_off\`, R = \`\${b}_blur\`, _ = \`\${b}_inv\`, C = \`\${b}_flood\`, z = \`\${b}_col\`, w = \`\${b}_clip\`;
      m.push(
        /* @__PURE__ */ G.jsx("feOffset", { in: "SourceAlpha", dx: y.params.offset.x, dy: y.params.offset.y, result: M }, \`\${b}_o\`),
        /* @__PURE__ */ G.jsx("feGaussianBlur", { in: M, stdDeviation: y.params.blur / 2, result: R }, \`\${b}_b\`),
        /* @__PURE__ */ G.jsx("feComposite", { in: "SourceAlpha", in2: R, operator: "out", result: _ }, \`\${b}_i\`),
        /* @__PURE__ */ G.jsx("feFlood", { floodColor: E, floodOpacity: y.params.color.a, result: C }, \`\${b}_f\`),
        /* @__PURE__ */ G.jsx("feComposite", { in: C, in2: _, operator: "in", result: z }, \`\${b}_ci\`),
        /* @__PURE__ */ G.jsx("feComposite", { in: z, in2: "SourceAlpha", operator: "in", result: w }, \`\${b}_ca\`),
        /* @__PURE__ */ G.jsxs("feMerge", { result: b, children: [
          /* @__PURE__ */ G.jsx("feMergeNode", { in: d }),
          /* @__PURE__ */ G.jsx("feMergeNode", { in: w })
        ] }, \`\${b}_m\`)
      ), d = b;
    } else if (y.kind === "dropShadow") {
      const E = Cg(y.params.color), M = y.params.spread, R = M !== 0 ? \`\${b}_morph\` : "SourceAlpha";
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
      const _ = \`\${b}_off\`, C = \`\${b}_blur\`, z = \`\${b}_flood\`, w = \`\${b}_col\`, K = \`\${b}_mask\`;
      m.push(
        /* @__PURE__ */ G.jsx("feOffset", { in: R, dx: y.params.offset.x, dy: y.params.offset.y, result: _ }, \`\${b}_o\`),
        /* @__PURE__ */ G.jsx("feGaussianBlur", { in: _, stdDeviation: y.params.blur / 2, result: C }, \`\${b}_b\`),
        /* @__PURE__ */ G.jsx("feFlood", { floodColor: E, floodOpacity: y.params.color.a, result: z }, \`\${b}_f\`),
        /* @__PURE__ */ G.jsx("feComposite", { in: z, in2: C, operator: "in", result: w }, \`\${b}_ci\`)
      );
      let fe = w;
      y.params.showBehindTransparentAreas || (m.push(
        /* @__PURE__ */ G.jsx("feComposite", { in: w, in2: "SourceAlpha", operator: "out", result: K }, \`\${b}_out\`)
      ), fe = K), m.push(
        /* @__PURE__ */ G.jsxs("feMerge", { result: b, children: [
          /* @__PURE__ */ G.jsx("feMergeNode", { in: fe }),
          /* @__PURE__ */ G.jsx("feMergeNode", { in: d })
        ] }, \`\${b}_m\`)
      ), d = b;
    }
  }
  return m.length === 0 ? null : /* @__PURE__ */ G.jsx("defs", { children: /* @__PURE__ */ G.jsx(
    "filter",
    {
      id: l,
      x: "-50%",
      y: "-50%",
      width: "200%",
      height: "200%",
      colorInterpolationFilters: "sRGB",
      children: m
    }
  ) });
}, IS = ({ x: l, y: i, width: r, height: u, effects: d }) => {
  const m = kt.useRef(null), y = d.find(
    (E) => E.kind === "backgroundBlur" && E.enabled !== !1
  ), b = y ? y.params.mode === "uniform" ? y.params.radius : (y.params.start + y.params.end) / 2 : 0;
  return kt.useLayoutEffect(() => {
    const E = m.current;
    E && E.style.setProperty("--cs-bg-blur", \`\${Math.max(0, b)}px\`);
  }, [b]), !y || b <= 0 ? null : /* @__PURE__ */ G.jsx("foreignObject", { x: l, y: i, width: r, height: u, className: "cs-backdrop-blur-fo", children: /* @__PURE__ */ G.jsx("div", { ref: m, className: "cs-backdrop-blur" }) });
};
function jS({ activity: l, run: i, submit: r, paused: u }) {
  const d = kt.useRef(null), m = kt.useRef(null), [y, b] = kt.useState(""), E = () => {
    m.current && clearTimeout(m.current);
    const C = d.current;
    C && (d.current = null, C.onresult = null, C.onerror = null, C.onend = null, C.abort());
  };
  if (kt.useEffect(() => (u && E(), E), [u, i.attemptId]), l.config.grading === "pronunciation") return /* @__PURE__ */ G.jsx("div", { className: "cs-activity-hud", role: "status", children: "This lesson requires a pronunciation assessment provider." });
  const M = (C) => {
    E(), r({ kind: "voicePhase", phase: "failed", errorReason: C });
  }, R = (C) => {
    C.trim() && (E(), r({ kind: "voicePhase", phase: "finished", transcript: C }), r({ kind: "submit" }));
  }, _ = () => {
    if (d.current) {
      E(), r({ kind: "voicePhase", phase: "ready" });
      return;
    }
    const C = window, z = C.SpeechRecognition ?? C.webkitSpeechRecognition;
    if (!z) {
      M("Speech recognition is unavailable in this browser.");
      return;
    }
    const w = new z();
    d.current = w, w.lang = l.config.language, w.interimResults = !1, w.onresult = (K) => {
      if (d.current !== w) return;
      const fe = Array.from(K.results).find((me) => me.isFinal);
      fe?.[0].transcript.trim() && R(fe[0].transcript);
    }, w.onerror = () => M("Could not recognize speech. Try again."), w.onend = () => M("No final transcript received.");
    try {
      w.start(), r({ kind: "voicePhase", phase: "listening" }), m.current = setTimeout(() => M("Listening timed out."), Math.max(1, Math.min(l.config.recordingLimitMs, l.config.recognitionTimeoutMs)));
    } catch {
      M("Microphone access is unavailable.");
    }
  };
  return /* @__PURE__ */ G.jsxs("div", { className: "cs-activity-hud", children: [
    /* @__PURE__ */ G.jsxs("button", { className: "cs-btn cs-btn--primary", disabled: u, onClick: _, children: [
      /* @__PURE__ */ G.jsx(Y_, { size: 15 }),
      d.current ? "Stop listening" : "Speak answer"
    ] }),
    i.errorReason && /* @__PURE__ */ G.jsx("span", { role: "status", children: i.errorReason }),
    l.config.textFallback && /* @__PURE__ */ G.jsxs("form", { onSubmit: (C) => {
      C.preventDefault(), R(y);
    }, children: [
      /* @__PURE__ */ G.jsx("input", { "aria-label": "Typed answer", className: "cs-activity-hud__input", value: y, onChange: (C) => b(C.target.value) }),
      /* @__PURE__ */ G.jsx("button", { className: "cs-btn", disabled: u || !y.trim(), children: "Submit" })
    ] })
  ] });
}
const BS = ({
  project: l,
  mode: i,
  startSceneId: r,
  testActivityId: u,
  onlyScene: d,
  showDiagnosticsToggle: m = !1
}) => {
  const y = kt.useMemo(
    () => new k1(l, { mode: i, startSceneId: r, testActivityId: u, onlyScene: d }),
    [l, i, r, u, d]
  ), [, b] = kt.useState(0), [E, M] = kt.useState(!1), [R, _] = kt.useState(null), [C, z] = kt.useState(null), [w, K] = kt.useState("#EF4444"), [fe, me] = kt.useState(!1), oe = kt.useRef(0);
  kt.useEffect(() => {
    let L = performance.now();
    const pe = (Ye) => {
      const nt = Math.min(100, Ye - L);
      L = Ye, y.step(nt), b((Wt) => Wt + 1), oe.current = requestAnimationFrame(pe);
    };
    return oe.current = requestAnimationFrame(pe), () => cancelAnimationFrame(oe.current);
  }, [y]);
  const J = y.session, xe = l.scenes[J.sceneId], Ce = kt.useMemo(() => hf(l, J.sceneId), [l, J.sceneId]), Ie = y.evaluateVisuals(), Te = l.settings.canvas.width, ye = l.settings.canvas.height, He = y.activeInputActivityId, he = He ? l.activities[He] : void 0, Ze = He ? J.activities[He] : void 0, ot = xe?.background.kind === "asset" ? l.assets[xe.background.assetId] : void 0, ht = xe ? b1(l, xe.id, J.sceneTimeMs) : void 0, jt = ht ? l.poses[ht] : void 0, _t = jt?.artworkId ? l.artworks[jt.artworkId] : ot?.kind === "artwork" ? l.artworks[ot.artworkId] : ot?.kind === "character" ? l.artworks[ot.originalArtworkId] : void 0, _e = (Ce?.visualItems ?? []).map((L) => l.objects[L.objectId]).filter((L) => !!L), we = (L) => {
    const pe = Ie[L.id];
    if (!pe || !pe.visible) return null;
    const Ye = Ze?.kind === "puzzle" ? Ze.placements.find((Lt) => Lt.objectId === L.id) : void 0, nt = Ze?.kind === "dragDrop" ? Ze.placements.find((Lt) => Lt.sourceId === L.id) : void 0, Wt = nt && Ie[nt.targetId]?.transform, Ut = Ye ? { ...pe.transform, position: Ye.position, rotationDeg: Ye.rotationDeg } : Wt ? { ...pe.transform, position: { x: Wt.position.x + (Wt.size.width - pe.transform.size.width) / 2, y: Wt.position.y + (Wt.size.height - pe.transform.size.height) / 2 } } : pe.transform, j = he?.kind === "coloring" && he.config.regions.find((Lt) => Lt.objectId === L.id), ce = j && Ze?.kind === "coloring" ? Ze.regionColors[j.id] : void 0, Ve = () => {
      j && he ? y.submitActivityInput(he.id, { kind: "colorRegion", regionId: j.id, color: w }) : y.tapObject(L.id);
    }, { x: je, y: pt } = Ut.position, { width: Pe, height: St } = Ut.size, Be = je + Pe / 2, et = pt + St / 2, En = Ut.rotationDeg + pe.offsetRotationDeg, Bi = (Ut.flipX ? -1 : 1) * (Ut.scale?.x ?? 1) * pe.squashX, ca = (Ut.flipY ? -1 : 1) * (Ut.scale?.y ?? 1) * pe.squashY, un = NS(L, pe), en = un.find(
      (Lt) => Lt.kind === "transform3d"
    ), Nt = DS(en, Be, et), ve = \`cs-player-eff-\${L.id}\`, Sa = $g(un), Tt = \`translate(\${pe.offsetX} \${pe.offsetY}) rotate(\${En} \${Be} \${et}) translate(\${Be} \${et}) scale(\${Bi} \${ca}) translate(\${-Be} \${-et})\${Nt ? \` \${Nt}\` : ""}\`;
    return /* @__PURE__ */ G.jsxs(
      "g",
      {
        transform: Tt,
        opacity: pe.opacity,
        className: "cs-player-obj",
        role: "button",
        "aria-label": L.name,
        tabIndex: 0,
        onKeyDown: (Lt) => {
          (Lt.key === "Enter" || Lt.key === " ") && (Lt.preventDefault(), Ve());
        },
        onPointerDown: (Lt) => {
          if (!Ye || Ye.locked || !he) return;
          const mn = Lt.currentTarget.ownerSVGElement?.getScreenCTM();
          if (!mn) return;
          const yi = new DOMPoint(Lt.clientX, Lt.clientY).matrixTransform(mn.inverse()), Qt = Lt.currentTarget;
          Qt.setPointerCapture(Lt.pointerId);
          const gi = (na) => {
            const Wa = new DOMPoint(na.clientX, na.clientY).matrixTransform(mn.inverse());
            y.submitActivityInput(he.id, { kind: "placePuzzlePiece", objectId: L.id, position: { x: Ye.position.x + Wa.x - yi.x, y: Ye.position.y + Wa.y - yi.y }, rotationDeg: Ye.rotationDeg }), Qt.removeEventListener("pointercancel", bi);
          }, bi = () => Qt.removeEventListener("pointerup", gi);
          Qt.addEventListener("pointerup", gi, { once: !0 }), Qt.addEventListener("pointercancel", bi, { once: !0 });
        },
        onClick: Ve,
        children: [
          /* @__PURE__ */ G.jsx(zS, { filterId: ve, effects: un }),
          /* @__PURE__ */ G.jsx(IS, { x: je, y: pt, width: Pe, height: St, effects: un }),
          /* @__PURE__ */ G.jsx("g", { filter: Sa ? \`url(#\${ve})\` : void 0, children: /* @__PURE__ */ G.jsx(CS, { doc: l, obj: L, ev: ce ? { ...pe, overrideColor: ce } : pe, transform: Ut, session: J }) }),
          pe.highlight && /* @__PURE__ */ G.jsx(k_, { effect: pe.highlight, transform: Ut })
        ]
      },
      L.id
    );
  };
  return I_(
    l,
    xe?.id,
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
              J.status === "paused" ? /* @__PURE__ */ G.jsx(X_, { size: 14 }) : /* @__PURE__ */ G.jsx(K_, { size: 14 }),
              /* @__PURE__ */ G.jsx("span", { children: J.status === "paused" ? "Resume" : "Pause" })
            ]
          }
        ),
        /* @__PURE__ */ G.jsxs("button", { type: "button", className: "cs-btn cs-btn--sm", onClick: () => y.restart(), children: [
          /* @__PURE__ */ G.jsx($y, { size: 14 }),
          /* @__PURE__ */ G.jsx("span", { children: "Restart" })
        ] }),
        /* @__PURE__ */ G.jsxs("span", { className: "cs-player__status", children: [
          xe?.name ?? "Ended",
          " · ",
          J.status
        ] })
      ] }),
      /* @__PURE__ */ G.jsxs("div", { className: "cs-player__controls", children: [
        /* @__PURE__ */ G.jsxs("span", { className: "cs-player__time tabular-nums", children: [
          "Scene ",
          (J.sceneTimeMs / 1e3).toFixed(1),
          "s / ",
          ((Ce?.durationMs ?? 0) / 1e3).toFixed(1),
          "s"
        ] }),
        m && /* @__PURE__ */ G.jsxs(
          "button",
          {
            type: "button",
            className: \`cs-btn cs-btn--sm \${E ? "cs-btn--primary" : ""}\`,
            onClick: () => M((L) => !L),
            children: [
              /* @__PURE__ */ G.jsx(H_, { size: 14 }),
              /* @__PURE__ */ G.jsx("span", { children: "Trace" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ G.jsxs("div", { className: "cs-player__stage-wrap", children: [
      /* @__PURE__ */ G.jsxs("svg", { className: "cs-player__svg", viewBox: \`0 0 \${Te} \${ye}\`, children: [
        xe?.background.kind === "solid" ? /* @__PURE__ */ G.jsx("rect", { x: 0, y: 0, width: Te, height: ye, fill: xe.background.color }) : _t ? /* @__PURE__ */ G.jsx("svg", { x: 0, y: 0, width: Te, height: ye, viewBox: \`0 0 \${_t.artboard.width} \${_t.artboard.height}\`, preserveAspectRatio: "xMidYMid slice", children: /* @__PURE__ */ G.jsx(Zg, { artwork: _t }, \`\${_t.id}:\${_t.revision}\`) }, \`\${_t.id}:\${_t.revision}\`) : /* @__PURE__ */ G.jsx("rect", { x: 0, y: 0, width: Te, height: ye, fill: "#F8FAFC" }),
        _e.map((L) => we(L)),
        /* @__PURE__ */ G.jsx(M_, { states: Ie, width: Te, height: ye, included: _e.map((L) => L.id) }),
        he?.kind === "drawingTracing" && Ze?.kind === "drawingTracing" && l.objects[he.config.regionObjectId] && /* @__PURE__ */ G.jsx(
          O_,
          {
            activity: he,
            run: Ze,
            region: l.objects[he.config.regionObjectId],
            submit: (L) => y.submitActivityInput(he.id, { kind: "addStroke", stroke: L })
          },
          Ze.attemptId
        )
      ] }),
      he && Ze && Ze.status !== "completed" && /* @__PURE__ */ G.jsxs("div", { className: "cs-player__activity-overlay", children: [
        he.feedbackBarrier === "manualContinue" && Ze.status === "feedback" && /* @__PURE__ */ G.jsx(
          "button",
          {
            className: "cs-btn cs-btn--primary",
            disabled: J.feedbackTimeMs < (y.pendingBarrier?.requiredActionEndMs ?? 0),
            onClick: () => y.continueAfterFeedback(),
            children: "Continue"
          }
        ),
        he.kind === "multipleChoice" && Ze.kind === "multipleChoice" && /* @__PURE__ */ G.jsx("div", { className: "cs-activity-hud", children: Ze.optionOrder.map((L) => {
          const pe = he.config.options.find((Ye) => Ye.id === L);
          return pe && /* @__PURE__ */ G.jsx(
            "button",
            {
              className: "cs-btn",
              "aria-pressed": Ze.selectedOptionIds.includes(L),
              onClick: () => y.submitActivityInput(he.id, { kind: "selectOption", optionId: L }),
              children: l.objects[pe.objectId]?.name
            },
            L
          );
        }) }),
        Ze.kind === "counting" && /* @__PURE__ */ G.jsxs("output", { className: "cs-activity-hud", children: [
          "Count ",
          Ze.count
        ] }),
        he.kind === "puzzle" && Ze.kind === "puzzle" && he.config.allowRotation && /* @__PURE__ */ G.jsx("div", { className: "cs-activity-hud", children: Ze.placements.map((L) => /* @__PURE__ */ G.jsxs(
          "button",
          {
            className: "cs-btn",
            disabled: L.locked,
            onClick: () => y.submitActivityInput(he.id, { ...L, kind: "placePuzzlePiece", rotationDeg: (L.rotationDeg + 15) % 360 }),
            children: [
              "Rotate ",
              l.objects[L.objectId]?.name
            ]
          },
          L.objectId
        )) }),
        he.submission.mode === "manual" && !["fillBlanks", "voiceAnswer", "arrangeOrder"].includes(he.kind) && /* @__PURE__ */ G.jsx("button", { className: "cs-btn cs-btn--primary", onClick: () => y.submitActivityInput(he.id, { kind: "submit" }), children: "Check answer" }),
        he.kind === "fillBlanks" && Ze.kind === "fillBlanks" && /* @__PURE__ */ G.jsxs("div", { className: "cs-activity-hud", children: [
          he.config.blanks.map((L) => /* @__PURE__ */ G.jsx(
            "input",
            {
              type: "text",
              className: "cs-activity-hud__input",
              placeholder: L.placeholder || "Type answer…",
              value: Ze.responses[L.id] ?? "",
              onCompositionStart: () => me(!0),
              onCompositionEnd: (pe) => {
                me(!1), y.submitActivityInput(he.id, {
                  kind: "setBlank",
                  blankId: L.id,
                  value: pe.target.value
                });
              },
              onChange: (pe) => y.submitActivityInput(he.id, {
                kind: "setBlank",
                blankId: L.id,
                value: pe.target.value
              }),
              onKeyDown: (pe) => {
                pe.key === "Enter" && !fe && y.submitActivityInput(he.id, { kind: "submit" });
              }
            },
            L.id
          )),
          /* @__PURE__ */ G.jsx(
            "button",
            {
              type: "button",
              className: "cs-btn cs-btn--primary",
              onClick: () => y.submitActivityInput(he.id, { kind: "submit" }),
              children: "Check Answer"
            }
          )
        ] }),
        he.kind === "arrangeOrder" && Ze.kind === "arrangeOrder" && /* @__PURE__ */ G.jsxs("div", { className: "cs-activity-hud", children: [
          Ze.currentOrder.map((L, pe) => /* @__PURE__ */ G.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => y.submitActivityInput(he.id, {
                kind: "reorderItem",
                fromIndex: pe,
                toIndex: (pe + 1) % Ze.currentOrder.length
              }),
              children: [
                l.objects[L]?.name ?? L,
                " ↻"
              ]
            },
            L
          )),
          /* @__PURE__ */ G.jsx(
            "button",
            {
              type: "button",
              className: "cs-btn cs-btn--primary",
              onClick: () => y.submitActivityInput(he.id, { kind: "submit" }),
              children: "Submit Order"
            }
          )
        ] }),
        he.kind === "dragDrop" && Ze.kind === "dragDrop" && /* @__PURE__ */ G.jsxs("div", { className: "cs-activity-hud", children: [
          he.config.draggableIds.map((L) => /* @__PURE__ */ G.jsxs(
            "button",
            {
              type: "button",
              className: \`cs-btn \${C === L ? "cs-btn--primary" : ""}\`,
              onClick: () => z(L),
              children: [
                "Pick: ",
                l.objects[L]?.name ?? L
              ]
            },
            L
          )),
          C && he.config.targets.map((L) => /* @__PURE__ */ G.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => {
                y.submitActivityInput(he.id, {
                  kind: "placeDraggable",
                  draggableId: C,
                  targetId: L.objectId
                }), z(null);
              },
              children: [
                "Drop on ",
                l.objects[L.objectId]?.name ?? L.objectId
              ]
            },
            L.objectId
          ))
        ] }),
        he.kind === "matchPairs" && Ze.kind === "matchPairs" && /* @__PURE__ */ G.jsxs("div", { className: "cs-activity-hud", children: [
          he.config.sourceIds.map((L) => /* @__PURE__ */ G.jsx(
            "button",
            {
              type: "button",
              className: \`cs-btn \${R === L ? "cs-btn--primary" : ""}\`,
              onClick: () => _(L),
              children: l.objects[L]?.name ?? L
            },
            L
          )),
          R && he.config.targetIds.map((L) => /* @__PURE__ */ G.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => {
                y.submitActivityInput(he.id, {
                  kind: "connectPair",
                  sourceId: R,
                  targetId: L
                }), _(null);
              },
              children: [
                "→ ",
                l.objects[L]?.name ?? L
              ]
            },
            L
          ))
        ] }),
        he.kind === "coloring" && Ze.kind === "coloring" && /* @__PURE__ */ G.jsxs("div", { className: "cs-activity-hud", children: [
          he.config.palette.map((L) => /* @__PURE__ */ G.jsx(
            "button",
            {
              type: "button",
              className: \`cs-btn \${w === L ? "cs-btn--primary" : ""}\`,
              onClick: () => K(L),
              children: L
            },
            L
          )),
          he.config.regions.map((L) => /* @__PURE__ */ G.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => y.submitActivityInput(he.id, {
                kind: "colorRegion",
                regionId: L.id,
                color: w
              }),
              children: [
                "Fill ",
                L.id
              ]
            },
            L.id
          ))
        ] }),
        he.kind === "voiceAnswer" && Ze.kind === "voiceAnswer" && /* @__PURE__ */ G.jsx(
          jS,
          {
            activity: he,
            run: Ze,
            paused: J.status === "paused",
            submit: (L) => y.submitActivityInput(he.id, L)
          },
          Ze.attemptId
        ),
        he.kind === "interactiveStory" && /* @__PURE__ */ G.jsx("div", { className: "cs-activity-hud", children: qg(he, l, J, J.sceneId).map((L) => /* @__PURE__ */ G.jsx(
          "button",
          {
            type: "button",
            className: "cs-btn cs-btn--primary",
            onClick: () => y.submitActivityInput(he.id, {
              kind: "chooseStory",
              choiceId: L.id
            }),
            children: l.objects[L.objectId]?.name ?? L.id
          },
          L.id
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
    E && /* @__PURE__ */ G.jsx("div", { className: "cs-player__debug", children: /* @__PURE__ */ G.jsxs("div", { className: "cs-player__debug-cols", children: [
      /* @__PURE__ */ G.jsxs("div", { children: [
        /* @__PURE__ */ G.jsx("strong", { children: "Variables:" }),
        " ",
        Object.entries(J.variables).map(([L, pe]) => \`\${l.variables[L]?.name ?? L}=\${String(pe)}\`).join(", ") || "none"
      ] }),
      /* @__PURE__ */ G.jsxs("div", { children: [
        /* @__PURE__ */ G.jsxs("strong", { children: [
          "Events (",
          y.debugTrace.length,
          "):"
        ] }),
        " ",
        y.debugTrace.slice(-5).map((L) => L.summary).join(" → ")
      ] })
    ] }) })
  ] });
};
async function US() {
  const l = Xb.createRoot(document.getElementById("root"));
  try {
    const i = await fetch("./lesson.json");
    if (!i.ok) throw new Error("Could not load lesson.json.");
    const r = E_(await i.json());
    if (!r.ok || !r.document) throw new Error("The lesson is invalid.");
    const u = r.document;
    document.title = u.name, document.documentElement.lang = u.settings.language, l.render(/* @__PURE__ */ G.jsx(BS, { project: u, mode: "player" }));
  } catch (i) {
    l.render(/* @__PURE__ */ G.jsx("p", { role: "alert", children: i instanceof Error ? i.message : "Could not open lesson." }));
  }
}
US();
`,e=`.cs-backdrop-blur-fo{pointer-events:none;overflow:hidden}.cs-backdrop-blur{inline-size:100%;block-size:100%;backdrop-filter:blur(var(--cs-bg-blur, 0px));-webkit-backdrop-filter:blur(var(--cs-bg-blur, 0px))}.cs-player{display:flex;flex-direction:column;inline-size:100%;block-size:100%;background:var(--cs-bg-workspace)}.cs-player__bar{display:flex;align-items:center;justify-content:space-between;padding:var(--cs-space-2) var(--cs-space-4);background:var(--cs-bg-panel);border-block-end:1px solid var(--cs-border)}.cs-player__controls{display:flex;align-items:center;gap:var(--cs-space-2)}.cs-player__status{font-size:var(--cs-text-control);color:var(--cs-text-secondary)}.cs-player__time{font-size:var(--cs-text-control);color:var(--cs-accent-strong)}.cs-player__stage-wrap{flex:1;position:relative;display:flex;align-items:center;justify-content:center;padding:var(--cs-space-4);background:var(--cs-bg-canvas);overflow:hidden}.cs-player__svg{max-inline-size:100%;max-block-size:100%;aspect-ratio:16/9;border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-md);box-shadow:0 12px 36px #00000080}.cs-player__activity-overlay{position:absolute;inset-block-end:var(--cs-space-5);inset-inline:0;display:flex;justify-content:center;pointer-events:none}.cs-player__ended{position:absolute;padding:var(--cs-space-5);background:var(--cs-bg-panel);border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-dialog);display:flex;flex-direction:column;align-items:center;gap:var(--cs-space-3)}.cs-player__ended h3{margin:0}.cs-player__debug{padding:var(--cs-space-2) var(--cs-space-4);background:var(--cs-bg-elevated);border-block-start:1px solid var(--cs-border);font-size:var(--cs-text-meta);color:var(--cs-text-secondary)}.cs-player__debug-cols{display:flex;flex-direction:column;gap:4px}.cs-player-obj{cursor:pointer}.cs-activity-hud{pointer-events:auto;display:flex;flex-wrap:wrap;align-items:center;gap:var(--cs-space-2);padding:var(--cs-space-2) var(--cs-space-3);background:var(--cs-bg-panel);border:1px solid var(--cs-accent);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-popover)}.cs-activity-hud__input{block-size:36px;padding-inline:var(--cs-space-3);background:var(--cs-bg-input);border:1px solid var(--cs-border);border-radius:var(--cs-radius-md);color:var(--cs-text);font-size:15px}.cs-player__drawing-area,.cs-player-obj{touch-action:none}.cs-player__drawing-area{cursor:crosshair}.cs-activity-hud button[aria-pressed=true]{outline:2px solid var(--cs-accent)}:root{--cs-bg-workspace: #181818;--cs-bg-canvas: #181818;--cs-bg-panel: #222222;--cs-bg-elevated: #262626;--cs-bg-input: #303030;--cs-bg-hover: #383838;--cs-bg-selected: #3A3A3A;--cs-bg-item-hover: #303030;--cs-bg-item-selected: #383838;--cs-border: #383838;--cs-border-strong: #4A4A4A;--cs-accent: #8CB4DC;--cs-accent-hover: #9EC2E6;--cs-accent-strong: #A8C8EA;--cs-on-accent: #181818;--cs-primary-btn-bg: #E8E8E8;--cs-primary-btn-hover: #F5F5F5;--cs-primary-btn-text: #181818;--cs-text: #E8E8E8;--cs-text-secondary: #969696;--cs-text-muted: #707070;--cs-focus: #8CB4DC;--cs-success: #56B89D;--cs-warning: #E5B65D;--cs-danger: #E57373;--cs-info: #8CB4DC;--cs-clip-visual: #3A3A3A;--cs-clip-interactive: #4A4030;--cs-clip-audio: #2E4641;--cs-clip-label: #E8E8E8;--cs-playhead: #8CB4DC;--cs-canvas-dot: rgba(255, 255, 255, .08);--cs-backdrop: rgba(16, 16, 16, .72);color-scheme:dark}:root{--cs-space-1: 4px;--cs-space-2: 8px;--cs-space-3: 12px;--cs-space-4: 16px;--cs-space-5: 24px;--cs-space-6: 32px;--cs-radius-sm: 4px;--cs-radius-md: 6px;--cs-radius-lg: 8px;--cs-shadow-popover: 0 8px 24px rgba(0, 0, 0, .45);--cs-shadow-dialog: 0 16px 40px rgba(0, 0, 0, .55);--cs-transition-fast: .12s cubic-bezier(.2, 0, 0, 1);--cs-transition-panel: .18s cubic-bezier(.2, 0, 0, 1)}:root{--cs-font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans Tamil", "Kohinoor Tamil", system-ui, sans-serif;--cs-font-mono: ui-monospace, "SFMono-Regular", Menlo, Monaco, Consolas, monospace;--cs-text-project-title: 15px;--cs-text-panel-heading: 14px;--cs-text-section-heading: 13px;--cs-text-label: 13px;--cs-text-control: 12px;--cs-text-meta: 11px;--cs-text-dialog-title: 18px}:root{--cs-topbar-height: 52px;--cs-rail-width: 52px;--cs-design-rail-width: 48px;--cs-toolbar-height: 40px;--cs-panel-width: 320px;--cs-panel-min-width: 280px;--cs-panel-max-width: 420px;--cs-timeline-height: 260px;--cs-track-height: 36px;--cs-control-height: 32px;--cs-control-height-sm: 28px;--cs-control-height-lg: 36px}*,*:before,*:after{box-sizing:border-box}html,body,#root{margin:0;padding:0;inline-size:100%;block-size:100%;background-color:var(--cs-bg-workspace);color:var(--cs-text);font-family:var(--cs-font-sans);font-size:var(--cs-text-label);line-height:1.4;-webkit-font-smoothing:antialiased;overflow:hidden}button,input,select,textarea{font-family:inherit;color:inherit}button{cursor:pointer}.tabular-nums{font-variant-numeric:tabular-nums}@media(prefers-reduced-motion:reduce){:root{--cs-transition-fast: 0ms;--cs-transition-panel: 0ms}}:focus-visible{outline:2px solid var(--cs-focus);outline-offset:2px}.cs-bottom-area:focus,.cs-bottom-area:focus-visible,.cs-timeline:focus,.cs-timeline:focus-visible,.cs-left-panel:focus,.cs-left-panel:focus-visible,.cs-panel-content:focus,.cs-panel-content:focus-visible,.property-panel:focus,.property-panel:focus-visible,.cs-canvas-area:focus,.cs-canvas-area:focus-visible,.cs-canvas-stage:focus,.cs-canvas-stage:focus-visible,.cs-motion-row-header:focus,.cs-motion-row-header:focus-visible,.cs-motion-lane:focus,.cs-motion-lane:focus-visible{outline:none}.cs-sr-only{position:absolute;inline-size:1px;block-size:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.cs-btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--cs-space-1);block-size:var(--cs-control-height);padding-inline:var(--cs-space-3);border-radius:var(--cs-radius-md);border:1px solid var(--cs-border);background:var(--cs-bg-elevated);color:var(--cs-text);font-size:var(--cs-text-control);font-weight:500;white-space:nowrap}.cs-btn:hover:not(:disabled){background:var(--cs-bg-hover)}.cs-btn:disabled{opacity:.45;cursor:not-allowed}.cs-btn--sm{block-size:var(--cs-control-height-sm);padding-inline:var(--cs-space-2)}.cs-btn--primary{background:var(--cs-primary-btn-bg);border-color:var(--cs-primary-btn-bg);color:var(--cs-primary-btn-text);font-weight:600}.cs-btn--primary:hover:not(:disabled){background:var(--cs-primary-btn-hover);border-color:var(--cs-primary-btn-hover)}.cs-btn--danger{border-color:var(--cs-danger);color:var(--cs-danger)}.cs-tool-btn{display:inline-flex;align-items:center;justify-content:center;inline-size:28px;block-size:28px;border:1px solid transparent;border-radius:var(--cs-radius-sm);background:transparent;color:var(--cs-text-secondary)}.cs-tool-btn:hover{background:var(--cs-bg-hover);color:var(--cs-text)}.cs-tool-btn--active{background:var(--cs-bg-selected);border-color:var(--cs-border-strong);color:var(--cs-text)}.cs-tool-btn--danger:hover{color:var(--cs-danger)}.cs-route-loading{display:grid;place-items:center;min-height:48px;color:var(--cs-text-secondary)}.cs-modal-backdrop{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;background:var(--cs-backdrop);padding:var(--cs-space-4)}.cs-modal{display:flex;flex-direction:column;max-block-size:90vh;background:var(--cs-bg-panel);border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-dialog);overflow:hidden}.cs-modal--sm{inline-size:min(420px,100%)}.cs-modal--md{inline-size:min(640px,100%)}.cs-modal--lg{inline-size:min(960px,100%)}.cs-modal--xl{inline-size:min(1200px,100%);block-size:min(820px,90vh)}.cs-modal__header{display:flex;align-items:center;justify-content:space-between;padding:var(--cs-space-3) var(--cs-space-4);border-block-end:1px solid var(--cs-border)}.cs-modal__title{margin:0;font-size:var(--cs-text-dialog-title);font-weight:600;color:var(--cs-text)}.cs-modal__close{display:inline-flex;align-items:center;justify-content:center;inline-size:28px;block-size:28px;border:none;border-radius:var(--cs-radius-sm);background:transparent;color:var(--cs-text-secondary)}.cs-modal__close:hover{background:var(--cs-bg-hover);color:var(--cs-text)}.cs-modal__body{flex:1;overflow:auto;padding:var(--cs-space-4)}.cs-modal__footer{display:flex;align-items:center;justify-content:flex-end;gap:var(--cs-space-2);padding:var(--cs-space-3) var(--cs-space-4);border-block-start:1px solid var(--cs-border)}
`;export{n as javascript,e as stylesheet};
