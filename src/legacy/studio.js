import { createExtension } from "../ext";
/* 2SI Studio : code de la version en ligne. Les ajouts sont signalés par « ext » (src/ext). */
let ext;
function bb(i, r) {
  for (var f = 0; f < r.length; f++) {
    const o = r[f];
    if (typeof o != "string" && !Array.isArray(o)) {
      for (const d in o)
        if (d !== "default" && !(d in i)) {
          const g = Object.getOwnPropertyDescriptor(o, d);
          g && Object.defineProperty(i, d, g.get ? g : { enumerable: !0, get: () => o[d] });
        }
    }
  }
  return Object.freeze(Object.defineProperty(i, Symbol.toStringTag, { value: "Module" }));
}
(function () {
  const r = document.createElement("link").relList;
  if (r && r.supports && r.supports("modulepreload")) return;
  for (const d of document.querySelectorAll('link[rel="modulepreload"]')) o(d);
  new MutationObserver((d) => {
    for (const g of d)
      if (g.type === "childList")
        for (const p of g.addedNodes) p.tagName === "LINK" && p.rel === "modulepreload" && o(p);
  }).observe(document, { childList: !0, subtree: !0 });
  function f(d) {
    const g = {};
    return (
      d.integrity && (g.integrity = d.integrity),
      d.referrerPolicy && (g.referrerPolicy = d.referrerPolicy),
      d.crossOrigin === "use-credentials"
        ? (g.credentials = "include")
        : d.crossOrigin === "anonymous"
          ? (g.credentials = "omit")
          : (g.credentials = "same-origin"),
      g
    );
  }
  function o(d) {
    if (d.ep) return;
    d.ep = !0;
    const g = f(d);
    fetch(d.href, g);
  }
})();
function xb(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var ds = { exports: {} },
  Oi = {};
var d1;
function vb() {
  if (d1) return Oi;
  d1 = 1;
  var i = Symbol.for("react.transitional.element"),
    r = Symbol.for("react.fragment");
  function f(o, d, g) {
    var p = null;
    if ((g !== void 0 && (p = "" + g), d.key !== void 0 && (p = "" + d.key), "key" in d)) {
      g = {};
      for (var h in d) h !== "key" && (g[h] = d[h]);
    } else g = d;
    return ((d = g.ref), { $$typeof: i, type: o, key: p, ref: d !== void 0 ? d : null, props: g });
  }
  return ((Oi.Fragment = r), (Oi.jsx = f), (Oi.jsxs = f), Oi);
}
var h1;
function yb() {
  return (h1 || ((h1 = 1), (ds.exports = vb())), ds.exports);
}
var u = yb(),
  hs = { exports: {} },
  te = {};
var p1;
function wb() {
  if (p1) return te;
  p1 = 1;
  var i = Symbol.for("react.transitional.element"),
    r = Symbol.for("react.portal"),
    f = Symbol.for("react.fragment"),
    o = Symbol.for("react.strict_mode"),
    d = Symbol.for("react.profiler"),
    g = Symbol.for("react.consumer"),
    p = Symbol.for("react.context"),
    h = Symbol.for("react.forward_ref"),
    b = Symbol.for("react.suspense"),
    x = Symbol.for("react.memo"),
    N = Symbol.for("react.lazy"),
    k = Symbol.for("react.activity"),
    A = Symbol.iterator;
  function G(w) {
    return w === null || typeof w != "object"
      ? null
      : ((w = (A && w[A]) || w["@@iterator"]), typeof w == "function" ? w : null);
  }
  var X = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    H = Object.assign,
    L = {};
  function Be(w, D, B) {
    ((this.props = w), (this.context = D), (this.refs = L), (this.updater = B || X));
  }
  ((Be.prototype.isReactComponent = {}),
    (Be.prototype.setState = function (w, D) {
      if (typeof w != "object" && typeof w != "function" && w != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, w, D, "setState");
    }),
    (Be.prototype.forceUpdate = function (w) {
      this.updater.enqueueForceUpdate(this, w, "forceUpdate");
    }));
  function lt() {}
  lt.prototype = Be.prototype;
  function ue(w, D, B) {
    ((this.props = w), (this.context = D), (this.refs = L), (this.updater = B || X));
  }
  var Se = (ue.prototype = new lt());
  ((Se.constructor = ue), H(Se, Be.prototype), (Se.isPureReactComponent = !0));
  var Ke = Array.isArray;
  function Re() {}
  var K = { H: null, A: null, T: null, S: null },
    Ae = Object.prototype.hasOwnProperty;
  function $e(w, D, B) {
    var V = B.ref;
    return { $$typeof: i, type: w, key: D, ref: V !== void 0 ? V : null, props: B };
  }
  function je(w, D) {
    return $e(w.type, D, w.props);
  }
  function q(w) {
    return typeof w == "object" && w !== null && w.$$typeof === i;
  }
  function me(w) {
    var D = { "=": "=0", ":": "=2" };
    return (
      "$" +
      w.replace(/[=:]/g, function (B) {
        return D[B];
      })
    );
  }
  var ot = /\/+/g;
  function nt(w, D) {
    return typeof w == "object" && w !== null && w.key != null ? me("" + w.key) : D.toString(36);
  }
  function Ve(w) {
    switch (w.status) {
      case "fulfilled":
        return w.value;
      case "rejected":
        throw w.reason;
      default:
        switch (
          (typeof w.status == "string"
            ? w.then(Re, Re)
            : ((w.status = "pending"),
              w.then(
                function (D) {
                  w.status === "pending" && ((w.status = "fulfilled"), (w.value = D));
                },
                function (D) {
                  w.status === "pending" && ((w.status = "rejected"), (w.reason = D));
                },
              )),
          w.status)
        ) {
          case "fulfilled":
            return w.value;
          case "rejected":
            throw w.reason;
        }
    }
    throw w;
  }
  function T(w, D, B, V, P) {
    var ie = typeof w;
    (ie === "undefined" || ie === "boolean") && (w = null);
    var ge = !1;
    if (w === null) ge = !0;
    else
      switch (ie) {
        case "bigint":
        case "string":
        case "number":
          ge = !0;
          break;
        case "object":
          switch (w.$$typeof) {
            case i:
            case r:
              ge = !0;
              break;
            case N:
              return ((ge = w._init), T(ge(w._payload), D, B, V, P));
          }
      }
    if (ge)
      return (
        (P = P(w)),
        (ge = V === "" ? "." + nt(w, 0) : V),
        Ke(P)
          ? ((B = ""),
            ge != null && (B = ge.replace(ot, "$&/") + "/"),
            T(P, D, B, "", function (Da) {
              return Da;
            }))
          : P != null &&
            (q(P) &&
              (P = je(
                P,
                B + (P.key == null || (w && w.key === P.key) ? "" : ("" + P.key).replace(ot, "$&/") + "/") + ge,
              )),
            D.push(P)),
        1
      );
    ge = 0;
    var st = V === "" ? "." : V + ":";
    if (Ke(w)) for (var Ue = 0; Ue < w.length; Ue++) ((V = w[Ue]), (ie = st + nt(V, Ue)), (ge += T(V, D, B, ie, P)));
    else if (((Ue = G(w)), typeof Ue == "function"))
      for (w = Ue.call(w), Ue = 0; !(V = w.next()).done;)
        ((V = V.value), (ie = st + nt(V, Ue++)), (ge += T(V, D, B, ie, P)));
    else if (ie === "object") {
      if (typeof w.then == "function") return T(Ve(w), D, B, V, P);
      throw (
        (D = String(w)),
        Error(
          "Objects are not valid as a React child (found: " +
            (D === "[object Object]" ? "object with keys {" + Object.keys(w).join(", ") + "}" : D) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return ge;
  }
  function Y(w, D, B) {
    if (w == null) return w;
    var V = [],
      P = 0;
    return (
      T(w, V, "", "", function (ie) {
        return D.call(B, ie, P++);
      }),
      V
    );
  }
  function W(w) {
    if (w._status === -1) {
      var D = w._result;
      ((D = D()),
        D.then(
          function (B) {
            (w._status === 0 || w._status === -1) && ((w._status = 1), (w._result = B));
          },
          function (B) {
            (w._status === 0 || w._status === -1) && ((w._status = 2), (w._result = B));
          },
        ),
        w._status === -1 && ((w._status = 0), (w._result = D)));
    }
    if (w._status === 1) return w._result.default;
    throw w._result;
  }
  var ae =
      typeof reportError == "function"
        ? reportError
        : function (w) {
            if (typeof window == "object" && typeof window.ErrorEvent == "function") {
              var D = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof w == "object" && w !== null && typeof w.message == "string" ? String(w.message) : String(w),
                error: w,
              });
              if (!window.dispatchEvent(D)) return;
            } else if (typeof process == "object" && typeof process.emit == "function") {
              process.emit("uncaughtException", w);
              return;
            }
            console.error(w);
          },
    we = {
      map: Y,
      forEach: function (w, D, B) {
        Y(
          w,
          function () {
            D.apply(this, arguments);
          },
          B,
        );
      },
      count: function (w) {
        var D = 0;
        return (
          Y(w, function () {
            D++;
          }),
          D
        );
      },
      toArray: function (w) {
        return (
          Y(w, function (D) {
            return D;
          }) || []
        );
      },
      only: function (w) {
        if (!q(w)) throw Error("React.Children.only expected to receive a single React element child.");
        return w;
      },
    };
  return (
    (te.Activity = k),
    (te.Children = we),
    (te.Component = Be),
    (te.Fragment = f),
    (te.Profiler = d),
    (te.PureComponent = ue),
    (te.StrictMode = o),
    (te.Suspense = b),
    (te.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = K),
    (te.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (w) {
        return K.H.useMemoCache(w);
      },
    }),
    (te.cache = function (w) {
      return function () {
        return w.apply(null, arguments);
      };
    }),
    (te.cacheSignal = function () {
      return null;
    }),
    (te.cloneElement = function (w, D, B) {
      if (w == null) throw Error("The argument must be a React element, but you passed " + w + ".");
      var V = H({}, w.props),
        P = w.key;
      if (D != null)
        for (ie in (D.key !== void 0 && (P = "" + D.key), D))
          !Ae.call(D, ie) ||
            ie === "key" ||
            ie === "__self" ||
            ie === "__source" ||
            (ie === "ref" && D.ref === void 0) ||
            (V[ie] = D[ie]);
      var ie = arguments.length - 2;
      if (ie === 1) V.children = B;
      else if (1 < ie) {
        for (var ge = Array(ie), st = 0; st < ie; st++) ge[st] = arguments[st + 2];
        V.children = ge;
      }
      return $e(w.type, P, V);
    }),
    (te.createContext = function (w) {
      return (
        (w = { $$typeof: p, _currentValue: w, _currentValue2: w, _threadCount: 0, Provider: null, Consumer: null }),
        (w.Provider = w),
        (w.Consumer = { $$typeof: g, _context: w }),
        w
      );
    }),
    (te.createElement = function (w, D, B) {
      var V,
        P = {},
        ie = null;
      if (D != null)
        for (V in (D.key !== void 0 && (ie = "" + D.key), D))
          Ae.call(D, V) && V !== "key" && V !== "__self" && V !== "__source" && (P[V] = D[V]);
      var ge = arguments.length - 2;
      if (ge === 1) P.children = B;
      else if (1 < ge) {
        for (var st = Array(ge), Ue = 0; Ue < ge; Ue++) st[Ue] = arguments[Ue + 2];
        P.children = st;
      }
      if (w && w.defaultProps) for (V in ((ge = w.defaultProps), ge)) P[V] === void 0 && (P[V] = ge[V]);
      return $e(w, ie, P);
    }),
    (te.createRef = function () {
      return { current: null };
    }),
    (te.forwardRef = function (w) {
      return { $$typeof: h, render: w };
    }),
    (te.isValidElement = q),
    (te.lazy = function (w) {
      return { $$typeof: N, _payload: { _status: -1, _result: w }, _init: W };
    }),
    (te.memo = function (w, D) {
      return { $$typeof: x, type: w, compare: D === void 0 ? null : D };
    }),
    (te.startTransition = function (w) {
      var D = K.T,
        B = {};
      K.T = B;
      try {
        var V = w(),
          P = K.S;
        (P !== null && P(B, V), typeof V == "object" && V !== null && typeof V.then == "function" && V.then(Re, ae));
      } catch (ie) {
        ae(ie);
      } finally {
        (D !== null && B.types !== null && (D.types = B.types), (K.T = D));
      }
    }),
    (te.unstable_useCacheRefresh = function () {
      return K.H.useCacheRefresh();
    }),
    (te.use = function (w) {
      return K.H.use(w);
    }),
    (te.useActionState = function (w, D, B) {
      return K.H.useActionState(w, D, B);
    }),
    (te.useCallback = function (w, D) {
      return K.H.useCallback(w, D);
    }),
    (te.useContext = function (w) {
      return K.H.useContext(w);
    }),
    (te.useDebugValue = function () {}),
    (te.useDeferredValue = function (w, D) {
      return K.H.useDeferredValue(w, D);
    }),
    (te.useEffect = function (w, D) {
      return K.H.useEffect(w, D);
    }),
    (te.useEffectEvent = function (w) {
      return K.H.useEffectEvent(w);
    }),
    (te.useId = function () {
      return K.H.useId();
    }),
    (te.useImperativeHandle = function (w, D, B) {
      return K.H.useImperativeHandle(w, D, B);
    }),
    (te.useInsertionEffect = function (w, D) {
      return K.H.useInsertionEffect(w, D);
    }),
    (te.useLayoutEffect = function (w, D) {
      return K.H.useLayoutEffect(w, D);
    }),
    (te.useMemo = function (w, D) {
      return K.H.useMemo(w, D);
    }),
    (te.useOptimistic = function (w, D) {
      return K.H.useOptimistic(w, D);
    }),
    (te.useReducer = function (w, D, B) {
      return K.H.useReducer(w, D, B);
    }),
    (te.useRef = function (w) {
      return K.H.useRef(w);
    }),
    (te.useState = function (w) {
      return K.H.useState(w);
    }),
    (te.useSyncExternalStore = function (w, D, B) {
      return K.H.useSyncExternalStore(w, D, B);
    }),
    (te.useTransition = function () {
      return K.H.useTransition();
    }),
    (te.version = "19.2.6"),
    te
  );
}
var m1;
function Js() {
  return (m1 || ((m1 = 1), (hs.exports = wb())), hs.exports);
}
var F = Js();
const Sb = xb(F),
  jb = bb({ __proto__: null, default: Sb }, [F]);
var ps = { exports: {} },
  _i = {},
  ms = { exports: {} },
  gs = {};
var g1;
function Mb() {
  return (
    g1 ||
      ((g1 = 1),
      (function (i) {
        function r(T, Y) {
          var W = T.length;
          T.push(Y);
          e: for (; 0 < W;) {
            var ae = (W - 1) >>> 1,
              we = T[ae];
            if (0 < d(we, Y)) ((T[ae] = Y), (T[W] = we), (W = ae));
            else break e;
          }
        }
        function f(T) {
          return T.length === 0 ? null : T[0];
        }
        function o(T) {
          if (T.length === 0) return null;
          var Y = T[0],
            W = T.pop();
          if (W !== Y) {
            T[0] = W;
            e: for (var ae = 0, we = T.length, w = we >>> 1; ae < w;) {
              var D = 2 * (ae + 1) - 1,
                B = T[D],
                V = D + 1,
                P = T[V];
              if (0 > d(B, W))
                V < we && 0 > d(P, B) ? ((T[ae] = P), (T[V] = W), (ae = V)) : ((T[ae] = B), (T[D] = W), (ae = D));
              else if (V < we && 0 > d(P, W)) ((T[ae] = P), (T[V] = W), (ae = V));
              else break e;
            }
          }
          return Y;
        }
        function d(T, Y) {
          var W = T.sortIndex - Y.sortIndex;
          return W !== 0 ? W : T.id - Y.id;
        }
        if (((i.unstable_now = void 0), typeof performance == "object" && typeof performance.now == "function")) {
          var g = performance;
          i.unstable_now = function () {
            return g.now();
          };
        } else {
          var p = Date,
            h = p.now();
          i.unstable_now = function () {
            return p.now() - h;
          };
        }
        var b = [],
          x = [],
          N = 1,
          k = null,
          A = 3,
          G = !1,
          X = !1,
          H = !1,
          L = !1,
          Be = typeof setTimeout == "function" ? setTimeout : null,
          lt = typeof clearTimeout == "function" ? clearTimeout : null,
          ue = typeof setImmediate < "u" ? setImmediate : null;
        function Se(T) {
          for (var Y = f(x); Y !== null;) {
            if (Y.callback === null) o(x);
            else if (Y.startTime <= T) (o(x), (Y.sortIndex = Y.expirationTime), r(b, Y));
            else break;
            Y = f(x);
          }
        }
        function Ke(T) {
          if (((H = !1), Se(T), !X))
            if (f(b) !== null) ((X = !0), Re || ((Re = !0), me()));
            else {
              var Y = f(x);
              Y !== null && Ve(Ke, Y.startTime - T);
            }
        }
        var Re = !1,
          K = -1,
          Ae = 5,
          $e = -1;
        function je() {
          return L ? !0 : !(i.unstable_now() - $e < Ae);
        }
        function q() {
          if (((L = !1), Re)) {
            var T = i.unstable_now();
            $e = T;
            var Y = !0;
            try {
              e: {
                ((X = !1), H && ((H = !1), lt(K), (K = -1)), (G = !0));
                var W = A;
                try {
                  t: {
                    for (Se(T), k = f(b); k !== null && !(k.expirationTime > T && je());) {
                      var ae = k.callback;
                      if (typeof ae == "function") {
                        ((k.callback = null), (A = k.priorityLevel));
                        var we = ae(k.expirationTime <= T);
                        if (((T = i.unstable_now()), typeof we == "function")) {
                          ((k.callback = we), Se(T), (Y = !0));
                          break t;
                        }
                        (k === f(b) && o(b), Se(T));
                      } else o(b);
                      k = f(b);
                    }
                    if (k !== null) Y = !0;
                    else {
                      var w = f(x);
                      (w !== null && Ve(Ke, w.startTime - T), (Y = !1));
                    }
                  }
                  break e;
                } finally {
                  ((k = null), (A = W), (G = !1));
                }
                Y = void 0;
              }
            } finally {
              Y ? me() : (Re = !1);
            }
          }
        }
        var me;
        if (typeof ue == "function")
          me = function () {
            ue(q);
          };
        else if (typeof MessageChannel < "u") {
          var ot = new MessageChannel(),
            nt = ot.port2;
          ((ot.port1.onmessage = q),
            (me = function () {
              nt.postMessage(null);
            }));
        } else
          me = function () {
            Be(q, 0);
          };
        function Ve(T, Y) {
          K = Be(function () {
            T(i.unstable_now());
          }, Y);
        }
        ((i.unstable_IdlePriority = 5),
          (i.unstable_ImmediatePriority = 1),
          (i.unstable_LowPriority = 4),
          (i.unstable_NormalPriority = 3),
          (i.unstable_Profiling = null),
          (i.unstable_UserBlockingPriority = 2),
          (i.unstable_cancelCallback = function (T) {
            T.callback = null;
          }),
          (i.unstable_forceFrameRate = function (T) {
            0 > T || 125 < T
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (Ae = 0 < T ? Math.floor(1e3 / T) : 5);
          }),
          (i.unstable_getCurrentPriorityLevel = function () {
            return A;
          }),
          (i.unstable_next = function (T) {
            switch (A) {
              case 1:
              case 2:
              case 3:
                var Y = 3;
                break;
              default:
                Y = A;
            }
            var W = A;
            A = Y;
            try {
              return T();
            } finally {
              A = W;
            }
          }),
          (i.unstable_requestPaint = function () {
            L = !0;
          }),
          (i.unstable_runWithPriority = function (T, Y) {
            switch (T) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                T = 3;
            }
            var W = A;
            A = T;
            try {
              return Y();
            } finally {
              A = W;
            }
          }),
          (i.unstable_scheduleCallback = function (T, Y, W) {
            var ae = i.unstable_now();
            switch (
              (typeof W == "object" && W !== null
                ? ((W = W.delay), (W = typeof W == "number" && 0 < W ? ae + W : ae))
                : (W = ae),
              T)
            ) {
              case 1:
                var we = -1;
                break;
              case 2:
                we = 250;
                break;
              case 5:
                we = 1073741823;
                break;
              case 4:
                we = 1e4;
                break;
              default:
                we = 5e3;
            }
            return (
              (we = W + we),
              (T = { id: N++, callback: Y, priorityLevel: T, startTime: W, expirationTime: we, sortIndex: -1 }),
              W > ae
                ? ((T.sortIndex = W),
                  r(x, T),
                  f(b) === null && T === f(x) && (H ? (lt(K), (K = -1)) : (H = !0), Ve(Ke, W - ae)))
                : ((T.sortIndex = we), r(b, T), X || G || ((X = !0), Re || ((Re = !0), me()))),
              T
            );
          }),
          (i.unstable_shouldYield = je),
          (i.unstable_wrapCallback = function (T) {
            var Y = A;
            return function () {
              var W = A;
              A = Y;
              try {
                return T.apply(this, arguments);
              } finally {
                A = W;
              }
            };
          }));
      })(gs)),
    gs
  );
}
var b1;
function zb() {
  return (b1 || ((b1 = 1), (ms.exports = Mb())), ms.exports);
}
var bs = { exports: {} },
  bt = {};
var x1;
function Nb() {
  if (x1) return bt;
  x1 = 1;
  var i = Js();
  function r(b) {
    var x = "https://react.dev/errors/" + b;
    if (1 < arguments.length) {
      x += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var N = 2; N < arguments.length; N++) x += "&args[]=" + encodeURIComponent(arguments[N]);
    }
    return (
      "Minified React error #" +
      b +
      "; visit " +
      x +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function f() {}
  var o = {
      d: {
        f,
        r: function () {
          throw Error(r(522));
        },
        D: f,
        C: f,
        L: f,
        m: f,
        X: f,
        S: f,
        M: f,
      },
      p: 0,
      findDOMNode: null,
    },
    d = Symbol.for("react.portal");
  function g(b, x, N) {
    var k = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: d, key: k == null ? null : "" + k, children: b, containerInfo: x, implementation: N };
  }
  var p = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function h(b, x) {
    if (b === "font") return "";
    if (typeof x == "string") return x === "use-credentials" ? x : "";
  }
  return (
    (bt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o),
    (bt.createPortal = function (b, x) {
      var N = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!x || (x.nodeType !== 1 && x.nodeType !== 9 && x.nodeType !== 11)) throw Error(r(299));
      return g(b, x, null, N);
    }),
    (bt.flushSync = function (b) {
      var x = p.T,
        N = o.p;
      try {
        if (((p.T = null), (o.p = 2), b)) return b();
      } finally {
        ((p.T = x), (o.p = N), o.d.f());
      }
    }),
    (bt.preconnect = function (b, x) {
      typeof b == "string" &&
        (x
          ? ((x = x.crossOrigin), (x = typeof x == "string" ? (x === "use-credentials" ? x : "") : void 0))
          : (x = null),
        o.d.C(b, x));
    }),
    (bt.prefetchDNS = function (b) {
      typeof b == "string" && o.d.D(b);
    }),
    (bt.preinit = function (b, x) {
      if (typeof b == "string" && x && typeof x.as == "string") {
        var N = x.as,
          k = h(N, x.crossOrigin),
          A = typeof x.integrity == "string" ? x.integrity : void 0,
          G = typeof x.fetchPriority == "string" ? x.fetchPriority : void 0;
        N === "style"
          ? o.d.S(b, typeof x.precedence == "string" ? x.precedence : void 0, {
              crossOrigin: k,
              integrity: A,
              fetchPriority: G,
            })
          : N === "script" &&
            o.d.X(b, {
              crossOrigin: k,
              integrity: A,
              fetchPriority: G,
              nonce: typeof x.nonce == "string" ? x.nonce : void 0,
            });
      }
    }),
    (bt.preinitModule = function (b, x) {
      if (typeof b == "string")
        if (typeof x == "object" && x !== null) {
          if (x.as == null || x.as === "script") {
            var N = h(x.as, x.crossOrigin);
            o.d.M(b, {
              crossOrigin: N,
              integrity: typeof x.integrity == "string" ? x.integrity : void 0,
              nonce: typeof x.nonce == "string" ? x.nonce : void 0,
            });
          }
        } else x == null && o.d.M(b);
    }),
    (bt.preload = function (b, x) {
      if (typeof b == "string" && typeof x == "object" && x !== null && typeof x.as == "string") {
        var N = x.as,
          k = h(N, x.crossOrigin);
        o.d.L(b, N, {
          crossOrigin: k,
          integrity: typeof x.integrity == "string" ? x.integrity : void 0,
          nonce: typeof x.nonce == "string" ? x.nonce : void 0,
          type: typeof x.type == "string" ? x.type : void 0,
          fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0,
          referrerPolicy: typeof x.referrerPolicy == "string" ? x.referrerPolicy : void 0,
          imageSrcSet: typeof x.imageSrcSet == "string" ? x.imageSrcSet : void 0,
          imageSizes: typeof x.imageSizes == "string" ? x.imageSizes : void 0,
          media: typeof x.media == "string" ? x.media : void 0,
        });
      }
    }),
    (bt.preloadModule = function (b, x) {
      if (typeof b == "string")
        if (x) {
          var N = h(x.as, x.crossOrigin);
          o.d.m(b, {
            as: typeof x.as == "string" && x.as !== "script" ? x.as : void 0,
            crossOrigin: N,
            integrity: typeof x.integrity == "string" ? x.integrity : void 0,
          });
        } else o.d.m(b);
    }),
    (bt.requestFormReset = function (b) {
      o.d.r(b);
    }),
    (bt.unstable_batchedUpdates = function (b, x) {
      return b(x);
    }),
    (bt.useFormState = function (b, x, N) {
      return p.H.useFormState(b, x, N);
    }),
    (bt.useFormStatus = function () {
      return p.H.useHostTransitionStatus();
    }),
    (bt.version = "19.2.6"),
    bt
  );
}
var v1;
function I1() {
  if (v1) return bs.exports;
  v1 = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (r) {
        console.error(r);
      }
  }
  return (i(), (bs.exports = Nb()), bs.exports);
}
var y1;
function kb() {
  if (y1) return _i;
  y1 = 1;
  var i = zb(),
    r = Js(),
    f = I1();
  function o(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++) t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function d(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function g(e) {
    var t = e,
      a = e;
    if (e.alternate) for (; t.return;) t = t.return;
    else {
      e = t;
      do ((t = e), (t.flags & 4098) !== 0 && (a = t.return), (e = t.return));
      while (e);
    }
    return t.tag === 3 ? a : null;
  }
  function p(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if ((t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)), t !== null)) return t.dehydrated;
    }
    return null;
  }
  function h(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if ((t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)), t !== null)) return t.dehydrated;
    }
    return null;
  }
  function b(e) {
    if (g(e) !== e) throw Error(o(188));
  }
  function x(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = g(e)), t === null)) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var a = e, l = t; ;) {
      var n = a.return;
      if (n === null) break;
      var c = n.alternate;
      if (c === null) {
        if (((l = n.return), l !== null)) {
          a = l;
          continue;
        }
        break;
      }
      if (n.child === c.child) {
        for (c = n.child; c;) {
          if (c === a) return (b(n), e);
          if (c === l) return (b(n), t);
          c = c.sibling;
        }
        throw Error(o(188));
      }
      if (a.return !== l.return) ((a = n), (l = c));
      else {
        for (var s = !1, m = n.child; m;) {
          if (m === a) {
            ((s = !0), (a = n), (l = c));
            break;
          }
          if (m === l) {
            ((s = !0), (l = n), (a = c));
            break;
          }
          m = m.sibling;
        }
        if (!s) {
          for (m = c.child; m;) {
            if (m === a) {
              ((s = !0), (a = c), (l = n));
              break;
            }
            if (m === l) {
              ((s = !0), (l = c), (a = n));
              break;
            }
            m = m.sibling;
          }
          if (!s) throw Error(o(189));
        }
      }
      if (a.alternate !== l) throw Error(o(190));
    }
    if (a.tag !== 3) throw Error(o(188));
    return a.stateNode.current === a ? e : t;
  }
  function N(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null;) {
      if (((t = N(e)), t !== null)) return t;
      e = e.sibling;
    }
    return null;
  }
  var k = Object.assign,
    A = Symbol.for("react.element"),
    G = Symbol.for("react.transitional.element"),
    X = Symbol.for("react.portal"),
    H = Symbol.for("react.fragment"),
    L = Symbol.for("react.strict_mode"),
    Be = Symbol.for("react.profiler"),
    lt = Symbol.for("react.consumer"),
    ue = Symbol.for("react.context"),
    Se = Symbol.for("react.forward_ref"),
    Ke = Symbol.for("react.suspense"),
    Re = Symbol.for("react.suspense_list"),
    K = Symbol.for("react.memo"),
    Ae = Symbol.for("react.lazy"),
    $e = Symbol.for("react.activity"),
    je = Symbol.for("react.memo_cache_sentinel"),
    q = Symbol.iterator;
  function me(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (q && e[q]) || e["@@iterator"]), typeof e == "function" ? e : null);
  }
  var ot = Symbol.for("react.client.reference");
  function nt(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.$$typeof === ot ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case H:
        return "Fragment";
      case Be:
        return "Profiler";
      case L:
        return "StrictMode";
      case Ke:
        return "Suspense";
      case Re:
        return "SuspenseList";
      case $e:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case X:
          return "Portal";
        case ue:
          return e.displayName || "Context";
        case lt:
          return (e._context.displayName || "Context") + ".Consumer";
        case Se:
          var t = e.render;
          return (
            (e = e.displayName),
            e || ((e = t.displayName || t.name || ""), (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case K:
          return ((t = e.displayName || null), t !== null ? t : nt(e.type) || "Memo");
        case Ae:
          ((t = e._payload), (e = e._init));
          try {
            return nt(e(t));
          } catch {}
      }
    return null;
  }
  var Ve = Array.isArray,
    T = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    Y = f.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    W = { pending: !1, data: null, method: null, action: null },
    ae = [],
    we = -1;
  function w(e) {
    return { current: e };
  }
  function D(e) {
    0 > we || ((e.current = ae[we]), (ae[we] = null), we--);
  }
  function B(e, t) {
    (we++, (ae[we] = e.current), (e.current = t));
  }
  var V = w(null),
    P = w(null),
    ie = w(null),
    ge = w(null);
  function st(e, t) {
    switch ((B(ie, t), B(P, e), B(V, null), t.nodeType)) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Rh(e) : 0;
        break;
      default:
        if (((e = t.tagName), (t = t.namespaceURI))) ((t = Rh(t)), (e = Uh(t, e)));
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
    (D(V), B(V, e));
  }
  function Ue() {
    (D(V), D(P), D(ie));
  }
  function Da(e) {
    e.memoizedState !== null && B(ge, e);
    var t = V.current,
      a = Uh(t, e.type);
    t !== a && (B(P, e), B(V, a));
  }
  function dl(e) {
    (P.current === e && (D(V), D(P)), ge.current === e && (D(ge), (Ei._currentValue = W)));
  }
  var Hn, ec;
  function la(e) {
    if (Hn === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        ((Hn = (t && t[1]) || ""),
          (ec =
            -1 <
            a.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < a.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      Hn +
      e +
      ec
    );
  }
  var Bn = !1;
  function qn(e, t) {
    if (!e || Bn) return "";
    Bn = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function () {
          try {
            if (t) {
              var _ = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(_.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(_, []);
                } catch (E) {
                  var z = E;
                }
                Reflect.construct(e, [], _);
              } else {
                try {
                  _.call();
                } catch (E) {
                  z = E;
                }
                e.call(_.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (E) {
                z = E;
              }
              (_ = e()) && typeof _.catch == "function" && _.catch(function () {});
            }
          } catch (E) {
            if (E && z && typeof E.stack == "string") return [E.stack, z.stack];
          }
          return [null, null];
        },
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot, "name");
      n &&
        n.configurable &&
        Object.defineProperty(l.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
      var c = l.DetermineComponentFrameRoot(),
        s = c[0],
        m = c[1];
      if (s && m) {
        var v = s.split(`
`),
          M = m.split(`
`);
        for (n = l = 0; l < v.length && !v[l].includes("DetermineComponentFrameRoot");) l++;
        for (; n < M.length && !M[n].includes("DetermineComponentFrameRoot");) n++;
        if (l === v.length || n === M.length)
          for (l = v.length - 1, n = M.length - 1; 1 <= l && 0 <= n && v[l] !== M[n];) n--;
        for (; 1 <= l && 0 <= n; l--, n--)
          if (v[l] !== M[n]) {
            if (l !== 1 || n !== 1)
              do
                if ((l--, n--, 0 > n || v[l] !== M[n])) {
                  var C =
                    `
` + v[l].replace(" at new ", " at ");
                  return (
                    e.displayName && C.includes("<anonymous>") && (C = C.replace("<anonymous>", e.displayName)),
                    C
                  );
                }
              while (1 <= l && 0 <= n);
            break;
          }
      }
    } finally {
      ((Bn = !1), (Error.prepareStackTrace = a));
    }
    return (a = e ? e.displayName || e.name : "") ? la(a) : "";
  }
  function Iu(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return la(e.type);
      case 16:
        return la("Lazy");
      case 13:
        return e.child !== t && t !== null ? la("Suspense Fallback") : la("Suspense");
      case 19:
        return la("SuspenseList");
      case 0:
      case 15:
        return qn(e.type, !1);
      case 11:
        return qn(e.type.render, !1);
      case 1:
        return qn(e.type, !0);
      case 31:
        return la("Activity");
      default:
        return "";
    }
  }
  function Ra(e) {
    try {
      var t = "",
        a = null;
      do ((t += Iu(e, a)), (a = e), (e = e.return));
      while (e);
      return t;
    } catch (l) {
      return (
        `
Error generating stack: ` +
        l.message +
        `
` +
        l.stack
      );
    }
  }
  var R = Object.prototype.hasOwnProperty,
    ee = i.unstable_scheduleCallback,
    Me = i.unstable_cancelCallback,
    Je = i.unstable_shouldYield,
    fa = i.unstable_requestPaint,
    gt = i.unstable_now,
    Fp = i.unstable_getCurrentPriorityLevel,
    hf = i.unstable_ImmediatePriority,
    pf = i.unstable_UserBlockingPriority,
    tc = i.unstable_NormalPriority,
    Ip = i.unstable_LowPriority,
    mf = i.unstable_IdlePriority,
    Pp = i.log,
    em = i.unstable_setDisableYieldValue,
    Yn = null,
    Tt = null;
  function Ua(e) {
    if ((typeof Pp == "function" && em(e), Tt && typeof Tt.setStrictMode == "function"))
      try {
        Tt.setStrictMode(Yn, e);
      } catch {}
  }
  var At = Math.clz32 ? Math.clz32 : lm,
    tm = Math.log,
    am = Math.LN2;
  function lm(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((tm(e) / am) | 0)) | 0);
  }
  var ac = 256,
    lc = 262144,
    nc = 4194304;
  function hl(e) {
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
        return e & 261888;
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
  function ic(e, t, a) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var n = 0,
      c = e.suspendedLanes,
      s = e.pingedLanes;
    e = e.warmLanes;
    var m = l & 134217727;
    return (
      m !== 0
        ? ((l = m & ~c),
          l !== 0 ? (n = hl(l)) : ((s &= m), s !== 0 ? (n = hl(s)) : a || ((a = m & ~e), a !== 0 && (n = hl(a)))))
        : ((m = l & ~c), m !== 0 ? (n = hl(m)) : s !== 0 ? (n = hl(s)) : a || ((a = l & ~e), a !== 0 && (n = hl(a)))),
      n === 0
        ? 0
        : t !== 0 &&
            t !== n &&
            (t & c) === 0 &&
            ((c = n & -n), (a = t & -t), c >= a || (c === 32 && (a & 4194048) !== 0))
          ? t
          : n
    );
  }
  function Ln(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function nm(e, t) {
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
  function gf() {
    var e = nc;
    return ((nc <<= 1), (nc & 62914560) === 0 && (nc = 4194304), e);
  }
  function Pu(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function Gn(e, t) {
    ((e.pendingLanes |= t), t !== 268435456 && ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
  }
  function im(e, t, a, l, n, c) {
    var s = e.pendingLanes;
    ((e.pendingLanes = a),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.warmLanes = 0),
      (e.expiredLanes &= a),
      (e.entangledLanes &= a),
      (e.errorRecoveryDisabledLanes &= a),
      (e.shellSuspendCounter = 0));
    var m = e.entanglements,
      v = e.expirationTimes,
      M = e.hiddenUpdates;
    for (a = s & ~a; 0 < a;) {
      var C = 31 - At(a),
        _ = 1 << C;
      ((m[C] = 0), (v[C] = -1));
      var z = M[C];
      if (z !== null)
        for (M[C] = null, C = 0; C < z.length; C++) {
          var E = z[C];
          E !== null && (E.lane &= -536870913);
        }
      a &= ~_;
    }
    (l !== 0 && bf(e, l, 0), c !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= c & ~(s & ~t)));
  }
  function bf(e, t, a) {
    ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
    var l = 31 - At(t);
    ((e.entangledLanes |= t), (e.entanglements[l] = e.entanglements[l] | 1073741824 | (a & 261930)));
  }
  function xf(e, t) {
    var a = (e.entangledLanes |= t);
    for (e = e.entanglements; a;) {
      var l = 31 - At(a),
        n = 1 << l;
      ((n & t) | (e[l] & t) && (e[l] |= t), (a &= ~n));
    }
  }
  function vf(e, t) {
    var a = t & -t;
    return ((a = (a & 42) !== 0 ? 1 : er(a)), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a);
  }
  function er(e) {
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
  function tr(e) {
    return ((e &= -e), 2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2);
  }
  function yf() {
    var e = Y.p;
    return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : i1(e.type));
  }
  function wf(e, t) {
    var a = Y.p;
    try {
      return ((Y.p = e), t());
    } finally {
      Y.p = a;
    }
  }
  var Ha = Math.random().toString(36).slice(2),
    ft = "__reactFiber$" + Ha,
    yt = "__reactProps$" + Ha,
    ql = "__reactContainer$" + Ha,
    ar = "__reactEvents$" + Ha,
    cm = "__reactListeners$" + Ha,
    um = "__reactHandles$" + Ha,
    Sf = "__reactResources$" + Ha,
    Xn = "__reactMarker$" + Ha;
  function lr(e) {
    (delete e[ft], delete e[yt], delete e[ar], delete e[cm], delete e[um]);
  }
  function Yl(e) {
    var t = e[ft];
    if (t) return t;
    for (var a = e.parentNode; a;) {
      if ((t = a[ql] || a[ft])) {
        if (((a = t.alternate), t.child !== null || (a !== null && a.child !== null)))
          for (e = Xh(e); e !== null;) {
            if ((a = e[ft])) return a;
            e = Xh(e);
          }
        return t;
      }
      ((e = a), (a = e.parentNode));
    }
    return null;
  }
  function Ll(e) {
    if ((e = e[ft] || e[ql])) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
    }
    return null;
  }
  function Vn(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Gl(e) {
    var t = e[Sf];
    return (t || (t = e[Sf] = { hoistableStyles: new Map(), hoistableScripts: new Map() }), t);
  }
  function it(e) {
    e[Xn] = !0;
  }
  var jf = new Set(),
    Mf = {};
  function pl(e, t) {
    (Xl(e, t), Xl(e + "Capture", t));
  }
  function Xl(e, t) {
    for (Mf[e] = t, e = 0; e < t.length; e++) jf.add(t[e]);
  }
  var rm = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    zf = {},
    Nf = {};
  function om(e) {
    return R.call(Nf, e) ? !0 : R.call(zf, e) ? !1 : rm.test(e) ? (Nf[e] = !0) : ((zf[e] = !0), !1);
  }
  function cc(e, t, a) {
    if (om(t))
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var l = t.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + a);
      }
  }
  function uc(e, t, a) {
    if (a === null) e.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + a);
    }
  }
  function da(e, t, a, l) {
    if (l === null) e.removeAttribute(a);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(t, a, "" + l);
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
  function kf(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function sm(e, t, a) {
    var l = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
    if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var n = l.get,
        c = l.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return n.call(this);
          },
          set: function (s) {
            ((a = "" + s), c.call(this, s));
          },
        }),
        Object.defineProperty(e, t, { enumerable: l.enumerable }),
        {
          getValue: function () {
            return a;
          },
          setValue: function (s) {
            a = "" + s;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[t]);
          },
        }
      );
    }
  }
  function nr(e) {
    if (!e._valueTracker) {
      var t = kf(e) ? "checked" : "value";
      e._valueTracker = sm(e, t, "" + e[t]);
    }
  }
  function Ef(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(),
      l = "";
    return (e && (l = kf(e) ? (e.checked ? "true" : "false") : e.value), (e = l), e !== a ? (t.setValue(e), !0) : !1);
  }
  function rc(e) {
    if (((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")) return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var fm = /[\n"\\]/g;
  function Lt(e) {
    return e.replace(fm, function (t) {
      return "\\" + t.charCodeAt(0).toString(16) + " ";
    });
  }
  function ir(e, t, a, l, n, c, s, m) {
    ((e.name = ""),
      s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean"
        ? (e.type = s)
        : e.removeAttribute("type"),
      t != null
        ? s === "number"
          ? ((t === 0 && e.value === "") || e.value != t) && (e.value = "" + Yt(t))
          : e.value !== "" + Yt(t) && (e.value = "" + Yt(t))
        : (s !== "submit" && s !== "reset") || e.removeAttribute("value"),
      t != null ? cr(e, s, Yt(t)) : a != null ? cr(e, s, Yt(a)) : l != null && e.removeAttribute("value"),
      n == null && c != null && (e.defaultChecked = !!c),
      n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"),
      m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean"
        ? (e.name = "" + Yt(m))
        : e.removeAttribute("name"));
  }
  function Tf(e, t, a, l, n, c, s, m) {
    if (
      (c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.type = c),
      t != null || a != null)
    ) {
      if (!((c !== "submit" && c !== "reset") || t != null)) {
        nr(e);
        return;
      }
      ((a = a != null ? "" + Yt(a) : ""),
        (t = t != null ? "" + Yt(t) : a),
        m || t === e.value || (e.value = t),
        (e.defaultValue = t));
    }
    ((l = l ?? n),
      (l = typeof l != "function" && typeof l != "symbol" && !!l),
      (e.checked = m ? e.checked : !!l),
      (e.defaultChecked = !!l),
      s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s),
      nr(e));
  }
  function cr(e, t, a) {
    (t === "number" && rc(e.ownerDocument) === e) || e.defaultValue === "" + a || (e.defaultValue = "" + a);
  }
  function Vl(e, t, a, l) {
    if (((e = e.options), t)) {
      t = {};
      for (var n = 0; n < a.length; n++) t["$" + a[n]] = !0;
      for (a = 0; a < e.length; a++)
        ((n = t.hasOwnProperty("$" + e[a].value)),
          e[a].selected !== n && (e[a].selected = n),
          n && l && (e[a].defaultSelected = !0));
    } else {
      for (a = "" + Yt(a), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === a) {
          ((e[n].selected = !0), l && (e[n].defaultSelected = !0));
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Af(e, t, a) {
    if (t != null && ((t = "" + Yt(t)), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + Yt(a) : "";
  }
  function Cf(e, t, a, l) {
    if (t == null) {
      if (l != null) {
        if (a != null) throw Error(o(92));
        if (Ve(l)) {
          if (1 < l.length) throw Error(o(93));
          l = l[0];
        }
        a = l;
      }
      (a == null && (a = ""), (t = a));
    }
    ((a = Yt(t)), (e.defaultValue = a), (l = e.textContent), l === a && l !== "" && l !== null && (e.value = l), nr(e));
  }
  function Ql(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var dm = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function Of(e, t, a) {
    var l = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === ""
      ? l
        ? e.setProperty(t, "")
        : t === "float"
          ? (e.cssFloat = "")
          : (e[t] = "")
      : l
        ? e.setProperty(t, a)
        : typeof a != "number" || a === 0 || dm.has(t)
          ? t === "float"
            ? (e.cssFloat = a)
            : (e[t] = ("" + a).trim())
          : (e[t] = a + "px");
  }
  function _f(e, t, a) {
    if (t != null && typeof t != "object") throw Error(o(62));
    if (((e = e.style), a != null)) {
      for (var l in a)
        !a.hasOwnProperty(l) ||
          (t != null && t.hasOwnProperty(l)) ||
          (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? (e.cssFloat = "") : (e[l] = ""));
      for (var n in t) ((l = t[n]), t.hasOwnProperty(n) && a[n] !== l && Of(e, n, l));
    } else for (var c in t) t.hasOwnProperty(c) && Of(e, c, t[c]);
  }
  function ur(e) {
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
  var hm = new Map([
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
      ["xHeight", "x-height"],
    ]),
    pm =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function oc(e) {
    return pm.test("" + e)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : e;
  }
  function ha() {}
  var rr = null;
  function or(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var Zl = null,
    Kl = null;
  function Df(e) {
    var t = Ll(e);
    if (t && (e = t.stateNode)) {
      var a = e[yt] || null;
      e: switch (((e = t.stateNode), t.type)) {
        case "input":
          if (
            (ir(e, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name),
            (t = a.name),
            a.type === "radio" && t != null)
          ) {
            for (a = e; a.parentNode;) a = a.parentNode;
            for (a = a.querySelectorAll('input[name="' + Lt("" + t) + '"][type="radio"]'), t = 0; t < a.length; t++) {
              var l = a[t];
              if (l !== e && l.form === e.form) {
                var n = l[yt] || null;
                if (!n) throw Error(o(90));
                ir(l, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name);
              }
            }
            for (t = 0; t < a.length; t++) ((l = a[t]), l.form === e.form && Ef(l));
          }
          break e;
        case "textarea":
          Af(e, a.value, a.defaultValue);
          break e;
        case "select":
          ((t = a.value), t != null && Vl(e, !!a.multiple, t, !1));
      }
    }
  }
  var sr = !1;
  function Rf(e, t, a) {
    if (sr) return e(t, a);
    sr = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (((sr = !1), (Zl !== null || Kl !== null) && (Wc(), Zl && ((t = Zl), (e = Kl), (Kl = Zl = null), Df(t), e))))
        for (t = 0; t < e.length; t++) Df(e[t]);
    }
  }
  function Qn(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var l = a[yt] || null;
    if (l === null) return null;
    a = l[t];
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
        ((l = !l.disabled) ||
          ((e = e.type), (l = !(e === "button" || e === "input" || e === "select" || e === "textarea"))),
          (e = !l));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function") throw Error(o(231, t, typeof a));
    return a;
  }
  var pa = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
    fr = !1;
  if (pa)
    try {
      var Zn = {};
      (Object.defineProperty(Zn, "passive", {
        get: function () {
          fr = !0;
        },
      }),
        window.addEventListener("test", Zn, Zn),
        window.removeEventListener("test", Zn, Zn));
    } catch {
      fr = !1;
    }
  var Ba = null,
    dr = null,
    sc = null;
  function Uf() {
    if (sc) return sc;
    var e,
      t = dr,
      a = t.length,
      l,
      n = "value" in Ba ? Ba.value : Ba.textContent,
      c = n.length;
    for (e = 0; e < a && t[e] === n[e]; e++);
    var s = a - e;
    for (l = 1; l <= s && t[a - l] === n[c - l]; l++);
    return (sc = n.slice(e, 1 < l ? 1 - l : void 0));
  }
  function fc(e) {
    var t = e.keyCode;
    return (
      "charCode" in e ? ((e = e.charCode), e === 0 && t === 13 && (e = 13)) : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function dc() {
    return !0;
  }
  function Hf() {
    return !1;
  }
  function wt(e) {
    function t(a, l, n, c, s) {
      ((this._reactName = a),
        (this._targetInst = n),
        (this.type = l),
        (this.nativeEvent = c),
        (this.target = s),
        (this.currentTarget = null));
      for (var m in e) e.hasOwnProperty(m) && ((a = e[m]), (this[m] = a ? a(c) : c[m]));
      return (
        (this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? dc : Hf),
        (this.isPropagationStopped = Hf),
        this
      );
    }
    return (
      k(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var a = this.nativeEvent;
          a &&
            (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1),
            (this.isDefaultPrevented = dc));
        },
        stopPropagation: function () {
          var a = this.nativeEvent;
          a &&
            (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0),
            (this.isPropagationStopped = dc));
        },
        persist: function () {},
        isPersistent: dc,
      }),
      t
    );
  }
  var ml = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    hc = wt(ml),
    Kn = k({}, ml, { view: 0, detail: 0 }),
    mm = wt(Kn),
    hr,
    pr,
    $n,
    pc = k({}, Kn, {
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
      getModifierState: gr,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== $n &&
              ($n && e.type === "mousemove"
                ? ((hr = e.screenX - $n.screenX), (pr = e.screenY - $n.screenY))
                : (pr = hr = 0),
              ($n = e)),
            hr);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : pr;
      },
    }),
    Bf = wt(pc),
    gm = k({}, pc, { dataTransfer: 0 }),
    bm = wt(gm),
    xm = k({}, Kn, { relatedTarget: 0 }),
    mr = wt(xm),
    vm = k({}, ml, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    ym = wt(vm),
    wm = k({}, ml, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    Sm = wt(wm),
    jm = k({}, ml, { data: 0 }),
    qf = wt(jm),
    Mm = {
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
      MozPrintableKey: "Unidentified",
    },
    zm = {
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
      224: "Meta",
    },
    Nm = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function km(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Nm[e]) ? !!t[e] : !1;
  }
  function gr() {
    return km;
  }
  var Em = k({}, Kn, {
      key: function (e) {
        if (e.key) {
          var t = Mm[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = fc(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? zm[e.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: gr,
      charCode: function (e) {
        return e.type === "keypress" ? fc(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress" ? fc(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
    }),
    Tm = wt(Em),
    Am = k({}, pc, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    Yf = wt(Am),
    Cm = k({}, Kn, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: gr,
    }),
    Om = wt(Cm),
    _m = k({}, ml, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Dm = wt(_m),
    Rm = k({}, pc, {
      deltaX: function (e) {
        return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    Um = wt(Rm),
    Hm = k({}, ml, { newState: 0, oldState: 0 }),
    Bm = wt(Hm),
    qm = [9, 13, 27, 32],
    br = pa && "CompositionEvent" in window,
    Jn = null;
  pa && "documentMode" in document && (Jn = document.documentMode);
  var Ym = pa && "TextEvent" in window && !Jn,
    Lf = pa && (!br || (Jn && 8 < Jn && 11 >= Jn)),
    Gf = " ",
    Xf = !1;
  function Vf(e, t) {
    switch (e) {
      case "keyup":
        return qm.indexOf(t.keyCode) !== -1;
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
  function Qf(e) {
    return ((e = e.detail), typeof e == "object" && "data" in e ? e.data : null);
  }
  var $l = !1;
  function Lm(e, t) {
    switch (e) {
      case "compositionend":
        return Qf(t);
      case "keypress":
        return t.which !== 32 ? null : ((Xf = !0), Gf);
      case "textInput":
        return ((e = t.data), e === Gf && Xf ? null : e);
      default:
        return null;
    }
  }
  function Gm(e, t) {
    if ($l)
      return e === "compositionend" || (!br && Vf(e, t)) ? ((e = Uf()), (sc = dr = Ba = null), ($l = !1), e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Lf && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Xm = {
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
    week: !0,
  };
  function Zf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Xm[e.type] : t === "textarea";
  }
  function Kf(e, t, a, l) {
    (Zl ? (Kl ? Kl.push(l) : (Kl = [l])) : (Zl = l),
      (t = lu(t, "onChange")),
      0 < t.length && ((a = new hc("onChange", "change", null, a, l)), e.push({ event: a, listeners: t })));
  }
  var Wn = null,
    Fn = null;
  function Vm(e) {
    Th(e, 0);
  }
  function mc(e) {
    var t = Vn(e);
    if (Ef(t)) return e;
  }
  function $f(e, t) {
    if (e === "change") return t;
  }
  var Jf = !1;
  if (pa) {
    var xr;
    if (pa) {
      var vr = "oninput" in document;
      if (!vr) {
        var Wf = document.createElement("div");
        (Wf.setAttribute("oninput", "return;"), (vr = typeof Wf.oninput == "function"));
      }
      xr = vr;
    } else xr = !1;
    Jf = xr && (!document.documentMode || 9 < document.documentMode);
  }
  function Ff() {
    Wn && (Wn.detachEvent("onpropertychange", If), (Fn = Wn = null));
  }
  function If(e) {
    if (e.propertyName === "value" && mc(Fn)) {
      var t = [];
      (Kf(t, Fn, e, or(e)), Rf(Vm, t));
    }
  }
  function Qm(e, t, a) {
    e === "focusin" ? (Ff(), (Wn = t), (Fn = a), Wn.attachEvent("onpropertychange", If)) : e === "focusout" && Ff();
  }
  function Zm(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return mc(Fn);
  }
  function Km(e, t) {
    if (e === "click") return mc(t);
  }
  function $m(e, t) {
    if (e === "input" || e === "change") return mc(t);
  }
  function Jm(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var Ct = typeof Object.is == "function" ? Object.is : Jm;
  function In(e, t) {
    if (Ct(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var a = Object.keys(e),
      l = Object.keys(t);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var n = a[l];
      if (!R.call(t, n) || !Ct(e[n], t[n])) return !1;
    }
    return !0;
  }
  function Pf(e) {
    for (; e && e.firstChild;) e = e.firstChild;
    return e;
  }
  function ed(e, t) {
    var a = Pf(e);
    e = 0;
    for (var l; a;) {
      if (a.nodeType === 3) {
        if (((l = e + a.textContent.length), e <= t && l >= t)) return { node: a, offset: t - e };
        e = l;
      }
      e: {
        for (; a;) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = Pf(a);
    }
  }
  function td(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? td(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function ad(e) {
    e =
      e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null
        ? e.ownerDocument.defaultView
        : window;
    for (var t = rc(e.document); t instanceof e.HTMLIFrameElement;) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = rc(e.document);
    }
    return t;
  }
  function yr(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  var Wm = pa && "documentMode" in document && 11 >= document.documentMode,
    Jl = null,
    wr = null,
    Pn = null,
    Sr = !1;
  function ld(e, t, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Sr ||
      Jl == null ||
      Jl !== rc(l) ||
      ((l = Jl),
      "selectionStart" in l && yr(l)
        ? (l = { start: l.selectionStart, end: l.selectionEnd })
        : ((l = ((l.ownerDocument && l.ownerDocument.defaultView) || window).getSelection()),
          (l = {
            anchorNode: l.anchorNode,
            anchorOffset: l.anchorOffset,
            focusNode: l.focusNode,
            focusOffset: l.focusOffset,
          })),
      (Pn && In(Pn, l)) ||
        ((Pn = l),
        (l = lu(wr, "onSelect")),
        0 < l.length &&
          ((t = new hc("onSelect", "select", null, t, a)), e.push({ event: t, listeners: l }), (t.target = Jl))));
  }
  function gl(e, t) {
    var a = {};
    return ((a[e.toLowerCase()] = t.toLowerCase()), (a["Webkit" + e] = "webkit" + t), (a["Moz" + e] = "moz" + t), a);
  }
  var Wl = {
      animationend: gl("Animation", "AnimationEnd"),
      animationiteration: gl("Animation", "AnimationIteration"),
      animationstart: gl("Animation", "AnimationStart"),
      transitionrun: gl("Transition", "TransitionRun"),
      transitionstart: gl("Transition", "TransitionStart"),
      transitioncancel: gl("Transition", "TransitionCancel"),
      transitionend: gl("Transition", "TransitionEnd"),
    },
    jr = {},
    nd = {};
  pa &&
    ((nd = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Wl.animationend.animation, delete Wl.animationiteration.animation, delete Wl.animationstart.animation),
    "TransitionEvent" in window || delete Wl.transitionend.transition);
  function bl(e) {
    if (jr[e]) return jr[e];
    if (!Wl[e]) return e;
    var t = Wl[e],
      a;
    for (a in t) if (t.hasOwnProperty(a) && a in nd) return (jr[e] = t[a]);
    return e;
  }
  var id = bl("animationend"),
    cd = bl("animationiteration"),
    ud = bl("animationstart"),
    Fm = bl("transitionrun"),
    Im = bl("transitionstart"),
    Pm = bl("transitioncancel"),
    rd = bl("transitionend"),
    od = new Map(),
    Mr =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  Mr.push("scrollEnd");
  function Pt(e, t) {
    (od.set(e, t), pl(t, [e]));
  }
  var gc =
      typeof reportError == "function"
        ? reportError
        : function (e) {
            if (typeof window == "object" && typeof window.ErrorEvent == "function") {
              var t = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
                error: e,
              });
              if (!window.dispatchEvent(t)) return;
            } else if (typeof process == "object" && typeof process.emit == "function") {
              process.emit("uncaughtException", e);
              return;
            }
            console.error(e);
          },
    Gt = [],
    Fl = 0,
    zr = 0;
  function bc() {
    for (var e = Fl, t = (zr = Fl = 0); t < e;) {
      var a = Gt[t];
      Gt[t++] = null;
      var l = Gt[t];
      Gt[t++] = null;
      var n = Gt[t];
      Gt[t++] = null;
      var c = Gt[t];
      if (((Gt[t++] = null), l !== null && n !== null)) {
        var s = l.pending;
        (s === null ? (n.next = n) : ((n.next = s.next), (s.next = n)), (l.pending = n));
      }
      c !== 0 && sd(a, n, c);
    }
  }
  function xc(e, t, a, l) {
    ((Gt[Fl++] = e),
      (Gt[Fl++] = t),
      (Gt[Fl++] = a),
      (Gt[Fl++] = l),
      (zr |= l),
      (e.lanes |= l),
      (e = e.alternate),
      e !== null && (e.lanes |= l));
  }
  function Nr(e, t, a, l) {
    return (xc(e, t, a, l), vc(e));
  }
  function xl(e, t) {
    return (xc(e, null, null, t), vc(e));
  }
  function sd(e, t, a) {
    e.lanes |= a;
    var l = e.alternate;
    l !== null && (l.lanes |= a);
    for (var n = !1, c = e.return; c !== null;)
      ((c.childLanes |= a),
        (l = c.alternate),
        l !== null && (l.childLanes |= a),
        c.tag === 22 && ((e = c.stateNode), e === null || e._visibility & 1 || (n = !0)),
        (e = c),
        (c = c.return));
    return e.tag === 3
      ? ((c = e.stateNode),
        n &&
          t !== null &&
          ((n = 31 - At(a)),
          (e = c.hiddenUpdates),
          (l = e[n]),
          l === null ? (e[n] = [t]) : l.push(t),
          (t.lane = a | 536870912)),
        c)
      : null;
  }
  function vc(e) {
    if (50 < wi) throw ((wi = 0), (Uo = null), Error(o(185)));
    for (var t = e.return; t !== null;) ((e = t), (t = e.return));
    return e.tag === 3 ? e.stateNode : null;
  }
  var Il = {};
  function eg(e, t, a, l) {
    ((this.tag = e),
      (this.key = a),
      (this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = t),
      (this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null),
      (this.mode = l),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function Ot(e, t, a, l) {
    return new eg(e, t, a, l);
  }
  function kr(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function ma(e, t) {
    var a = e.alternate;
    return (
      a === null
        ? ((a = Ot(e.tag, t, e.key, e.mode)),
          (a.elementType = e.elementType),
          (a.type = e.type),
          (a.stateNode = e.stateNode),
          (a.alternate = e),
          (e.alternate = a))
        : ((a.pendingProps = t), (a.type = e.type), (a.flags = 0), (a.subtreeFlags = 0), (a.deletions = null)),
      (a.flags = e.flags & 65011712),
      (a.childLanes = e.childLanes),
      (a.lanes = e.lanes),
      (a.child = e.child),
      (a.memoizedProps = e.memoizedProps),
      (a.memoizedState = e.memoizedState),
      (a.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (a.sibling = e.sibling),
      (a.index = e.index),
      (a.ref = e.ref),
      (a.refCleanup = e.refCleanup),
      a
    );
  }
  function fd(e, t) {
    e.flags &= 65011714;
    var a = e.alternate;
    return (
      a === null
        ? ((e.childLanes = 0),
          (e.lanes = t),
          (e.child = null),
          (e.subtreeFlags = 0),
          (e.memoizedProps = null),
          (e.memoizedState = null),
          (e.updateQueue = null),
          (e.dependencies = null),
          (e.stateNode = null))
        : ((e.childLanes = a.childLanes),
          (e.lanes = a.lanes),
          (e.child = a.child),
          (e.subtreeFlags = 0),
          (e.deletions = null),
          (e.memoizedProps = a.memoizedProps),
          (e.memoizedState = a.memoizedState),
          (e.updateQueue = a.updateQueue),
          (e.type = a.type),
          (t = a.dependencies),
          (e.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext })),
      e
    );
  }
  function yc(e, t, a, l, n, c) {
    var s = 0;
    if (((l = e), typeof e == "function")) kr(e) && (s = 1);
    else if (typeof e == "string") s = ib(e, a, V.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case $e:
          return ((e = Ot(31, a, t, n)), (e.elementType = $e), (e.lanes = c), e);
        case H:
          return vl(a.children, n, c, t);
        case L:
          ((s = 8), (n |= 24));
          break;
        case Be:
          return ((e = Ot(12, a, t, n | 2)), (e.elementType = Be), (e.lanes = c), e);
        case Ke:
          return ((e = Ot(13, a, t, n)), (e.elementType = Ke), (e.lanes = c), e);
        case Re:
          return ((e = Ot(19, a, t, n)), (e.elementType = Re), (e.lanes = c), e);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case ue:
                s = 10;
                break e;
              case lt:
                s = 9;
                break e;
              case Se:
                s = 11;
                break e;
              case K:
                s = 14;
                break e;
              case Ae:
                ((s = 16), (l = null));
                break e;
            }
          ((s = 29), (a = Error(o(130, e === null ? "null" : typeof e, ""))), (l = null));
      }
    return ((t = Ot(s, a, t, n)), (t.elementType = e), (t.type = l), (t.lanes = c), t);
  }
  function vl(e, t, a, l) {
    return ((e = Ot(7, e, l, t)), (e.lanes = a), e);
  }
  function Er(e, t, a) {
    return ((e = Ot(6, e, null, t)), (e.lanes = a), e);
  }
  function dd(e) {
    var t = Ot(18, null, null, 0);
    return ((t.stateNode = e), t);
  }
  function Tr(e, t, a) {
    return (
      (t = Ot(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = a),
      (t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }),
      t
    );
  }
  var hd = new WeakMap();
  function Xt(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = hd.get(e);
      return a !== void 0 ? a : ((t = { value: e, source: t, stack: Ra(t) }), hd.set(e, t), t);
    }
    return { value: e, source: t, stack: Ra(t) };
  }
  var Pl = [],
    en = 0,
    wc = null,
    ei = 0,
    Vt = [],
    Qt = 0,
    qa = null,
    na = 1,
    ia = "";
  function ga(e, t) {
    ((Pl[en++] = ei), (Pl[en++] = wc), (wc = e), (ei = t));
  }
  function pd(e, t, a) {
    ((Vt[Qt++] = na), (Vt[Qt++] = ia), (Vt[Qt++] = qa), (qa = e));
    var l = na;
    e = ia;
    var n = 32 - At(l) - 1;
    ((l &= ~(1 << n)), (a += 1));
    var c = 32 - At(t) + n;
    if (30 < c) {
      var s = n - (n % 5);
      ((c = (l & ((1 << s) - 1)).toString(32)),
        (l >>= s),
        (n -= s),
        (na = (1 << (32 - At(t) + n)) | (a << n) | l),
        (ia = c + e));
    } else ((na = (1 << c) | (a << n) | l), (ia = e));
  }
  function Ar(e) {
    e.return !== null && (ga(e, 1), pd(e, 1, 0));
  }
  function Cr(e) {
    for (; e === wc;) ((wc = Pl[--en]), (Pl[en] = null), (ei = Pl[--en]), (Pl[en] = null));
    for (; e === qa;)
      ((qa = Vt[--Qt]), (Vt[Qt] = null), (ia = Vt[--Qt]), (Vt[Qt] = null), (na = Vt[--Qt]), (Vt[Qt] = null));
  }
  function md(e, t) {
    ((Vt[Qt++] = na), (Vt[Qt++] = ia), (Vt[Qt++] = qa), (na = t.id), (ia = t.overflow), (qa = e));
  }
  var dt = null,
    _e = null,
    he = !1,
    Ya = null,
    Zt = !1,
    Or = Error(o(519));
  function La(e) {
    var t = Error(o(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
    throw (ti(Xt(t, e)), Or);
  }
  function gd(e) {
    var t = e.stateNode,
      a = e.type,
      l = e.memoizedProps;
    switch (((t[ft] = e), (t[yt] = l), a)) {
      case "dialog":
        (oe("cancel", t), oe("close", t));
        break;
      case "iframe":
      case "object":
      case "embed":
        oe("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < ji.length; a++) oe(ji[a], t);
        break;
      case "source":
        oe("error", t);
        break;
      case "img":
      case "image":
      case "link":
        (oe("error", t), oe("load", t));
        break;
      case "details":
        oe("toggle", t);
        break;
      case "input":
        (oe("invalid", t), Tf(t, l.value, l.defaultValue, l.checked, l.defaultChecked, l.type, l.name, !0));
        break;
      case "select":
        oe("invalid", t);
        break;
      case "textarea":
        (oe("invalid", t), Cf(t, l.value, l.defaultValue, l.children));
    }
    ((a = l.children),
      (typeof a != "string" && typeof a != "number" && typeof a != "bigint") ||
      t.textContent === "" + a ||
      l.suppressHydrationWarning === !0 ||
      _h(t.textContent, a)
        ? (l.popover != null && (oe("beforetoggle", t), oe("toggle", t)),
          l.onScroll != null && oe("scroll", t),
          l.onScrollEnd != null && oe("scrollend", t),
          l.onClick != null && (t.onclick = ha),
          (t = !0))
        : (t = !1),
      t || La(e, !0));
  }
  function bd(e) {
    for (dt = e.return; dt;)
      switch (dt.tag) {
        case 5:
        case 31:
        case 13:
          Zt = !1;
          return;
        case 27:
        case 3:
          Zt = !0;
          return;
        default:
          dt = dt.return;
      }
  }
  function tn(e) {
    if (e !== dt) return !1;
    if (!he) return (bd(e), (he = !0), !1);
    var t = e.tag,
      a;
    if (
      ((a = t !== 3 && t !== 27) &&
        ((a = t === 5) && ((a = e.type), (a = !(a !== "form" && a !== "button") || Fo(e.type, e.memoizedProps))),
        (a = !a)),
      a && _e && La(e),
      bd(e),
      t === 13)
    ) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e)) throw Error(o(317));
      _e = Gh(e);
    } else if (t === 31) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e)) throw Error(o(317));
      _e = Gh(e);
    } else
      t === 27
        ? ((t = _e), tl(e.type) ? ((e = as), (as = null), (_e = e)) : (_e = t))
        : (_e = dt ? $t(e.stateNode.nextSibling) : null);
    return !0;
  }
  function yl() {
    ((_e = dt = null), (he = !1));
  }
  function _r() {
    var e = Ya;
    return (e !== null && (zt === null ? (zt = e) : zt.push.apply(zt, e), (Ya = null)), e);
  }
  function ti(e) {
    Ya === null ? (Ya = [e]) : Ya.push(e);
  }
  var Dr = w(null),
    wl = null,
    ba = null;
  function Ga(e, t, a) {
    (B(Dr, t._currentValue), (t._currentValue = a));
  }
  function xa(e) {
    ((e._currentValue = Dr.current), D(Dr));
  }
  function Rr(e, t, a) {
    for (; e !== null;) {
      var l = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), l !== null && (l.childLanes |= t))
          : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t),
        e === a)
      )
        break;
      e = e.return;
    }
  }
  function Ur(e, t, a, l) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null;) {
      var c = n.dependencies;
      if (c !== null) {
        var s = n.child;
        c = c.firstContext;
        e: for (; c !== null;) {
          var m = c;
          c = n;
          for (var v = 0; v < t.length; v++)
            if (m.context === t[v]) {
              ((c.lanes |= a), (m = c.alternate), m !== null && (m.lanes |= a), Rr(c.return, a, e), l || (s = null));
              break e;
            }
          c = m.next;
        }
      } else if (n.tag === 18) {
        if (((s = n.return), s === null)) throw Error(o(341));
        ((s.lanes |= a), (c = s.alternate), c !== null && (c.lanes |= a), Rr(s, a, e), (s = null));
      } else s = n.child;
      if (s !== null) s.return = n;
      else
        for (s = n; s !== null;) {
          if (s === e) {
            s = null;
            break;
          }
          if (((n = s.sibling), n !== null)) {
            ((n.return = s.return), (s = n));
            break;
          }
          s = s.return;
        }
      n = s;
    }
  }
  function an(e, t, a, l) {
    e = null;
    for (var n = t, c = !1; n !== null;) {
      if (!c) {
        if ((n.flags & 524288) !== 0) c = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var s = n.alternate;
        if (s === null) throw Error(o(387));
        if (((s = s.memoizedProps), s !== null)) {
          var m = n.type;
          Ct(n.pendingProps.value, s.value) || (e !== null ? e.push(m) : (e = [m]));
        }
      } else if (n === ge.current) {
        if (((s = n.alternate), s === null)) throw Error(o(387));
        s.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(Ei) : (e = [Ei]));
      }
      n = n.return;
    }
    (e !== null && Ur(t, e, a, l), (t.flags |= 262144));
  }
  function Sc(e) {
    for (e = e.firstContext; e !== null;) {
      if (!Ct(e.context._currentValue, e.memoizedValue)) return !0;
      e = e.next;
    }
    return !1;
  }
  function Sl(e) {
    ((wl = e), (ba = null), (e = e.dependencies), e !== null && (e.firstContext = null));
  }
  function ht(e) {
    return xd(wl, e);
  }
  function jc(e, t) {
    return (wl === null && Sl(e), xd(e, t));
  }
  function xd(e, t) {
    var a = t._currentValue;
    if (((t = { context: t, memoizedValue: a, next: null }), ba === null)) {
      if (e === null) throw Error(o(308));
      ((ba = t), (e.dependencies = { lanes: 0, firstContext: t }), (e.flags |= 524288));
    } else ba = ba.next = t;
    return a;
  }
  var tg =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var e = [],
              t = (this.signal = {
                aborted: !1,
                addEventListener: function (a, l) {
                  e.push(l);
                },
              });
            this.abort = function () {
              ((t.aborted = !0),
                e.forEach(function (a) {
                  return a();
                }));
            };
          },
    ag = i.unstable_scheduleCallback,
    lg = i.unstable_NormalPriority,
    We = { $$typeof: ue, Consumer: null, Provider: null, _currentValue: null, _currentValue2: null, _threadCount: 0 };
  function Hr() {
    return { controller: new tg(), data: new Map(), refCount: 0 };
  }
  function ai(e) {
    (e.refCount--,
      e.refCount === 0 &&
        ag(lg, function () {
          e.controller.abort();
        }));
  }
  var li = null,
    Br = 0,
    ln = 0,
    nn = null;
  function ng(e, t) {
    if (li === null) {
      var a = (li = []);
      ((Br = 0),
        (ln = Go()),
        (nn = {
          status: "pending",
          value: void 0,
          then: function (l) {
            a.push(l);
          },
        }));
    }
    return (Br++, t.then(vd, vd), t);
  }
  function vd() {
    if (--Br === 0 && li !== null) {
      nn !== null && (nn.status = "fulfilled");
      var e = li;
      ((li = null), (ln = 0), (nn = null));
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function ig(e, t) {
    var a = [],
      l = {
        status: "pending",
        value: null,
        reason: null,
        then: function (n) {
          a.push(n);
        },
      };
    return (
      e.then(
        function () {
          ((l.status = "fulfilled"), (l.value = t));
          for (var n = 0; n < a.length; n++) (0, a[n])(t);
        },
        function (n) {
          for (l.status = "rejected", l.reason = n, n = 0; n < a.length; n++) (0, a[n])(void 0);
        },
      ),
      l
    );
  }
  var yd = T.S;
  T.S = function (e, t) {
    ((lh = gt()),
      typeof t == "object" && t !== null && typeof t.then == "function" && ng(e, t),
      yd !== null && yd(e, t));
  };
  var jl = w(null);
  function qr() {
    var e = jl.current;
    return e !== null ? e : Ce.pooledCache;
  }
  function Mc(e, t) {
    t === null ? B(jl, jl.current) : B(jl, t.pool);
  }
  function wd() {
    var e = qr();
    return e === null ? null : { parent: We._currentValue, pool: e };
  }
  var cn = Error(o(460)),
    Yr = Error(o(474)),
    zc = Error(o(542)),
    Nc = { then: function () {} };
  function Sd(e) {
    return ((e = e.status), e === "fulfilled" || e === "rejected");
  }
  function jd(e, t, a) {
    switch (((a = e[a]), a === void 0 ? e.push(t) : a !== t && (t.then(ha, ha), (t = a)), t.status)) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw ((e = t.reason), zd(e), e);
      default:
        if (typeof t.status == "string") t.then(ha, ha);
        else {
          if (((e = Ce), e !== null && 100 < e.shellSuspendCounter)) throw Error(o(482));
          ((e = t),
            (e.status = "pending"),
            e.then(
              function (l) {
                if (t.status === "pending") {
                  var n = t;
                  ((n.status = "fulfilled"), (n.value = l));
                }
              },
              function (l) {
                if (t.status === "pending") {
                  var n = t;
                  ((n.status = "rejected"), (n.reason = l));
                }
              },
            ));
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw ((e = t.reason), zd(e), e);
        }
        throw ((zl = t), cn);
    }
  }
  function Ml(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? ((zl = a), cn) : a;
    }
  }
  var zl = null;
  function Md() {
    if (zl === null) throw Error(o(459));
    var e = zl;
    return ((zl = null), e);
  }
  function zd(e) {
    if (e === cn || e === zc) throw Error(o(483));
  }
  var un = null,
    ni = 0;
  function kc(e) {
    var t = ni;
    return ((ni += 1), un === null && (un = []), jd(un, e, t));
  }
  function ii(e, t) {
    ((t = t.props.ref), (e.ref = t !== void 0 ? t : null));
  }
  function Ec(e, t) {
    throw t.$$typeof === A
      ? Error(o(525))
      : ((e = Object.prototype.toString.call(t)),
        Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
  }
  function Nd(e) {
    function t(S, y) {
      if (e) {
        var j = S.deletions;
        j === null ? ((S.deletions = [y]), (S.flags |= 16)) : j.push(y);
      }
    }
    function a(S, y) {
      if (!e) return null;
      for (; y !== null;) (t(S, y), (y = y.sibling));
      return null;
    }
    function l(S) {
      for (var y = new Map(); S !== null;) (S.key !== null ? y.set(S.key, S) : y.set(S.index, S), (S = S.sibling));
      return y;
    }
    function n(S, y) {
      return ((S = ma(S, y)), (S.index = 0), (S.sibling = null), S);
    }
    function c(S, y, j) {
      return (
        (S.index = j),
        e
          ? ((j = S.alternate),
            j !== null ? ((j = j.index), j < y ? ((S.flags |= 67108866), y) : j) : ((S.flags |= 67108866), y))
          : ((S.flags |= 1048576), y)
      );
    }
    function s(S) {
      return (e && S.alternate === null && (S.flags |= 67108866), S);
    }
    function m(S, y, j, O) {
      return y === null || y.tag !== 6
        ? ((y = Er(j, S.mode, O)), (y.return = S), y)
        : ((y = n(y, j)), (y.return = S), y);
    }
    function v(S, y, j, O) {
      var $ = j.type;
      return $ === H
        ? C(S, y, j.props.children, O, j.key)
        : y !== null &&
            (y.elementType === $ || (typeof $ == "object" && $ !== null && $.$$typeof === Ae && Ml($) === y.type))
          ? ((y = n(y, j.props)), ii(y, j), (y.return = S), y)
          : ((y = yc(j.type, j.key, j.props, null, S.mode, O)), ii(y, j), (y.return = S), y);
    }
    function M(S, y, j, O) {
      return y === null ||
        y.tag !== 4 ||
        y.stateNode.containerInfo !== j.containerInfo ||
        y.stateNode.implementation !== j.implementation
        ? ((y = Tr(j, S.mode, O)), (y.return = S), y)
        : ((y = n(y, j.children || [])), (y.return = S), y);
    }
    function C(S, y, j, O, $) {
      return y === null || y.tag !== 7
        ? ((y = vl(j, S.mode, O, $)), (y.return = S), y)
        : ((y = n(y, j)), (y.return = S), y);
    }
    function _(S, y, j) {
      if ((typeof y == "string" && y !== "") || typeof y == "number" || typeof y == "bigint")
        return ((y = Er("" + y, S.mode, j)), (y.return = S), y);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case G:
            return ((j = yc(y.type, y.key, y.props, null, S.mode, j)), ii(j, y), (j.return = S), j);
          case X:
            return ((y = Tr(y, S.mode, j)), (y.return = S), y);
          case Ae:
            return ((y = Ml(y)), _(S, y, j));
        }
        if (Ve(y) || me(y)) return ((y = vl(y, S.mode, j, null)), (y.return = S), y);
        if (typeof y.then == "function") return _(S, kc(y), j);
        if (y.$$typeof === ue) return _(S, jc(S, y), j);
        Ec(S, y);
      }
      return null;
    }
    function z(S, y, j, O) {
      var $ = y !== null ? y.key : null;
      if ((typeof j == "string" && j !== "") || typeof j == "number" || typeof j == "bigint")
        return $ !== null ? null : m(S, y, "" + j, O);
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case G:
            return j.key === $ ? v(S, y, j, O) : null;
          case X:
            return j.key === $ ? M(S, y, j, O) : null;
          case Ae:
            return ((j = Ml(j)), z(S, y, j, O));
        }
        if (Ve(j) || me(j)) return $ !== null ? null : C(S, y, j, O, null);
        if (typeof j.then == "function") return z(S, y, kc(j), O);
        if (j.$$typeof === ue) return z(S, y, jc(S, j), O);
        Ec(S, j);
      }
      return null;
    }
    function E(S, y, j, O, $) {
      if ((typeof O == "string" && O !== "") || typeof O == "number" || typeof O == "bigint")
        return ((S = S.get(j) || null), m(y, S, "" + O, $));
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case G:
            return ((S = S.get(O.key === null ? j : O.key) || null), v(y, S, O, $));
          case X:
            return ((S = S.get(O.key === null ? j : O.key) || null), M(y, S, O, $));
          case Ae:
            return ((O = Ml(O)), E(S, y, j, O, $));
        }
        if (Ve(O) || me(O)) return ((S = S.get(j) || null), C(y, S, O, $, null));
        if (typeof O.then == "function") return E(S, y, j, kc(O), $);
        if (O.$$typeof === ue) return E(S, y, j, jc(y, O), $);
        Ec(y, O);
      }
      return null;
    }
    function Q(S, y, j, O) {
      for (var $ = null, be = null, Z = y, ne = (y = 0), de = null; Z !== null && ne < j.length; ne++) {
        Z.index > ne ? ((de = Z), (Z = null)) : (de = Z.sibling);
        var xe = z(S, Z, j[ne], O);
        if (xe === null) {
          Z === null && (Z = de);
          break;
        }
        (e && Z && xe.alternate === null && t(S, Z),
          (y = c(xe, y, ne)),
          be === null ? ($ = xe) : (be.sibling = xe),
          (be = xe),
          (Z = de));
      }
      if (ne === j.length) return (a(S, Z), he && ga(S, ne), $);
      if (Z === null) {
        for (; ne < j.length; ne++)
          ((Z = _(S, j[ne], O)), Z !== null && ((y = c(Z, y, ne)), be === null ? ($ = Z) : (be.sibling = Z), (be = Z)));
        return (he && ga(S, ne), $);
      }
      for (Z = l(Z); ne < j.length; ne++)
        ((de = E(Z, S, ne, j[ne], O)),
          de !== null &&
            (e && de.alternate !== null && Z.delete(de.key === null ? ne : de.key),
            (y = c(de, y, ne)),
            be === null ? ($ = de) : (be.sibling = de),
            (be = de)));
      return (
        e &&
          Z.forEach(function (cl) {
            return t(S, cl);
          }),
        he && ga(S, ne),
        $
      );
    }
    function I(S, y, j, O) {
      if (j == null) throw Error(o(151));
      for (
        var $ = null, be = null, Z = y, ne = (y = 0), de = null, xe = j.next();
        Z !== null && !xe.done;
        ne++, xe = j.next()
      ) {
        Z.index > ne ? ((de = Z), (Z = null)) : (de = Z.sibling);
        var cl = z(S, Z, xe.value, O);
        if (cl === null) {
          Z === null && (Z = de);
          break;
        }
        (e && Z && cl.alternate === null && t(S, Z),
          (y = c(cl, y, ne)),
          be === null ? ($ = cl) : (be.sibling = cl),
          (be = cl),
          (Z = de));
      }
      if (xe.done) return (a(S, Z), he && ga(S, ne), $);
      if (Z === null) {
        for (; !xe.done; ne++, xe = j.next())
          ((xe = _(S, xe.value, O)),
            xe !== null && ((y = c(xe, y, ne)), be === null ? ($ = xe) : (be.sibling = xe), (be = xe)));
        return (he && ga(S, ne), $);
      }
      for (Z = l(Z); !xe.done; ne++, xe = j.next())
        ((xe = E(Z, S, ne, xe.value, O)),
          xe !== null &&
            (e && xe.alternate !== null && Z.delete(xe.key === null ? ne : xe.key),
            (y = c(xe, y, ne)),
            be === null ? ($ = xe) : (be.sibling = xe),
            (be = xe)));
      return (
        e &&
          Z.forEach(function (gb) {
            return t(S, gb);
          }),
        he && ga(S, ne),
        $
      );
    }
    function Te(S, y, j, O) {
      if (
        (typeof j == "object" && j !== null && j.type === H && j.key === null && (j = j.props.children),
        typeof j == "object" && j !== null)
      ) {
        switch (j.$$typeof) {
          case G:
            e: {
              for (var $ = j.key; y !== null;) {
                if (y.key === $) {
                  if ((($ = j.type), $ === H)) {
                    if (y.tag === 7) {
                      (a(S, y.sibling), (O = n(y, j.props.children)), (O.return = S), (S = O));
                      break e;
                    }
                  } else if (
                    y.elementType === $ ||
                    (typeof $ == "object" && $ !== null && $.$$typeof === Ae && Ml($) === y.type)
                  ) {
                    (a(S, y.sibling), (O = n(y, j.props)), ii(O, j), (O.return = S), (S = O));
                    break e;
                  }
                  a(S, y);
                  break;
                } else t(S, y);
                y = y.sibling;
              }
              j.type === H
                ? ((O = vl(j.props.children, S.mode, O, j.key)), (O.return = S), (S = O))
                : ((O = yc(j.type, j.key, j.props, null, S.mode, O)), ii(O, j), (O.return = S), (S = O));
            }
            return s(S);
          case X:
            e: {
              for ($ = j.key; y !== null;) {
                if (y.key === $)
                  if (
                    y.tag === 4 &&
                    y.stateNode.containerInfo === j.containerInfo &&
                    y.stateNode.implementation === j.implementation
                  ) {
                    (a(S, y.sibling), (O = n(y, j.children || [])), (O.return = S), (S = O));
                    break e;
                  } else {
                    a(S, y);
                    break;
                  }
                else t(S, y);
                y = y.sibling;
              }
              ((O = Tr(j, S.mode, O)), (O.return = S), (S = O));
            }
            return s(S);
          case Ae:
            return ((j = Ml(j)), Te(S, y, j, O));
        }
        if (Ve(j)) return Q(S, y, j, O);
        if (me(j)) {
          if ((($ = me(j)), typeof $ != "function")) throw Error(o(150));
          return ((j = $.call(j)), I(S, y, j, O));
        }
        if (typeof j.then == "function") return Te(S, y, kc(j), O);
        if (j.$$typeof === ue) return Te(S, y, jc(S, j), O);
        Ec(S, j);
      }
      return (typeof j == "string" && j !== "") || typeof j == "number" || typeof j == "bigint"
        ? ((j = "" + j),
          y !== null && y.tag === 6
            ? (a(S, y.sibling), (O = n(y, j)), (O.return = S), (S = O))
            : (a(S, y), (O = Er(j, S.mode, O)), (O.return = S), (S = O)),
          s(S))
        : a(S, y);
    }
    return function (S, y, j, O) {
      try {
        ni = 0;
        var $ = Te(S, y, j, O);
        return ((un = null), $);
      } catch (Z) {
        if (Z === cn || Z === zc) throw Z;
        var be = Ot(29, Z, null, S.mode);
        return ((be.lanes = O), (be.return = S), be);
      }
    };
  }
  var Nl = Nd(!0),
    kd = Nd(!1),
    Xa = !1;
  function Lr(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function Gr(e, t) {
    ((e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          callbacks: null,
        }));
  }
  function Va(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Qa(e, t, a) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (((l = l.shared), (ve & 2) !== 0)) {
      var n = l.pending;
      return (
        n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
        (l.pending = t),
        (t = vc(e)),
        sd(e, null, a),
        t
      );
    }
    return (xc(e, l, t, a), vc(e));
  }
  function ci(e, t, a) {
    if (((t = t.updateQueue), t !== null && ((t = t.shared), (a & 4194048) !== 0))) {
      var l = t.lanes;
      ((l &= e.pendingLanes), (a |= l), (t.lanes = a), xf(e, a));
    }
  }
  function Xr(e, t) {
    var a = e.updateQueue,
      l = e.alternate;
    if (l !== null && ((l = l.updateQueue), a === l)) {
      var n = null,
        c = null;
      if (((a = a.firstBaseUpdate), a !== null)) {
        do {
          var s = { lane: a.lane, tag: a.tag, payload: a.payload, callback: null, next: null };
          (c === null ? (n = c = s) : (c = c.next = s), (a = a.next));
        } while (a !== null);
        c === null ? (n = c = t) : (c = c.next = t);
      } else n = c = t;
      ((a = {
        baseState: l.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: c,
        shared: l.shared,
        callbacks: l.callbacks,
      }),
        (e.updateQueue = a));
      return;
    }
    ((e = a.lastBaseUpdate), e === null ? (a.firstBaseUpdate = t) : (e.next = t), (a.lastBaseUpdate = t));
  }
  var Vr = !1;
  function ui() {
    if (Vr) {
      var e = nn;
      if (e !== null) throw e;
    }
  }
  function ri(e, t, a, l) {
    Vr = !1;
    var n = e.updateQueue;
    Xa = !1;
    var c = n.firstBaseUpdate,
      s = n.lastBaseUpdate,
      m = n.shared.pending;
    if (m !== null) {
      n.shared.pending = null;
      var v = m,
        M = v.next;
      ((v.next = null), s === null ? (c = M) : (s.next = M), (s = v));
      var C = e.alternate;
      C !== null &&
        ((C = C.updateQueue),
        (m = C.lastBaseUpdate),
        m !== s && (m === null ? (C.firstBaseUpdate = M) : (m.next = M), (C.lastBaseUpdate = v)));
    }
    if (c !== null) {
      var _ = n.baseState;
      ((s = 0), (C = M = v = null), (m = c));
      do {
        var z = m.lane & -536870913,
          E = z !== m.lane;
        if (E ? (fe & z) === z : (l & z) === z) {
          (z !== 0 && z === ln && (Vr = !0),
            C !== null && (C = C.next = { lane: 0, tag: m.tag, payload: m.payload, callback: null, next: null }));
          e: {
            var Q = e,
              I = m;
            z = t;
            var Te = a;
            switch (I.tag) {
              case 1:
                if (((Q = I.payload), typeof Q == "function")) {
                  _ = Q.call(Te, _, z);
                  break e;
                }
                _ = Q;
                break e;
              case 3:
                Q.flags = (Q.flags & -65537) | 128;
              case 0:
                if (((Q = I.payload), (z = typeof Q == "function" ? Q.call(Te, _, z) : Q), z == null)) break e;
                _ = k({}, _, z);
                break e;
              case 2:
                Xa = !0;
            }
          }
          ((z = m.callback),
            z !== null &&
              ((e.flags |= 64),
              E && (e.flags |= 8192),
              (E = n.callbacks),
              E === null ? (n.callbacks = [z]) : E.push(z)));
        } else
          ((E = { lane: z, tag: m.tag, payload: m.payload, callback: m.callback, next: null }),
            C === null ? ((M = C = E), (v = _)) : (C = C.next = E),
            (s |= z));
        if (((m = m.next), m === null)) {
          if (((m = n.shared.pending), m === null)) break;
          ((E = m), (m = E.next), (E.next = null), (n.lastBaseUpdate = E), (n.shared.pending = null));
        }
      } while (!0);
      (C === null && (v = _),
        (n.baseState = v),
        (n.firstBaseUpdate = M),
        (n.lastBaseUpdate = C),
        c === null && (n.shared.lanes = 0),
        (Wa |= s),
        (e.lanes = s),
        (e.memoizedState = _));
    }
  }
  function Ed(e, t) {
    if (typeof e != "function") throw Error(o(191, e));
    e.call(t);
  }
  function Td(e, t) {
    var a = e.callbacks;
    if (a !== null) for (e.callbacks = null, e = 0; e < a.length; e++) Ed(a[e], t);
  }
  var rn = w(null),
    Tc = w(0);
  function Ad(e, t) {
    ((e = ka), B(Tc, e), B(rn, t), (ka = e | t.baseLanes));
  }
  function Qr() {
    (B(Tc, ka), B(rn, rn.current));
  }
  function Zr() {
    ((ka = Tc.current), D(rn), D(Tc));
  }
  var _t = w(null),
    Kt = null;
  function Za(e) {
    var t = e.alternate;
    (B(Qe, Qe.current & 1),
      B(_t, e),
      Kt === null && (t === null || rn.current !== null || t.memoizedState !== null) && (Kt = e));
  }
  function Kr(e) {
    (B(Qe, Qe.current), B(_t, e), Kt === null && (Kt = e));
  }
  function Cd(e) {
    e.tag === 22 ? (B(Qe, Qe.current), B(_t, e), Kt === null && (Kt = e)) : Ka();
  }
  function Ka() {
    (B(Qe, Qe.current), B(_t, _t.current));
  }
  function Dt(e) {
    (D(_t), Kt === e && (Kt = null), D(Qe));
  }
  var Qe = w(0);
  function Ac(e) {
    for (var t = e; t !== null;) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && ((a = a.dehydrated), a === null || es(a) || ts(a))) return t;
      } else if (
        t.tag === 19 &&
        (t.memoizedProps.revealOrder === "forwards" ||
          t.memoizedProps.revealOrder === "backwards" ||
          t.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
          t.memoizedProps.revealOrder === "together")
      ) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null;) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  var va = 0,
    le = null,
    ke = null,
    Fe = null,
    Cc = !1,
    on = !1,
    kl = !1,
    Oc = 0,
    oi = 0,
    sn = null,
    cg = 0;
  function Ye() {
    throw Error(o(321));
  }
  function $r(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++) if (!Ct(e[a], t[a])) return !1;
    return !0;
  }
  function Jr(e, t, a, l, n, c) {
    return (
      (va = c),
      (le = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (T.H = e === null || e.memoizedState === null ? p0 : so),
      (kl = !1),
      (c = a(l, n)),
      (kl = !1),
      on && (c = _d(t, a, l, n)),
      Od(e),
      c
    );
  }
  function Od(e) {
    T.H = di;
    var t = ke !== null && ke.next !== null;
    if (((va = 0), (Fe = ke = le = null), (Cc = !1), (oi = 0), (sn = null), t)) throw Error(o(300));
    e === null || Ie || ((e = e.dependencies), e !== null && Sc(e) && (Ie = !0));
  }
  function _d(e, t, a, l) {
    le = e;
    var n = 0;
    do {
      if ((on && (sn = null), (oi = 0), (on = !1), 25 <= n)) throw Error(o(301));
      if (((n += 1), (Fe = ke = null), e.updateQueue != null)) {
        var c = e.updateQueue;
        ((c.lastEffect = null), (c.events = null), (c.stores = null), c.memoCache != null && (c.memoCache.index = 0));
      }
      ((T.H = m0), (c = t(a, l)));
    } while (on);
    return c;
  }
  function ug() {
    var e = T.H,
      t = e.useState()[0];
    return (
      (t = typeof t.then == "function" ? si(t) : t),
      (e = e.useState()[0]),
      (ke !== null ? ke.memoizedState : null) !== e && (le.flags |= 1024),
      t
    );
  }
  function Wr() {
    var e = Oc !== 0;
    return ((Oc = 0), e);
  }
  function Fr(e, t, a) {
    ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~a));
  }
  function Ir(e) {
    if (Cc) {
      for (e = e.memoizedState; e !== null;) {
        var t = e.queue;
        (t !== null && (t.pending = null), (e = e.next));
      }
      Cc = !1;
    }
    ((va = 0), (Fe = ke = le = null), (on = !1), (oi = Oc = 0), (sn = null));
  }
  function xt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return (Fe === null ? (le.memoizedState = Fe = e) : (Fe = Fe.next = e), Fe);
  }
  function Ze() {
    if (ke === null) {
      var e = le.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = ke.next;
    var t = Fe === null ? le.memoizedState : Fe.next;
    if (t !== null) ((Fe = t), (ke = e));
    else {
      if (e === null) throw le.alternate === null ? Error(o(467)) : Error(o(310));
      ((ke = e),
        (e = {
          memoizedState: ke.memoizedState,
          baseState: ke.baseState,
          baseQueue: ke.baseQueue,
          queue: ke.queue,
          next: null,
        }),
        Fe === null ? (le.memoizedState = Fe = e) : (Fe = Fe.next = e));
    }
    return Fe;
  }
  function _c() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function si(e) {
    var t = oi;
    return (
      (oi += 1),
      sn === null && (sn = []),
      (e = jd(sn, e, t)),
      (t = le),
      (Fe === null ? t.memoizedState : Fe.next) === null &&
        ((t = t.alternate), (T.H = t === null || t.memoizedState === null ? p0 : so)),
      e
    );
  }
  function Dc(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return si(e);
      if (e.$$typeof === ue) return ht(e);
    }
    throw Error(o(438, String(e)));
  }
  function Pr(e) {
    var t = null,
      a = le.updateQueue;
    if ((a !== null && (t = a.memoCache), t == null)) {
      var l = le.alternate;
      l !== null &&
        ((l = l.updateQueue),
        l !== null &&
          ((l = l.memoCache),
          l != null &&
            (t = {
              data: l.data.map(function (n) {
                return n.slice();
              }),
              index: 0,
            })));
    }
    if (
      (t == null && (t = { data: [], index: 0 }),
      a === null && ((a = _c()), (le.updateQueue = a)),
      (a.memoCache = t),
      (a = t.data[t.index]),
      a === void 0)
    )
      for (a = t.data[t.index] = Array(e), l = 0; l < e; l++) a[l] = je;
    return (t.index++, a);
  }
  function ya(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Rc(e) {
    var t = Ze();
    return eo(t, ke, e);
  }
  function eo(e, t, a) {
    var l = e.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = a;
    var n = e.baseQueue,
      c = l.pending;
    if (c !== null) {
      if (n !== null) {
        var s = n.next;
        ((n.next = c.next), (c.next = s));
      }
      ((t.baseQueue = n = c), (l.pending = null));
    }
    if (((c = e.baseState), n === null)) e.memoizedState = c;
    else {
      t = n.next;
      var m = (s = null),
        v = null,
        M = t,
        C = !1;
      do {
        var _ = M.lane & -536870913;
        if (_ !== M.lane ? (fe & _) === _ : (va & _) === _) {
          var z = M.revertLane;
          if (z === 0)
            (v !== null &&
              (v = v.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: M.action,
                  hasEagerState: M.hasEagerState,
                  eagerState: M.eagerState,
                  next: null,
                }),
              _ === ln && (C = !0));
          else if ((va & z) === z) {
            ((M = M.next), z === ln && (C = !0));
            continue;
          } else
            ((_ = {
              lane: 0,
              revertLane: M.revertLane,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null,
            }),
              v === null ? ((m = v = _), (s = c)) : (v = v.next = _),
              (le.lanes |= z),
              (Wa |= z));
          ((_ = M.action), kl && a(c, _), (c = M.hasEagerState ? M.eagerState : a(c, _)));
        } else
          ((z = {
            lane: _,
            revertLane: M.revertLane,
            gesture: M.gesture,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null,
          }),
            v === null ? ((m = v = z), (s = c)) : (v = v.next = z),
            (le.lanes |= _),
            (Wa |= _));
        M = M.next;
      } while (M !== null && M !== t);
      if ((v === null ? (s = c) : (v.next = m), !Ct(c, e.memoizedState) && ((Ie = !0), C && ((a = nn), a !== null))))
        throw a;
      ((e.memoizedState = c), (e.baseState = s), (e.baseQueue = v), (l.lastRenderedState = c));
    }
    return (n === null && (l.lanes = 0), [e.memoizedState, l.dispatch]);
  }
  function to(e) {
    var t = Ze(),
      a = t.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = e;
    var l = a.dispatch,
      n = a.pending,
      c = t.memoizedState;
    if (n !== null) {
      a.pending = null;
      var s = (n = n.next);
      do ((c = e(c, s.action)), (s = s.next));
      while (s !== n);
      (Ct(c, t.memoizedState) || (Ie = !0),
        (t.memoizedState = c),
        t.baseQueue === null && (t.baseState = c),
        (a.lastRenderedState = c));
    }
    return [c, l];
  }
  function Dd(e, t, a) {
    var l = le,
      n = Ze(),
      c = he;
    if (c) {
      if (a === void 0) throw Error(o(407));
      a = a();
    } else a = t();
    var s = !Ct((ke || n).memoizedState, a);
    if (
      (s && ((n.memoizedState = a), (Ie = !0)),
      (n = n.queue),
      no(Hd.bind(null, l, n, e), [e]),
      n.getSnapshot !== t || s || (Fe !== null && Fe.memoizedState.tag & 1))
    ) {
      if (((l.flags |= 2048), fn(9, { destroy: void 0 }, Ud.bind(null, l, n, a, t), null), Ce === null))
        throw Error(o(349));
      c || (va & 127) !== 0 || Rd(l, t, a);
    }
    return a;
  }
  function Rd(e, t, a) {
    ((e.flags |= 16384),
      (e = { getSnapshot: t, value: a }),
      (t = le.updateQueue),
      t === null
        ? ((t = _c()), (le.updateQueue = t), (t.stores = [e]))
        : ((a = t.stores), a === null ? (t.stores = [e]) : a.push(e)));
  }
  function Ud(e, t, a, l) {
    ((t.value = a), (t.getSnapshot = l), Bd(t) && qd(e));
  }
  function Hd(e, t, a) {
    return a(function () {
      Bd(t) && qd(e);
    });
  }
  function Bd(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !Ct(e, a);
    } catch {
      return !0;
    }
  }
  function qd(e) {
    var t = xl(e, 2);
    t !== null && Nt(t, e, 2);
  }
  function ao(e) {
    var t = xt();
    if (typeof e == "function") {
      var a = e;
      if (((e = a()), kl)) {
        Ua(!0);
        try {
          a();
        } finally {
          Ua(!1);
        }
      }
    }
    return (
      (t.memoizedState = t.baseState = e),
      (t.queue = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: ya, lastRenderedState: e }),
      t
    );
  }
  function Yd(e, t, a, l) {
    return ((e.baseState = a), eo(e, ke, typeof l == "function" ? l : ya));
  }
  function rg(e, t, a, l, n) {
    if (Bc(e)) throw Error(o(485));
    if (((e = t.action), e !== null)) {
      var c = {
        payload: n,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (s) {
          c.listeners.push(s);
        },
      };
      (T.T !== null ? a(!0) : (c.isTransition = !1),
        l(c),
        (a = t.pending),
        a === null ? ((c.next = t.pending = c), Ld(t, c)) : ((c.next = a.next), (t.pending = a.next = c)));
    }
  }
  function Ld(e, t) {
    var a = t.action,
      l = t.payload,
      n = e.state;
    if (t.isTransition) {
      var c = T.T,
        s = {};
      T.T = s;
      try {
        var m = a(n, l),
          v = T.S;
        (v !== null && v(s, m), Gd(e, t, m));
      } catch (M) {
        lo(e, t, M);
      } finally {
        (c !== null && s.types !== null && (c.types = s.types), (T.T = c));
      }
    } else
      try {
        ((c = a(n, l)), Gd(e, t, c));
      } catch (M) {
        lo(e, t, M);
      }
  }
  function Gd(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function"
      ? a.then(
          function (l) {
            Xd(e, t, l);
          },
          function (l) {
            return lo(e, t, l);
          },
        )
      : Xd(e, t, a);
  }
  function Xd(e, t, a) {
    ((t.status = "fulfilled"),
      (t.value = a),
      Vd(t),
      (e.state = a),
      (t = e.pending),
      t !== null && ((a = t.next), a === t ? (e.pending = null) : ((a = a.next), (t.next = a), Ld(e, a))));
  }
  function lo(e, t, a) {
    var l = e.pending;
    if (((e.pending = null), l !== null)) {
      l = l.next;
      do ((t.status = "rejected"), (t.reason = a), Vd(t), (t = t.next));
      while (t !== l);
    }
    e.action = null;
  }
  function Vd(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Qd(e, t) {
    return t;
  }
  function Zd(e, t) {
    if (he) {
      var a = Ce.formState;
      if (a !== null) {
        e: {
          var l = le;
          if (he) {
            if (_e) {
              t: {
                for (var n = _e, c = Zt; n.nodeType !== 8;) {
                  if (!c) {
                    n = null;
                    break t;
                  }
                  if (((n = $t(n.nextSibling)), n === null)) {
                    n = null;
                    break t;
                  }
                }
                ((c = n.data), (n = c === "F!" || c === "F" ? n : null));
              }
              if (n) {
                ((_e = $t(n.nextSibling)), (l = n.data === "F!"));
                break e;
              }
            }
            La(l);
          }
          l = !1;
        }
        l && (t = a[0]);
      }
    }
    return (
      (a = xt()),
      (a.memoizedState = a.baseState = t),
      (l = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Qd, lastRenderedState: t }),
      (a.queue = l),
      (a = f0.bind(null, le, l)),
      (l.dispatch = a),
      (l = ao(!1)),
      (c = oo.bind(null, le, !1, l.queue)),
      (l = xt()),
      (n = { state: t, dispatch: null, action: e, pending: null }),
      (l.queue = n),
      (a = rg.bind(null, le, n, c, a)),
      (n.dispatch = a),
      (l.memoizedState = e),
      [t, a, !1]
    );
  }
  function Kd(e) {
    var t = Ze();
    return $d(t, ke, e);
  }
  function $d(e, t, a) {
    if (((t = eo(e, t, Qd)[0]), (e = Rc(ya)[0]), typeof t == "object" && t !== null && typeof t.then == "function"))
      try {
        var l = si(t);
      } catch (s) {
        throw s === cn ? zc : s;
      }
    else l = t;
    t = Ze();
    var n = t.queue,
      c = n.dispatch;
    return (
      a !== t.memoizedState && ((le.flags |= 2048), fn(9, { destroy: void 0 }, og.bind(null, n, a), null)),
      [l, c, e]
    );
  }
  function og(e, t) {
    e.action = t;
  }
  function Jd(e) {
    var t = Ze(),
      a = ke;
    if (a !== null) return $d(t, a, e);
    (Ze(), (t = t.memoizedState), (a = Ze()));
    var l = a.queue.dispatch;
    return ((a.memoizedState = e), [t, l, !1]);
  }
  function fn(e, t, a, l) {
    return (
      (e = { tag: e, create: a, deps: l, inst: t, next: null }),
      (t = le.updateQueue),
      t === null && ((t = _c()), (le.updateQueue = t)),
      (a = t.lastEffect),
      a === null ? (t.lastEffect = e.next = e) : ((l = a.next), (a.next = e), (e.next = l), (t.lastEffect = e)),
      e
    );
  }
  function Wd() {
    return Ze().memoizedState;
  }
  function Uc(e, t, a, l) {
    var n = xt();
    ((le.flags |= e), (n.memoizedState = fn(1 | t, { destroy: void 0 }, a, l === void 0 ? null : l)));
  }
  function Hc(e, t, a, l) {
    var n = Ze();
    l = l === void 0 ? null : l;
    var c = n.memoizedState.inst;
    ke !== null && l !== null && $r(l, ke.memoizedState.deps)
      ? (n.memoizedState = fn(t, c, a, l))
      : ((le.flags |= e), (n.memoizedState = fn(1 | t, c, a, l)));
  }
  function Fd(e, t) {
    Uc(8390656, 8, e, t);
  }
  function no(e, t) {
    Hc(2048, 8, e, t);
  }
  function sg(e) {
    le.flags |= 4;
    var t = le.updateQueue;
    if (t === null) ((t = _c()), (le.updateQueue = t), (t.events = [e]));
    else {
      var a = t.events;
      a === null ? (t.events = [e]) : a.push(e);
    }
  }
  function Id(e) {
    var t = Ze().memoizedState;
    return (
      sg({ ref: t, nextImpl: e }),
      function () {
        if ((ve & 2) !== 0) throw Error(o(440));
        return t.impl.apply(void 0, arguments);
      }
    );
  }
  function Pd(e, t) {
    return Hc(4, 2, e, t);
  }
  function e0(e, t) {
    return Hc(4, 4, e, t);
  }
  function t0(e, t) {
    if (typeof t == "function") {
      e = e();
      var a = t(e);
      return function () {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function a0(e, t, a) {
    ((a = a != null ? a.concat([e]) : null), Hc(4, 4, t0.bind(null, t, e), a));
  }
  function io() {}
  function l0(e, t) {
    var a = Ze();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    return t !== null && $r(t, l[1]) ? l[0] : ((a.memoizedState = [e, t]), e);
  }
  function n0(e, t) {
    var a = Ze();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    if (t !== null && $r(t, l[1])) return l[0];
    if (((l = e()), kl)) {
      Ua(!0);
      try {
        e();
      } finally {
        Ua(!1);
      }
    }
    return ((a.memoizedState = [l, t]), l);
  }
  function co(e, t, a) {
    return a === void 0 || ((va & 1073741824) !== 0 && (fe & 261930) === 0)
      ? (e.memoizedState = t)
      : ((e.memoizedState = a), (e = ih()), (le.lanes |= e), (Wa |= e), a);
  }
  function i0(e, t, a, l) {
    return Ct(a, t)
      ? a
      : rn.current !== null
        ? ((e = co(e, a, l)), Ct(e, t) || (Ie = !0), e)
        : (va & 42) === 0 || ((va & 1073741824) !== 0 && (fe & 261930) === 0)
          ? ((Ie = !0), (e.memoizedState = a))
          : ((e = ih()), (le.lanes |= e), (Wa |= e), t);
  }
  function c0(e, t, a, l, n) {
    var c = Y.p;
    Y.p = c !== 0 && 8 > c ? c : 8;
    var s = T.T,
      m = {};
    ((T.T = m), oo(e, !1, t, a));
    try {
      var v = n(),
        M = T.S;
      if ((M !== null && M(m, v), v !== null && typeof v == "object" && typeof v.then == "function")) {
        var C = ig(v, l);
        fi(e, t, C, Ht(e));
      } else fi(e, t, l, Ht(e));
    } catch (_) {
      fi(e, t, { then: function () {}, status: "rejected", reason: _ }, Ht());
    } finally {
      ((Y.p = c), s !== null && m.types !== null && (s.types = m.types), (T.T = s));
    }
  }
  function fg() {}
  function uo(e, t, a, l) {
    if (e.tag !== 5) throw Error(o(476));
    var n = u0(e).queue;
    c0(
      e,
      n,
      t,
      W,
      a === null
        ? fg
        : function () {
            return (r0(e), a(l));
          },
    );
  }
  function u0(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: W,
      baseState: W,
      baseQueue: null,
      queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: ya, lastRenderedState: W },
      next: null,
    };
    var a = {};
    return (
      (t.next = {
        memoizedState: a,
        baseState: a,
        baseQueue: null,
        queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: ya, lastRenderedState: a },
        next: null,
      }),
      (e.memoizedState = t),
      (e = e.alternate),
      e !== null && (e.memoizedState = t),
      t
    );
  }
  function r0(e) {
    var t = u0(e);
    (t.next === null && (t = e.alternate.memoizedState), fi(e, t.next.queue, {}, Ht()));
  }
  function ro() {
    return ht(Ei);
  }
  function o0() {
    return Ze().memoizedState;
  }
  function s0() {
    return Ze().memoizedState;
  }
  function dg(e) {
    for (var t = e.return; t !== null;) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = Ht();
          e = Va(a);
          var l = Qa(t, e, a);
          (l !== null && (Nt(l, t, a), ci(l, t, a)), (t = { cache: Hr() }), (e.payload = t));
          return;
      }
      t = t.return;
    }
  }
  function hg(e, t, a) {
    var l = Ht();
    ((a = { lane: l, revertLane: 0, gesture: null, action: a, hasEagerState: !1, eagerState: null, next: null }),
      Bc(e) ? d0(t, a) : ((a = Nr(e, t, a, l)), a !== null && (Nt(a, e, l), h0(a, t, l))));
  }
  function f0(e, t, a) {
    var l = Ht();
    fi(e, t, a, l);
  }
  function fi(e, t, a, l) {
    var n = { lane: l, revertLane: 0, gesture: null, action: a, hasEagerState: !1, eagerState: null, next: null };
    if (Bc(e)) d0(t, n);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && ((c = t.lastRenderedReducer), c !== null))
        try {
          var s = t.lastRenderedState,
            m = c(s, a);
          if (((n.hasEagerState = !0), (n.eagerState = m), Ct(m, s))) return (xc(e, t, n, 0), Ce === null && bc(), !1);
        } catch {}
      if (((a = Nr(e, t, n, l)), a !== null)) return (Nt(a, e, l), h0(a, t, l), !0);
    }
    return !1;
  }
  function oo(e, t, a, l) {
    if (
      ((l = { lane: 2, revertLane: Go(), gesture: null, action: l, hasEagerState: !1, eagerState: null, next: null }),
      Bc(e))
    ) {
      if (t) throw Error(o(479));
    } else ((t = Nr(e, a, l, 2)), t !== null && Nt(t, e, 2));
  }
  function Bc(e) {
    var t = e.alternate;
    return e === le || (t !== null && t === le);
  }
  function d0(e, t) {
    on = Cc = !0;
    var a = e.pending;
    (a === null ? (t.next = t) : ((t.next = a.next), (a.next = t)), (e.pending = t));
  }
  function h0(e, t, a) {
    if ((a & 4194048) !== 0) {
      var l = t.lanes;
      ((l &= e.pendingLanes), (a |= l), (t.lanes = a), xf(e, a));
    }
  }
  var di = {
    readContext: ht,
    use: Dc,
    useCallback: Ye,
    useContext: Ye,
    useEffect: Ye,
    useImperativeHandle: Ye,
    useLayoutEffect: Ye,
    useInsertionEffect: Ye,
    useMemo: Ye,
    useReducer: Ye,
    useRef: Ye,
    useState: Ye,
    useDebugValue: Ye,
    useDeferredValue: Ye,
    useTransition: Ye,
    useSyncExternalStore: Ye,
    useId: Ye,
    useHostTransitionStatus: Ye,
    useFormState: Ye,
    useActionState: Ye,
    useOptimistic: Ye,
    useMemoCache: Ye,
    useCacheRefresh: Ye,
  };
  di.useEffectEvent = Ye;
  var p0 = {
      readContext: ht,
      use: Dc,
      useCallback: function (e, t) {
        return ((xt().memoizedState = [e, t === void 0 ? null : t]), e);
      },
      useContext: ht,
      useEffect: Fd,
      useImperativeHandle: function (e, t, a) {
        ((a = a != null ? a.concat([e]) : null), Uc(4194308, 4, t0.bind(null, t, e), a));
      },
      useLayoutEffect: function (e, t) {
        return Uc(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        Uc(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var a = xt();
        t = t === void 0 ? null : t;
        var l = e();
        if (kl) {
          Ua(!0);
          try {
            e();
          } finally {
            Ua(!1);
          }
        }
        return ((a.memoizedState = [l, t]), l);
      },
      useReducer: function (e, t, a) {
        var l = xt();
        if (a !== void 0) {
          var n = a(t);
          if (kl) {
            Ua(!0);
            try {
              a(t);
            } finally {
              Ua(!1);
            }
          }
        } else n = t;
        return (
          (l.memoizedState = l.baseState = n),
          (e = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: n }),
          (l.queue = e),
          (e = e.dispatch = hg.bind(null, le, e)),
          [l.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = xt();
        return ((e = { current: e }), (t.memoizedState = e));
      },
      useState: function (e) {
        e = ao(e);
        var t = e.queue,
          a = f0.bind(null, le, t);
        return ((t.dispatch = a), [e.memoizedState, a]);
      },
      useDebugValue: io,
      useDeferredValue: function (e, t) {
        var a = xt();
        return co(a, e, t);
      },
      useTransition: function () {
        var e = ao(!1);
        return ((e = c0.bind(null, le, e.queue, !0, !1)), (xt().memoizedState = e), [!1, e]);
      },
      useSyncExternalStore: function (e, t, a) {
        var l = le,
          n = xt();
        if (he) {
          if (a === void 0) throw Error(o(407));
          a = a();
        } else {
          if (((a = t()), Ce === null)) throw Error(o(349));
          (fe & 127) !== 0 || Rd(l, t, a);
        }
        n.memoizedState = a;
        var c = { value: a, getSnapshot: t };
        return (
          (n.queue = c),
          Fd(Hd.bind(null, l, c, e), [e]),
          (l.flags |= 2048),
          fn(9, { destroy: void 0 }, Ud.bind(null, l, c, a, t), null),
          a
        );
      },
      useId: function () {
        var e = xt(),
          t = Ce.identifierPrefix;
        if (he) {
          var a = ia,
            l = na;
          ((a = (l & ~(1 << (32 - At(l) - 1))).toString(32) + a),
            (t = "_" + t + "R_" + a),
            (a = Oc++),
            0 < a && (t += "H" + a.toString(32)),
            (t += "_"));
        } else ((a = cg++), (t = "_" + t + "r_" + a.toString(32) + "_"));
        return (e.memoizedState = t);
      },
      useHostTransitionStatus: ro,
      useFormState: Zd,
      useActionState: Zd,
      useOptimistic: function (e) {
        var t = xt();
        t.memoizedState = t.baseState = e;
        var a = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: null, lastRenderedState: null };
        return ((t.queue = a), (t = oo.bind(null, le, !0, a)), (a.dispatch = t), [e, t]);
      },
      useMemoCache: Pr,
      useCacheRefresh: function () {
        return (xt().memoizedState = dg.bind(null, le));
      },
      useEffectEvent: function (e) {
        var t = xt(),
          a = { impl: e };
        return (
          (t.memoizedState = a),
          function () {
            if ((ve & 2) !== 0) throw Error(o(440));
            return a.impl.apply(void 0, arguments);
          }
        );
      },
    },
    so = {
      readContext: ht,
      use: Dc,
      useCallback: l0,
      useContext: ht,
      useEffect: no,
      useImperativeHandle: a0,
      useInsertionEffect: Pd,
      useLayoutEffect: e0,
      useMemo: n0,
      useReducer: Rc,
      useRef: Wd,
      useState: function () {
        return Rc(ya);
      },
      useDebugValue: io,
      useDeferredValue: function (e, t) {
        var a = Ze();
        return i0(a, ke.memoizedState, e, t);
      },
      useTransition: function () {
        var e = Rc(ya)[0],
          t = Ze().memoizedState;
        return [typeof e == "boolean" ? e : si(e), t];
      },
      useSyncExternalStore: Dd,
      useId: o0,
      useHostTransitionStatus: ro,
      useFormState: Kd,
      useActionState: Kd,
      useOptimistic: function (e, t) {
        var a = Ze();
        return Yd(a, ke, e, t);
      },
      useMemoCache: Pr,
      useCacheRefresh: s0,
    };
  so.useEffectEvent = Id;
  var m0 = {
    readContext: ht,
    use: Dc,
    useCallback: l0,
    useContext: ht,
    useEffect: no,
    useImperativeHandle: a0,
    useInsertionEffect: Pd,
    useLayoutEffect: e0,
    useMemo: n0,
    useReducer: to,
    useRef: Wd,
    useState: function () {
      return to(ya);
    },
    useDebugValue: io,
    useDeferredValue: function (e, t) {
      var a = Ze();
      return ke === null ? co(a, e, t) : i0(a, ke.memoizedState, e, t);
    },
    useTransition: function () {
      var e = to(ya)[0],
        t = Ze().memoizedState;
      return [typeof e == "boolean" ? e : si(e), t];
    },
    useSyncExternalStore: Dd,
    useId: o0,
    useHostTransitionStatus: ro,
    useFormState: Jd,
    useActionState: Jd,
    useOptimistic: function (e, t) {
      var a = Ze();
      return ke !== null ? Yd(a, ke, e, t) : ((a.baseState = e), [e, a.queue.dispatch]);
    },
    useMemoCache: Pr,
    useCacheRefresh: s0,
  };
  m0.useEffectEvent = Id;
  function fo(e, t, a, l) {
    ((t = e.memoizedState),
      (a = a(l, t)),
      (a = a == null ? t : k({}, t, a)),
      (e.memoizedState = a),
      e.lanes === 0 && (e.updateQueue.baseState = a));
  }
  var ho = {
    enqueueSetState: function (e, t, a) {
      e = e._reactInternals;
      var l = Ht(),
        n = Va(l);
      ((n.payload = t), a != null && (n.callback = a), (t = Qa(e, n, l)), t !== null && (Nt(t, e, l), ci(t, e, l)));
    },
    enqueueReplaceState: function (e, t, a) {
      e = e._reactInternals;
      var l = Ht(),
        n = Va(l);
      ((n.tag = 1),
        (n.payload = t),
        a != null && (n.callback = a),
        (t = Qa(e, n, l)),
        t !== null && (Nt(t, e, l), ci(t, e, l)));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var a = Ht(),
        l = Va(a);
      ((l.tag = 2), t != null && (l.callback = t), (t = Qa(e, l, a)), t !== null && (Nt(t, e, a), ci(t, e, a)));
    },
  };
  function g0(e, t, a, l, n, c, s) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(l, c, s)
        : t.prototype && t.prototype.isPureReactComponent
          ? !In(a, l) || !In(n, c)
          : !0
    );
  }
  function b0(e, t, a, l) {
    ((e = t.state),
      typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, l),
      typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, l),
      t.state !== e && ho.enqueueReplaceState(t, t.state, null));
  }
  function El(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var l in t) l !== "ref" && (a[l] = t[l]);
    }
    if ((e = e.defaultProps)) {
      a === t && (a = k({}, a));
      for (var n in e) a[n] === void 0 && (a[n] = e[n]);
    }
    return a;
  }
  function x0(e) {
    gc(e);
  }
  function v0(e) {
    console.error(e);
  }
  function y0(e) {
    gc(e);
  }
  function qc(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function () {
        throw l;
      });
    }
  }
  function w0(e, t, a) {
    try {
      var l = e.onCaughtError;
      l(a.value, { componentStack: a.stack, errorBoundary: t.tag === 1 ? t.stateNode : null });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function po(e, t, a) {
    return (
      (a = Va(a)),
      (a.tag = 3),
      (a.payload = { element: null }),
      (a.callback = function () {
        qc(e, t);
      }),
      a
    );
  }
  function S0(e) {
    return ((e = Va(e)), (e.tag = 3), e);
  }
  function j0(e, t, a, l) {
    var n = a.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var c = l.value;
      ((e.payload = function () {
        return n(c);
      }),
        (e.callback = function () {
          w0(t, a, l);
        }));
    }
    var s = a.stateNode;
    s !== null &&
      typeof s.componentDidCatch == "function" &&
      (e.callback = function () {
        (w0(t, a, l), typeof n != "function" && (Fa === null ? (Fa = new Set([this])) : Fa.add(this)));
        var m = l.stack;
        this.componentDidCatch(l.value, { componentStack: m !== null ? m : "" });
      });
  }
  function pg(e, t, a, l, n) {
    if (((a.flags |= 32768), l !== null && typeof l == "object" && typeof l.then == "function")) {
      if (((t = a.alternate), t !== null && an(t, a, n, !0), (a = _t.current), a !== null)) {
        switch (a.tag) {
          case 31:
          case 13:
            return (
              Kt === null ? Fc() : a.alternate === null && Le === 0 && (Le = 3),
              (a.flags &= -257),
              (a.flags |= 65536),
              (a.lanes = n),
              l === Nc
                ? (a.flags |= 16384)
                : ((t = a.updateQueue), t === null ? (a.updateQueue = new Set([l])) : t.add(l), qo(e, l, n)),
              !1
            );
          case 22:
            return (
              (a.flags |= 65536),
              l === Nc
                ? (a.flags |= 16384)
                : ((t = a.updateQueue),
                  t === null
                    ? ((t = { transitions: null, markerInstances: null, retryQueue: new Set([l]) }),
                      (a.updateQueue = t))
                    : ((a = t.retryQueue), a === null ? (t.retryQueue = new Set([l])) : a.add(l)),
                  qo(e, l, n)),
              !1
            );
        }
        throw Error(o(435, a.tag));
      }
      return (qo(e, l, n), Fc(), !1);
    }
    if (he)
      return (
        (t = _t.current),
        t !== null
          ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            (t.flags |= 65536),
            (t.lanes = n),
            l !== Or && ((e = Error(o(422), { cause: l })), ti(Xt(e, a))))
          : (l !== Or && ((t = Error(o(423), { cause: l })), ti(Xt(t, a))),
            (e = e.current.alternate),
            (e.flags |= 65536),
            (n &= -n),
            (e.lanes |= n),
            (l = Xt(l, a)),
            (n = po(e.stateNode, l, n)),
            Xr(e, n),
            Le !== 4 && (Le = 2)),
        !1
      );
    var c = Error(o(520), { cause: l });
    if (((c = Xt(c, a)), yi === null ? (yi = [c]) : yi.push(c), Le !== 4 && (Le = 2), t === null)) return !0;
    ((l = Xt(l, a)), (a = t));
    do {
      switch (a.tag) {
        case 3:
          return ((a.flags |= 65536), (e = n & -n), (a.lanes |= e), (e = po(a.stateNode, l, e)), Xr(a, e), !1);
        case 1:
          if (
            ((t = a.type),
            (c = a.stateNode),
            (a.flags & 128) === 0 &&
              (typeof t.getDerivedStateFromError == "function" ||
                (c !== null && typeof c.componentDidCatch == "function" && (Fa === null || !Fa.has(c)))))
          )
            return ((a.flags |= 65536), (n &= -n), (a.lanes |= n), (n = S0(n)), j0(n, e, a, l), Xr(a, n), !1);
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var mo = Error(o(461)),
    Ie = !1;
  function pt(e, t, a, l) {
    t.child = e === null ? kd(t, null, a, l) : Nl(t, e.child, a, l);
  }
  function M0(e, t, a, l, n) {
    a = a.render;
    var c = t.ref;
    if ("ref" in l) {
      var s = {};
      for (var m in l) m !== "ref" && (s[m] = l[m]);
    } else s = l;
    return (
      Sl(t),
      (l = Jr(e, t, a, s, c, n)),
      (m = Wr()),
      e !== null && !Ie ? (Fr(e, t, n), wa(e, t, n)) : (he && m && Ar(t), (t.flags |= 1), pt(e, t, l, n), t.child)
    );
  }
  function z0(e, t, a, l, n) {
    if (e === null) {
      var c = a.type;
      return typeof c == "function" && !kr(c) && c.defaultProps === void 0 && a.compare === null
        ? ((t.tag = 15), (t.type = c), N0(e, t, c, l, n))
        : ((e = yc(a.type, null, l, t, t.mode, n)), (e.ref = t.ref), (e.return = t), (t.child = e));
    }
    if (((c = e.child), !jo(e, n))) {
      var s = c.memoizedProps;
      if (((a = a.compare), (a = a !== null ? a : In), a(s, l) && e.ref === t.ref)) return wa(e, t, n);
    }
    return ((t.flags |= 1), (e = ma(c, l)), (e.ref = t.ref), (e.return = t), (t.child = e));
  }
  function N0(e, t, a, l, n) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (In(c, l) && e.ref === t.ref)
        if (((Ie = !1), (t.pendingProps = l = c), jo(e, n))) (e.flags & 131072) !== 0 && (Ie = !0);
        else return ((t.lanes = e.lanes), wa(e, t, n));
    }
    return go(e, t, a, l, n);
  }
  function k0(e, t, a, l) {
    var n = l.children,
      c = e !== null ? e.memoizedState : null;
    if (
      (e === null &&
        t.stateNode === null &&
        (t.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }),
      l.mode === "hidden")
    ) {
      if ((t.flags & 128) !== 0) {
        if (((c = c !== null ? c.baseLanes | a : a), e !== null)) {
          for (l = t.child = e.child, n = 0; l !== null;) ((n = n | l.lanes | l.childLanes), (l = l.sibling));
          l = n & ~c;
        } else ((l = 0), (t.child = null));
        return E0(e, t, c, a, l);
      }
      if ((a & 536870912) !== 0)
        ((t.memoizedState = { baseLanes: 0, cachePool: null }),
          e !== null && Mc(t, c !== null ? c.cachePool : null),
          c !== null ? Ad(t, c) : Qr(),
          Cd(t));
      else return ((l = t.lanes = 536870912), E0(e, t, c !== null ? c.baseLanes | a : a, a, l));
    } else
      c !== null
        ? (Mc(t, c.cachePool), Ad(t, c), Ka(), (t.memoizedState = null))
        : (e !== null && Mc(t, null), Qr(), Ka());
    return (pt(e, t, n, a), t.child);
  }
  function hi(e, t) {
    return (
      (e !== null && e.tag === 22) ||
        t.stateNode !== null ||
        (t.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }),
      t.sibling
    );
  }
  function E0(e, t, a, l, n) {
    var c = qr();
    return (
      (c = c === null ? null : { parent: We._currentValue, pool: c }),
      (t.memoizedState = { baseLanes: a, cachePool: c }),
      e !== null && Mc(t, null),
      Qr(),
      Cd(t),
      e !== null && an(e, t, l, !0),
      (t.childLanes = n),
      null
    );
  }
  function Yc(e, t) {
    return (
      (t = Gc({ mode: t.mode, children: t.children }, e.mode)),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function T0(e, t, a) {
    return (Nl(t, e.child, null, a), (e = Yc(t, t.pendingProps)), (e.flags |= 2), Dt(t), (t.memoizedState = null), e);
  }
  function mg(e, t, a) {
    var l = t.pendingProps,
      n = (t.flags & 128) !== 0;
    if (((t.flags &= -129), e === null)) {
      if (he) {
        if (l.mode === "hidden") return ((e = Yc(t, l)), (t.lanes = 536870912), hi(null, e));
        if (
          (Kr(t),
          (e = _e)
            ? ((e = Lh(e, Zt)),
              (e = e !== null && e.data === "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: qa !== null ? { id: na, overflow: ia } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (a = dd(e)),
                (a.return = t),
                (t.child = a),
                (dt = t),
                (_e = null)))
            : (e = null),
          e === null)
        )
          throw La(t);
        return ((t.lanes = 536870912), null);
      }
      return Yc(t, l);
    }
    var c = e.memoizedState;
    if (c !== null) {
      var s = c.dehydrated;
      if ((Kr(t), n))
        if (t.flags & 256) ((t.flags &= -257), (t = T0(e, t, a)));
        else if (t.memoizedState !== null) ((t.child = e.child), (t.flags |= 128), (t = null));
        else throw Error(o(558));
      else if ((Ie || an(e, t, a, !1), (n = (a & e.childLanes) !== 0), Ie || n)) {
        if (((l = Ce), l !== null && ((s = vf(l, a)), s !== 0 && s !== c.retryLane)))
          throw ((c.retryLane = s), xl(e, s), Nt(l, e, s), mo);
        (Fc(), (t = T0(e, t, a)));
      } else
        ((e = c.treeContext),
          (_e = $t(s.nextSibling)),
          (dt = t),
          (he = !0),
          (Ya = null),
          (Zt = !1),
          e !== null && md(t, e),
          (t = Yc(t, l)),
          (t.flags |= 4096));
      return t;
    }
    return (
      (e = ma(e.child, { mode: l.mode, children: l.children })),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function Lc(e, t) {
    var a = t.ref;
    if (a === null) e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object") throw Error(o(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function go(e, t, a, l, n) {
    return (
      Sl(t),
      (a = Jr(e, t, a, l, void 0, n)),
      (l = Wr()),
      e !== null && !Ie ? (Fr(e, t, n), wa(e, t, n)) : (he && l && Ar(t), (t.flags |= 1), pt(e, t, a, n), t.child)
    );
  }
  function A0(e, t, a, l, n, c) {
    return (
      Sl(t),
      (t.updateQueue = null),
      (a = _d(t, l, a, n)),
      Od(e),
      (l = Wr()),
      e !== null && !Ie ? (Fr(e, t, c), wa(e, t, c)) : (he && l && Ar(t), (t.flags |= 1), pt(e, t, a, c), t.child)
    );
  }
  function C0(e, t, a, l, n) {
    if ((Sl(t), t.stateNode === null)) {
      var c = Il,
        s = a.contextType;
      (typeof s == "object" && s !== null && (c = ht(s)),
        (c = new a(l, c)),
        (t.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null),
        (c.updater = ho),
        (t.stateNode = c),
        (c._reactInternals = t),
        (c = t.stateNode),
        (c.props = l),
        (c.state = t.memoizedState),
        (c.refs = {}),
        Lr(t),
        (s = a.contextType),
        (c.context = typeof s == "object" && s !== null ? ht(s) : Il),
        (c.state = t.memoizedState),
        (s = a.getDerivedStateFromProps),
        typeof s == "function" && (fo(t, a, s, l), (c.state = t.memoizedState)),
        typeof a.getDerivedStateFromProps == "function" ||
          typeof c.getSnapshotBeforeUpdate == "function" ||
          (typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function") ||
          ((s = c.state),
          typeof c.componentWillMount == "function" && c.componentWillMount(),
          typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(),
          s !== c.state && ho.enqueueReplaceState(c, c.state, null),
          ri(t, l, c, n),
          ui(),
          (c.state = t.memoizedState)),
        typeof c.componentDidMount == "function" && (t.flags |= 4194308),
        (l = !0));
    } else if (e === null) {
      c = t.stateNode;
      var m = t.memoizedProps,
        v = El(a, m);
      c.props = v;
      var M = c.context,
        C = a.contextType;
      ((s = Il), typeof C == "object" && C !== null && (s = ht(C)));
      var _ = a.getDerivedStateFromProps;
      ((C = typeof _ == "function" || typeof c.getSnapshotBeforeUpdate == "function"),
        (m = t.pendingProps !== m),
        C ||
          (typeof c.UNSAFE_componentWillReceiveProps != "function" &&
            typeof c.componentWillReceiveProps != "function") ||
          ((m || M !== s) && b0(t, c, l, s)),
        (Xa = !1));
      var z = t.memoizedState;
      ((c.state = z),
        ri(t, l, c, n),
        ui(),
        (M = t.memoizedState),
        m || z !== M || Xa
          ? (typeof _ == "function" && (fo(t, a, _, l), (M = t.memoizedState)),
            (v = Xa || g0(t, a, v, l, z, M, s))
              ? (C ||
                  (typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function") ||
                  (typeof c.componentWillMount == "function" && c.componentWillMount(),
                  typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()),
                typeof c.componentDidMount == "function" && (t.flags |= 4194308))
              : (typeof c.componentDidMount == "function" && (t.flags |= 4194308),
                (t.memoizedProps = l),
                (t.memoizedState = M)),
            (c.props = l),
            (c.state = M),
            (c.context = s),
            (l = v))
          : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), (l = !1)));
    } else {
      ((c = t.stateNode),
        Gr(e, t),
        (s = t.memoizedProps),
        (C = El(a, s)),
        (c.props = C),
        (_ = t.pendingProps),
        (z = c.context),
        (M = a.contextType),
        (v = Il),
        typeof M == "object" && M !== null && (v = ht(M)),
        (m = a.getDerivedStateFromProps),
        (M = typeof m == "function" || typeof c.getSnapshotBeforeUpdate == "function") ||
          (typeof c.UNSAFE_componentWillReceiveProps != "function" &&
            typeof c.componentWillReceiveProps != "function") ||
          ((s !== _ || z !== v) && b0(t, c, l, v)),
        (Xa = !1),
        (z = t.memoizedState),
        (c.state = z),
        ri(t, l, c, n),
        ui());
      var E = t.memoizedState;
      s !== _ || z !== E || Xa || (e !== null && e.dependencies !== null && Sc(e.dependencies))
        ? (typeof m == "function" && (fo(t, a, m, l), (E = t.memoizedState)),
          (C = Xa || g0(t, a, C, l, z, E, v) || (e !== null && e.dependencies !== null && Sc(e.dependencies)))
            ? (M ||
                (typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function") ||
                (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(l, E, v),
                typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(l, E, v)),
              typeof c.componentDidUpdate == "function" && (t.flags |= 4),
              typeof c.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024))
            : (typeof c.componentDidUpdate != "function" ||
                (s === e.memoizedProps && z === e.memoizedState) ||
                (t.flags |= 4),
              typeof c.getSnapshotBeforeUpdate != "function" ||
                (s === e.memoizedProps && z === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = l),
              (t.memoizedState = E)),
          (c.props = l),
          (c.state = E),
          (c.context = v),
          (l = C))
        : (typeof c.componentDidUpdate != "function" ||
            (s === e.memoizedProps && z === e.memoizedState) ||
            (t.flags |= 4),
          typeof c.getSnapshotBeforeUpdate != "function" ||
            (s === e.memoizedProps && z === e.memoizedState) ||
            (t.flags |= 1024),
          (l = !1));
    }
    return (
      (c = l),
      Lc(e, t),
      (l = (t.flags & 128) !== 0),
      c || l
        ? ((c = t.stateNode),
          (a = l && typeof a.getDerivedStateFromError != "function" ? null : c.render()),
          (t.flags |= 1),
          e !== null && l ? ((t.child = Nl(t, e.child, null, n)), (t.child = Nl(t, null, a, n))) : pt(e, t, a, n),
          (t.memoizedState = c.state),
          (e = t.child))
        : (e = wa(e, t, n)),
      e
    );
  }
  function O0(e, t, a, l) {
    return (yl(), (t.flags |= 256), pt(e, t, a, l), t.child);
  }
  var bo = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null };
  function xo(e) {
    return { baseLanes: e, cachePool: wd() };
  }
  function vo(e, t, a) {
    return ((e = e !== null ? e.childLanes & ~a : 0), t && (e |= Ut), e);
  }
  function _0(e, t, a) {
    var l = t.pendingProps,
      n = !1,
      c = (t.flags & 128) !== 0,
      s;
    if (
      ((s = c) || (s = e !== null && e.memoizedState === null ? !1 : (Qe.current & 2) !== 0),
      s && ((n = !0), (t.flags &= -129)),
      (s = (t.flags & 32) !== 0),
      (t.flags &= -33),
      e === null)
    ) {
      if (he) {
        if (
          (n ? Za(t) : Ka(),
          (e = _e)
            ? ((e = Lh(e, Zt)),
              (e = e !== null && e.data !== "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: qa !== null ? { id: na, overflow: ia } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (a = dd(e)),
                (a.return = t),
                (t.child = a),
                (dt = t),
                (_e = null)))
            : (e = null),
          e === null)
        )
          throw La(t);
        return (ts(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
      }
      var m = l.children;
      return (
        (l = l.fallback),
        n
          ? (Ka(),
            (n = t.mode),
            (m = Gc({ mode: "hidden", children: m }, n)),
            (l = vl(l, n, a, null)),
            (m.return = t),
            (l.return = t),
            (m.sibling = l),
            (t.child = m),
            (l = t.child),
            (l.memoizedState = xo(a)),
            (l.childLanes = vo(e, s, a)),
            (t.memoizedState = bo),
            hi(null, l))
          : (Za(t), yo(t, m))
      );
    }
    var v = e.memoizedState;
    if (v !== null && ((m = v.dehydrated), m !== null)) {
      if (c)
        t.flags & 256
          ? (Za(t), (t.flags &= -257), (t = wo(e, t, a)))
          : t.memoizedState !== null
            ? (Ka(), (t.child = e.child), (t.flags |= 128), (t = null))
            : (Ka(),
              (m = l.fallback),
              (n = t.mode),
              (l = Gc({ mode: "visible", children: l.children }, n)),
              (m = vl(m, n, a, null)),
              (m.flags |= 2),
              (l.return = t),
              (m.return = t),
              (l.sibling = m),
              (t.child = l),
              Nl(t, e.child, null, a),
              (l = t.child),
              (l.memoizedState = xo(a)),
              (l.childLanes = vo(e, s, a)),
              (t.memoizedState = bo),
              (t = hi(null, l)));
      else if ((Za(t), ts(m))) {
        if (((s = m.nextSibling && m.nextSibling.dataset), s)) var M = s.dgst;
        ((s = M),
          (l = Error(o(419))),
          (l.stack = ""),
          (l.digest = s),
          ti({ value: l, source: null, stack: null }),
          (t = wo(e, t, a)));
      } else if ((Ie || an(e, t, a, !1), (s = (a & e.childLanes) !== 0), Ie || s)) {
        if (((s = Ce), s !== null && ((l = vf(s, a)), l !== 0 && l !== v.retryLane)))
          throw ((v.retryLane = l), xl(e, l), Nt(s, e, l), mo);
        (es(m) || Fc(), (t = wo(e, t, a)));
      } else
        es(m)
          ? ((t.flags |= 192), (t.child = e.child), (t = null))
          : ((e = v.treeContext),
            (_e = $t(m.nextSibling)),
            (dt = t),
            (he = !0),
            (Ya = null),
            (Zt = !1),
            e !== null && md(t, e),
            (t = yo(t, l.children)),
            (t.flags |= 4096));
      return t;
    }
    return n
      ? (Ka(),
        (m = l.fallback),
        (n = t.mode),
        (v = e.child),
        (M = v.sibling),
        (l = ma(v, { mode: "hidden", children: l.children })),
        (l.subtreeFlags = v.subtreeFlags & 65011712),
        M !== null ? (m = ma(M, m)) : ((m = vl(m, n, a, null)), (m.flags |= 2)),
        (m.return = t),
        (l.return = t),
        (l.sibling = m),
        (t.child = l),
        hi(null, l),
        (l = t.child),
        (m = e.child.memoizedState),
        m === null
          ? (m = xo(a))
          : ((n = m.cachePool),
            n !== null ? ((v = We._currentValue), (n = n.parent !== v ? { parent: v, pool: v } : n)) : (n = wd()),
            (m = { baseLanes: m.baseLanes | a, cachePool: n })),
        (l.memoizedState = m),
        (l.childLanes = vo(e, s, a)),
        (t.memoizedState = bo),
        hi(e.child, l))
      : (Za(t),
        (a = e.child),
        (e = a.sibling),
        (a = ma(a, { mode: "visible", children: l.children })),
        (a.return = t),
        (a.sibling = null),
        e !== null && ((s = t.deletions), s === null ? ((t.deletions = [e]), (t.flags |= 16)) : s.push(e)),
        (t.child = a),
        (t.memoizedState = null),
        a);
  }
  function yo(e, t) {
    return ((t = Gc({ mode: "visible", children: t }, e.mode)), (t.return = e), (e.child = t));
  }
  function Gc(e, t) {
    return ((e = Ot(22, e, null, t)), (e.lanes = 0), e);
  }
  function wo(e, t, a) {
    return (Nl(t, e.child, null, a), (e = yo(t, t.pendingProps.children)), (e.flags |= 2), (t.memoizedState = null), e);
  }
  function D0(e, t, a) {
    e.lanes |= t;
    var l = e.alternate;
    (l !== null && (l.lanes |= t), Rr(e.return, t, a));
  }
  function So(e, t, a, l, n, c) {
    var s = e.memoizedState;
    s === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: l,
          tail: a,
          tailMode: n,
          treeForkCount: c,
        })
      : ((s.isBackwards = t),
        (s.rendering = null),
        (s.renderingStartTime = 0),
        (s.last = l),
        (s.tail = a),
        (s.tailMode = n),
        (s.treeForkCount = c));
  }
  function R0(e, t, a) {
    var l = t.pendingProps,
      n = l.revealOrder,
      c = l.tail;
    l = l.children;
    var s = Qe.current,
      m = (s & 2) !== 0;
    if (
      (m ? ((s = (s & 1) | 2), (t.flags |= 128)) : (s &= 1),
      B(Qe, s),
      pt(e, t, l, a),
      (l = he ? ei : 0),
      !m && e !== null && (e.flags & 128) !== 0)
    )
      e: for (e = t.child; e !== null;) {
        if (e.tag === 13) e.memoizedState !== null && D0(e, a, t);
        else if (e.tag === 19) D0(e, a, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    switch (n) {
      case "forwards":
        for (a = t.child, n = null; a !== null;)
          ((e = a.alternate), e !== null && Ac(e) === null && (n = a), (a = a.sibling));
        ((a = n),
          a === null ? ((n = t.child), (t.child = null)) : ((n = a.sibling), (a.sibling = null)),
          So(t, !1, n, a, c, l));
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, n = t.child, t.child = null; n !== null;) {
          if (((e = n.alternate), e !== null && Ac(e) === null)) {
            t.child = n;
            break;
          }
          ((e = n.sibling), (n.sibling = a), (a = n), (n = e));
        }
        So(t, !0, a, null, c, l);
        break;
      case "together":
        So(t, !1, null, null, void 0, l);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function wa(e, t, a) {
    if ((e !== null && (t.dependencies = e.dependencies), (Wa |= t.lanes), (a & t.childLanes) === 0))
      if (e !== null) {
        if ((an(e, t, a, !1), (a & t.childLanes) === 0)) return null;
      } else return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, a = ma(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null;)
        ((e = e.sibling), (a = a.sibling = ma(e, e.pendingProps)), (a.return = t));
      a.sibling = null;
    }
    return t.child;
  }
  function jo(e, t) {
    return (e.lanes & t) !== 0 ? !0 : ((e = e.dependencies), !!(e !== null && Sc(e)));
  }
  function gg(e, t, a) {
    switch (t.tag) {
      case 3:
        (st(t, t.stateNode.containerInfo), Ga(t, We, e.memoizedState.cache), yl());
        break;
      case 27:
      case 5:
        Da(t);
        break;
      case 4:
        st(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ga(t, t.type, t.memoizedProps.value);
        break;
      case 31:
        if (t.memoizedState !== null) return ((t.flags |= 128), Kr(t), null);
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null)
          return l.dehydrated !== null
            ? (Za(t), (t.flags |= 128), null)
            : (a & t.child.childLanes) !== 0
              ? _0(e, t, a)
              : (Za(t), (e = wa(e, t, a)), e !== null ? e.sibling : null);
        Za(t);
        break;
      case 19:
        var n = (e.flags & 128) !== 0;
        if (((l = (a & t.childLanes) !== 0), l || (an(e, t, a, !1), (l = (a & t.childLanes) !== 0)), n)) {
          if (l) return R0(e, t, a);
          t.flags |= 128;
        }
        if (
          ((n = t.memoizedState),
          n !== null && ((n.rendering = null), (n.tail = null), (n.lastEffect = null)),
          B(Qe, Qe.current),
          l)
        )
          break;
        return null;
      case 22:
        return ((t.lanes = 0), k0(e, t, a, t.pendingProps));
      case 24:
        Ga(t, We, e.memoizedState.cache);
    }
    return wa(e, t, a);
  }
  function U0(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps) Ie = !0;
      else {
        if (!jo(e, a) && (t.flags & 128) === 0) return ((Ie = !1), gg(e, t, a));
        Ie = (e.flags & 131072) !== 0;
      }
    else ((Ie = !1), he && (t.flags & 1048576) !== 0 && pd(t, ei, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (((e = Ml(t.elementType)), (t.type = e), typeof e == "function"))
            kr(e)
              ? ((l = El(e, l)), (t.tag = 1), (t = C0(null, t, e, l, a)))
              : ((t.tag = 0), (t = go(null, t, e, l, a)));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === Se) {
                ((t.tag = 11), (t = M0(null, t, e, l, a)));
                break e;
              } else if (n === K) {
                ((t.tag = 14), (t = z0(null, t, e, l, a)));
                break e;
              }
            }
            throw ((t = nt(e) || e), Error(o(306, t, "")));
          }
        }
        return t;
      case 0:
        return go(e, t, t.type, t.pendingProps, a);
      case 1:
        return ((l = t.type), (n = El(l, t.pendingProps)), C0(e, t, l, n, a));
      case 3:
        e: {
          if ((st(t, t.stateNode.containerInfo), e === null)) throw Error(o(387));
          l = t.pendingProps;
          var c = t.memoizedState;
          ((n = c.element), Gr(e, t), ri(t, l, null, a));
          var s = t.memoizedState;
          if (((l = s.cache), Ga(t, We, l), l !== c.cache && Ur(t, [We], a, !0), ui(), (l = s.element), c.isDehydrated))
            if (
              ((c = { element: l, isDehydrated: !1, cache: s.cache }),
              (t.updateQueue.baseState = c),
              (t.memoizedState = c),
              t.flags & 256)
            ) {
              t = O0(e, t, l, a);
              break e;
            } else if (l !== n) {
              ((n = Xt(Error(o(424)), t)), ti(n), (t = O0(e, t, l, a)));
              break e;
            } else
              for (
                e = t.stateNode.containerInfo,
                  e.nodeType === 9 ? (e = e.body) : (e = e.nodeName === "HTML" ? e.ownerDocument.body : e),
                  _e = $t(e.firstChild),
                  dt = t,
                  he = !0,
                  Ya = null,
                  Zt = !0,
                  a = kd(t, null, l, a),
                  t.child = a;
                a;
              )
                ((a.flags = (a.flags & -3) | 4096), (a = a.sibling));
          else {
            if ((yl(), l === n)) {
              t = wa(e, t, a);
              break e;
            }
            pt(e, t, l, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return (
          Lc(e, t),
          e === null
            ? (a = Kh(t.type, null, t.pendingProps, null))
              ? (t.memoizedState = a)
              : he ||
                ((a = t.type),
                (e = t.pendingProps),
                (l = nu(ie.current).createElement(a)),
                (l[ft] = t),
                (l[yt] = e),
                mt(l, a, e),
                it(l),
                (t.stateNode = l))
            : (t.memoizedState = Kh(t.type, e.memoizedProps, t.pendingProps, e.memoizedState)),
          null
        );
      case 27:
        return (
          Da(t),
          e === null &&
            he &&
            ((l = t.stateNode = Vh(t.type, t.pendingProps, ie.current)),
            (dt = t),
            (Zt = !0),
            (n = _e),
            tl(t.type) ? ((as = n), (_e = $t(l.firstChild))) : (_e = n)),
          pt(e, t, t.pendingProps.children, a),
          Lc(e, t),
          e === null && (t.flags |= 4194304),
          t.child
        );
      case 5:
        return (
          e === null &&
            he &&
            ((n = l = _e) &&
              ((l = Zg(l, t.type, t.pendingProps, Zt)),
              l !== null ? ((t.stateNode = l), (dt = t), (_e = $t(l.firstChild)), (Zt = !1), (n = !0)) : (n = !1)),
            n || La(t)),
          Da(t),
          (n = t.type),
          (c = t.pendingProps),
          (s = e !== null ? e.memoizedProps : null),
          (l = c.children),
          Fo(n, c) ? (l = null) : s !== null && Fo(n, s) && (t.flags |= 32),
          t.memoizedState !== null && ((n = Jr(e, t, ug, null, null, a)), (Ei._currentValue = n)),
          Lc(e, t),
          pt(e, t, l, a),
          t.child
        );
      case 6:
        return (
          e === null &&
            he &&
            ((e = a = _e) &&
              ((a = Kg(a, t.pendingProps, Zt)),
              a !== null ? ((t.stateNode = a), (dt = t), (_e = null), (e = !0)) : (e = !1)),
            e || La(t)),
          null
        );
      case 13:
        return _0(e, t, a);
      case 4:
        return (
          st(t, t.stateNode.containerInfo),
          (l = t.pendingProps),
          e === null ? (t.child = Nl(t, null, l, a)) : pt(e, t, l, a),
          t.child
        );
      case 11:
        return M0(e, t, t.type, t.pendingProps, a);
      case 7:
        return (pt(e, t, t.pendingProps, a), t.child);
      case 8:
        return (pt(e, t, t.pendingProps.children, a), t.child);
      case 12:
        return (pt(e, t, t.pendingProps.children, a), t.child);
      case 10:
        return ((l = t.pendingProps), Ga(t, t.type, l.value), pt(e, t, l.children, a), t.child);
      case 9:
        return (
          (n = t.type._context),
          (l = t.pendingProps.children),
          Sl(t),
          (n = ht(n)),
          (l = l(n)),
          (t.flags |= 1),
          pt(e, t, l, a),
          t.child
        );
      case 14:
        return z0(e, t, t.type, t.pendingProps, a);
      case 15:
        return N0(e, t, t.type, t.pendingProps, a);
      case 19:
        return R0(e, t, a);
      case 31:
        return mg(e, t, a);
      case 22:
        return k0(e, t, a, t.pendingProps);
      case 24:
        return (
          Sl(t),
          (l = ht(We)),
          e === null
            ? ((n = qr()),
              n === null &&
                ((n = Ce),
                (c = Hr()),
                (n.pooledCache = c),
                c.refCount++,
                c !== null && (n.pooledCacheLanes |= a),
                (n = c)),
              (t.memoizedState = { parent: l, cache: n }),
              Lr(t),
              Ga(t, We, n))
            : ((e.lanes & a) !== 0 && (Gr(e, t), ri(t, null, null, a), ui()),
              (n = e.memoizedState),
              (c = t.memoizedState),
              n.parent !== l
                ? ((n = { parent: l, cache: l }),
                  (t.memoizedState = n),
                  t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n),
                  Ga(t, We, l))
                : ((l = c.cache), Ga(t, We, l), l !== n.cache && Ur(t, [We], a, !0))),
          pt(e, t, t.pendingProps.children, a),
          t.child
        );
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function Sa(e) {
    e.flags |= 4;
  }
  function Mo(e, t, a, l, n) {
    if (((t = (e.mode & 32) !== 0) && (t = !1), t)) {
      if (((e.flags |= 16777216), (n & 335544128) === n))
        if (e.stateNode.complete) e.flags |= 8192;
        else if (oh()) e.flags |= 8192;
        else throw ((zl = Nc), Yr);
    } else e.flags &= -16777217;
  }
  function H0(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0) e.flags &= -16777217;
    else if (((e.flags |= 16777216), !Ih(t)))
      if (oh()) e.flags |= 8192;
      else throw ((zl = Nc), Yr);
  }
  function Xc(e, t) {
    (t !== null && (e.flags |= 4),
      e.flags & 16384 && ((t = e.tag !== 22 ? gf() : 536870912), (e.lanes |= t), (mn |= t)));
  }
  function pi(e, t) {
    if (!he)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var a = null; t !== null;) (t.alternate !== null && (a = t), (t = t.sibling));
          a === null ? (e.tail = null) : (a.sibling = null);
          break;
        case "collapsed":
          a = e.tail;
          for (var l = null; a !== null;) (a.alternate !== null && (l = a), (a = a.sibling));
          l === null ? (t || e.tail === null ? (e.tail = null) : (e.tail.sibling = null)) : (l.sibling = null);
      }
  }
  function De(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      a = 0,
      l = 0;
    if (t)
      for (var n = e.child; n !== null;)
        ((a |= n.lanes | n.childLanes),
          (l |= n.subtreeFlags & 65011712),
          (l |= n.flags & 65011712),
          (n.return = e),
          (n = n.sibling));
    else
      for (n = e.child; n !== null;)
        ((a |= n.lanes | n.childLanes), (l |= n.subtreeFlags), (l |= n.flags), (n.return = e), (n = n.sibling));
    return ((e.subtreeFlags |= l), (e.childLanes = a), t);
  }
  function bg(e, t, a) {
    var l = t.pendingProps;
    switch ((Cr(t), t.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (De(t), null);
      case 1:
        return (De(t), null);
      case 3:
        return (
          (a = t.stateNode),
          (l = null),
          e !== null && (l = e.memoizedState.cache),
          t.memoizedState.cache !== l && (t.flags |= 2048),
          xa(We),
          Ue(),
          a.pendingContext && ((a.context = a.pendingContext), (a.pendingContext = null)),
          (e === null || e.child === null) &&
            (tn(t)
              ? Sa(t)
              : e === null || (e.memoizedState.isDehydrated && (t.flags & 256) === 0) || ((t.flags |= 1024), _r())),
          De(t),
          null
        );
      case 26:
        var n = t.type,
          c = t.memoizedState;
        return (
          e === null
            ? (Sa(t), c !== null ? (De(t), H0(t, c)) : (De(t), Mo(t, n, null, l, a)))
            : c
              ? c !== e.memoizedState
                ? (Sa(t), De(t), H0(t, c))
                : (De(t), (t.flags &= -16777217))
              : ((e = e.memoizedProps), e !== l && Sa(t), De(t), Mo(t, n, e, l, a)),
          null
        );
      case 27:
        if ((dl(t), (a = ie.current), (n = t.type), e !== null && t.stateNode != null)) e.memoizedProps !== l && Sa(t);
        else {
          if (!l) {
            if (t.stateNode === null) throw Error(o(166));
            return (De(t), null);
          }
          ((e = V.current), tn(t) ? gd(t) : ((e = Vh(n, l, a)), (t.stateNode = e), Sa(t)));
        }
        return (De(t), null);
      case 5:
        if ((dl(t), (n = t.type), e !== null && t.stateNode != null)) e.memoizedProps !== l && Sa(t);
        else {
          if (!l) {
            if (t.stateNode === null) throw Error(o(166));
            return (De(t), null);
          }
          if (((c = V.current), tn(t))) gd(t);
          else {
            var s = nu(ie.current);
            switch (c) {
              case 1:
                c = s.createElementNS("http://www.w3.org/2000/svg", n);
                break;
              case 2:
                c = s.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                break;
              default:
                switch (n) {
                  case "svg":
                    c = s.createElementNS("http://www.w3.org/2000/svg", n);
                    break;
                  case "math":
                    c = s.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                    break;
                  case "script":
                    ((c = s.createElement("div")),
                      (c.innerHTML = "<script><\/script>"),
                      (c = c.removeChild(c.firstChild)));
                    break;
                  case "select":
                    ((c =
                      typeof l.is == "string" ? s.createElement("select", { is: l.is }) : s.createElement("select")),
                      l.multiple ? (c.multiple = !0) : l.size && (c.size = l.size));
                    break;
                  default:
                    c = typeof l.is == "string" ? s.createElement(n, { is: l.is }) : s.createElement(n);
                }
            }
            ((c[ft] = t), (c[yt] = l));
            e: for (s = t.child; s !== null;) {
              if (s.tag === 5 || s.tag === 6) c.appendChild(s.stateNode);
              else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                ((s.child.return = s), (s = s.child));
                continue;
              }
              if (s === t) break e;
              for (; s.sibling === null;) {
                if (s.return === null || s.return === t) break e;
                s = s.return;
              }
              ((s.sibling.return = s.return), (s = s.sibling));
            }
            t.stateNode = c;
            e: switch ((mt(c, n, l), n)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!l.autoFocus;
                break e;
              case "img":
                l = !0;
                break e;
              default:
                l = !1;
            }
            l && Sa(t);
          }
        }
        return (De(t), Mo(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, a), null);
      case 6:
        if (e && t.stateNode != null) e.memoizedProps !== l && Sa(t);
        else {
          if (typeof l != "string" && t.stateNode === null) throw Error(o(166));
          if (((e = ie.current), tn(t))) {
            if (((e = t.stateNode), (a = t.memoizedProps), (l = null), (n = dt), n !== null))
              switch (n.tag) {
                case 27:
                case 5:
                  l = n.memoizedProps;
              }
            ((e[ft] = t),
              (e = !!(e.nodeValue === a || (l !== null && l.suppressHydrationWarning === !0) || _h(e.nodeValue, a))),
              e || La(t, !0));
          } else ((e = nu(e).createTextNode(l)), (e[ft] = t), (t.stateNode = e));
        }
        return (De(t), null);
      case 31:
        if (((a = t.memoizedState), e === null || e.memoizedState !== null)) {
          if (((l = tn(t)), a !== null)) {
            if (e === null) {
              if (!l) throw Error(o(318));
              if (((e = t.memoizedState), (e = e !== null ? e.dehydrated : null), !e)) throw Error(o(557));
              e[ft] = t;
            } else (yl(), (t.flags & 128) === 0 && (t.memoizedState = null), (t.flags |= 4));
            (De(t), (e = !1));
          } else
            ((a = _r()), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), (e = !0));
          if (!e) return t.flags & 256 ? (Dt(t), t) : (Dt(t), null);
          if ((t.flags & 128) !== 0) throw Error(o(558));
        }
        return (De(t), null);
      case 13:
        if (((l = t.memoizedState), e === null || (e.memoizedState !== null && e.memoizedState.dehydrated !== null))) {
          if (((n = tn(t)), l !== null && l.dehydrated !== null)) {
            if (e === null) {
              if (!n) throw Error(o(318));
              if (((n = t.memoizedState), (n = n !== null ? n.dehydrated : null), !n)) throw Error(o(317));
              n[ft] = t;
            } else (yl(), (t.flags & 128) === 0 && (t.memoizedState = null), (t.flags |= 4));
            (De(t), (n = !1));
          } else
            ((n = _r()), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), (n = !0));
          if (!n) return t.flags & 256 ? (Dt(t), t) : (Dt(t), null);
        }
        return (
          Dt(t),
          (t.flags & 128) !== 0
            ? ((t.lanes = a), t)
            : ((a = l !== null),
              (e = e !== null && e.memoizedState !== null),
              a &&
                ((l = t.child),
                (n = null),
                l.alternate !== null &&
                  l.alternate.memoizedState !== null &&
                  l.alternate.memoizedState.cachePool !== null &&
                  (n = l.alternate.memoizedState.cachePool.pool),
                (c = null),
                l.memoizedState !== null && l.memoizedState.cachePool !== null && (c = l.memoizedState.cachePool.pool),
                c !== n && (l.flags |= 2048)),
              a !== e && a && (t.child.flags |= 8192),
              Xc(t, t.updateQueue),
              De(t),
              null)
        );
      case 4:
        return (Ue(), e === null && Zo(t.stateNode.containerInfo), De(t), null);
      case 10:
        return (xa(t.type), De(t), null);
      case 19:
        if ((D(Qe), (l = t.memoizedState), l === null)) return (De(t), null);
        if (((n = (t.flags & 128) !== 0), (c = l.rendering), c === null))
          if (n) pi(l, !1);
          else {
            if (Le !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null;) {
                if (((c = Ac(e)), c !== null)) {
                  for (
                    t.flags |= 128,
                      pi(l, !1),
                      e = c.updateQueue,
                      t.updateQueue = e,
                      Xc(t, e),
                      t.subtreeFlags = 0,
                      e = a,
                      a = t.child;
                    a !== null;
                  )
                    (fd(a, e), (a = a.sibling));
                  return (B(Qe, (Qe.current & 1) | 2), he && ga(t, l.treeForkCount), t.child);
                }
                e = e.sibling;
              }
            l.tail !== null && gt() > $c && ((t.flags |= 128), (n = !0), pi(l, !1), (t.lanes = 4194304));
          }
        else {
          if (!n)
            if (((e = Ac(c)), e !== null)) {
              if (
                ((t.flags |= 128),
                (n = !0),
                (e = e.updateQueue),
                (t.updateQueue = e),
                Xc(t, e),
                pi(l, !0),
                l.tail === null && l.tailMode === "hidden" && !c.alternate && !he)
              )
                return (De(t), null);
            } else
              2 * gt() - l.renderingStartTime > $c &&
                a !== 536870912 &&
                ((t.flags |= 128), (n = !0), pi(l, !1), (t.lanes = 4194304));
          l.isBackwards
            ? ((c.sibling = t.child), (t.child = c))
            : ((e = l.last), e !== null ? (e.sibling = c) : (t.child = c), (l.last = c));
        }
        return l.tail !== null
          ? ((e = l.tail),
            (l.rendering = e),
            (l.tail = e.sibling),
            (l.renderingStartTime = gt()),
            (e.sibling = null),
            (a = Qe.current),
            B(Qe, n ? (a & 1) | 2 : a & 1),
            he && ga(t, l.treeForkCount),
            e)
          : (De(t), null);
      case 22:
      case 23:
        return (
          Dt(t),
          Zr(),
          (l = t.memoizedState !== null),
          e !== null ? (e.memoizedState !== null) !== l && (t.flags |= 8192) : l && (t.flags |= 8192),
          l
            ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (De(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : De(t),
          (a = t.updateQueue),
          a !== null && Xc(t, a.retryQueue),
          (a = null),
          e !== null &&
            e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (a = e.memoizedState.cachePool.pool),
          (l = null),
          t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool),
          l !== a && (t.flags |= 2048),
          e !== null && D(jl),
          null
        );
      case 24:
        return (
          (a = null),
          e !== null && (a = e.memoizedState.cache),
          t.memoizedState.cache !== a && (t.flags |= 2048),
          xa(We),
          De(t),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function xg(e, t) {
    switch ((Cr(t), t.tag)) {
      case 1:
        return ((e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null);
      case 3:
        return (
          xa(We),
          Ue(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 26:
      case 27:
      case 5:
        return (dl(t), null);
      case 31:
        if (t.memoizedState !== null) {
          if ((Dt(t), t.alternate === null)) throw Error(o(340));
          yl();
        }
        return ((e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null);
      case 13:
        if ((Dt(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)) {
          if (t.alternate === null) throw Error(o(340));
          yl();
        }
        return ((e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null);
      case 19:
        return (D(Qe), null);
      case 4:
        return (Ue(), null);
      case 10:
        return (xa(t.type), null);
      case 22:
      case 23:
        return (
          Dt(t),
          Zr(),
          e !== null && D(jl),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 24:
        return (xa(We), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function B0(e, t) {
    switch ((Cr(t), t.tag)) {
      case 3:
        (xa(We), Ue());
        break;
      case 26:
      case 27:
      case 5:
        dl(t);
        break;
      case 4:
        Ue();
        break;
      case 31:
        t.memoizedState !== null && Dt(t);
        break;
      case 13:
        Dt(t);
        break;
      case 19:
        D(Qe);
        break;
      case 10:
        xa(t.type);
        break;
      case 22:
      case 23:
        (Dt(t), Zr(), e !== null && D(jl));
        break;
      case 24:
        xa(We);
    }
  }
  function mi(e, t) {
    try {
      var a = t.updateQueue,
        l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var n = l.next;
        a = n;
        do {
          if ((a.tag & e) === e) {
            l = void 0;
            var c = a.create,
              s = a.inst;
            ((l = c()), (s.destroy = l));
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (m) {
      Ne(t, t.return, m);
    }
  }
  function $a(e, t, a) {
    try {
      var l = t.updateQueue,
        n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var c = n.next;
        l = c;
        do {
          if ((l.tag & e) === e) {
            var s = l.inst,
              m = s.destroy;
            if (m !== void 0) {
              ((s.destroy = void 0), (n = t));
              var v = a,
                M = m;
              try {
                M();
              } catch (C) {
                Ne(n, v, C);
              }
            }
          }
          l = l.next;
        } while (l !== c);
      }
    } catch (C) {
      Ne(t, t.return, C);
    }
  }
  function q0(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        Td(t, a);
      } catch (l) {
        Ne(e, e.return, l);
      }
    }
  }
  function Y0(e, t, a) {
    ((a.props = El(e.type, e.memoizedProps)), (a.state = e.memoizedState));
    try {
      a.componentWillUnmount();
    } catch (l) {
      Ne(e, t, l);
    }
  }
  function gi(e, t) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var l = e.stateNode;
            break;
          case 30:
            l = e.stateNode;
            break;
          default:
            l = e.stateNode;
        }
        typeof a == "function" ? (e.refCleanup = a(l)) : (a.current = l);
      }
    } catch (n) {
      Ne(e, t, n);
    }
  }
  function ca(e, t) {
    var a = e.ref,
      l = e.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (n) {
          Ne(e, t, n);
        } finally {
          ((e.refCleanup = null), (e = e.alternate), e != null && (e.refCleanup = null));
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (n) {
          Ne(e, t, n);
        }
      else a.current = null;
  }
  function L0(e) {
    var t = e.type,
      a = e.memoizedProps,
      l = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && l.focus();
          break e;
        case "img":
          a.src ? (l.src = a.src) : a.srcSet && (l.srcset = a.srcSet);
      }
    } catch (n) {
      Ne(e, e.return, n);
    }
  }
  function zo(e, t, a) {
    try {
      var l = e.stateNode;
      (Yg(l, e.type, a, t), (l[yt] = t));
    } catch (n) {
      Ne(e, e.return, n);
    }
  }
  function G0(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || (e.tag === 27 && tl(e.type)) || e.tag === 4;
  }
  function No(e) {
    e: for (;;) {
      for (; e.sibling === null;) {
        if (e.return === null || G0(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
        if ((e.tag === 27 && tl(e.type)) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function ko(e, t, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      ((e = e.stateNode),
        t
          ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(e, t)
          : ((t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a),
            t.appendChild(e),
            (a = a._reactRootContainer),
            a != null || t.onclick !== null || (t.onclick = ha)));
    else if (l !== 4 && (l === 27 && tl(e.type) && ((a = e.stateNode), (t = null)), (e = e.child), e !== null))
      for (ko(e, t, a), e = e.sibling; e !== null;) (ko(e, t, a), (e = e.sibling));
  }
  function Vc(e, t, a) {
    var l = e.tag;
    if (l === 5 || l === 6) ((e = e.stateNode), t ? a.insertBefore(e, t) : a.appendChild(e));
    else if (l !== 4 && (l === 27 && tl(e.type) && (a = e.stateNode), (e = e.child), e !== null))
      for (Vc(e, t, a), e = e.sibling; e !== null;) (Vc(e, t, a), (e = e.sibling));
  }
  function X0(e) {
    var t = e.stateNode,
      a = e.memoizedProps;
    try {
      for (var l = e.type, n = t.attributes; n.length;) t.removeAttributeNode(n[0]);
      (mt(t, l, a), (t[ft] = e), (t[yt] = a));
    } catch (c) {
      Ne(e, e.return, c);
    }
  }
  var ja = !1,
    Pe = !1,
    Eo = !1,
    V0 = typeof WeakSet == "function" ? WeakSet : Set,
    ct = null;
  function vg(e, t) {
    if (((e = e.containerInfo), (Jo = fu), (e = ad(e)), yr(e))) {
      if ("selectionStart" in e) var a = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          a = ((a = e.ownerDocument) && a.defaultView) || window;
          var l = a.getSelection && a.getSelection();
          if (l && l.rangeCount !== 0) {
            a = l.anchorNode;
            var n = l.anchorOffset,
              c = l.focusNode;
            l = l.focusOffset;
            try {
              (a.nodeType, c.nodeType);
            } catch {
              a = null;
              break e;
            }
            var s = 0,
              m = -1,
              v = -1,
              M = 0,
              C = 0,
              _ = e,
              z = null;
            t: for (;;) {
              for (
                var E;
                _ !== a || (n !== 0 && _.nodeType !== 3) || (m = s + n),
                  _ !== c || (l !== 0 && _.nodeType !== 3) || (v = s + l),
                  _.nodeType === 3 && (s += _.nodeValue.length),
                  (E = _.firstChild) !== null;
              )
                ((z = _), (_ = E));
              for (;;) {
                if (_ === e) break t;
                if ((z === a && ++M === n && (m = s), z === c && ++C === l && (v = s), (E = _.nextSibling) !== null))
                  break;
                ((_ = z), (z = _.parentNode));
              }
              _ = E;
            }
            a = m === -1 || v === -1 ? null : { start: m, end: v };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Wo = { focusedElem: e, selectionRange: a }, fu = !1, ct = t; ct !== null;)
      if (((t = ct), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null)) ((e.return = t), (ct = e));
      else
        for (; ct !== null;) {
          switch (((t = ct), (c = t.alternate), (e = t.flags), t.tag)) {
            case 0:
              if ((e & 4) !== 0 && ((e = t.updateQueue), (e = e !== null ? e.events : null), e !== null))
                for (a = 0; a < e.length; a++) ((n = e[a]), (n.ref.impl = n.nextImpl));
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && c !== null) {
                ((e = void 0), (a = t), (n = c.memoizedProps), (c = c.memoizedState), (l = a.stateNode));
                try {
                  var Q = El(a.type, n);
                  ((e = l.getSnapshotBeforeUpdate(Q, c)), (l.__reactInternalSnapshotBeforeUpdate = e));
                } catch (I) {
                  Ne(a, a.return, I);
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (((e = t.stateNode.containerInfo), (a = e.nodeType), a === 9)) Po(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Po(e);
                      break;
                    default:
                      e.textContent = "";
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
            default:
              if ((e & 1024) !== 0) throw Error(o(163));
          }
          if (((e = t.sibling), e !== null)) {
            ((e.return = t.return), (ct = e));
            break;
          }
          ct = t.return;
        }
  }
  function Q0(e, t, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        (za(e, a), l & 4 && mi(5, a));
        break;
      case 1:
        if ((za(e, a), l & 4))
          if (((e = a.stateNode), t === null))
            try {
              e.componentDidMount();
            } catch (s) {
              Ne(a, a.return, s);
            }
          else {
            var n = El(a.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              e.componentDidUpdate(n, t, e.__reactInternalSnapshotBeforeUpdate);
            } catch (s) {
              Ne(a, a.return, s);
            }
          }
        (l & 64 && q0(a), l & 512 && gi(a, a.return));
        break;
      case 3:
        if ((za(e, a), l & 64 && ((e = a.updateQueue), e !== null))) {
          if (((t = null), a.child !== null))
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            Td(e, t);
          } catch (s) {
            Ne(a, a.return, s);
          }
        }
        break;
      case 27:
        t === null && l & 4 && X0(a);
      case 26:
      case 5:
        (za(e, a), t === null && l & 4 && L0(a), l & 512 && gi(a, a.return));
        break;
      case 12:
        za(e, a);
        break;
      case 31:
        (za(e, a), l & 4 && $0(e, a));
        break;
      case 13:
        (za(e, a),
          l & 4 && J0(e, a),
          l & 64 &&
            ((e = a.memoizedState),
            e !== null && ((e = e.dehydrated), e !== null && ((a = Eg.bind(null, a)), $g(e, a)))));
        break;
      case 22:
        if (((l = a.memoizedState !== null || ja), !l)) {
          ((t = (t !== null && t.memoizedState !== null) || Pe), (n = ja));
          var c = Pe;
          ((ja = l), (Pe = t) && !c ? Na(e, a, (a.subtreeFlags & 8772) !== 0) : za(e, a), (ja = n), (Pe = c));
        }
        break;
      case 30:
        break;
      default:
        za(e, a);
    }
  }
  function Z0(e) {
    var t = e.alternate;
    (t !== null && ((e.alternate = null), Z0(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 && ((t = e.stateNode), t !== null && lr(t)),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  var He = null,
    St = !1;
  function Ma(e, t, a) {
    for (a = a.child; a !== null;) (K0(e, t, a), (a = a.sibling));
  }
  function K0(e, t, a) {
    if (Tt && typeof Tt.onCommitFiberUnmount == "function")
      try {
        Tt.onCommitFiberUnmount(Yn, a);
      } catch {}
    switch (a.tag) {
      case 26:
        (Pe || ca(a, t),
          Ma(e, t, a),
          a.memoizedState ? a.memoizedState.count-- : a.stateNode && ((a = a.stateNode), a.parentNode.removeChild(a)));
        break;
      case 27:
        Pe || ca(a, t);
        var l = He,
          n = St;
        (tl(a.type) && ((He = a.stateNode), (St = !1)), Ma(e, t, a), zi(a.stateNode), (He = l), (St = n));
        break;
      case 5:
        Pe || ca(a, t);
      case 6:
        if (((l = He), (n = St), (He = null), Ma(e, t, a), (He = l), (St = n), He !== null))
          if (St)
            try {
              (He.nodeType === 9 ? He.body : He.nodeName === "HTML" ? He.ownerDocument.body : He).removeChild(
                a.stateNode,
              );
            } catch (c) {
              Ne(a, t, c);
            }
          else
            try {
              He.removeChild(a.stateNode);
            } catch (c) {
              Ne(a, t, c);
            }
        break;
      case 18:
        He !== null &&
          (St
            ? ((e = He),
              qh(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, a.stateNode),
              jn(e))
            : qh(He, a.stateNode));
        break;
      case 4:
        ((l = He), (n = St), (He = a.stateNode.containerInfo), (St = !0), Ma(e, t, a), (He = l), (St = n));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ($a(2, a, t), Pe || $a(4, a, t), Ma(e, t, a));
        break;
      case 1:
        (Pe || (ca(a, t), (l = a.stateNode), typeof l.componentWillUnmount == "function" && Y0(a, t, l)), Ma(e, t, a));
        break;
      case 21:
        Ma(e, t, a);
        break;
      case 22:
        ((Pe = (l = Pe) || a.memoizedState !== null), Ma(e, t, a), (Pe = l));
        break;
      default:
        Ma(e, t, a);
    }
  }
  function $0(e, t) {
    if (t.memoizedState === null && ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))) {
      e = e.dehydrated;
      try {
        jn(e);
      } catch (a) {
        Ne(t, t.return, a);
      }
    }
  }
  function J0(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
    )
      try {
        jn(e);
      } catch (a) {
        Ne(t, t.return, a);
      }
  }
  function yg(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return (t === null && (t = e.stateNode = new V0()), t);
      case 22:
        return ((e = e.stateNode), (t = e._retryCache), t === null && (t = e._retryCache = new V0()), t);
      default:
        throw Error(o(435, e.tag));
    }
  }
  function Qc(e, t) {
    var a = yg(e);
    t.forEach(function (l) {
      if (!a.has(l)) {
        a.add(l);
        var n = Tg.bind(null, e, l);
        l.then(n, n);
      }
    });
  }
  function jt(e, t) {
    var a = t.deletions;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var n = a[l],
          c = e,
          s = t,
          m = s;
        e: for (; m !== null;) {
          switch (m.tag) {
            case 27:
              if (tl(m.type)) {
                ((He = m.stateNode), (St = !1));
                break e;
              }
              break;
            case 5:
              ((He = m.stateNode), (St = !1));
              break e;
            case 3:
            case 4:
              ((He = m.stateNode.containerInfo), (St = !0));
              break e;
          }
          m = m.return;
        }
        if (He === null) throw Error(o(160));
        (K0(c, s, n), (He = null), (St = !1), (c = n.alternate), c !== null && (c.return = null), (n.return = null));
      }
    if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) (W0(t, e), (t = t.sibling));
  }
  var ea = null;
  function W0(e, t) {
    var a = e.alternate,
      l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        (jt(t, e), Mt(e), l & 4 && ($a(3, e, e.return), mi(3, e), $a(5, e, e.return)));
        break;
      case 1:
        (jt(t, e),
          Mt(e),
          l & 512 && (Pe || a === null || ca(a, a.return)),
          l & 64 &&
            ja &&
            ((e = e.updateQueue),
            e !== null &&
              ((l = e.callbacks),
              l !== null &&
                ((a = e.shared.hiddenCallbacks), (e.shared.hiddenCallbacks = a === null ? l : a.concat(l))))));
        break;
      case 26:
        var n = ea;
        if ((jt(t, e), Mt(e), l & 512 && (Pe || a === null || ca(a, a.return)), l & 4)) {
          var c = a !== null ? a.memoizedState : null;
          if (((l = e.memoizedState), a === null))
            if (l === null)
              if (e.stateNode === null) {
                e: {
                  ((l = e.type), (a = e.memoizedProps), (n = n.ownerDocument || n));
                  t: switch (l) {
                    case "title":
                      ((c = n.getElementsByTagName("title")[0]),
                        (!c ||
                          c[Xn] ||
                          c[ft] ||
                          c.namespaceURI === "http://www.w3.org/2000/svg" ||
                          c.hasAttribute("itemprop")) &&
                          ((c = n.createElement(l)), n.head.insertBefore(c, n.querySelector("head > title"))),
                        mt(c, l, a),
                        (c[ft] = e),
                        it(c),
                        (l = c));
                      break e;
                    case "link":
                      var s = Wh("link", "href", n).get(l + (a.href || ""));
                      if (s) {
                        for (var m = 0; m < s.length; m++)
                          if (
                            ((c = s[m]),
                            c.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) &&
                              c.getAttribute("rel") === (a.rel == null ? null : a.rel) &&
                              c.getAttribute("title") === (a.title == null ? null : a.title) &&
                              c.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin))
                          ) {
                            s.splice(m, 1);
                            break t;
                          }
                      }
                      ((c = n.createElement(l)), mt(c, l, a), n.head.appendChild(c));
                      break;
                    case "meta":
                      if ((s = Wh("meta", "content", n).get(l + (a.content || "")))) {
                        for (m = 0; m < s.length; m++)
                          if (
                            ((c = s[m]),
                            c.getAttribute("content") === (a.content == null ? null : "" + a.content) &&
                              c.getAttribute("name") === (a.name == null ? null : a.name) &&
                              c.getAttribute("property") === (a.property == null ? null : a.property) &&
                              c.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) &&
                              c.getAttribute("charset") === (a.charSet == null ? null : a.charSet))
                          ) {
                            s.splice(m, 1);
                            break t;
                          }
                      }
                      ((c = n.createElement(l)), mt(c, l, a), n.head.appendChild(c));
                      break;
                    default:
                      throw Error(o(468, l));
                  }
                  ((c[ft] = e), it(c), (l = c));
                }
                e.stateNode = l;
              } else Fh(n, e.type, e.stateNode);
            else e.stateNode = Jh(n, l, e.memoizedProps);
          else
            c !== l
              ? (c === null ? a.stateNode !== null && ((a = a.stateNode), a.parentNode.removeChild(a)) : c.count--,
                l === null ? Fh(n, e.type, e.stateNode) : Jh(n, l, e.memoizedProps))
              : l === null && e.stateNode !== null && zo(e, e.memoizedProps, a.memoizedProps);
        }
        break;
      case 27:
        (jt(t, e),
          Mt(e),
          l & 512 && (Pe || a === null || ca(a, a.return)),
          a !== null && l & 4 && zo(e, e.memoizedProps, a.memoizedProps));
        break;
      case 5:
        if ((jt(t, e), Mt(e), l & 512 && (Pe || a === null || ca(a, a.return)), e.flags & 32)) {
          n = e.stateNode;
          try {
            Ql(n, "");
          } catch (Q) {
            Ne(e, e.return, Q);
          }
        }
        (l & 4 && e.stateNode != null && ((n = e.memoizedProps), zo(e, n, a !== null ? a.memoizedProps : n)),
          l & 1024 && (Eo = !0));
        break;
      case 6:
        if ((jt(t, e), Mt(e), l & 4)) {
          if (e.stateNode === null) throw Error(o(162));
          ((l = e.memoizedProps), (a = e.stateNode));
          try {
            a.nodeValue = l;
          } catch (Q) {
            Ne(e, e.return, Q);
          }
        }
        break;
      case 3:
        if (
          ((uu = null),
          (n = ea),
          (ea = iu(t.containerInfo)),
          jt(t, e),
          (ea = n),
          Mt(e),
          l & 4 && a !== null && a.memoizedState.isDehydrated)
        )
          try {
            jn(t.containerInfo);
          } catch (Q) {
            Ne(e, e.return, Q);
          }
        Eo && ((Eo = !1), F0(e));
        break;
      case 4:
        ((l = ea), (ea = iu(e.stateNode.containerInfo)), jt(t, e), Mt(e), (ea = l));
        break;
      case 12:
        (jt(t, e), Mt(e));
        break;
      case 31:
        (jt(t, e), Mt(e), l & 4 && ((l = e.updateQueue), l !== null && ((e.updateQueue = null), Qc(e, l))));
        break;
      case 13:
        (jt(t, e),
          Mt(e),
          e.child.flags & 8192 && (e.memoizedState !== null) != (a !== null && a.memoizedState !== null) && (Kc = gt()),
          l & 4 && ((l = e.updateQueue), l !== null && ((e.updateQueue = null), Qc(e, l))));
        break;
      case 22:
        n = e.memoizedState !== null;
        var v = a !== null && a.memoizedState !== null,
          M = ja,
          C = Pe;
        if (((ja = M || n), (Pe = C || v), jt(t, e), (Pe = C), (ja = M), Mt(e), l & 8192))
          e: for (
            t = e.stateNode,
              t._visibility = n ? t._visibility & -2 : t._visibility | 1,
              n && (a === null || v || ja || Pe || Tl(e)),
              a = null,
              t = e;
            ;
          ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                v = a = t;
                try {
                  if (((c = v.stateNode), n))
                    ((s = c.style),
                      typeof s.setProperty == "function"
                        ? s.setProperty("display", "none", "important")
                        : (s.display = "none"));
                  else {
                    m = v.stateNode;
                    var _ = v.memoizedProps.style,
                      z = _ != null && _.hasOwnProperty("display") ? _.display : null;
                    m.style.display = z == null || typeof z == "boolean" ? "" : ("" + z).trim();
                  }
                } catch (Q) {
                  Ne(v, v.return, Q);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                v = t;
                try {
                  v.stateNode.nodeValue = n ? "" : v.memoizedProps;
                } catch (Q) {
                  Ne(v, v.return, Q);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                v = t;
                try {
                  var E = v.stateNode;
                  n ? Yh(E, !0) : Yh(v.stateNode, !1);
                } catch (Q) {
                  Ne(v, v.return, Q);
                }
              }
            } else if (((t.tag !== 22 && t.tag !== 23) || t.memoizedState === null || t === e) && t.child !== null) {
              ((t.child.return = t), (t = t.child));
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null;) {
              if (t.return === null || t.return === e) break e;
              (a === t && (a = null), (t = t.return));
            }
            (a === t && (a = null), (t.sibling.return = t.return), (t = t.sibling));
          }
        l & 4 &&
          ((l = e.updateQueue), l !== null && ((a = l.retryQueue), a !== null && ((l.retryQueue = null), Qc(e, a))));
        break;
      case 19:
        (jt(t, e), Mt(e), l & 4 && ((l = e.updateQueue), l !== null && ((e.updateQueue = null), Qc(e, l))));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        (jt(t, e), Mt(e));
    }
  }
  function Mt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, l = e.return; l !== null;) {
          if (G0(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        if (a == null) throw Error(o(160));
        switch (a.tag) {
          case 27:
            var n = a.stateNode,
              c = No(e);
            Vc(e, c, n);
            break;
          case 5:
            var s = a.stateNode;
            a.flags & 32 && (Ql(s, ""), (a.flags &= -33));
            var m = No(e);
            Vc(e, m, s);
            break;
          case 3:
          case 4:
            var v = a.stateNode.containerInfo,
              M = No(e);
            ko(e, M, v);
            break;
          default:
            throw Error(o(161));
        }
      } catch (C) {
        Ne(e, e.return, C);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function F0(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null;) {
        var t = e;
        (F0(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), (e = e.sibling));
      }
  }
  function za(e, t) {
    if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) (Q0(e, t.alternate, t), (t = t.sibling));
  }
  function Tl(e) {
    for (e = e.child; e !== null;) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ($a(4, t, t.return), Tl(t));
          break;
        case 1:
          ca(t, t.return);
          var a = t.stateNode;
          (typeof a.componentWillUnmount == "function" && Y0(t, t.return, a), Tl(t));
          break;
        case 27:
          zi(t.stateNode);
        case 26:
        case 5:
          (ca(t, t.return), Tl(t));
          break;
        case 22:
          t.memoizedState === null && Tl(t);
          break;
        case 30:
          Tl(t);
          break;
        default:
          Tl(t);
      }
      e = e.sibling;
    }
  }
  function Na(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null;) {
      var l = t.alternate,
        n = e,
        c = t,
        s = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          (Na(n, c, a), mi(4, c));
          break;
        case 1:
          if ((Na(n, c, a), (l = c), (n = l.stateNode), typeof n.componentDidMount == "function"))
            try {
              n.componentDidMount();
            } catch (M) {
              Ne(l, l.return, M);
            }
          if (((l = c), (n = l.updateQueue), n !== null)) {
            var m = l.stateNode;
            try {
              var v = n.shared.hiddenCallbacks;
              if (v !== null) for (n.shared.hiddenCallbacks = null, n = 0; n < v.length; n++) Ed(v[n], m);
            } catch (M) {
              Ne(l, l.return, M);
            }
          }
          (a && s & 64 && q0(c), gi(c, c.return));
          break;
        case 27:
          X0(c);
        case 26:
        case 5:
          (Na(n, c, a), a && l === null && s & 4 && L0(c), gi(c, c.return));
          break;
        case 12:
          Na(n, c, a);
          break;
        case 31:
          (Na(n, c, a), a && s & 4 && $0(n, c));
          break;
        case 13:
          (Na(n, c, a), a && s & 4 && J0(n, c));
          break;
        case 22:
          (c.memoizedState === null && Na(n, c, a), gi(c, c.return));
          break;
        case 30:
          break;
        default:
          Na(n, c, a);
      }
      t = t.sibling;
    }
  }
  function To(e, t) {
    var a = null;
    (e !== null &&
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null &&
      (a = e.memoizedState.cachePool.pool),
      (e = null),
      t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool),
      e !== a && (e != null && e.refCount++, a != null && ai(a)));
  }
  function Ao(e, t) {
    ((e = null),
      t.alternate !== null && (e = t.alternate.memoizedState.cache),
      (t = t.memoizedState.cache),
      t !== e && (t.refCount++, e != null && ai(e)));
  }
  function ta(e, t, a, l) {
    if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) (I0(e, t, a, l), (t = t.sibling));
  }
  function I0(e, t, a, l) {
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (ta(e, t, a, l), n & 2048 && mi(9, t));
        break;
      case 1:
        ta(e, t, a, l);
        break;
      case 3:
        (ta(e, t, a, l),
          n & 2048 &&
            ((e = null),
            t.alternate !== null && (e = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache),
            t !== e && (t.refCount++, e != null && ai(e))));
        break;
      case 12:
        if (n & 2048) {
          (ta(e, t, a, l), (e = t.stateNode));
          try {
            var c = t.memoizedProps,
              s = c.id,
              m = c.onPostCommit;
            typeof m == "function" && m(s, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
          } catch (v) {
            Ne(t, t.return, v);
          }
        } else ta(e, t, a, l);
        break;
      case 31:
        ta(e, t, a, l);
        break;
      case 13:
        ta(e, t, a, l);
        break;
      case 23:
        break;
      case 22:
        ((c = t.stateNode),
          (s = t.alternate),
          t.memoizedState !== null
            ? c._visibility & 2
              ? ta(e, t, a, l)
              : bi(e, t)
            : c._visibility & 2
              ? ta(e, t, a, l)
              : ((c._visibility |= 2), dn(e, t, a, l, (t.subtreeFlags & 10256) !== 0 || !1)),
          n & 2048 && To(s, t));
        break;
      case 24:
        (ta(e, t, a, l), n & 2048 && Ao(t.alternate, t));
        break;
      default:
        ta(e, t, a, l);
    }
  }
  function dn(e, t, a, l, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null;) {
      var c = e,
        s = t,
        m = a,
        v = l,
        M = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          (dn(c, s, m, v, n), mi(8, s));
          break;
        case 23:
          break;
        case 22:
          var C = s.stateNode;
          (s.memoizedState !== null
            ? C._visibility & 2
              ? dn(c, s, m, v, n)
              : bi(c, s)
            : ((C._visibility |= 2), dn(c, s, m, v, n)),
            n && M & 2048 && To(s.alternate, s));
          break;
        case 24:
          (dn(c, s, m, v, n), n && M & 2048 && Ao(s.alternate, s));
          break;
        default:
          dn(c, s, m, v, n);
      }
      t = t.sibling;
    }
  }
  function bi(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) {
        var a = e,
          l = t,
          n = l.flags;
        switch (l.tag) {
          case 22:
            (bi(a, l), n & 2048 && To(l.alternate, l));
            break;
          case 24:
            (bi(a, l), n & 2048 && Ao(l.alternate, l));
            break;
          default:
            bi(a, l);
        }
        t = t.sibling;
      }
  }
  var xi = 8192;
  function hn(e, t, a) {
    if (e.subtreeFlags & xi) for (e = e.child; e !== null;) (P0(e, t, a), (e = e.sibling));
  }
  function P0(e, t, a) {
    switch (e.tag) {
      case 26:
        (hn(e, t, a), e.flags & xi && e.memoizedState !== null && cb(a, ea, e.memoizedState, e.memoizedProps));
        break;
      case 5:
        hn(e, t, a);
        break;
      case 3:
      case 4:
        var l = ea;
        ((ea = iu(e.stateNode.containerInfo)), hn(e, t, a), (ea = l));
        break;
      case 22:
        e.memoizedState === null &&
          ((l = e.alternate),
          l !== null && l.memoizedState !== null ? ((l = xi), (xi = 16777216), hn(e, t, a), (xi = l)) : hn(e, t, a));
        break;
      default:
        hn(e, t, a);
    }
  }
  function eh(e) {
    var t = e.alternate;
    if (t !== null && ((e = t.child), e !== null)) {
      t.child = null;
      do ((t = e.sibling), (e.sibling = null), (e = t));
      while (e !== null);
    }
  }
  function vi(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          ((ct = l), ah(l, e));
        }
      eh(e);
    }
    if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) (th(e), (e = e.sibling));
  }
  function th(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (vi(e), e.flags & 2048 && $a(9, e, e.return));
        break;
      case 3:
        vi(e);
        break;
      case 12:
        vi(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13)
          ? ((t._visibility &= -3), Zc(e))
          : vi(e);
        break;
      default:
        vi(e);
    }
  }
  function Zc(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          ((ct = l), ah(l, e));
        }
      eh(e);
    }
    for (e = e.child; e !== null;) {
      switch (((t = e), t.tag)) {
        case 0:
        case 11:
        case 15:
          ($a(8, t, t.return), Zc(t));
          break;
        case 22:
          ((a = t.stateNode), a._visibility & 2 && ((a._visibility &= -3), Zc(t)));
          break;
        default:
          Zc(t);
      }
      e = e.sibling;
    }
  }
  function ah(e, t) {
    for (; ct !== null;) {
      var a = ct;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          $a(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          ai(a.memoizedState.cache);
      }
      if (((l = a.child), l !== null)) ((l.return = a), (ct = l));
      else
        e: for (a = e; ct !== null;) {
          l = ct;
          var n = l.sibling,
            c = l.return;
          if ((Z0(l), l === a)) {
            ct = null;
            break e;
          }
          if (n !== null) {
            ((n.return = c), (ct = n));
            break e;
          }
          ct = c;
        }
    }
  }
  var wg = {
      getCacheForType: function (e) {
        var t = ht(We),
          a = t.data.get(e);
        return (a === void 0 && ((a = e()), t.data.set(e, a)), a);
      },
      cacheSignal: function () {
        return ht(We).controller.signal;
      },
    },
    Sg = typeof WeakMap == "function" ? WeakMap : Map,
    ve = 0,
    Ce = null,
    re = null,
    fe = 0,
    ze = 0,
    Rt = null,
    Ja = !1,
    pn = !1,
    Co = !1,
    ka = 0,
    Le = 0,
    Wa = 0,
    Al = 0,
    Oo = 0,
    Ut = 0,
    mn = 0,
    yi = null,
    zt = null,
    _o = !1,
    Kc = 0,
    lh = 0,
    $c = 1 / 0,
    Jc = null,
    Fa = null,
    at = 0,
    Ia = null,
    gn = null,
    Ea = 0,
    Do = 0,
    Ro = null,
    nh = null,
    wi = 0,
    Uo = null;
  function Ht() {
    return (ve & 2) !== 0 && fe !== 0 ? fe & -fe : T.T !== null ? Go() : yf();
  }
  function ih() {
    if (Ut === 0)
      if ((fe & 536870912) === 0 || he) {
        var e = lc;
        ((lc <<= 1), (lc & 3932160) === 0 && (lc = 262144), (Ut = e));
      } else Ut = 536870912;
    return ((e = _t.current), e !== null && (e.flags |= 32), Ut);
  }
  function Nt(e, t, a) {
    (((e === Ce && (ze === 2 || ze === 9)) || e.cancelPendingCommit !== null) && (bn(e, 0), Pa(e, fe, Ut, !1)),
      Gn(e, a),
      ((ve & 2) === 0 || e !== Ce) &&
        (e === Ce && ((ve & 2) === 0 && (Al |= a), Le === 4 && Pa(e, fe, Ut, !1)), ua(e)));
  }
  function ch(e, t, a) {
    if ((ve & 6) !== 0) throw Error(o(327));
    var l = (!a && (t & 127) === 0 && (t & e.expiredLanes) === 0) || Ln(e, t),
      n = l ? zg(e, t) : Bo(e, t, !0),
      c = l;
    do {
      if (n === 0) {
        pn && !l && Pa(e, t, 0, !1);
        break;
      } else {
        if (((a = e.current.alternate), c && !jg(a))) {
          ((n = Bo(e, t, !1)), (c = !1));
          continue;
        }
        if (n === 2) {
          if (((c = t), e.errorRecoveryDisabledLanes & c)) var s = 0;
          else ((s = e.pendingLanes & -536870913), (s = s !== 0 ? s : s & 536870912 ? 536870912 : 0));
          if (s !== 0) {
            t = s;
            e: {
              var m = e;
              n = yi;
              var v = m.current.memoizedState.isDehydrated;
              if ((v && (bn(m, s).flags |= 256), (s = Bo(m, s, !1)), s !== 2)) {
                if (Co && !v) {
                  ((m.errorRecoveryDisabledLanes |= c), (Al |= c), (n = 4));
                  break e;
                }
                ((c = zt), (zt = n), c !== null && (zt === null ? (zt = c) : zt.push.apply(zt, c)));
              }
              n = s;
            }
            if (((c = !1), n !== 2)) continue;
          }
        }
        if (n === 1) {
          (bn(e, 0), Pa(e, t, 0, !0));
          break;
        }
        e: {
          switch (((l = e), (c = n), c)) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              Pa(l, t, Ut, !Ja);
              break e;
            case 2:
              zt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && ((n = Kc + 300 - gt()), 10 < n)) {
            if ((Pa(l, t, Ut, !Ja), ic(l, 0, !0) !== 0)) break e;
            ((Ea = t),
              (l.timeoutHandle = Hh(uh.bind(null, l, a, zt, Jc, _o, t, Ut, Al, mn, Ja, c, "Throttled", -0, 0), n)));
            break e;
          }
          uh(l, a, zt, Jc, _o, t, Ut, Al, mn, Ja, c, null, -0, 0);
        }
      }
      break;
    } while (!0);
    ua(e);
  }
  function uh(e, t, a, l, n, c, s, m, v, M, C, _, z, E) {
    if (((e.timeoutHandle = -1), (_ = t.subtreeFlags), _ & 8192 || (_ & 16785408) === 16785408)) {
      ((_ = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: ha,
      }),
        P0(t, c, _));
      var Q = (c & 62914560) === c ? Kc - gt() : (c & 4194048) === c ? lh - gt() : 0;
      if (((Q = ub(_, Q)), Q !== null)) {
        ((Ea = c),
          (e.cancelPendingCommit = Q(mh.bind(null, e, t, c, a, l, n, s, m, v, C, _, null, z, E))),
          Pa(e, c, s, !M));
        return;
      }
    }
    mh(e, t, c, a, l, n, s, m, v);
  }
  function jg(e) {
    for (var t = e; ;) {
      var a = t.tag;
      if (
        (a === 0 || a === 11 || a === 15) &&
        t.flags & 16384 &&
        ((a = t.updateQueue), a !== null && ((a = a.stores), a !== null))
      )
        for (var l = 0; l < a.length; l++) {
          var n = a[l],
            c = n.getSnapshot;
          n = n.value;
          try {
            if (!Ct(c(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (((a = t.child), t.subtreeFlags & 16384 && a !== null)) ((a.return = t), (t = a));
      else {
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function Pa(e, t, a, l) {
    ((t &= ~Oo),
      (t &= ~Al),
      (e.suspendedLanes |= t),
      (e.pingedLanes &= ~t),
      l && (e.warmLanes |= t),
      (l = e.expirationTimes));
    for (var n = t; 0 < n;) {
      var c = 31 - At(n),
        s = 1 << c;
      ((l[c] = -1), (n &= ~s));
    }
    a !== 0 && bf(e, a, t);
  }
  function Wc() {
    return (ve & 6) === 0 ? (Si(0), !1) : !0;
  }
  function Ho() {
    if (re !== null) {
      if (ze === 0) var e = re.return;
      else ((e = re), (ba = wl = null), Ir(e), (un = null), (ni = 0), (e = re));
      for (; e !== null;) (B0(e.alternate, e), (e = e.return));
      re = null;
    }
  }
  function bn(e, t) {
    var a = e.timeoutHandle;
    (a !== -1 && ((e.timeoutHandle = -1), Xg(a)),
      (a = e.cancelPendingCommit),
      a !== null && ((e.cancelPendingCommit = null), a()),
      (Ea = 0),
      Ho(),
      (Ce = e),
      (re = a = ma(e.current, null)),
      (fe = t),
      (ze = 0),
      (Rt = null),
      (Ja = !1),
      (pn = Ln(e, t)),
      (Co = !1),
      (mn = Ut = Oo = Al = Wa = Le = 0),
      (zt = yi = null),
      (_o = !1),
      (t & 8) !== 0 && (t |= t & 32));
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l;) {
        var n = 31 - At(l),
          c = 1 << n;
        ((t |= e[n]), (l &= ~c));
      }
    return ((ka = t), bc(), a);
  }
  function rh(e, t) {
    ((le = null),
      (T.H = di),
      t === cn || t === zc
        ? ((t = Md()), (ze = 3))
        : t === Yr
          ? ((t = Md()), (ze = 4))
          : (ze = t === mo ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1),
      (Rt = t),
      re === null && ((Le = 1), qc(e, Xt(t, e.current))));
  }
  function oh() {
    var e = _t.current;
    return e === null
      ? !0
      : (fe & 4194048) === fe
        ? Kt === null
        : (fe & 62914560) === fe || (fe & 536870912) !== 0
          ? e === Kt
          : !1;
  }
  function sh() {
    var e = T.H;
    return ((T.H = di), e === null ? di : e);
  }
  function fh() {
    var e = T.A;
    return ((T.A = wg), e);
  }
  function Fc() {
    ((Le = 4),
      Ja || ((fe & 4194048) !== fe && _t.current !== null) || (pn = !0),
      ((Wa & 134217727) === 0 && (Al & 134217727) === 0) || Ce === null || Pa(Ce, fe, Ut, !1));
  }
  function Bo(e, t, a) {
    var l = ve;
    ve |= 2;
    var n = sh(),
      c = fh();
    ((Ce !== e || fe !== t) && ((Jc = null), bn(e, t)), (t = !1));
    var s = Le;
    e: do
      try {
        if (ze !== 0 && re !== null) {
          var m = re,
            v = Rt;
          switch (ze) {
            case 8:
              (Ho(), (s = 6));
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              _t.current === null && (t = !0);
              var M = ze;
              if (((ze = 0), (Rt = null), xn(e, m, v, M), a && pn)) {
                s = 0;
                break e;
              }
              break;
            default:
              ((M = ze), (ze = 0), (Rt = null), xn(e, m, v, M));
          }
        }
        (Mg(), (s = Le));
        break;
      } catch (C) {
        rh(e, C);
      }
    while (!0);
    return (
      t && e.shellSuspendCounter++,
      (ba = wl = null),
      (ve = l),
      (T.H = n),
      (T.A = c),
      re === null && ((Ce = null), (fe = 0), bc()),
      s
    );
  }
  function Mg() {
    for (; re !== null;) dh(re);
  }
  function zg(e, t) {
    var a = ve;
    ve |= 2;
    var l = sh(),
      n = fh();
    Ce !== e || fe !== t ? ((Jc = null), ($c = gt() + 500), bn(e, t)) : (pn = Ln(e, t));
    e: do
      try {
        if (ze !== 0 && re !== null) {
          t = re;
          var c = Rt;
          t: switch (ze) {
            case 1:
              ((ze = 0), (Rt = null), xn(e, t, c, 1));
              break;
            case 2:
            case 9:
              if (Sd(c)) {
                ((ze = 0), (Rt = null), hh(t));
                break;
              }
              ((t = function () {
                ((ze !== 2 && ze !== 9) || Ce !== e || (ze = 7), ua(e));
              }),
                c.then(t, t));
              break e;
            case 3:
              ze = 7;
              break e;
            case 4:
              ze = 5;
              break e;
            case 7:
              Sd(c) ? ((ze = 0), (Rt = null), hh(t)) : ((ze = 0), (Rt = null), xn(e, t, c, 7));
              break;
            case 5:
              var s = null;
              switch (re.tag) {
                case 26:
                  s = re.memoizedState;
                case 5:
                case 27:
                  var m = re;
                  if (s ? Ih(s) : m.stateNode.complete) {
                    ((ze = 0), (Rt = null));
                    var v = m.sibling;
                    if (v !== null) re = v;
                    else {
                      var M = m.return;
                      M !== null ? ((re = M), Ic(M)) : (re = null);
                    }
                    break t;
                  }
              }
              ((ze = 0), (Rt = null), xn(e, t, c, 5));
              break;
            case 6:
              ((ze = 0), (Rt = null), xn(e, t, c, 6));
              break;
            case 8:
              (Ho(), (Le = 6));
              break e;
            default:
              throw Error(o(462));
          }
        }
        Ng();
        break;
      } catch (C) {
        rh(e, C);
      }
    while (!0);
    return ((ba = wl = null), (T.H = l), (T.A = n), (ve = a), re !== null ? 0 : ((Ce = null), (fe = 0), bc(), Le));
  }
  function Ng() {
    for (; re !== null && !Je();) dh(re);
  }
  function dh(e) {
    var t = U0(e.alternate, e, ka);
    ((e.memoizedProps = e.pendingProps), t === null ? Ic(e) : (re = t));
  }
  function hh(e) {
    var t = e,
      a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = A0(a, t, t.pendingProps, t.type, void 0, fe);
        break;
      case 11:
        t = A0(a, t, t.pendingProps, t.type.render, t.ref, fe);
        break;
      case 5:
        Ir(t);
      default:
        (B0(a, t), (t = re = fd(t, ka)), (t = U0(a, t, ka)));
    }
    ((e.memoizedProps = e.pendingProps), t === null ? Ic(e) : (re = t));
  }
  function xn(e, t, a, l) {
    ((ba = wl = null), Ir(t), (un = null), (ni = 0));
    var n = t.return;
    try {
      if (pg(e, n, t, a, fe)) {
        ((Le = 1), qc(e, Xt(a, e.current)), (re = null));
        return;
      }
    } catch (c) {
      if (n !== null) throw ((re = n), c);
      ((Le = 1), qc(e, Xt(a, e.current)), (re = null));
      return;
    }
    t.flags & 32768
      ? (he || l === 1
          ? (e = !0)
          : pn || (fe & 536870912) !== 0
            ? (e = !1)
            : ((Ja = e = !0),
              (l === 2 || l === 9 || l === 3 || l === 6) &&
                ((l = _t.current), l !== null && l.tag === 13 && (l.flags |= 16384))),
        ph(t, e))
      : Ic(t);
  }
  function Ic(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        ph(t, Ja);
        return;
      }
      e = t.return;
      var a = bg(t.alternate, t, ka);
      if (a !== null) {
        re = a;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        re = t;
        return;
      }
      re = t = e;
    } while (t !== null);
    Le === 0 && (Le = 5);
  }
  function ph(e, t) {
    do {
      var a = xg(e.alternate, e);
      if (a !== null) {
        ((a.flags &= 32767), (re = a));
        return;
      }
      if (
        ((a = e.return),
        a !== null && ((a.flags |= 32768), (a.subtreeFlags = 0), (a.deletions = null)),
        !t && ((e = e.sibling), e !== null))
      ) {
        re = e;
        return;
      }
      re = e = a;
    } while (e !== null);
    ((Le = 6), (re = null));
  }
  function mh(e, t, a, l, n, c, s, m, v) {
    e.cancelPendingCommit = null;
    do Pc();
    while (at !== 0);
    if ((ve & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      if (
        ((c = t.lanes | t.childLanes),
        (c |= zr),
        im(e, a, c, s, m, v),
        e === Ce && ((re = Ce = null), (fe = 0)),
        (gn = t),
        (Ia = e),
        (Ea = a),
        (Do = c),
        (Ro = n),
        (nh = l),
        (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
          ? ((e.callbackNode = null),
            (e.callbackPriority = 0),
            Ag(tc, function () {
              return (yh(), null);
            }))
          : ((e.callbackNode = null), (e.callbackPriority = 0)),
        (l = (t.flags & 13878) !== 0),
        (t.subtreeFlags & 13878) !== 0 || l)
      ) {
        ((l = T.T), (T.T = null), (n = Y.p), (Y.p = 2), (s = ve), (ve |= 4));
        try {
          vg(e, t, a);
        } finally {
          ((ve = s), (Y.p = n), (T.T = l));
        }
      }
      ((at = 1), gh(), bh(), xh());
    }
  }
  function gh() {
    if (at === 1) {
      at = 0;
      var e = Ia,
        t = gn,
        a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        ((a = T.T), (T.T = null));
        var l = Y.p;
        Y.p = 2;
        var n = ve;
        ve |= 4;
        try {
          W0(t, e);
          var c = Wo,
            s = ad(e.containerInfo),
            m = c.focusedElem,
            v = c.selectionRange;
          if (s !== m && m && m.ownerDocument && td(m.ownerDocument.documentElement, m)) {
            if (v !== null && yr(m)) {
              var M = v.start,
                C = v.end;
              if ((C === void 0 && (C = M), "selectionStart" in m))
                ((m.selectionStart = M), (m.selectionEnd = Math.min(C, m.value.length)));
              else {
                var _ = m.ownerDocument || document,
                  z = (_ && _.defaultView) || window;
                if (z.getSelection) {
                  var E = z.getSelection(),
                    Q = m.textContent.length,
                    I = Math.min(v.start, Q),
                    Te = v.end === void 0 ? I : Math.min(v.end, Q);
                  !E.extend && I > Te && ((s = Te), (Te = I), (I = s));
                  var S = ed(m, I),
                    y = ed(m, Te);
                  if (
                    S &&
                    y &&
                    (E.rangeCount !== 1 ||
                      E.anchorNode !== S.node ||
                      E.anchorOffset !== S.offset ||
                      E.focusNode !== y.node ||
                      E.focusOffset !== y.offset)
                  ) {
                    var j = _.createRange();
                    (j.setStart(S.node, S.offset),
                      E.removeAllRanges(),
                      I > Te
                        ? (E.addRange(j), E.extend(y.node, y.offset))
                        : (j.setEnd(y.node, y.offset), E.addRange(j)));
                  }
                }
              }
            }
            for (_ = [], E = m; (E = E.parentNode);)
              E.nodeType === 1 && _.push({ element: E, left: E.scrollLeft, top: E.scrollTop });
            for (typeof m.focus == "function" && m.focus(), m = 0; m < _.length; m++) {
              var O = _[m];
              ((O.element.scrollLeft = O.left), (O.element.scrollTop = O.top));
            }
          }
          ((fu = !!Jo), (Wo = Jo = null));
        } finally {
          ((ve = n), (Y.p = l), (T.T = a));
        }
      }
      ((e.current = t), (at = 2));
    }
  }
  function bh() {
    if (at === 2) {
      at = 0;
      var e = Ia,
        t = gn,
        a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        ((a = T.T), (T.T = null));
        var l = Y.p;
        Y.p = 2;
        var n = ve;
        ve |= 4;
        try {
          Q0(e, t.alternate, t);
        } finally {
          ((ve = n), (Y.p = l), (T.T = a));
        }
      }
      at = 3;
    }
  }
  function xh() {
    if (at === 4 || at === 3) {
      ((at = 0), fa());
      var e = Ia,
        t = gn,
        a = Ea,
        l = nh;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
        ? (at = 5)
        : ((at = 0), (gn = Ia = null), vh(e, e.pendingLanes));
      var n = e.pendingLanes;
      if ((n === 0 && (Fa = null), tr(a), (t = t.stateNode), Tt && typeof Tt.onCommitFiberRoot == "function"))
        try {
          Tt.onCommitFiberRoot(Yn, t, void 0, (t.current.flags & 128) === 128);
        } catch {}
      if (l !== null) {
        ((t = T.T), (n = Y.p), (Y.p = 2), (T.T = null));
        try {
          for (var c = e.onRecoverableError, s = 0; s < l.length; s++) {
            var m = l[s];
            c(m.value, { componentStack: m.stack });
          }
        } finally {
          ((T.T = t), (Y.p = n));
        }
      }
      ((Ea & 3) !== 0 && Pc(),
        ua(e),
        (n = e.pendingLanes),
        (a & 261930) !== 0 && (n & 42) !== 0 ? (e === Uo ? wi++ : ((wi = 0), (Uo = e))) : (wi = 0),
        Si(0));
    }
  }
  function vh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && ((t = e.pooledCache), t != null && ((e.pooledCache = null), ai(t)));
  }
  function Pc() {
    return (gh(), bh(), xh(), yh());
  }
  function yh() {
    if (at !== 5) return !1;
    var e = Ia,
      t = Do;
    Do = 0;
    var a = tr(Ea),
      l = T.T,
      n = Y.p;
    try {
      ((Y.p = 32 > a ? 32 : a), (T.T = null), (a = Ro), (Ro = null));
      var c = Ia,
        s = Ea;
      if (((at = 0), (gn = Ia = null), (Ea = 0), (ve & 6) !== 0)) throw Error(o(331));
      var m = ve;
      if (
        ((ve |= 4),
        th(c.current),
        I0(c, c.current, s, a),
        (ve = m),
        Si(0, !1),
        Tt && typeof Tt.onPostCommitFiberRoot == "function")
      )
        try {
          Tt.onPostCommitFiberRoot(Yn, c);
        } catch {}
      return !0;
    } finally {
      ((Y.p = n), (T.T = l), vh(e, t));
    }
  }
  function wh(e, t, a) {
    ((t = Xt(a, t)), (t = po(e.stateNode, t, 2)), (e = Qa(e, t, 2)), e !== null && (Gn(e, 2), ua(e)));
  }
  function Ne(e, t, a) {
    if (e.tag === 3) wh(e, e, a);
    else
      for (; t !== null;) {
        if (t.tag === 3) {
          wh(t, e, a);
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof l.componentDidCatch == "function" && (Fa === null || !Fa.has(l)))
          ) {
            ((e = Xt(a, e)), (a = S0(2)), (l = Qa(t, a, 2)), l !== null && (j0(a, l, t, e), Gn(l, 2), ua(l)));
            break;
          }
        }
        t = t.return;
      }
  }
  function qo(e, t, a) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new Sg();
      var n = new Set();
      l.set(t, n);
    } else ((n = l.get(t)), n === void 0 && ((n = new Set()), l.set(t, n)));
    n.has(a) || ((Co = !0), n.add(a), (e = kg.bind(null, e, t, a)), t.then(e, e));
  }
  function kg(e, t, a) {
    var l = e.pingCache;
    (l !== null && l.delete(t),
      (e.pingedLanes |= e.suspendedLanes & a),
      (e.warmLanes &= ~a),
      Ce === e &&
        (fe & a) === a &&
        (Le === 4 || (Le === 3 && (fe & 62914560) === fe && 300 > gt() - Kc) ? (ve & 2) === 0 && bn(e, 0) : (Oo |= a),
        mn === fe && (mn = 0)),
      ua(e));
  }
  function Sh(e, t) {
    (t === 0 && (t = gf()), (e = xl(e, t)), e !== null && (Gn(e, t), ua(e)));
  }
  function Eg(e) {
    var t = e.memoizedState,
      a = 0;
    (t !== null && (a = t.retryLane), Sh(e, a));
  }
  function Tg(e, t) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var l = e.stateNode,
          n = e.memoizedState;
        n !== null && (a = n.retryLane);
        break;
      case 19:
        l = e.stateNode;
        break;
      case 22:
        l = e.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    (l !== null && l.delete(t), Sh(e, a));
  }
  function Ag(e, t) {
    return ee(e, t);
  }
  var eu = null,
    vn = null,
    Yo = !1,
    tu = !1,
    Lo = !1,
    el = 0;
  function ua(e) {
    (e !== vn && e.next === null && (vn === null ? (eu = vn = e) : (vn = vn.next = e)),
      (tu = !0),
      Yo || ((Yo = !0), Og()));
  }
  function Si(e, t) {
    if (!Lo && tu) {
      Lo = !0;
      do
        for (var a = !1, l = eu; l !== null;) {
          if (e !== 0) {
            var n = l.pendingLanes;
            if (n === 0) var c = 0;
            else {
              var s = l.suspendedLanes,
                m = l.pingedLanes;
              ((c = (1 << (31 - At(42 | e) + 1)) - 1),
                (c &= n & ~(s & ~m)),
                (c = c & 201326741 ? (c & 201326741) | 1 : c ? c | 2 : 0));
            }
            c !== 0 && ((a = !0), Nh(l, c));
          } else
            ((c = fe),
              (c = ic(l, l === Ce ? c : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== -1)),
              (c & 3) === 0 || Ln(l, c) || ((a = !0), Nh(l, c)));
          l = l.next;
        }
      while (a);
      Lo = !1;
    }
  }
  function Cg() {
    jh();
  }
  function jh() {
    tu = Yo = !1;
    var e = 0;
    el !== 0 && Gg() && (e = el);
    for (var t = gt(), a = null, l = eu; l !== null;) {
      var n = l.next,
        c = Mh(l, t);
      (c === 0
        ? ((l.next = null), a === null ? (eu = n) : (a.next = n), n === null && (vn = a))
        : ((a = l), (e !== 0 || (c & 3) !== 0) && (tu = !0)),
        (l = n));
    }
    ((at !== 0 && at !== 5) || Si(e), el !== 0 && (el = 0));
  }
  function Mh(e, t) {
    for (var a = e.suspendedLanes, l = e.pingedLanes, n = e.expirationTimes, c = e.pendingLanes & -62914561; 0 < c;) {
      var s = 31 - At(c),
        m = 1 << s,
        v = n[s];
      (v === -1 ? ((m & a) === 0 || (m & l) !== 0) && (n[s] = nm(m, t)) : v <= t && (e.expiredLanes |= m), (c &= ~m));
    }
    if (
      ((t = Ce),
      (a = fe),
      (a = ic(e, e === t ? a : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1)),
      (l = e.callbackNode),
      a === 0 || (e === t && (ze === 2 || ze === 9)) || e.cancelPendingCommit !== null)
    )
      return (l !== null && l !== null && Me(l), (e.callbackNode = null), (e.callbackPriority = 0));
    if ((a & 3) === 0 || Ln(e, a)) {
      if (((t = a & -a), t === e.callbackPriority)) return t;
      switch ((l !== null && Me(l), tr(a))) {
        case 2:
        case 8:
          a = pf;
          break;
        case 32:
          a = tc;
          break;
        case 268435456:
          a = mf;
          break;
        default:
          a = tc;
      }
      return ((l = zh.bind(null, e)), (a = ee(a, l)), (e.callbackPriority = t), (e.callbackNode = a), t);
    }
    return (l !== null && l !== null && Me(l), (e.callbackPriority = 2), (e.callbackNode = null), 2);
  }
  function zh(e, t) {
    if (at !== 0 && at !== 5) return ((e.callbackNode = null), (e.callbackPriority = 0), null);
    var a = e.callbackNode;
    if (Pc() && e.callbackNode !== a) return null;
    var l = fe;
    return (
      (l = ic(e, e === Ce ? l : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1)),
      l === 0
        ? null
        : (ch(e, l, t), Mh(e, gt()), e.callbackNode != null && e.callbackNode === a ? zh.bind(null, e) : null)
    );
  }
  function Nh(e, t) {
    if (Pc()) return null;
    ch(e, t, !0);
  }
  function Og() {
    Vg(function () {
      (ve & 6) !== 0 ? ee(hf, Cg) : jh();
    });
  }
  function Go() {
    if (el === 0) {
      var e = ln;
      (e === 0 && ((e = ac), (ac <<= 1), (ac & 261888) === 0 && (ac = 256)), (el = e));
    }
    return el;
  }
  function kh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : oc("" + e);
  }
  function Eh(e, t) {
    var a = t.ownerDocument.createElement("input");
    return (
      (a.name = t.name),
      (a.value = t.value),
      e.id && a.setAttribute("form", e.id),
      t.parentNode.insertBefore(a, t),
      (e = new FormData(e)),
      a.parentNode.removeChild(a),
      e
    );
  }
  function _g(e, t, a, l, n) {
    if (t === "submit" && a && a.stateNode === n) {
      var c = kh((n[yt] || null).action),
        s = l.submitter;
      s &&
        ((t = (t = s[yt] || null) ? kh(t.formAction) : s.getAttribute("formAction")),
        t !== null && ((c = t), (s = null)));
      var m = new hc("action", "action", null, l, n);
      e.push({
        event: m,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (l.defaultPrevented) {
                if (el !== 0) {
                  var v = s ? Eh(n, s) : new FormData(n);
                  uo(a, { pending: !0, data: v, method: n.method, action: c }, null, v);
                }
              } else
                typeof c == "function" &&
                  (m.preventDefault(),
                  (v = s ? Eh(n, s) : new FormData(n)),
                  uo(a, { pending: !0, data: v, method: n.method, action: c }, c, v));
            },
            currentTarget: n,
          },
        ],
      });
    }
  }
  for (var Xo = 0; Xo < Mr.length; Xo++) {
    var Vo = Mr[Xo],
      Dg = Vo.toLowerCase(),
      Rg = Vo[0].toUpperCase() + Vo.slice(1);
    Pt(Dg, "on" + Rg);
  }
  (Pt(id, "onAnimationEnd"),
    Pt(cd, "onAnimationIteration"),
    Pt(ud, "onAnimationStart"),
    Pt("dblclick", "onDoubleClick"),
    Pt("focusin", "onFocus"),
    Pt("focusout", "onBlur"),
    Pt(Fm, "onTransitionRun"),
    Pt(Im, "onTransitionStart"),
    Pt(Pm, "onTransitionCancel"),
    Pt(rd, "onTransitionEnd"),
    Xl("onMouseEnter", ["mouseout", "mouseover"]),
    Xl("onMouseLeave", ["mouseout", "mouseover"]),
    Xl("onPointerEnter", ["pointerout", "pointerover"]),
    Xl("onPointerLeave", ["pointerout", "pointerover"]),
    pl("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")),
    pl("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),
    pl("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    pl("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")),
    pl("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")),
    pl("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" ")));
  var ji =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    Ug = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ji));
  function Th(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var l = e[a],
        n = l.event;
      l = l.listeners;
      e: {
        var c = void 0;
        if (t)
          for (var s = l.length - 1; 0 <= s; s--) {
            var m = l[s],
              v = m.instance,
              M = m.currentTarget;
            if (((m = m.listener), v !== c && n.isPropagationStopped())) break e;
            ((c = m), (n.currentTarget = M));
            try {
              c(n);
            } catch (C) {
              gc(C);
            }
            ((n.currentTarget = null), (c = v));
          }
        else
          for (s = 0; s < l.length; s++) {
            if (
              ((m = l[s]),
              (v = m.instance),
              (M = m.currentTarget),
              (m = m.listener),
              v !== c && n.isPropagationStopped())
            )
              break e;
            ((c = m), (n.currentTarget = M));
            try {
              c(n);
            } catch (C) {
              gc(C);
            }
            ((n.currentTarget = null), (c = v));
          }
      }
    }
  }
  function oe(e, t) {
    var a = t[ar];
    a === void 0 && (a = t[ar] = new Set());
    var l = e + "__bubble";
    a.has(l) || (Ah(t, e, 2, !1), a.add(l));
  }
  function Qo(e, t, a) {
    var l = 0;
    (t && (l |= 4), Ah(a, e, l, t));
  }
  var au = "_reactListening" + Math.random().toString(36).slice(2);
  function Zo(e) {
    if (!e[au]) {
      ((e[au] = !0),
        jf.forEach(function (a) {
          a !== "selectionchange" && (Ug.has(a) || Qo(a, !1, e), Qo(a, !0, e));
        }));
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[au] || ((t[au] = !0), Qo("selectionchange", !1, t));
    }
  }
  function Ah(e, t, a, l) {
    switch (i1(t)) {
      case 2:
        var n = sb;
        break;
      case 8:
        n = fb;
        break;
      default:
        n = us;
    }
    ((a = n.bind(null, t, a, e)),
      (n = void 0),
      !fr || (t !== "touchstart" && t !== "touchmove" && t !== "wheel") || (n = !0),
      l
        ? n !== void 0
          ? e.addEventListener(t, a, { capture: !0, passive: n })
          : e.addEventListener(t, a, !0)
        : n !== void 0
          ? e.addEventListener(t, a, { passive: n })
          : e.addEventListener(t, a, !1));
  }
  function Ko(e, t, a, l, n) {
    var c = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (;;) {
        if (l === null) return;
        var s = l.tag;
        if (s === 3 || s === 4) {
          var m = l.stateNode.containerInfo;
          if (m === n) break;
          if (s === 4)
            for (s = l.return; s !== null;) {
              var v = s.tag;
              if ((v === 3 || v === 4) && s.stateNode.containerInfo === n) return;
              s = s.return;
            }
          for (; m !== null;) {
            if (((s = Yl(m)), s === null)) return;
            if (((v = s.tag), v === 5 || v === 6 || v === 26 || v === 27)) {
              l = c = s;
              continue e;
            }
            m = m.parentNode;
          }
        }
        l = l.return;
      }
    Rf(function () {
      var M = c,
        C = or(a),
        _ = [];
      e: {
        var z = od.get(e);
        if (z !== void 0) {
          var E = hc,
            Q = e;
          switch (e) {
            case "keypress":
              if (fc(a) === 0) break e;
            case "keydown":
            case "keyup":
              E = Tm;
              break;
            case "focusin":
              ((Q = "focus"), (E = mr));
              break;
            case "focusout":
              ((Q = "blur"), (E = mr));
              break;
            case "beforeblur":
            case "afterblur":
              E = mr;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              E = Bf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              E = bm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              E = Om;
              break;
            case id:
            case cd:
            case ud:
              E = ym;
              break;
            case rd:
              E = Dm;
              break;
            case "scroll":
            case "scrollend":
              E = mm;
              break;
            case "wheel":
              E = Um;
              break;
            case "copy":
            case "cut":
            case "paste":
              E = Sm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              E = Yf;
              break;
            case "toggle":
            case "beforetoggle":
              E = Bm;
          }
          var I = (t & 4) !== 0,
            Te = !I && (e === "scroll" || e === "scrollend"),
            S = I ? (z !== null ? z + "Capture" : null) : z;
          I = [];
          for (var y = M, j; y !== null;) {
            var O = y;
            if (
              ((j = O.stateNode),
              (O = O.tag),
              (O !== 5 && O !== 26 && O !== 27) ||
                j === null ||
                S === null ||
                ((O = Qn(y, S)), O != null && I.push(Mi(y, O, j))),
              Te)
            )
              break;
            y = y.return;
          }
          0 < I.length && ((z = new E(z, Q, null, a, C)), _.push({ event: z, listeners: I }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((z = e === "mouseover" || e === "pointerover"),
            (E = e === "mouseout" || e === "pointerout"),
            z && a !== rr && (Q = a.relatedTarget || a.fromElement) && (Yl(Q) || Q[ql]))
          )
            break e;
          if (
            (E || z) &&
            ((z = C.window === C ? C : (z = C.ownerDocument) ? z.defaultView || z.parentWindow : window),
            E
              ? ((Q = a.relatedTarget || a.toElement),
                (E = M),
                (Q = Q ? Yl(Q) : null),
                Q !== null && ((Te = g(Q)), (I = Q.tag), Q !== Te || (I !== 5 && I !== 27 && I !== 6)) && (Q = null))
              : ((E = null), (Q = M)),
            E !== Q)
          ) {
            if (
              ((I = Bf),
              (O = "onMouseLeave"),
              (S = "onMouseEnter"),
              (y = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((I = Yf), (O = "onPointerLeave"), (S = "onPointerEnter"), (y = "pointer")),
              (Te = E == null ? z : Vn(E)),
              (j = Q == null ? z : Vn(Q)),
              (z = new I(O, y + "leave", E, a, C)),
              (z.target = Te),
              (z.relatedTarget = j),
              (O = null),
              Yl(C) === M && ((I = new I(S, y + "enter", Q, a, C)), (I.target = j), (I.relatedTarget = Te), (O = I)),
              (Te = O),
              E && Q)
            )
              t: {
                for (I = Hg, S = E, y = Q, j = 0, O = S; O; O = I(O)) j++;
                O = 0;
                for (var $ = y; $; $ = I($)) O++;
                for (; 0 < j - O;) ((S = I(S)), j--);
                for (; 0 < O - j;) ((y = I(y)), O--);
                for (; j--;) {
                  if (S === y || (y !== null && S === y.alternate)) {
                    I = S;
                    break t;
                  }
                  ((S = I(S)), (y = I(y)));
                }
                I = null;
              }
            else I = null;
            (E !== null && Ch(_, z, E, I, !1), Q !== null && Te !== null && Ch(_, Te, Q, I, !0));
          }
        }
        e: {
          if (
            ((z = M ? Vn(M) : window),
            (E = z.nodeName && z.nodeName.toLowerCase()),
            E === "select" || (E === "input" && z.type === "file"))
          )
            var be = $f;
          else if (Zf(z))
            if (Jf) be = $m;
            else {
              be = Zm;
              var Z = Qm;
            }
          else
            ((E = z.nodeName),
              !E || E.toLowerCase() !== "input" || (z.type !== "checkbox" && z.type !== "radio")
                ? M && ur(M.elementType) && (be = $f)
                : (be = Km));
          if (be && (be = be(e, M))) {
            Kf(_, be, a, C);
            break e;
          }
          (Z && Z(e, z, M),
            e === "focusout" && M && z.type === "number" && M.memoizedProps.value != null && cr(z, "number", z.value));
        }
        switch (((Z = M ? Vn(M) : window), e)) {
          case "focusin":
            (Zf(Z) || Z.contentEditable === "true") && ((Jl = Z), (wr = M), (Pn = null));
            break;
          case "focusout":
            Pn = wr = Jl = null;
            break;
          case "mousedown":
            Sr = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((Sr = !1), ld(_, a, C));
            break;
          case "selectionchange":
            if (Wm) break;
          case "keydown":
          case "keyup":
            ld(_, a, C);
        }
        var ne;
        if (br)
          e: {
            switch (e) {
              case "compositionstart":
                var de = "onCompositionStart";
                break e;
              case "compositionend":
                de = "onCompositionEnd";
                break e;
              case "compositionupdate":
                de = "onCompositionUpdate";
                break e;
            }
            de = void 0;
          }
        else
          $l
            ? Vf(e, a) && (de = "onCompositionEnd")
            : e === "keydown" && a.keyCode === 229 && (de = "onCompositionStart");
        (de &&
          (Lf &&
            a.locale !== "ko" &&
            ($l || de !== "onCompositionStart"
              ? de === "onCompositionEnd" && $l && (ne = Uf())
              : ((Ba = C), (dr = "value" in Ba ? Ba.value : Ba.textContent), ($l = !0))),
          (Z = lu(M, de)),
          0 < Z.length &&
            ((de = new qf(de, e, null, a, C)),
            _.push({ event: de, listeners: Z }),
            ne ? (de.data = ne) : ((ne = Qf(a)), ne !== null && (de.data = ne)))),
          (ne = Ym ? Lm(e, a) : Gm(e, a)) &&
            ((de = lu(M, "onBeforeInput")),
            0 < de.length &&
              ((Z = new qf("onBeforeInput", "beforeinput", null, a, C)),
              _.push({ event: Z, listeners: de }),
              (Z.data = ne))),
          _g(_, e, M, a, C));
      }
      Th(_, t);
    });
  }
  function Mi(e, t, a) {
    return { instance: e, listener: t, currentTarget: a };
  }
  function lu(e, t) {
    for (var a = t + "Capture", l = []; e !== null;) {
      var n = e,
        c = n.stateNode;
      if (
        ((n = n.tag),
        (n !== 5 && n !== 26 && n !== 27) ||
          c === null ||
          ((n = Qn(e, a)), n != null && l.unshift(Mi(e, n, c)), (n = Qn(e, t)), n != null && l.push(Mi(e, n, c))),
        e.tag === 3)
      )
        return l;
      e = e.return;
    }
    return [];
  }
  function Hg(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Ch(e, t, a, l, n) {
    for (var c = t._reactName, s = []; a !== null && a !== l;) {
      var m = a,
        v = m.alternate,
        M = m.stateNode;
      if (((m = m.tag), v !== null && v === l)) break;
      ((m !== 5 && m !== 26 && m !== 27) ||
        M === null ||
        ((v = M),
        n
          ? ((M = Qn(a, c)), M != null && s.unshift(Mi(a, M, v)))
          : n || ((M = Qn(a, c)), M != null && s.push(Mi(a, M, v)))),
        (a = a.return));
    }
    s.length !== 0 && e.push({ event: t, listeners: s });
  }
  var Bg = /\r\n?/g,
    qg = /\u0000|\uFFFD/g;
  function Oh(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        Bg,
        `
`,
      )
      .replace(qg, "");
  }
  function _h(e, t) {
    return ((t = Oh(t)), Oh(e) === t);
  }
  function Ee(e, t, a, l, n, c) {
    switch (a) {
      case "children":
        typeof l == "string"
          ? t === "body" || (t === "textarea" && l === "") || Ql(e, l)
          : (typeof l == "number" || typeof l == "bigint") && t !== "body" && Ql(e, "" + l);
        break;
      case "className":
        uc(e, "class", l);
        break;
      case "tabIndex":
        uc(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        uc(e, a, l);
        break;
      case "style":
        _f(e, l, c);
        break;
      case "data":
        if (t !== "object") {
          uc(e, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (t !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        ((l = oc("" + l)), e.setAttribute(a, l));
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof c == "function" &&
            (a === "formAction"
              ? (t !== "input" && Ee(e, t, "name", n.name, n, null),
                Ee(e, t, "formEncType", n.formEncType, n, null),
                Ee(e, t, "formMethod", n.formMethod, n, null),
                Ee(e, t, "formTarget", n.formTarget, n, null))
              : (Ee(e, t, "encType", n.encType, n, null),
                Ee(e, t, "method", n.method, n, null),
                Ee(e, t, "target", n.target, n, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        ((l = oc("" + l)), e.setAttribute(a, l));
        break;
      case "onClick":
        l != null && (e.onclick = ha);
        break;
      case "onScroll":
        l != null && oe("scroll", e);
        break;
      case "onScrollEnd":
        l != null && oe("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l)) throw Error(o(61));
          if (((a = l.__html), a != null)) {
            if (n.children != null) throw Error(o(60));
            e.innerHTML = a;
          }
        }
        break;
      case "multiple":
        e.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        e.muted = l && typeof l != "function" && typeof l != "symbol";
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
        if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        ((a = oc("" + l)), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, "" + l) : e.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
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
        l && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, "") : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        l === !0
          ? e.setAttribute(a, "")
          : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol"
            ? e.setAttribute(a, l)
            : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l
          ? e.setAttribute(a, l)
          : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l)
          ? e.removeAttribute(a)
          : e.setAttribute(a, l);
        break;
      case "popover":
        (oe("beforetoggle", e), oe("toggle", e), cc(e, "popover", l));
        break;
      case "xlinkActuate":
        da(e, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
        break;
      case "xlinkArcrole":
        da(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
        break;
      case "xlinkRole":
        da(e, "http://www.w3.org/1999/xlink", "xlink:role", l);
        break;
      case "xlinkShow":
        da(e, "http://www.w3.org/1999/xlink", "xlink:show", l);
        break;
      case "xlinkTitle":
        da(e, "http://www.w3.org/1999/xlink", "xlink:title", l);
        break;
      case "xlinkType":
        da(e, "http://www.w3.org/1999/xlink", "xlink:type", l);
        break;
      case "xmlBase":
        da(e, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
        break;
      case "xmlLang":
        da(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
        break;
      case "xmlSpace":
        da(e, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
        break;
      case "is":
        cc(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) || (a[0] !== "o" && a[0] !== "O") || (a[1] !== "n" && a[1] !== "N")) &&
          ((a = hm.get(a) || a), cc(e, a, l));
    }
  }
  function $o(e, t, a, l, n, c) {
    switch (a) {
      case "style":
        _f(e, l, c);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l)) throw Error(o(61));
          if (((a = l.__html), a != null)) {
            if (n.children != null) throw Error(o(60));
            e.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof l == "string" ? Ql(e, l) : (typeof l == "number" || typeof l == "bigint") && Ql(e, "" + l);
        break;
      case "onScroll":
        l != null && oe("scroll", e);
        break;
      case "onScrollEnd":
        l != null && oe("scrollend", e);
        break;
      case "onClick":
        l != null && (e.onclick = ha);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!Mf.hasOwnProperty(a))
          e: {
            if (
              a[0] === "o" &&
              a[1] === "n" &&
              ((n = a.endsWith("Capture")),
              (t = a.slice(2, n ? a.length - 7 : void 0)),
              (c = e[yt] || null),
              (c = c != null ? c[a] : null),
              typeof c == "function" && e.removeEventListener(t, c, n),
              typeof l == "function")
            ) {
              (typeof c != "function" &&
                c !== null &&
                (a in e ? (e[a] = null) : e.hasAttribute(a) && e.removeAttribute(a)),
                e.addEventListener(t, l, n));
              break e;
            }
            a in e ? (e[a] = l) : l === !0 ? e.setAttribute(a, "") : cc(e, a, l);
          }
    }
  }
  function mt(e, t, a) {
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
        (oe("error", e), oe("load", e));
        var l = !1,
          n = !1,
          c;
        for (c in a)
          if (a.hasOwnProperty(c)) {
            var s = a[c];
            if (s != null)
              switch (c) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  Ee(e, t, c, s, a, null);
              }
          }
        (n && Ee(e, t, "srcSet", a.srcSet, a, null), l && Ee(e, t, "src", a.src, a, null));
        return;
      case "input":
        oe("invalid", e);
        var m = (c = s = n = null),
          v = null,
          M = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var C = a[l];
            if (C != null)
              switch (l) {
                case "name":
                  n = C;
                  break;
                case "type":
                  s = C;
                  break;
                case "checked":
                  v = C;
                  break;
                case "defaultChecked":
                  M = C;
                  break;
                case "value":
                  c = C;
                  break;
                case "defaultValue":
                  m = C;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (C != null) throw Error(o(137, t));
                  break;
                default:
                  Ee(e, t, l, C, a, null);
              }
          }
        Tf(e, c, m, v, M, s, n, !1);
        return;
      case "select":
        (oe("invalid", e), (l = s = c = null));
        for (n in a)
          if (a.hasOwnProperty(n) && ((m = a[n]), m != null))
            switch (n) {
              case "value":
                c = m;
                break;
              case "defaultValue":
                s = m;
                break;
              case "multiple":
                l = m;
              default:
                Ee(e, t, n, m, a, null);
            }
        ((t = c), (a = s), (e.multiple = !!l), t != null ? Vl(e, !!l, t, !1) : a != null && Vl(e, !!l, a, !0));
        return;
      case "textarea":
        (oe("invalid", e), (c = n = l = null));
        for (s in a)
          if (a.hasOwnProperty(s) && ((m = a[s]), m != null))
            switch (s) {
              case "value":
                l = m;
                break;
              case "defaultValue":
                n = m;
                break;
              case "children":
                c = m;
                break;
              case "dangerouslySetInnerHTML":
                if (m != null) throw Error(o(91));
                break;
              default:
                Ee(e, t, s, m, a, null);
            }
        Cf(e, l, n, c);
        return;
      case "option":
        for (v in a)
          a.hasOwnProperty(v) &&
            ((l = a[v]), l != null) &&
            (v === "selected"
              ? (e.selected = l && typeof l != "function" && typeof l != "symbol")
              : Ee(e, t, v, l, a, null));
        return;
      case "dialog":
        (oe("beforetoggle", e), oe("toggle", e), oe("cancel", e), oe("close", e));
        break;
      case "iframe":
      case "object":
        oe("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < ji.length; l++) oe(ji[l], e);
        break;
      case "image":
        (oe("error", e), oe("load", e));
        break;
      case "details":
        oe("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        (oe("error", e), oe("load", e));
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
        for (M in a)
          if (a.hasOwnProperty(M) && ((l = a[M]), l != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                Ee(e, t, M, l, a, null);
            }
        return;
      default:
        if (ur(t)) {
          for (C in a) a.hasOwnProperty(C) && ((l = a[C]), l !== void 0 && $o(e, t, C, l, a, void 0));
          return;
        }
    }
    for (m in a) a.hasOwnProperty(m) && ((l = a[m]), l != null && Ee(e, t, m, l, a, null));
  }
  function Yg(e, t, a, l) {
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
        var n = null,
          c = null,
          s = null,
          m = null,
          v = null,
          M = null,
          C = null;
        for (E in a) {
          var _ = a[E];
          if (a.hasOwnProperty(E) && _ != null)
            switch (E) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                v = _;
              default:
                l.hasOwnProperty(E) || Ee(e, t, E, null, l, _);
            }
        }
        for (var z in l) {
          var E = l[z];
          if (((_ = a[z]), l.hasOwnProperty(z) && (E != null || _ != null)))
            switch (z) {
              case "type":
                c = E;
                break;
              case "name":
                n = E;
                break;
              case "checked":
                M = E;
                break;
              case "defaultChecked":
                C = E;
                break;
              case "value":
                s = E;
                break;
              case "defaultValue":
                m = E;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null) throw Error(o(137, t));
                break;
              default:
                E !== _ && Ee(e, t, z, E, l, _);
            }
        }
        ir(e, s, m, v, M, C, c, n);
        return;
      case "select":
        E = s = m = z = null;
        for (c in a)
          if (((v = a[c]), a.hasOwnProperty(c) && v != null))
            switch (c) {
              case "value":
                break;
              case "multiple":
                E = v;
              default:
                l.hasOwnProperty(c) || Ee(e, t, c, null, l, v);
            }
        for (n in l)
          if (((c = l[n]), (v = a[n]), l.hasOwnProperty(n) && (c != null || v != null)))
            switch (n) {
              case "value":
                z = c;
                break;
              case "defaultValue":
                m = c;
                break;
              case "multiple":
                s = c;
              default:
                c !== v && Ee(e, t, n, c, l, v);
            }
        ((t = m),
          (a = s),
          (l = E),
          z != null ? Vl(e, !!a, z, !1) : !!l != !!a && (t != null ? Vl(e, !!a, t, !0) : Vl(e, !!a, a ? [] : "", !1)));
        return;
      case "textarea":
        E = z = null;
        for (m in a)
          if (((n = a[m]), a.hasOwnProperty(m) && n != null && !l.hasOwnProperty(m)))
            switch (m) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ee(e, t, m, null, l, n);
            }
        for (s in l)
          if (((n = l[s]), (c = a[s]), l.hasOwnProperty(s) && (n != null || c != null)))
            switch (s) {
              case "value":
                z = n;
                break;
              case "defaultValue":
                E = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(o(91));
                break;
              default:
                n !== c && Ee(e, t, s, n, l, c);
            }
        Af(e, z, E);
        return;
      case "option":
        for (var Q in a)
          ((z = a[Q]),
            a.hasOwnProperty(Q) &&
              z != null &&
              !l.hasOwnProperty(Q) &&
              (Q === "selected" ? (e.selected = !1) : Ee(e, t, Q, null, l, z)));
        for (v in l)
          ((z = l[v]),
            (E = a[v]),
            l.hasOwnProperty(v) &&
              z !== E &&
              (z != null || E != null) &&
              (v === "selected"
                ? (e.selected = z && typeof z != "function" && typeof z != "symbol")
                : Ee(e, t, v, z, l, E)));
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
        for (var I in a)
          ((z = a[I]), a.hasOwnProperty(I) && z != null && !l.hasOwnProperty(I) && Ee(e, t, I, null, l, z));
        for (M in l)
          if (((z = l[M]), (E = a[M]), l.hasOwnProperty(M) && z !== E && (z != null || E != null)))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null) throw Error(o(137, t));
                break;
              default:
                Ee(e, t, M, z, l, E);
            }
        return;
      default:
        if (ur(t)) {
          for (var Te in a)
            ((z = a[Te]), a.hasOwnProperty(Te) && z !== void 0 && !l.hasOwnProperty(Te) && $o(e, t, Te, void 0, l, z));
          for (C in l)
            ((z = l[C]),
              (E = a[C]),
              !l.hasOwnProperty(C) || z === E || (z === void 0 && E === void 0) || $o(e, t, C, z, l, E));
          return;
        }
    }
    for (var S in a) ((z = a[S]), a.hasOwnProperty(S) && z != null && !l.hasOwnProperty(S) && Ee(e, t, S, null, l, z));
    for (_ in l)
      ((z = l[_]), (E = a[_]), !l.hasOwnProperty(_) || z === E || (z == null && E == null) || Ee(e, t, _, z, l, E));
  }
  function Dh(e) {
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
  function Lg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var n = a[l],
          c = n.transferSize,
          s = n.initiatorType,
          m = n.duration;
        if (c && m && Dh(s)) {
          for (s = 0, m = n.responseEnd, l += 1; l < a.length; l++) {
            var v = a[l],
              M = v.startTime;
            if (M > m) break;
            var C = v.transferSize,
              _ = v.initiatorType;
            C && Dh(_) && ((v = v.responseEnd), (s += C * (v < m ? 1 : (m - M) / (v - M))));
          }
          if ((--l, (t += (8 * (c + s)) / (n.duration / 1e3)), e++, 10 < e)) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && ((e = navigator.connection.downlink), typeof e == "number") ? e : 5;
  }
  var Jo = null,
    Wo = null;
  function nu(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Rh(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Uh(e, t) {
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
  function Fo(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      typeof t.children == "bigint" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Io = null;
  function Gg() {
    var e = window.event;
    return e && e.type === "popstate" ? (e === Io ? !1 : ((Io = e), !0)) : ((Io = null), !1);
  }
  var Hh = typeof setTimeout == "function" ? setTimeout : void 0,
    Xg = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Bh = typeof Promise == "function" ? Promise : void 0,
    Vg =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Bh < "u"
          ? function (e) {
              return Bh.resolve(null).then(e).catch(Qg);
            }
          : Hh;
  function Qg(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function tl(e) {
    return e === "head";
  }
  function qh(e, t) {
    var a = t,
      l = 0;
    do {
      var n = a.nextSibling;
      if ((e.removeChild(a), n && n.nodeType === 8))
        if (((a = n.data), a === "/$" || a === "/&")) {
          if (l === 0) {
            (e.removeChild(n), jn(t));
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&") l++;
        else if (a === "html") zi(e.ownerDocument.documentElement);
        else if (a === "head") {
          ((a = e.ownerDocument.head), zi(a));
          for (var c = a.firstChild; c;) {
            var s = c.nextSibling,
              m = c.nodeName;
            (c[Xn] ||
              m === "SCRIPT" ||
              m === "STYLE" ||
              (m === "LINK" && c.rel.toLowerCase() === "stylesheet") ||
              a.removeChild(c),
              (c = s));
          }
        } else a === "body" && zi(e.ownerDocument.body);
      a = n;
    } while (a);
    jn(t);
  }
  function Yh(e, t) {
    var a = e;
    e = 0;
    do {
      var l = a.nextSibling;
      if (
        (a.nodeType === 1
          ? t
            ? ((a._stashedDisplay = a.style.display), (a.style.display = "none"))
            : ((a.style.display = a._stashedDisplay || ""),
              a.getAttribute("style") === "" && a.removeAttribute("style"))
          : a.nodeType === 3 &&
            (t ? ((a._stashedText = a.nodeValue), (a.nodeValue = "")) : (a.nodeValue = a._stashedText || "")),
        l && l.nodeType === 8)
      )
        if (((a = l.data), a === "/$")) {
          if (e === 0) break;
          e--;
        } else (a !== "$" && a !== "$?" && a !== "$~" && a !== "$!") || e++;
      a = l;
    } while (a);
  }
  function Po(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
      var a = t;
      switch (((t = t.nextSibling), a.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (Po(a), lr(a));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(a);
    }
  }
  function Zg(e, t, a, l) {
    for (; e.nodeType === 1;) {
      var n = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
      } else if (l) {
        if (!e[Xn])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (((c = e.getAttribute("rel")), c === "stylesheet" && e.hasAttribute("data-precedence"))) break;
              if (
                c !== n.rel ||
                e.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) ||
                e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) ||
                e.getAttribute("title") !== (n.title == null ? null : n.title)
              )
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (
                ((c = e.getAttribute("src")),
                (c !== (n.src == null ? null : n.src) ||
                  e.getAttribute("type") !== (n.type == null ? null : n.type) ||
                  e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) &&
                  c &&
                  e.hasAttribute("async") &&
                  !e.hasAttribute("itemprop"))
              )
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var c = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === c) return e;
      } else return e;
      if (((e = $t(e.nextSibling)), e === null)) break;
    }
    return null;
  }
  function Kg(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3;)
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a) ||
        ((e = $t(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function Lh(e, t) {
    for (; e.nodeType !== 8;)
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t) ||
        ((e = $t(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function es(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function ts(e) {
    return e.data === "$!" || (e.data === "$?" && e.ownerDocument.readyState !== "loading");
  }
  function $g(e, t) {
    var a = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || a.readyState !== "loading") t();
    else {
      var l = function () {
        (t(), a.removeEventListener("DOMContentLoaded", l));
      };
      (a.addEventListener("DOMContentLoaded", l), (e._reactRetry = l));
    }
  }
  function $t(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (((t = e.data), t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F"))
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var as = null;
  function Gh(e) {
    e = e.nextSibling;
    for (var t = 0; e;) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0) return $t(e.nextSibling);
          t--;
        } else (a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&") || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Xh(e) {
    e = e.previousSibling;
    for (var t = 0; e;) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return e;
          t--;
        } else (a !== "/$" && a !== "/&") || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Vh(e, t, a) {
    switch (((t = nu(a)), e)) {
      case "html":
        if (((e = t.documentElement), !e)) throw Error(o(452));
        return e;
      case "head":
        if (((e = t.head), !e)) throw Error(o(453));
        return e;
      case "body":
        if (((e = t.body), !e)) throw Error(o(454));
        return e;
      default:
        throw Error(o(451));
    }
  }
  function zi(e) {
    for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
    lr(e);
  }
  var Jt = new Map(),
    Qh = new Set();
  function iu(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Ta = Y.d;
  Y.d = { f: Jg, r: Wg, D: Fg, C: Ig, L: Pg, m: eb, X: ab, S: tb, M: lb };
  function Jg() {
    var e = Ta.f(),
      t = Wc();
    return e || t;
  }
  function Wg(e) {
    var t = Ll(e);
    t !== null && t.tag === 5 && t.type === "form" ? r0(t) : Ta.r(e);
  }
  var yn = typeof document > "u" ? null : document;
  function Zh(e, t, a) {
    var l = yn;
    if (l && typeof t == "string" && t) {
      var n = Lt(t);
      ((n = 'link[rel="' + e + '"][href="' + n + '"]'),
        typeof a == "string" && (n += '[crossorigin="' + a + '"]'),
        Qh.has(n) ||
          (Qh.add(n),
          (e = { rel: e, crossOrigin: a, href: t }),
          l.querySelector(n) === null &&
            ((t = l.createElement("link")), mt(t, "link", e), it(t), l.head.appendChild(t))));
    }
  }
  function Fg(e) {
    (Ta.D(e), Zh("dns-prefetch", e, null));
  }
  function Ig(e, t) {
    (Ta.C(e, t), Zh("preconnect", e, t));
  }
  function Pg(e, t, a) {
    Ta.L(e, t, a);
    var l = yn;
    if (l && e && t) {
      var n = 'link[rel="preload"][as="' + Lt(t) + '"]';
      t === "image" && a && a.imageSrcSet
        ? ((n += '[imagesrcset="' + Lt(a.imageSrcSet) + '"]'),
          typeof a.imageSizes == "string" && (n += '[imagesizes="' + Lt(a.imageSizes) + '"]'))
        : (n += '[href="' + Lt(e) + '"]');
      var c = n;
      switch (t) {
        case "style":
          c = wn(e);
          break;
        case "script":
          c = Sn(e);
      }
      Jt.has(c) ||
        ((e = k({ rel: "preload", href: t === "image" && a && a.imageSrcSet ? void 0 : e, as: t }, a)),
        Jt.set(c, e),
        l.querySelector(n) !== null ||
          (t === "style" && l.querySelector(Ni(c))) ||
          (t === "script" && l.querySelector(ki(c))) ||
          ((t = l.createElement("link")), mt(t, "link", e), it(t), l.head.appendChild(t)));
    }
  }
  function eb(e, t) {
    Ta.m(e, t);
    var a = yn;
    if (a && e) {
      var l = t && typeof t.as == "string" ? t.as : "script",
        n = 'link[rel="modulepreload"][as="' + Lt(l) + '"][href="' + Lt(e) + '"]',
        c = n;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          c = Sn(e);
      }
      if (!Jt.has(c) && ((e = k({ rel: "modulepreload", href: e }, t)), Jt.set(c, e), a.querySelector(n) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(ki(c))) return;
        }
        ((l = a.createElement("link")), mt(l, "link", e), it(l), a.head.appendChild(l));
      }
    }
  }
  function tb(e, t, a) {
    Ta.S(e, t, a);
    var l = yn;
    if (l && e) {
      var n = Gl(l).hoistableStyles,
        c = wn(e);
      t = t || "default";
      var s = n.get(c);
      if (!s) {
        var m = { loading: 0, preload: null };
        if ((s = l.querySelector(Ni(c)))) m.loading = 5;
        else {
          ((e = k({ rel: "stylesheet", href: e, "data-precedence": t }, a)), (a = Jt.get(c)) && ls(e, a));
          var v = (s = l.createElement("link"));
          (it(v),
            mt(v, "link", e),
            (v._p = new Promise(function (M, C) {
              ((v.onload = M), (v.onerror = C));
            })),
            v.addEventListener("load", function () {
              m.loading |= 1;
            }),
            v.addEventListener("error", function () {
              m.loading |= 2;
            }),
            (m.loading |= 4),
            cu(s, t, l));
        }
        ((s = { type: "stylesheet", instance: s, count: 1, state: m }), n.set(c, s));
      }
    }
  }
  function ab(e, t) {
    Ta.X(e, t);
    var a = yn;
    if (a && e) {
      var l = Gl(a).hoistableScripts,
        n = Sn(e),
        c = l.get(n);
      c ||
        ((c = a.querySelector(ki(n))),
        c ||
          ((e = k({ src: e, async: !0 }, t)),
          (t = Jt.get(n)) && ns(e, t),
          (c = a.createElement("script")),
          it(c),
          mt(c, "link", e),
          a.head.appendChild(c)),
        (c = { type: "script", instance: c, count: 1, state: null }),
        l.set(n, c));
    }
  }
  function lb(e, t) {
    Ta.M(e, t);
    var a = yn;
    if (a && e) {
      var l = Gl(a).hoistableScripts,
        n = Sn(e),
        c = l.get(n);
      c ||
        ((c = a.querySelector(ki(n))),
        c ||
          ((e = k({ src: e, async: !0, type: "module" }, t)),
          (t = Jt.get(n)) && ns(e, t),
          (c = a.createElement("script")),
          it(c),
          mt(c, "link", e),
          a.head.appendChild(c)),
        (c = { type: "script", instance: c, count: 1, state: null }),
        l.set(n, c));
    }
  }
  function Kh(e, t, a, l) {
    var n = (n = ie.current) ? iu(n) : null;
    if (!n) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string"
          ? ((t = wn(a.href)),
            (a = Gl(n).hoistableStyles),
            (l = a.get(t)),
            l || ((l = { type: "style", instance: null, count: 0, state: null }), a.set(t, l)),
            l)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = wn(a.href);
          var c = Gl(n).hoistableStyles,
            s = c.get(e);
          if (
            (s ||
              ((n = n.ownerDocument || n),
              (s = { type: "stylesheet", instance: null, count: 0, state: { loading: 0, preload: null } }),
              c.set(e, s),
              (c = n.querySelector(Ni(e))) && !c._p && ((s.instance = c), (s.state.loading = 5)),
              Jt.has(e) ||
                ((a = {
                  rel: "preload",
                  as: "style",
                  href: a.href,
                  crossOrigin: a.crossOrigin,
                  integrity: a.integrity,
                  media: a.media,
                  hrefLang: a.hrefLang,
                  referrerPolicy: a.referrerPolicy,
                }),
                Jt.set(e, a),
                c || nb(n, e, a, s.state))),
            t && l === null)
          )
            throw Error(o(528, ""));
          return s;
        }
        if (t && l !== null) throw Error(o(529, ""));
        return null;
      case "script":
        return (
          (t = a.async),
          (a = a.src),
          typeof a == "string" && t && typeof t != "function" && typeof t != "symbol"
            ? ((t = Sn(a)),
              (a = Gl(n).hoistableScripts),
              (l = a.get(t)),
              l || ((l = { type: "script", instance: null, count: 0, state: null }), a.set(t, l)),
              l)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(o(444, e));
    }
  }
  function wn(e) {
    return 'href="' + Lt(e) + '"';
  }
  function Ni(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function $h(e) {
    return k({}, e, { "data-precedence": e.precedence, precedence: null });
  }
  function nb(e, t, a, l) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]")
      ? (l.loading = 1)
      : ((t = e.createElement("link")),
        (l.preload = t),
        t.addEventListener("load", function () {
          return (l.loading |= 1);
        }),
        t.addEventListener("error", function () {
          return (l.loading |= 2);
        }),
        mt(t, "link", a),
        it(t),
        e.head.appendChild(t));
  }
  function Sn(e) {
    return '[src="' + Lt(e) + '"]';
  }
  function ki(e) {
    return "script[async]" + e;
  }
  function Jh(e, t, a) {
    if ((t.count++, t.instance === null))
      switch (t.type) {
        case "style":
          var l = e.querySelector('style[data-href~="' + Lt(a.href) + '"]');
          if (l) return ((t.instance = l), it(l), l);
          var n = k({}, a, { "data-href": a.href, "data-precedence": a.precedence, href: null, precedence: null });
          return (
            (l = (e.ownerDocument || e).createElement("style")),
            it(l),
            mt(l, "style", n),
            cu(l, a.precedence, e),
            (t.instance = l)
          );
        case "stylesheet":
          n = wn(a.href);
          var c = e.querySelector(Ni(n));
          if (c) return ((t.state.loading |= 4), (t.instance = c), it(c), c);
          ((l = $h(a)), (n = Jt.get(n)) && ls(l, n), (c = (e.ownerDocument || e).createElement("link")), it(c));
          var s = c;
          return (
            (s._p = new Promise(function (m, v) {
              ((s.onload = m), (s.onerror = v));
            })),
            mt(c, "link", l),
            (t.state.loading |= 4),
            cu(c, a.precedence, e),
            (t.instance = c)
          );
        case "script":
          return (
            (c = Sn(a.src)),
            (n = e.querySelector(ki(c)))
              ? ((t.instance = n), it(n), n)
              : ((l = a),
                (n = Jt.get(c)) && ((l = k({}, a)), ns(l, n)),
                (e = e.ownerDocument || e),
                (n = e.createElement("script")),
                it(n),
                mt(n, "link", l),
                e.head.appendChild(n),
                (t.instance = n))
          );
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" &&
        (t.state.loading & 4) === 0 &&
        ((l = t.instance), (t.state.loading |= 4), cu(l, a.precedence, e));
    return t.instance;
  }
  function cu(e, t, a) {
    for (
      var l = a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),
        n = l.length ? l[l.length - 1] : null,
        c = n,
        s = 0;
      s < l.length;
      s++
    ) {
      var m = l[s];
      if (m.dataset.precedence === t) c = m;
      else if (c !== n) break;
    }
    c
      ? c.parentNode.insertBefore(e, c.nextSibling)
      : ((t = a.nodeType === 9 ? a.head : a), t.insertBefore(e, t.firstChild));
  }
  function ls(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.title == null && (e.title = t.title));
  }
  function ns(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.integrity == null && (e.integrity = t.integrity));
  }
  var uu = null;
  function Wh(e, t, a) {
    if (uu === null) {
      var l = new Map(),
        n = (uu = new Map());
      n.set(a, l);
    } else ((n = uu), (l = n.get(a)), l || ((l = new Map()), n.set(a, l)));
    if (l.has(e)) return l;
    for (l.set(e, null), a = a.getElementsByTagName(e), n = 0; n < a.length; n++) {
      var c = a[n];
      if (
        !(c[Xn] || c[ft] || (e === "link" && c.getAttribute("rel") === "stylesheet")) &&
        c.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var s = c.getAttribute(t) || "";
        s = e + s;
        var m = l.get(s);
        m ? m.push(c) : l.set(s, [c]);
      }
    }
    return l;
  }
  function Fh(e, t, a) {
    ((e = e.ownerDocument || e), e.head.insertBefore(a, t === "title" ? e.querySelector("head > title") : null));
  }
  function ib(e, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
        return t.rel === "stylesheet" ? ((e = t.disabled), typeof t.precedence == "string" && e == null) : !0;
      case "script":
        if (
          t.async &&
          typeof t.async != "function" &&
          typeof t.async != "symbol" &&
          !t.onLoad &&
          !t.onError &&
          t.src &&
          typeof t.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function Ih(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function cb(e, t, a, l) {
    if (
      a.type === "stylesheet" &&
      (typeof l.media != "string" || matchMedia(l.media).matches !== !1) &&
      (a.state.loading & 4) === 0
    ) {
      if (a.instance === null) {
        var n = wn(l.href),
          c = t.querySelector(Ni(n));
        if (c) {
          ((t = c._p),
            t !== null &&
              typeof t == "object" &&
              typeof t.then == "function" &&
              (e.count++, (e = ru.bind(e)), t.then(e, e)),
            (a.state.loading |= 4),
            (a.instance = c),
            it(c));
          return;
        }
        ((c = t.ownerDocument || t), (l = $h(l)), (n = Jt.get(n)) && ls(l, n), (c = c.createElement("link")), it(c));
        var s = c;
        ((s._p = new Promise(function (m, v) {
          ((s.onload = m), (s.onerror = v));
        })),
          mt(c, "link", l),
          (a.instance = c));
      }
      (e.stylesheets === null && (e.stylesheets = new Map()),
        e.stylesheets.set(a, t),
        (t = a.state.preload) &&
          (a.state.loading & 3) === 0 &&
          (e.count++, (a = ru.bind(e)), t.addEventListener("load", a), t.addEventListener("error", a)));
    }
  }
  var is = 0;
  function ub(e, t) {
    return (
      e.stylesheets && e.count === 0 && su(e, e.stylesheets),
      0 < e.count || 0 < e.imgCount
        ? function (a) {
            var l = setTimeout(function () {
              if ((e.stylesheets && su(e, e.stylesheets), e.unsuspend)) {
                var c = e.unsuspend;
                ((e.unsuspend = null), c());
              }
            }, 6e4 + t);
            0 < e.imgBytes && is === 0 && (is = 62500 * Lg());
            var n = setTimeout(
              function () {
                if (
                  ((e.waitingForImages = !1), e.count === 0 && (e.stylesheets && su(e, e.stylesheets), e.unsuspend))
                ) {
                  var c = e.unsuspend;
                  ((e.unsuspend = null), c());
                }
              },
              (e.imgBytes > is ? 50 : 800) + t,
            );
            return (
              (e.unsuspend = a),
              function () {
                ((e.unsuspend = null), clearTimeout(l), clearTimeout(n));
              }
            );
          }
        : null
    );
  }
  function ru() {
    if ((this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))) {
      if (this.stylesheets) su(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        ((this.unsuspend = null), e());
      }
    }
  }
  var ou = null;
  function su(e, t) {
    ((e.stylesheets = null),
      e.unsuspend !== null && (e.count++, (ou = new Map()), t.forEach(rb, e), (ou = null), ru.call(e)));
  }
  function rb(e, t) {
    if (!(t.state.loading & 4)) {
      var a = ou.get(e);
      if (a) var l = a.get(null);
      else {
        ((a = new Map()), ou.set(e, a));
        for (var n = e.querySelectorAll("link[data-precedence],style[data-precedence]"), c = 0; c < n.length; c++) {
          var s = n[c];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (a.set(s.dataset.precedence, s), (l = s));
        }
        l && a.set(null, l);
      }
      ((n = t.instance),
        (s = n.getAttribute("data-precedence")),
        (c = a.get(s) || l),
        c === l && a.set(null, n),
        a.set(s, n),
        this.count++,
        (l = ru.bind(this)),
        n.addEventListener("load", l),
        n.addEventListener("error", l),
        c
          ? c.parentNode.insertBefore(n, c.nextSibling)
          : ((e = e.nodeType === 9 ? e.head : e), e.insertBefore(n, e.firstChild)),
        (t.state.loading |= 4));
    }
  }
  var Ei = { $$typeof: ue, Provider: null, Consumer: null, _currentValue: W, _currentValue2: W, _threadCount: 0 };
  function ob(e, t, a, l, n, c, s, m, v) {
    ((this.tag = 1),
      (this.containerInfo = e),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null),
      (this.callbackPriority = 0),
      (this.expirationTimes = Pu(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Pu(0)),
      (this.hiddenUpdates = Pu(null)),
      (this.identifierPrefix = l),
      (this.onUncaughtError = n),
      (this.onCaughtError = c),
      (this.onRecoverableError = s),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = v),
      (this.incompleteTransitions = new Map()));
  }
  function Ph(e, t, a, l, n, c, s, m, v, M, C, _) {
    return (
      (e = new ob(e, t, a, s, v, M, C, _, m)),
      (t = 1),
      c === !0 && (t |= 24),
      (c = Ot(3, null, null, t)),
      (e.current = c),
      (c.stateNode = e),
      (t = Hr()),
      t.refCount++,
      (e.pooledCache = t),
      t.refCount++,
      (c.memoizedState = { element: l, isDehydrated: a, cache: t }),
      Lr(c),
      e
    );
  }
  function e1(e) {
    return e ? ((e = Il), e) : Il;
  }
  function t1(e, t, a, l, n, c) {
    ((n = e1(n)),
      l.context === null ? (l.context = n) : (l.pendingContext = n),
      (l = Va(t)),
      (l.payload = { element: a }),
      (c = c === void 0 ? null : c),
      c !== null && (l.callback = c),
      (a = Qa(e, l, t)),
      a !== null && (Nt(a, e, t), ci(a, e, t)));
  }
  function a1(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function cs(e, t) {
    (a1(e, t), (e = e.alternate) && a1(e, t));
  }
  function l1(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = xl(e, 67108864);
      (t !== null && Nt(t, e, 67108864), cs(e, 67108864));
    }
  }
  function n1(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ht();
      t = er(t);
      var a = xl(e, t);
      (a !== null && Nt(a, e, t), cs(e, t));
    }
  }
  var fu = !0;
  function sb(e, t, a, l) {
    var n = T.T;
    T.T = null;
    var c = Y.p;
    try {
      ((Y.p = 2), us(e, t, a, l));
    } finally {
      ((Y.p = c), (T.T = n));
    }
  }
  function fb(e, t, a, l) {
    var n = T.T;
    T.T = null;
    var c = Y.p;
    try {
      ((Y.p = 8), us(e, t, a, l));
    } finally {
      ((Y.p = c), (T.T = n));
    }
  }
  function us(e, t, a, l) {
    if (fu) {
      var n = rs(l);
      if (n === null) (Ko(e, t, l, du, a), c1(e, l));
      else if (hb(n, e, t, a, l)) l.stopPropagation();
      else if ((c1(e, l), t & 4 && -1 < db.indexOf(e))) {
        for (; n !== null;) {
          var c = Ll(n);
          if (c !== null)
            switch (c.tag) {
              case 3:
                if (((c = c.stateNode), c.current.memoizedState.isDehydrated)) {
                  var s = hl(c.pendingLanes);
                  if (s !== 0) {
                    var m = c;
                    for (m.pendingLanes |= 2, m.entangledLanes |= 2; s;) {
                      var v = 1 << (31 - At(s));
                      ((m.entanglements[1] |= v), (s &= ~v));
                    }
                    (ua(c), (ve & 6) === 0 && (($c = gt() + 500), Si(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((m = xl(c, 2)), m !== null && Nt(m, c, 2), Wc(), cs(c, 2));
            }
          if (((c = rs(l)), c === null && Ko(e, t, l, du, a), c === n)) break;
          n = c;
        }
        n !== null && l.stopPropagation();
      } else Ko(e, t, l, null, a);
    }
  }
  function rs(e) {
    return ((e = or(e)), os(e));
  }
  var du = null;
  function os(e) {
    if (((du = null), (e = Yl(e)), e !== null)) {
      var t = g(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (((e = p(t)), e !== null)) return e;
          e = null;
        } else if (a === 31) {
          if (((e = h(t)), e !== null)) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return ((du = e), null);
  }
  function i1(e) {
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
      case "resize":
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
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Fp()) {
          case hf:
            return 2;
          case pf:
            return 8;
          case tc:
          case Ip:
            return 32;
          case mf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var ss = !1,
    al = null,
    ll = null,
    nl = null,
    Ti = new Map(),
    Ai = new Map(),
    il = [],
    db =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function c1(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        al = null;
        break;
      case "dragenter":
      case "dragleave":
        ll = null;
        break;
      case "mouseover":
      case "mouseout":
        nl = null;
        break;
      case "pointerover":
      case "pointerout":
        Ti.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ai.delete(t.pointerId);
    }
  }
  function Ci(e, t, a, l, n, c) {
    return e === null || e.nativeEvent !== c
      ? ((e = { blockedOn: t, domEventName: a, eventSystemFlags: l, nativeEvent: c, targetContainers: [n] }),
        t !== null && ((t = Ll(t)), t !== null && l1(t)),
        e)
      : ((e.eventSystemFlags |= l), (t = e.targetContainers), n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function hb(e, t, a, l, n) {
    switch (t) {
      case "focusin":
        return ((al = Ci(al, e, t, a, l, n)), !0);
      case "dragenter":
        return ((ll = Ci(ll, e, t, a, l, n)), !0);
      case "mouseover":
        return ((nl = Ci(nl, e, t, a, l, n)), !0);
      case "pointerover":
        var c = n.pointerId;
        return (Ti.set(c, Ci(Ti.get(c) || null, e, t, a, l, n)), !0);
      case "gotpointercapture":
        return ((c = n.pointerId), Ai.set(c, Ci(Ai.get(c) || null, e, t, a, l, n)), !0);
    }
    return !1;
  }
  function u1(e) {
    var t = Yl(e.target);
    if (t !== null) {
      var a = g(t);
      if (a !== null) {
        if (((t = a.tag), t === 13)) {
          if (((t = p(a)), t !== null)) {
            ((e.blockedOn = t),
              wf(e.priority, function () {
                n1(a);
              }));
            return;
          }
        } else if (t === 31) {
          if (((t = h(a)), t !== null)) {
            ((e.blockedOn = t),
              wf(e.priority, function () {
                n1(a);
              }));
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function hu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length;) {
      var a = rs(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var l = new a.constructor(a.type, a);
        ((rr = l), a.target.dispatchEvent(l), (rr = null));
      } else return ((t = Ll(a)), t !== null && l1(t), (e.blockedOn = a), !1);
      t.shift();
    }
    return !0;
  }
  function r1(e, t, a) {
    hu(e) && a.delete(t);
  }
  function pb() {
    ((ss = !1),
      al !== null && hu(al) && (al = null),
      ll !== null && hu(ll) && (ll = null),
      nl !== null && hu(nl) && (nl = null),
      Ti.forEach(r1),
      Ai.forEach(r1));
  }
  function pu(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null), ss || ((ss = !0), i.unstable_scheduleCallback(i.unstable_NormalPriority, pb)));
  }
  var mu = null;
  function o1(e) {
    mu !== e &&
      ((mu = e),
      i.unstable_scheduleCallback(i.unstable_NormalPriority, function () {
        mu === e && (mu = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t],
            l = e[t + 1],
            n = e[t + 2];
          if (typeof l != "function") {
            if (os(l || a) === null) continue;
            break;
          }
          var c = Ll(a);
          c !== null && (e.splice(t, 3), (t -= 3), uo(c, { pending: !0, data: n, method: a.method, action: l }, l, n));
        }
      }));
  }
  function jn(e) {
    function t(v) {
      return pu(v, e);
    }
    (al !== null && pu(al, e), ll !== null && pu(ll, e), nl !== null && pu(nl, e), Ti.forEach(t), Ai.forEach(t));
    for (var a = 0; a < il.length; a++) {
      var l = il[a];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < il.length && ((a = il[0]), a.blockedOn === null);) (u1(a), a.blockedOn === null && il.shift());
    if (((a = (e.ownerDocument || e).$$reactFormReplay), a != null))
      for (l = 0; l < a.length; l += 3) {
        var n = a[l],
          c = a[l + 1],
          s = n[yt] || null;
        if (typeof c == "function") s || o1(a);
        else if (s) {
          var m = null;
          if (c && c.hasAttribute("formAction")) {
            if (((n = c), (s = c[yt] || null))) m = s.formAction;
            else if (os(n) !== null) continue;
          } else m = s.action;
          (typeof m == "function" ? (a[l + 1] = m) : (a.splice(l, 3), (l -= 3)), o1(a));
        }
      }
  }
  function s1() {
    function e(c) {
      c.canIntercept &&
        c.info === "react-transition" &&
        c.intercept({
          handler: function () {
            return new Promise(function (s) {
              return (n = s);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function t() {
      (n !== null && (n(), (n = null)), l || setTimeout(a, 20));
    }
    function a() {
      if (!l && !navigation.transition) {
        var c = navigation.currentEntry;
        c &&
          c.url != null &&
          navigation.navigate(c.url, { state: c.getState(), info: "react-transition", history: "replace" });
      }
    }
    if (typeof navigation == "object") {
      var l = !1,
        n = null;
      return (
        navigation.addEventListener("navigate", e),
        navigation.addEventListener("navigatesuccess", t),
        navigation.addEventListener("navigateerror", t),
        setTimeout(a, 100),
        function () {
          ((l = !0),
            navigation.removeEventListener("navigate", e),
            navigation.removeEventListener("navigatesuccess", t),
            navigation.removeEventListener("navigateerror", t),
            n !== null && (n(), (n = null)));
        }
      );
    }
  }
  function fs(e) {
    this._internalRoot = e;
  }
  ((gu.prototype.render = fs.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(o(409));
      var a = t.current,
        l = Ht();
      t1(a, l, e, t, null, null);
    }),
    (gu.prototype.unmount = fs.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          (t1(e.current, 2, null, e, null, null), Wc(), (t[ql] = null));
        }
      }));
  function gu(e) {
    this._internalRoot = e;
  }
  gu.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = yf();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < il.length && t !== 0 && t < il[a].priority; a++);
      (il.splice(a, 0, e), a === 0 && u1(e));
    }
  };
  var f1 = r.version;
  if (f1 !== "19.2.6") throw Error(o(527, f1, "19.2.6"));
  Y.findDOMNode = function (e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : ((e = Object.keys(e).join(",")), Error(o(268, e)));
    return ((e = x(t)), (e = e !== null ? N(e) : null), (e = e === null ? null : e.stateNode), e);
  };
  var mb = {
    bundleType: 0,
    version: "19.2.6",
    rendererPackageName: "react-dom",
    currentDispatcherRef: T,
    reconcilerVersion: "19.2.6",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var bu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!bu.isDisabled && bu.supportsFiber)
      try {
        ((Yn = bu.inject(mb)), (Tt = bu));
      } catch {}
  }
  return (
    (_i.createRoot = function (e, t) {
      if (!d(e)) throw Error(o(299));
      var a = !1,
        l = "",
        n = x0,
        c = v0,
        s = y0;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (a = !0),
          t.identifierPrefix !== void 0 && (l = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (n = t.onUncaughtError),
          t.onCaughtError !== void 0 && (c = t.onCaughtError),
          t.onRecoverableError !== void 0 && (s = t.onRecoverableError)),
        (t = Ph(e, 1, !1, null, null, a, l, null, n, c, s, s1)),
        (e[ql] = t.current),
        Zo(e),
        new fs(t)
      );
    }),
    (_i.hydrateRoot = function (e, t, a) {
      if (!d(e)) throw Error(o(299));
      var l = !1,
        n = "",
        c = x0,
        s = v0,
        m = y0,
        v = null;
      return (
        a != null &&
          (a.unstable_strictMode === !0 && (l = !0),
          a.identifierPrefix !== void 0 && (n = a.identifierPrefix),
          a.onUncaughtError !== void 0 && (c = a.onUncaughtError),
          a.onCaughtError !== void 0 && (s = a.onCaughtError),
          a.onRecoverableError !== void 0 && (m = a.onRecoverableError),
          a.formState !== void 0 && (v = a.formState)),
        (t = Ph(e, 1, !0, t, a ?? null, l, n, v, c, s, m, s1)),
        (t.context = e1(null)),
        (a = t.current),
        (l = Ht()),
        (l = er(l)),
        (n = Va(l)),
        (n.callback = null),
        Qa(a, n, l),
        (a = l),
        (t.current.lanes = a),
        Gn(t, a),
        ua(t),
        (e[ql] = t.current),
        Zo(e),
        new gu(t)
      );
    }),
    (_i.version = "19.2.6"),
    _i
  );
}
var w1;
function Eb() {
  if (w1) return ps.exports;
  w1 = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (r) {
        console.error(r);
      }
  }
  return (i(), (ps.exports = kb()), ps.exports);
}
var Tb = Eb();
const Ab =
  '@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:inline))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial}}}@layer theme{:root,:host{--font-sans:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";--font-mono:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;--color-red-300:oklch(80.8% .114 19.571);--color-red-400:oklch(70.4% .191 22.216);--color-red-500:oklch(63.7% .237 25.331);--color-red-600:oklch(57.7% .245 27.325);--color-red-700:oklch(50.5% .213 27.518);--color-amber-200:oklch(92.4% .12 95.746);--color-amber-300:oklch(87.9% .169 91.605);--color-amber-400:oklch(82.8% .189 84.429);--color-amber-500:oklch(76.9% .188 70.08);--color-amber-600:oklch(66.6% .179 58.318);--color-amber-700:oklch(55.5% .163 48.998);--color-yellow-300:oklch(90.5% .182 98.111);--color-yellow-400:oklch(85.2% .199 91.936);--color-green-500:oklch(72.3% .219 149.579);--color-green-700:oklch(52.7% .154 150.069);--color-sky-200:oklch(90.1% .058 230.902);--color-sky-300:oklch(82.8% .111 230.318);--color-sky-400:oklch(74.6% .16 232.661);--color-sky-500:oklch(68.5% .169 237.323);--color-sky-600:oklch(58.8% .158 241.966);--color-blue-300:oklch(80.9% .105 251.813);--color-blue-900:oklch(37.9% .146 265.522);--color-zinc-100:oklch(96.7% .001 286.375);--color-zinc-200:oklch(92% .004 286.32);--color-zinc-300:oklch(87.1% .006 286.286);--color-zinc-400:oklch(70.5% .015 286.067);--color-zinc-500:oklch(55.2% .016 285.938);--color-zinc-600:oklch(44.2% .017 285.786);--color-black:#000;--color-white:#fff;--spacing:.25rem;--text-sm:.875rem;--text-sm--line-height:calc(1.25/.875);--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--tracking-tighter:-.05em;--tracking-wide:.025em;--tracking-widest:.1em;--radius-sm:.25rem;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--animate-ping:ping 1s cubic-bezier(0,0,.2,1)infinite;--animate-pulse:pulse 2s cubic-bezier(.4,0,.6,1)infinite;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4,0,.2,1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring{outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.pointer-events-none{pointer-events:none}.visible{visibility:visible}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:calc(var(--spacing)*0)}.inset-x-0{inset-inline:calc(var(--spacing)*0)}.inset-x-1{inset-inline:calc(var(--spacing)*1)}.inset-y-0{inset-block:calc(var(--spacing)*0)}.-top-\\[1px\\]{top:-1px}.top-0{top:calc(var(--spacing)*0)}.top-0\\.5{top:calc(var(--spacing)*.5)}.top-5{top:calc(var(--spacing)*5)}.top-\\[2px\\]{top:2px}.top-\\[5px\\]{top:5px}.top-\\[8px\\]{top:8px}.top-\\[13px\\]{top:13px}.top-\\[20px\\]{top:20px}.top-\\[32px\\]{top:32px}.top-\\[36px\\]{top:36px}.top-\\[37px\\]{top:37px}.top-full{top:100%}.-right-\\[5px\\]{right:-5px}.right-1{right:calc(var(--spacing)*1)}.right-1\\.5{right:calc(var(--spacing)*1.5)}.-bottom-\\[1px\\]{bottom:-1px}.bottom-0{bottom:calc(var(--spacing)*0)}.bottom-1{bottom:calc(var(--spacing)*1)}.bottom-24{bottom:calc(var(--spacing)*24)}.bottom-\\[6px\\]{bottom:6px}.-left-\\[5px\\]{left:-5px}.-left-\\[6px\\]{left:-6px}.left-0{left:calc(var(--spacing)*0)}.left-1{left:calc(var(--spacing)*1)}.left-1\\.5{left:calc(var(--spacing)*1.5)}.left-1\\/2{left:50%}.left-3{left:calc(var(--spacing)*3)}.left-4{left:calc(var(--spacing)*4)}.left-\\[2px\\]{left:2px}.left-\\[13px\\]{left:13px}.left-\\[18px\\]{left:18px}.left-\\[58px\\]{left:58px}.z-10{z-index:10}.z-20{z-index:20}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.col-span-2{grid-column:span 2/span 2}.mx-2{margin-inline:calc(var(--spacing)*2)}.my-1\\.5{margin-block:calc(var(--spacing)*1.5)}.my-2{margin-block:calc(var(--spacing)*2)}.my-3{margin-block:calc(var(--spacing)*3)}.mt-0\\.5{margin-top:calc(var(--spacing)*.5)}.mt-1{margin-top:calc(var(--spacing)*1)}.mt-1\\.5{margin-top:calc(var(--spacing)*1.5)}.mt-2{margin-top:calc(var(--spacing)*2)}.mt-3{margin-top:calc(var(--spacing)*3)}.mt-4{margin-top:calc(var(--spacing)*4)}.mt-6{margin-top:calc(var(--spacing)*6)}.mt-auto{margin-top:auto}.mr-1{margin-right:calc(var(--spacing)*1)}.mr-6{margin-right:calc(var(--spacing)*6)}.mb-1{margin-bottom:calc(var(--spacing)*1)}.mb-1\\.5{margin-bottom:calc(var(--spacing)*1.5)}.mb-2{margin-bottom:calc(var(--spacing)*2)}.ml-1{margin-left:calc(var(--spacing)*1)}.ml-2{margin-left:calc(var(--spacing)*2)}.ml-4{margin-left:calc(var(--spacing)*4)}.ml-5{margin-left:calc(var(--spacing)*5)}.ml-auto{margin-left:auto}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-block{display:inline-block}.inline-flex{display:inline-flex}.size-3{width:calc(var(--spacing)*3);height:calc(var(--spacing)*3)}.size-4{width:calc(var(--spacing)*4);height:calc(var(--spacing)*4)}.size-6{width:calc(var(--spacing)*6);height:calc(var(--spacing)*6)}.size-\\[9px\\]{width:9px;height:9px}.size-\\[16px\\]{width:16px;height:16px}.h-6{height:calc(var(--spacing)*6)}.h-\\[6px\\]{height:6px}.h-\\[10px\\]{height:10px}.h-\\[16px\\]{height:16px}.h-\\[17px\\]{height:17px}.h-\\[18px\\]{height:18px}.h-\\[19px\\]{height:19px}.h-\\[20px\\]{height:20px}.h-\\[22px\\]{height:22px}.h-\\[23px\\]{height:23px}.h-\\[24px\\]{height:24px}.h-\\[26px\\]{height:26px}.h-\\[27px\\]{height:27px}.h-\\[28px\\]{height:28px}.h-\\[30px\\]{height:30px}.h-\\[31px\\]{height:31px}.h-\\[32px\\]{height:32px}.h-\\[34\\.5px\\]{height:34.5px}.h-\\[38px\\]{height:38px}.h-\\[46px\\]{height:46px}.h-\\[54px\\]{height:54px}.h-\\[62px\\]{height:62px}.h-\\[calc\\(100\\%-32px\\)\\]{height:calc(100% - 32px)}.h-full{height:100%}.h-px{height:1px}.min-h-0{min-height:calc(var(--spacing)*0)}.w-\\[2px\\]{width:2px}.w-\\[3px\\]{width:3px}.w-\\[4px\\]{width:4px}.w-\\[8px\\]{width:8px}.w-\\[10px\\]{width:10px}.w-\\[12px\\]{width:12px}.w-\\[14px\\]{width:14px}.w-\\[15px\\]{width:15px}.w-\\[17px\\]{width:17px}.w-\\[18px\\]{width:18px}.w-\\[25px\\]{width:25px}.w-\\[26px\\]{width:26px}.w-\\[30px\\]{width:30px}.w-\\[36px\\]{width:36px}.w-\\[38px\\]{width:38px}.w-\\[40px\\]{width:40px}.w-\\[44px\\]{width:44px}.w-\\[46px\\]{width:46px}.w-\\[52px\\]{width:52px}.w-\\[56px\\]{width:56px}.w-\\[60px\\]{width:60px}.w-\\[64px\\]{width:64px}.w-\\[66px\\]{width:66px}.w-\\[72px\\]{width:72px}.w-\\[80px\\]{width:80px}.w-\\[90px\\]{width:90px}.w-\\[92px\\]{width:92px}.w-\\[96px\\]{width:96px}.w-\\[104px\\]{width:104px}.w-\\[110px\\]{width:110px}.w-\\[112px\\]{width:112px}.w-\\[114px\\]{width:114px}.w-\\[122px\\]{width:122px}.w-\\[124px\\]{width:124px}.w-\\[130px\\]{width:130px}.w-\\[136px\\]{width:136px}.w-\\[142px\\]{width:142px}.w-\\[146px\\]{width:146px}.w-\\[156px\\]{width:156px}.w-\\[164px\\]{width:164px}.w-\\[206px\\]{width:206px}.w-\\[210px\\]{width:210px}.w-\\[254px\\]{width:254px}.w-full{width:100%}.w-max{width:max-content}.max-w-full{max-width:100%}.min-w-0{min-width:calc(var(--spacing)*0)}.min-w-48{min-width:calc(var(--spacing)*48)}.min-w-full{min-width:100%}.flex-1{flex:1}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x)var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x,)var(--tw-rotate-y,)var(--tw-rotate-z,)var(--tw-skew-x,)var(--tw-skew-y,)}.animate-ping{animation:var(--animate-ping)}.animate-pulse{animation:var(--animate-pulse)}.cursor-crosshair{cursor:crosshair}.cursor-grab{cursor:grab}.cursor-not-allowed{cursor:not-allowed}.cursor-ns-resize{cursor:ns-resize}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.resize{resize:both}.appearance-none{appearance:none}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.content-start{align-content:flex-start}.items-center{align-items:center}.items-stretch{align-items:stretch}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-1{gap:calc(var(--spacing)*1)}.gap-1\\.5{gap:calc(var(--spacing)*1.5)}.gap-2{gap:calc(var(--spacing)*2)}.gap-3{gap:calc(var(--spacing)*3)}.gap-4{gap:calc(var(--spacing)*4)}.gap-7{gap:calc(var(--spacing)*7)}.gap-\\[2px\\]{gap:2px}.gap-\\[3px\\]{gap:3px}.gap-\\[5px\\]{gap:5px}.gap-x-2{column-gap:calc(var(--spacing)*2)}.gap-y-2\\.5{row-gap:calc(var(--spacing)*2.5)}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-x-hidden{overflow-x:hidden}.overflow-y-auto{overflow-y:auto}.overflow-y-hidden{overflow-y:hidden}.rounded{border-radius:.25rem}.rounded-\\[2px\\]{border-radius:2px}.rounded-\\[3px\\]{border-radius:3px}.rounded-\\[4px\\]{border-radius:4px}.rounded-\\[5px\\]{border-radius:5px}.rounded-full{border-radius:3.40282e38px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-md{border-radius:var(--radius-md)}.rounded-sm{border-radius:var(--radius-sm)}.rounded-xl{border-radius:var(--radius-xl)}.rounded-l-\\[4px\\]{border-top-left-radius:4px;border-bottom-left-radius:4px}.rounded-r-\\[4px\\]{border-top-right-radius:4px;border-bottom-right-radius:4px}.rounded-b-\\[5px\\]{border-bottom-right-radius:5px;border-bottom-left-radius:5px}.rounded-b-lg{border-bottom-right-radius:var(--radius-lg);border-bottom-left-radius:var(--radius-lg)}.border{border-style:var(--tw-border-style);border-width:1px}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-y{border-block-style:var(--tw-border-style);border-block-width:1px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-r{border-right-style:var(--tw-border-style);border-right-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-l{border-left-style:var(--tw-border-style);border-left-width:1px}.border-dashed{--tw-border-style:dashed;border-style:dashed}.\\!border-\\[\\#1673f0\\]{border-color:#1673f0!important}.border-\\[\\#111\\]{border-color:#111}.border-amber-400{border-color:var(--color-amber-400)}.border-amber-400\\/40{border-color:#fcbb0066}@supports (color:color-mix(in lab,red,red)){.border-amber-400\\/40{border-color:color-mix(in oklab,var(--color-amber-400)40%,transparent)}}.border-black{border-color:var(--color-black)}.border-black\\/40{border-color:#0006}@supports (color:color-mix(in lab,red,red)){.border-black\\/40{border-color:color-mix(in oklab,var(--color-black)40%,transparent)}}.border-black\\/50{border-color:#00000080}@supports (color:color-mix(in lab,red,red)){.border-black\\/50{border-color:color-mix(in oklab,var(--color-black)50%,transparent)}}.border-black\\/60{border-color:#0009}@supports (color:color-mix(in lab,red,red)){.border-black\\/60{border-color:color-mix(in oklab,var(--color-black)60%,transparent)}}.border-red-300{border-color:var(--color-red-300)}.border-sky-500\\/70{border-color:#00a5efb3}@supports (color:color-mix(in lab,red,red)){.border-sky-500\\/70{border-color:color-mix(in oklab,var(--color-sky-500)70%,transparent)}}.border-white\\/5{border-color:#ffffff0d}@supports (color:color-mix(in lab,red,red)){.border-white\\/5{border-color:color-mix(in oklab,var(--color-white)5%,transparent)}}.border-white\\/10{border-color:#ffffff1a}@supports (color:color-mix(in lab,red,red)){.border-white\\/10{border-color:color-mix(in oklab,var(--color-white)10%,transparent)}}.border-white\\/15{border-color:#ffffff26}@supports (color:color-mix(in lab,red,red)){.border-white\\/15{border-color:color-mix(in oklab,var(--color-white)15%,transparent)}}.border-white\\/20{border-color:#fff3}@supports (color:color-mix(in lab,red,red)){.border-white\\/20{border-color:color-mix(in oklab,var(--color-white)20%,transparent)}}.border-white\\/30{border-color:#ffffff4d}@supports (color:color-mix(in lab,red,red)){.border-white\\/30{border-color:color-mix(in oklab,var(--color-white)30%,transparent)}}.border-white\\/80{border-color:#fffc}@supports (color:color-mix(in lab,red,red)){.border-white\\/80{border-color:color-mix(in oklab,var(--color-white)80%,transparent)}}.\\!bg-\\[\\#1f2024\\]{background-color:#1f2024!important}.bg-\\[\\#0a0a0a\\]{background-color:#0a0a0a}.bg-\\[\\#0b0c0e\\]{background-color:#0b0c0e}.bg-\\[\\#0b3a7a\\]{background-color:#0b3a7a}.bg-\\[\\#0c2139\\]{background-color:#0c2139}.bg-\\[\\#0e4a94\\]{background-color:#0e4a94}.bg-\\[\\#1b1c20\\]{background-color:#1b1c20}.bg-\\[\\#1c1d20\\]{background-color:#1c1d20}.bg-\\[\\#1d1e22\\]{background-color:#1d1e22}.bg-\\[\\#1f2024\\]{background-color:#1f2024}.bg-\\[\\#2a2b2f\\]{background-color:#2a2b2f}.bg-\\[\\#2b2c30\\]{background-color:#2b2c30}.bg-\\[\\#2b2c31\\]{background-color:#2b2c31}.bg-\\[\\#2c2d31\\]{background-color:#2c2d31}.bg-\\[\\#2e2f33\\]{background-color:#2e2f33}.bg-\\[\\#3a3b40\\]{background-color:#3a3b40}.bg-\\[\\#3a3c42\\]{background-color:#3a3c42}.bg-\\[\\#3b3b40\\]{background-color:#3b3b40}.bg-\\[\\#3d3e43\\]{background-color:#3d3e43}.bg-\\[\\#6b1d20\\]{background-color:#6b1d20}.bg-\\[\\#9c1c22\\]{background-color:#9c1c22}.bg-\\[\\#111\\]{background-color:#111}.bg-\\[\\#178a2b\\]{background-color:#178a2b}.bg-\\[\\#1561bd\\]{background-color:#1561bd}.bg-\\[\\#1668d9\\]{background-color:#1668d9}.bg-\\[\\#1673f0\\]{background-color:#1673f0}.bg-\\[\\#1683ff\\]{background-color:#1683ff}.bg-\\[\\#10192b\\]{background-color:#10192b}.bg-\\[\\#14508f\\]{background-color:#14508f}.bg-\\[\\#15171c\\]{background-color:#15171c}.bg-\\[\\#17181b\\]{background-color:#17181b}.bg-\\[\\#26272b\\]{background-color:#26272b}.bg-\\[\\#27282c\\]{background-color:#27282c}.bg-\\[\\#34363c\\]{background-color:#34363c}.bg-\\[\\#47484e\\]{background-color:#47484e}.bg-\\[\\#48494f\\]{background-color:#48494f}.bg-\\[\\#55565c\\]{background-color:#55565c}.bg-\\[\\#56575d\\]{background-color:#56575d}.bg-\\[\\#121316\\]{background-color:#121316}.bg-\\[\\#131416\\]{background-color:#131416}.bg-\\[\\#141518\\]{background-color:#141518}.bg-\\[\\#222327\\]{background-color:#222327}.bg-\\[\\#232428\\]{background-color:#232428}.bg-\\[\\#242529\\]{background-color:#242529}.bg-\\[\\#303135\\]{background-color:#303135}.bg-\\[\\#d8b10c\\]{background-color:#d8b10c}.bg-\\[\\#d5242b\\]{background-color:#d5242b}.bg-\\[\\#e58a0b\\]{background-color:#e58a0b}.bg-amber-500{background-color:var(--color-amber-500)}.bg-amber-600{background-color:var(--color-amber-600)}.bg-amber-700{background-color:var(--color-amber-700)}.bg-black{background-color:var(--color-black)}.bg-black\\/40{background-color:#0006}@supports (color:color-mix(in lab,red,red)){.bg-black\\/40{background-color:color-mix(in oklab,var(--color-black)40%,transparent)}}.bg-black\\/50{background-color:#00000080}@supports (color:color-mix(in lab,red,red)){.bg-black\\/50{background-color:color-mix(in oklab,var(--color-black)50%,transparent)}}.bg-black\\/60{background-color:#0009}@supports (color:color-mix(in lab,red,red)){.bg-black\\/60{background-color:color-mix(in oklab,var(--color-black)60%,transparent)}}.bg-black\\/70{background-color:#000000b3}@supports (color:color-mix(in lab,red,red)){.bg-black\\/70{background-color:color-mix(in oklab,var(--color-black)70%,transparent)}}.bg-black\\/75{background-color:#000000bf}@supports (color:color-mix(in lab,red,red)){.bg-black\\/75{background-color:color-mix(in oklab,var(--color-black)75%,transparent)}}.bg-blue-300\\/60{background-color:#90c5ff99}@supports (color:color-mix(in lab,red,red)){.bg-blue-300\\/60{background-color:color-mix(in oklab,var(--color-blue-300)60%,transparent)}}.bg-green-500{background-color:var(--color-green-500)}.bg-green-700{background-color:var(--color-green-700)}.bg-red-500{background-color:var(--color-red-500)}.bg-red-600{background-color:var(--color-red-600)}.bg-red-700{background-color:var(--color-red-700)}.bg-red-700\\/90{background-color:#bf000fe6}@supports (color:color-mix(in lab,red,red)){.bg-red-700\\/90{background-color:color-mix(in oklab,var(--color-red-700)90%,transparent)}}.bg-sky-200\\/25{background-color:#b8e6fe40}@supports (color:color-mix(in lab,red,red)){.bg-sky-200\\/25{background-color:color-mix(in oklab,var(--color-sky-200)25%,transparent)}}.bg-sky-600{background-color:var(--color-sky-600)}.bg-transparent{background-color:#0000}.bg-white{background-color:var(--color-white)}.bg-white\\/5{background-color:#ffffff0d}@supports (color:color-mix(in lab,red,red)){.bg-white\\/5{background-color:color-mix(in oklab,var(--color-white)5%,transparent)}}.bg-white\\/10{background-color:#ffffff1a}@supports (color:color-mix(in lab,red,red)){.bg-white\\/10{background-color:color-mix(in oklab,var(--color-white)10%,transparent)}}.bg-white\\/15{background-color:#ffffff26}@supports (color:color-mix(in lab,red,red)){.bg-white\\/15{background-color:color-mix(in oklab,var(--color-white)15%,transparent)}}.bg-yellow-300{background-color:var(--color-yellow-300)}.bg-zinc-200{background-color:var(--color-zinc-200)}.bg-zinc-600{background-color:var(--color-zinc-600)}.bg-gradient-to-b{--tw-gradient-position:to bottom in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-gradient-to-r{--tw-gradient-position:to right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.from-\\[\\#303135\\]{--tw-gradient-from:#303135;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.from-green-500{--tw-gradient-from:var(--color-green-500);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.to-\\[\\#28292d\\]{--tw-gradient-to:#28292d;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.to-yellow-400{--tw-gradient-to:var(--color-yellow-400);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.p-1{padding:calc(var(--spacing)*1)}.p-1\\.5{padding:calc(var(--spacing)*1.5)}.p-2{padding:calc(var(--spacing)*2)}.p-3{padding:calc(var(--spacing)*3)}.p-4{padding:calc(var(--spacing)*4)}.p-\\[1px\\]{padding:1px}.p-\\[2px\\]{padding:2px}.\\!px-0{padding-inline:calc(var(--spacing)*0)!important}.px-1{padding-inline:calc(var(--spacing)*1)}.px-1\\.5{padding-inline:calc(var(--spacing)*1.5)}.px-2{padding-inline:calc(var(--spacing)*2)}.px-2\\.5{padding-inline:calc(var(--spacing)*2.5)}.px-3{padding-inline:calc(var(--spacing)*3)}.px-4{padding-inline:calc(var(--spacing)*4)}.px-5{padding-inline:calc(var(--spacing)*5)}.px-9{padding-inline:calc(var(--spacing)*9)}.px-px{padding-inline:1px}.py-0\\.5{padding-block:calc(var(--spacing)*.5)}.py-1{padding-block:calc(var(--spacing)*1)}.py-1\\.5{padding-block:calc(var(--spacing)*1.5)}.py-2{padding-block:calc(var(--spacing)*2)}.py-2\\.5{padding-block:calc(var(--spacing)*2.5)}.pt-1{padding-top:calc(var(--spacing)*1)}.pt-2{padding-top:calc(var(--spacing)*2)}.pr-1{padding-right:calc(var(--spacing)*1)}.pr-6{padding-right:calc(var(--spacing)*6)}.pl-1{padding-left:calc(var(--spacing)*1)}.pl-2{padding-left:calc(var(--spacing)*2)}.pl-2\\.5{padding-left:calc(var(--spacing)*2.5)}.text-center{text-align:center}.text-left{text-align:left}.text-right{text-align:right}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-\\[8px\\]{font-size:8px}.text-\\[9px\\]{font-size:9px}.text-\\[11\\.5px\\]{font-size:11.5px}.text-\\[11px\\]{font-size:11px}.text-\\[12\\.5px\\]{font-size:12.5px}.text-\\[12px\\]{font-size:12px}.text-\\[13px\\]{font-size:13px}.text-\\[14px\\]{font-size:14px}.text-\\[15px\\]{font-size:15px}.text-\\[16px\\]{font-size:16px}.text-\\[17px\\]{font-size:17px}.text-\\[18px\\]{font-size:18px}.text-\\[21px\\]{font-size:21px}.leading-4{--tw-leading:calc(var(--spacing)*4);line-height:calc(var(--spacing)*4)}.leading-5{--tw-leading:calc(var(--spacing)*5);line-height:calc(var(--spacing)*5)}.leading-7{--tw-leading:calc(var(--spacing)*7);line-height:calc(var(--spacing)*7)}.leading-\\[9px\\]{--tw-leading:9px;line-height:9px}.leading-\\[14px\\]{--tw-leading:14px;line-height:14px}.leading-\\[22px\\]{--tw-leading:22px;line-height:22px}.leading-\\[26px\\]{--tw-leading:26px;line-height:26px}.leading-\\[32px\\]{--tw-leading:32px;line-height:32px}.leading-none{--tw-leading:1;line-height:1}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-tighter{--tw-tracking:var(--tracking-tighter);letter-spacing:var(--tracking-tighter)}.tracking-wide{--tw-tracking:var(--tracking-wide);letter-spacing:var(--tracking-wide)}.tracking-widest{--tw-tracking:var(--tracking-widest);letter-spacing:var(--tracking-widest)}.whitespace-nowrap{white-space:nowrap}.whitespace-pre{white-space:pre}.text-\\[\\#2a8cff\\]{color:#2a8cff}.text-\\[\\#ff2d35\\]{color:#ff2d35}.text-amber-200{color:var(--color-amber-200)}.text-amber-300{color:var(--color-amber-300)}.text-amber-400{color:var(--color-amber-400)}.text-black{color:var(--color-black)}.text-red-400{color:var(--color-red-400)}.text-sky-200{color:var(--color-sky-200)}.text-sky-300{color:var(--color-sky-300)}.text-sky-400{color:var(--color-sky-400)}.text-white{color:var(--color-white)}.text-zinc-100{color:var(--color-zinc-100)}.text-zinc-200{color:var(--color-zinc-200)}.text-zinc-300{color:var(--color-zinc-300)}.text-zinc-400{color:var(--color-zinc-400)}.text-zinc-500{color:var(--color-zinc-500)}.text-zinc-600{color:var(--color-zinc-600)}.uppercase{text-transform:uppercase}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal,)var(--tw-slashed-zero,)var(--tw-numeric-figure,)var(--tw-numeric-spacing,)var(--tw-numeric-fraction,)}.line-through{text-decoration-line:line-through}.accent-\\[\\#1683ff\\]{accent-color:#1683ff}.opacity-45{opacity:.45}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-70{opacity:.7}.opacity-75{opacity:.75}.opacity-80{opacity:.8}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_0_8px_\\#22c55e\\]{--tw-shadow:0 0 8px var(--tw-shadow-color,#22c55e);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_0_8px_\\#ef4444\\]{--tw-shadow:0 0 8px var(--tw-shadow-color,#ef4444);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-inner{--tw-shadow:inset 0 2px 4px 0 var(--tw-shadow-color,#0000000d);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a),0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-2{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(2px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-blue-900\\/40{--tw-shadow-color:#1c398e66}@supports (color:color-mix(in lab,red,red)){.shadow-blue-900\\/40{--tw-shadow-color:color-mix(in oklab,color-mix(in oklab,var(--color-blue-900)40%,transparent)var(--tw-shadow-alpha),transparent)}}.ring-red-400{--tw-ring-color:var(--color-red-400)}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.outline-2{outline-style:var(--tw-outline-style);outline-width:2px}.outline-amber-300{outline-color:var(--color-amber-300)}.outline-amber-400{outline-color:var(--color-amber-400)}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}.\\[scrollbar-width\\:thin\\]{scrollbar-width:thin}.group-focus-within\\:block:is(:where(.group):focus-within *){display:block}@media(hover:hover){.group-hover\\:block:is(:where(.group):hover *){display:block}.group-hover\\:border-sky-400:is(:where(.group):hover *){border-color:var(--color-sky-400)}.hover\\:bg-\\[\\#1c74dd\\]:hover{background-color:#1c74dd}.hover\\:bg-\\[\\#5a5b62\\]:hover{background-color:#5a5b62}.hover\\:bg-\\[\\#1668d9\\]:hover{background-color:#1668d9}.hover\\:bg-\\[\\#505157\\]:hover{background-color:#505157}.hover\\:bg-\\[\\#b9222a\\]:hover{background-color:#b9222a}.hover\\:bg-red-700:hover{background-color:var(--color-red-700)}.hover\\:bg-white\\/5:hover{background-color:#ffffff0d}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-white\\/5:hover{background-color:color-mix(in oklab,var(--color-white)5%,transparent)}}.hover\\:bg-white\\/10:hover{background-color:#ffffff1a}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-white\\/10:hover{background-color:color-mix(in oklab,var(--color-white)10%,transparent)}}.hover\\:text-white:hover{color:var(--color-white)}.hover\\:brightness-110:hover{--tw-brightness:brightness(110%);filter:var(--tw-blur,)var(--tw-brightness,)var(--tw-contrast,)var(--tw-grayscale,)var(--tw-hue-rotate,)var(--tw-invert,)var(--tw-saturate,)var(--tw-sepia,)var(--tw-drop-shadow,)}.hover\\:brightness-125:hover{--tw-brightness:brightness(125%);filter:var(--tw-blur,)var(--tw-brightness,)var(--tw-contrast,)var(--tw-grayscale,)var(--tw-hue-rotate,)var(--tw-invert,)var(--tw-saturate,)var(--tw-sepia,)var(--tw-drop-shadow,)}}.focus-visible\\:ring-1:focus-visible{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(1px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus-visible\\:ring-2:focus-visible{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(2px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus-visible\\:ring-sky-400:focus-visible{--tw-ring-color:var(--color-sky-400)}.disabled\\:cursor-default:disabled{cursor:default}.disabled\\:opacity-35:disabled{opacity:.35}.disabled\\:opacity-40:disabled{opacity:.4}.\\[\\&_label\\]\\:h-auto label{height:auto}.\\[\\&_label\\]\\:flex-col label{flex-direction:column}.\\[\\&_label\\]\\:items-stretch label{align-items:stretch}.\\[\\&_label\\]\\:gap-0 label{gap:calc(var(--spacing)*0)}.\\[\\&_select\\]\\:w-full select{width:100%}.\\[\\&\\>option\\]\\:bg-\\[\\#222\\]>option{background-color:#222}}body{background:#000;margin:0;font-family:Inter,system-ui,sans-serif}.hslider{appearance:none;cursor:pointer;background:0 0;height:18px}.hslider::-webkit-slider-runnable-track{background:linear-gradient(90deg,var(--c)var(--v),#45464c var(--v));border-radius:3px;height:6px}.hslider::-webkit-slider-thumb{appearance:none;background:#c9c9ce;border-radius:50%;width:15px;height:15px;margin-top:-4.5px;box-shadow:0 1px 3px #000a}.hslider::-moz-range-track{background:#45464c;border-radius:3px;height:6px}.hslider::-moz-range-thumb{background:#c9c9ce;border:0;border-radius:50%;width:14px;height:14px}.hslider.faint::-webkit-slider-runnable-track{background:0 0}.hslider.faint::-webkit-slider-thumb{border-radius:2px;width:6px;height:16px;margin-top:-5px}.hslider.faint::-moz-range-track{background:0 0}.btn{background:#1d1e22;border:1px solid #ffffff1a;border-radius:6px;height:100%;min-height:28px;padding:0 10px}.no-scrollbar{scrollbar-width:none}.no-scrollbar::-webkit-scrollbar{display:none}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-gradient-position{syntax:"*";inherits:false}@property --tw-gradient-from{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:"*";inherits:false}@property --tw-gradient-via-stops{syntax:"*";inherits:false}@property --tw-gradient-from-position{syntax:"<length-percentage>";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:"<length-percentage>";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:"<length-percentage>";inherits:false;initial-value:100%}@property --tw-leading{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-tracking{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@keyframes ping{75%,to{opacity:0;transform:scale(2)}}@keyframes pulse{50%{opacity:.5}}';
var Cb = I1();
let Es = { panel: null, dialog: null, sheet: null };
const Ts = new Set();
function Ul(i) {
  ((Es = { ...Es, ...i }), Ts.forEach((r) => r()));
}
const S1 = { get: () => Es, subscribe: (i) => (Ts.add(i), () => Ts.delete(i)) },
  Ob = () => Ul({ panel: "bpm" }),
  _b = () => Ul({ panel: "latency" }),
  Ws = () => Ul({ panel: null }),
  Fs = (i) => Ul({ dialog: i, panel: null, sheet: null }),
  Hl = (i) => Ul({ sheet: i, panel: null }),
  Db = () => Ul({ sheet: null }),
  j1 = () => Ul({ dialog: null }),
  wu = jb,
  M1 = (i) => {
    let r;
    const f = new Set(),
      o = (h, b) => {
        const x = typeof h == "function" ? h(r) : h;
        if (!Object.is(x, r)) {
          const N = r;
          ((r = (b ?? (typeof x != "object" || x === null)) ? x : Object.assign({}, r, x)), f.forEach((k) => k(r, N)));
        }
      },
      d = () => r,
      g = { setState: o, getState: d, getInitialState: () => p, subscribe: (h) => (f.add(h), () => f.delete(h)) },
      p = (r = i(o, d, g));
    return g;
  },
  Rb = (i) => (i ? M1(i) : M1),
  Ub = (i) => i;
function Hb(i, r = Ub) {
  const f = wu.useSyncExternalStore(
    i.subscribe,
    wu.useCallback(() => r(i.getState()), [i, r]),
    () => r(i.getInitialState()),
  );
  return (wu.useDebugValue(f), f);
}
const z1 = (i) => {
    const r = Rb(i),
      f = (o) => Hb(r, o);
    return (Object.assign(f, r), f);
  },
  Bb = (i) => (i ? z1(i) : z1),
  P1 = 105,
  qi = 4,
  qb = 4,
  Xe = 428,
  rl = 1600,
  En = 892,
  Et = 29,
  Yi = (60 / P1) * qi,
  Yb = Et / Yi,
  Lb = 2,
  As = [
    { name: "Intro", x1: 424, x2: 598, color: "#6b6b70" },
    { name: "Couplet", x1: 601, x2: 889, color: "#1a4cae" },
    { name: "Refrain", x1: 892, x2: 1119, color: "#b3222c" },
    { name: "Pont", x1: 1123, x2: 1362, color: "#0b6e7a" },
    { name: "Refrain", x1: 1365, x2: 1600, color: "#b3222c" },
  ],
  Mn = (i, r, f, o, d, g, p, h, b) => ({ id: i, name: r, kind: f, icon: o, region: d, clip: g, wave: p, x1: h, x2: b }),
  Gb = [
    Mn("lead", "VOX Lead", "mic", "#2e9bff", "#0d52c4", "VOX Lead_01", "#6db8ff", 487, 1424),
    Mn("comp", "VOX Comp", "mic", "#a855f7", "#432478", "VOX Comp_01", "#a57cf0", 487, 1394),
    Mn("double", "VOX Double", "mic", "#ff9419", "#8f4a06", "VOX Double_01", "#ff9f2e", 487, 1394),
    Mn("back", "Back Refrain", "note", "#b05cf7", "#35278a", "Back Refrain_01", "#9d8cf5", 711, 1391),
    Mn("adlib", "Ad-libs", "note", "#22d36b", "#036b43", "Ad-libs_01", "#2ee89a", 595, 1307),
    Mn("instr", "Instrumental", "wave", "#22d36b", "#08744f", "Instrumental", "#5ef0b4", 478, 1604),
  ];
let Xb = 1;
const ep = (i) => ({ id: Xb++, name: i, bypass: !1 }),
  Vb = 6,
  ku = ["master", "stereo"],
  Wt = (i, r, f, o, d, g = !1) => ({
    id: i,
    name: r,
    color: f,
    db: o,
    pan: 0,
    mute: !1,
    solo: !1,
    arm: g,
    input: !1,
    inserts: Array.from({ length: Vb }, (p, h) => (d[h] ? ep(d[h]) : null)),
    send: i === "lead" ? "bus1" : i === "back" ? "bus2" : "none",
    output: "stereo",
    auto: "Read",
  }),
  Qb = [
    Wt(
      "lead",
      "Voix principale",
      "#1158d6",
      -1.2,
      ["Correction tonale", "Égaliseur de canal", "Compresseur", "Delay écho", "Dé-esseur"],
      !0,
    ),
    Wt("comp", "Voix comp", "#4c1d95", -2, ["Égaliseur de canal", "Dé-esseur", "Compresseur"], !0),
    Wt("double", "Doubles voix", "#c2660a", -3.1, ["Dé-esseur", "Égaliseur de canal", "Élargisseur stéréo"], !0),
    Wt("back", "Back Voc", "#0e6b7d", -4, ["Dé-esseur", "Saturation", "Delay écho"], !0),
    Wt("instr", "Instrumental", "#0a6b22", -1, ["Égaliseur de canal", "Dé-esseur", "Réverbération"]),
    Wt("fx", "Effets", "#4a1a94", -8, ["Finalisation", "Maximiseur"]),
    Wt("delay", "Delay", "#0d6f80", -7.2, ["Delay écho"]),
    Wt("reverb", "Réverb", "#12a3ad", -8, ["Chorus"]),
    Wt("master", "Master", "#3a3a3e", -0.3, ["Delay stéréo"]),
    Wt("adlib", "Ad-libs", "#036b43", -3.5, ["Compresseur"], !0),
    Wt("stereo", "Stereo Out", "#5b5d66", 0, []),
  ],
  Su = {
    device: "Interface audio — Entrée 1",
    microphone: "Micro à condensateur",
    gain: 46,
    phantom: !0,
    lowCut: !0,
    antiNoise: !1,
    polarityLink: !0,
    phaseInvert: !1,
  },
  Zb = { enabled: !0, reverb: 12, delay: 8, source: "Son direct" },
  Ri = [
    {
      id: "fet",
      name: "Compresseur FET",
      sub: "Amplificateur à transistor",
      swLabel: ["Normal", "Tous ratios"],
      face: "repeating-linear-gradient(0deg,#ffffff07 0 1px,transparent 1px 3px),linear-gradient(#2e2d2b,#141413)",
      ink: "#e7e5e4",
      knob: "silver",
      h: 60,
      ranges: { thr: [-48, 0], ratio: [4, 20], att: [0.02, 0.8], rel: [50, 1100], gain: [-12, 24] },
      init: { thr: -18, ratio: 4, att: 0.2, rel: 250, gain: 6, on: !0, sw: !1 },
    },
    {
      id: "opto",
      name: "Compresseur Optique",
      sub: "Cellule photo-électrique",
      swLabel: ["Compr.", "Limiteur"],
      face: "linear-gradient(#1d5590,#0e3560)",
      ink: "#e0f2fe",
      knob: "black",
      h: 88,
      ranges: { thr: [-40, 0], ratio: [2, 10], att: [5, 60], rel: [100, 3e3], gain: [0, 30] },
      init: { thr: -22, ratio: 3, att: 10, rel: 600, gain: 8, on: !0, sw: !1 },
    },
    {
      id: "bus",
      name: "Compresseur Bus / lampe",
      sub: "Étage à lampes stéréo",
      swLabel: ["Libre", "Liaison"],
      face: "linear-gradient(#34343a,#1b1b1f)",
      ink: "#f4f4f5",
      knob: "silver",
      h: 58,
      ranges: { thr: [-30, 10], ratio: [1.5, 10], att: [0.1, 30], rel: [100, 1200], gain: [-6, 18] },
      init: { thr: -12, ratio: 2, att: 10, rel: 300, gain: 3, on: !0, sw: !0 },
    },
  ],
  Kb = [
    ["thr", "Seuil", (i) => `${i.toFixed(0)} dB`],
    ["ratio", "Ratio", (i) => `${i.toFixed(1)}:1`],
    ["att", "Attaque", (i) => `${i < 1 ? i.toFixed(2) : i.toFixed(1)} ms`],
    ["rel", "Relâch.", (i) => (i >= 1e3 ? `${(i / 1e3).toFixed(1)} s` : `${i.toFixed(0)} ms`)],
    ["gain", "Make-up", (i) => `${i > 0 ? "+" : ""}${i.toFixed(1)} dB`],
  ],
  Cs = () => Ri.map((i) => ({ ...i.init }));
function $b(i) {
  return i >= -20 ? 0.72 + i * 0.022 : 0.28 * Math.max(0, (i + 60) / 40);
}
const tp = (i) => i.some((r) => r.solo && !ku.includes(r.id));
function Is(i, r) {
  const f = i.find((o) => o.id === r);
  return !f || f.mute ? !1 : ku.includes(r) ? i.some((o) => !ku.includes(o.id) && Is(i, o.id)) : !tp(i) || f.solo;
}
function Jb(i, r, f, o, d = 0) {
  if (!Is(i, r)) return 0;
  const g = i.find((k) => k.id === r),
    p = $b(g.db);
  if (p <= 0) return 0;
  const h = r.charCodeAt(0) + r.length * 7 + d,
    b = f ? 0.13 * Math.sin(o * 0.7 + h) + 0.08 * Math.sin(o * 1.9 + h * 3) : 0,
    x = p + (b + Math.sin(h) * 0.04) * Math.min(1, p / 0.28),
    N = 1 - Math.max(0, d === 0 ? g.pan : -g.pan) / 100;
  return Math.max(0, Math.min(1, x * N));
}
const N1 = (i) => Math.min(rl, Math.max(Xe, i));
function Cl(i) {
  const r = As.find((f) => i >= f.x1 - 2 && i < f.x2 + 2) ?? As[0];
  return { start: Math.max(Xe, r.x1), end: r.x2 };
}
function k1(i, r) {
  const { recording: f, recordStart: o, tracks: d, channels: g } = i;
  return (
    i.recordEnd != null && (r = Math.min(r, i.recordEnd)),
    !f || o === null || r - o < 2
      ? []
      : d.filter((p) => g.find((h) => h.id === p.id)?.arm).map((p) => ({ track: p.id, x1: o, x2: r }))
  );
}
const Eu = -90,
  E1 = (...i) => 10 * Math.log10(i.reduce((r, f) => r + 10 ** (f / 10), 1e-12));
function Wb(i, r) {
  const f = i.device === "Micro intégré",
    o = !f && i.microphone === "Micro à condensateur",
    d = f ? -8 : i.microphone === "Micro dynamique" ? -10 : i.microphone === "Micro à ruban" ? -15 : 0,
    g = !o || i.phantom,
    p = Math.sin(r * 1.4) + 0.5 * Math.sin(r * 0.53) > -0.75,
    h = p ? -64 + 5 * Math.sin(r * 7.3) + 3 * Math.sin(r * 2.9) + d : -100,
    b = -65 + 2 * Math.sin(r * 3.1) - (i.lowCut ? 22 : 0) + d,
    x = -90 - (i.antiNoise ? 16 : 0) - (!p && i.antiNoise ? 8 : 0),
    N = -112 - (i.antiNoise ? 10 : 0),
    k = g ? E1(h, b, x) : -130;
  let A = E1(k + i.gain, N + i.gain);
  return (i.phaseInvert && g && (A -= 4), Math.max(Eu, Math.min(0, A)));
}
const Ps = (i) => Math.max(0, Math.min(1, (i + 60) / 60));
function Fb(i, r, f, o) {
  let d = r;
  return {
    gr: i.map((g, p) => {
      const h = p === 1 && g.sw ? g.ratio * 4 : g.ratio,
        b = g.on ? Math.max(0, d - g.thr) * (1 - 1 / h) : 0,
        x = f[p] ?? 0,
        N = b > x ? g.att * 4 : g.rel,
        k = g.on ? x + (b - x) * (1 - Math.exp(-o / N)) : 0;
      return (g.on && (d = d - k + g.gain), k);
    }),
    out: Math.min(0, d),
  };
}
function Ib(i, r, f, o) {
  return r.reduce((d, g) => {
    const p = (h) => h.track === g.track && h.x1 < g.x2 && h.x2 > g.x1;
    if (f === "Fusionner") {
      const h = d.filter(p);
      return [
        ...d.filter((b) => !p(b)),
        { track: g.track, x1: Math.min(g.x1, ...h.map((b) => b.x1)), x2: Math.max(g.x2, ...h.map((b) => b.x2)) },
      ];
    }
    return f === "Superposer" && o
      ? [...d, g]
      : [
          ...d.flatMap((h) =>
            p(h)
              ? [
                  { ...h, x2: g.x1 },
                  { ...h, x1: g.x2 },
                ].filter((b) => b.x2 - b.x1 >= 2)
              : [h],
          ),
          g,
        ];
  }, i);
}
function Pb(i) {
  const r = /^\s*(\d+)(?:[.\s](\d+))?(?:[.\s](\d+))?\s*$/.exec(i);
  if (!r) return null;
  const [f, o, d] = [r[1], r[2] ?? "1", r[3] ?? "1"].map(Number);
  if (f < 1 || o < 1 || o > 4 || d < 1 || d > 4) return null;
  const g = Xe + (f - 1 + (o - 1) / 4 + (d - 1) / 16) * Et;
  return g <= Xe + 999 * Et ? g : null;
}
function ju(i) {
  const r = Math.round(((i - Xe) / Et) * 16);
  return `${Math.floor(r / 16) + 1}.${Math.floor((r % 16) / 4) + 1}.${(r % 4) + 1}`;
}
function e2(i, r) {
  const f = Et / (r === "1 4" ? 4 : r === "1 2" ? 2 : 1);
  return Xe + Math.round((i - Xe) / f) * f;
}
const ap = { source: "Originale", quant: "Désactivé", swing: 0, transpose: 0, velocity: 0 },
  t2 = ["Originale", "Alternative A", "Alternative B"],
  a2 = ["Désactivé", "1/4", "1/8", "1/16"],
  Bi = ["Read", "Touch", "Latch", "Write", "Off"],
  lp = [
    ["none", "Aucun"],
    ["bus1", "Bus 1"],
    ["bus2", "Bus 2"],
  ],
  np = [
    ["stereo", "Stereo Out"],
    ["bus1", "Bus 1"],
  ],
  T1 = { bus1: "delay", bus2: "reverb" },
  ip = (i, r) => `${i}:${r}`,
  Li = (i, r, f) => i[ip(r, f)] ?? ap;
function cp({ selectedRegion: i, selectedTrack: r, tracks: f }) {
  if (i) return i;
  const o = f.find((d) => d.id === r);
  return o?.clip ? { track: o.id, name: o.clip } : null;
}
function A1(i, { quant: r, swing: f }) {
  if (r === "Désactivé") return i;
  const o = Et / Number(r.split("/")[1]);
  return Xe + Math.round((i - Xe) / o) * o + (f / 100) * (o / 2);
}
const up = (i) => Math.max(0.15, 1 + i / 140);
function Os(i) {
  return [
    i.source !== "Originale" && i.source.replace("Alternative", "Alt."),
    i.quant !== "Désactivé" && `Q ${i.quant}${i.swing ? ` · sw ${i.swing}%` : ""}`,
    i.transpose !== 0 && `${i.transpose > 0 ? "+" : ""}${i.transpose} st`,
    i.velocity !== 0 && `Vél ${i.velocity > 0 ? "+" : ""}${i.velocity}`,
  ].filter(Boolean);
}
const l2 = (i) => Math.max(0, i?.inserts.findIndex((r) => !r) ?? 0);
function _s(i, r) {
  const f = i.find((d) => d.id === "master").db + (r.on ? r.gain : 0),
    o = r.on ? Math.min(f, r.ceiling) : f;
  return { pre: f, out: o, reduction: f - o };
}
function n2(i, r, f = 0) {
  const { channels: o, tracks: d, regions: g, limiter: p, playing: h, tick: b } = i,
    x = o.find((L) => L.id === r);
  if (!x) return 0;
  const N = (L) => Is(o, L.id),
    k = Object.keys(T1).find((L) => T1[L] === r);
  if (
    (k && !o.some((L) => L.id !== r && (L.send === k || L.output === k) && N(L))) ||
    (x.output === "bus1" && r !== "delay" && !N(o.find((L) => L.id === "delay"))) ||
    (r === "stereo" && !N(o.find((L) => L.id === "master")))
  )
    return 0;
  let A = x.db;
  const G = d.find((L) => L.id === r);
  (G && (A += Li(g, r, G.clip).velocity / 10),
    r === "master" && (A = _s(o, p).out),
    r === "stereo" && (A = x.db + _s(o, p).out));
  const X = o.map((L) => (L.id === r ? { ...L, db: Math.min(6, A) } : L)),
    H = Jb(X, r, h, b, f);
  if (p.on && ku.includes(r)) {
    const L = 0.72 + Math.min(0, p.ceiling + Math.min(0, r === "stereo" ? x.db : 0)) * 0.022;
    return Math.min(H, L + 0.02);
  }
  return H;
}
const C1 = (i) => Symbol.iterator in i,
  O1 = (i) => "entries" in i,
  _1 = (i, r) => {
    const f = i instanceof Map ? i : new Map(i.entries()),
      o = r instanceof Map ? r : new Map(r.entries());
    if (f.size !== o.size) return !1;
    for (const [d, g] of f) if (!o.has(d) || !Object.is(g, o.get(d))) return !1;
    return !0;
  },
  i2 = (i, r) => {
    const f = i[Symbol.iterator](),
      o = r[Symbol.iterator]();
    let d = f.next(),
      g = o.next();
    for (; !d.done && !g.done;) {
      if (!Object.is(d.value, g.value)) return !1;
      ((d = f.next()), (g = o.next()));
    }
    return !!d.done && !!g.done;
  };
function c2(i, r) {
  return Object.is(i, r)
    ? !0
    : typeof i != "object" ||
        i === null ||
        typeof r != "object" ||
        r === null ||
        Object.getPrototypeOf(i) !== Object.getPrototypeOf(r)
      ? !1
      : C1(i) && C1(r)
        ? O1(i) && O1(r)
          ? _1(i, r)
          : i2(i, r)
        : _1({ entries: () => Object.entries(i) }, { entries: () => Object.entries(r) });
}
function u2(i) {
  const r = wu.useRef(void 0);
  return (f) => {
    const o = i(f);
    return c2(r.current, o) ? r.current : (r.current = o);
  };
}
let D1;
const rp = "2si-notes";
function r2() {
  try {
    return JSON.parse(localStorage.getItem(rp) ?? "{}");
  } catch {
    return {};
  }
}
const ye = Bb((i, r) => {
  const f = (p, h) => Ib(p.takes, k1(p, h), p.recMode, p.takeFolder),
    o = () => {
      const p = r(),
        h = k1(p, p.head);
      (i({ playing: !1, recording: !1, recordStart: null, recordEnd: null, countIn: 0, takes: f(p, p.head) }),
        h.length && r().notify("Prise ajoutée (simulation)"));
    },
    d = () => (r().head >= rl ? Xe : r().head),
    g = (p) => (r().preroll ? N1(p - Et * Lb) : p);
  return {
    mode: "rec",
    playing: !1,
    recording: !1,
    cycle: !1,
    repeat: !1,
    preroll: !1,
    metronome: !1,
    head: En,
    tick: 0,
    bpm: P1,
    signature: [qi, qb],
    loopRange: Cl(En),
    recordStart: null,
    takes: [],
    tracks: Gb,
    channels: Qb,
    selected: "lead",
    selectedTrack: "lead",
    selectedRegion: null,
    selectedSlot: 0,
    regions: {},
    limiter: { on: !0, ceiling: -0.3, gain: 0, release: "200 ms" },
    inputs: {},
    compression: {},
    monitoring: Zb,
    listen: !0,
    monitorVolume: 34,
    toast: "",
    punchInOn: !0,
    punchIn: En,
    punchOutOn: !0,
    punchOut: En + 8 * Et,
    punchGrid: "1 1",
    autoPunch: !1,
    recMode: "Remplacer",
    takeFolder: !0,
    countInBars: 2,
    countIn: 0,
    recordEnd: null,
    notes: r2(),
    meters: { time: 0, input: Eu, out: Eu, gr: [0, 0, 0], history: [] },
    setRecord: (p) => i(p),
    setNote: (p) => {
      const h = { ...r().notes, [r().selectedTrack]: p };
      try {
        localStorage.setItem(rp, JSON.stringify(h));
      } catch {}
      i({ notes: h });
    },
    tickMeters: (p) => {
      const h = r(),
        b = h.meters.time + p,
        x = Wb({ ...Su, ...h.inputs[h.selectedTrack] }, b),
        N = Fb(h.compression[h.selectedTrack] ?? Cs(), x, h.meters.gr, p * 1e3),
        k = Ps(h.monitoring.source === "Son direct" ? x : N.out),
        A = [k, ...h.meters.history].slice(0, 12);
      i({ meters: { time: b, input: x, out: N.out, gr: N.gr, history: A } });
    },
    setMode: (p) => i({ mode: p }),
    play: () => {
      if (r().playing) return o();
      const p = d();
      i({ playing: !0, head: g(p), loopRange: Cl(p) });
    },
    stop: () => {
      if (r().playing) return o();
      i({ head: Xe, loopRange: Cl(Xe) });
    },
    record: () => {
      const p = r();
      if (p.recording) return o();
      if (!p.tracks.some((X) => p.channels.find((H) => H.id === X.id)?.arm)) {
        p.notify("Armez au moins une piste (bouton R)");
        return;
      }
      const h = p.autoPunch,
        b = h || p.punchInOn,
        x = h || p.punchOutOn;
      if ((h || (p.punchInOn && p.punchOutOn)) && p.punchOut <= p.punchIn) {
        p.notify("Le punch out doit être après le punch in");
        return;
      }
      const N = h && !p.playing ? p.punchIn : d(),
        k = b ? Math.max(N, p.punchIn) : N,
        A = x && p.punchOut > k ? p.punchOut : null,
        G = p.cycle || p.repeat;
      i({
        playing: !0,
        recording: !0,
        recordStart: k,
        recordEnd: A,
        countIn: p.playing ? 0 : p.countInBars * qi,
        head: p.playing ? p.head : g(N),
        loopRange: G && h ? { start: p.punchIn, end: p.punchOut } : p.playing ? p.loopRange : Cl(N),
      });
    },
    seek: (p) => {
      const h = r(),
        b = N1(p);
      i({
        head: b,
        countIn: 0,
        loopRange: Cl(b),
        takes: f(h, h.head),
        recordStart: h.recording ? b : null,
        recordEnd: h.recording && h.recordEnd > b ? h.recordEnd : null,
      });
    },
    advance: (p) => {
      const h = r();
      if (!h.playing) return;
      if (h.countIn > 0) {
        const k = h.countIn - (p * h.bpm) / 60;
        i({ countIn: Math.max(0, k), tick: h.tick + 1 });
        return;
      }
      const { loopRange: b } = h;
      let x = h.head + p * Yb;
      const N = h.cycle || h.repeat;
      if (N && h.head < b.end && x >= b.end) {
        const k = h.autoPunch || h.punchInOn,
          A = h.autoPunch || h.punchOutOn;
        i({
          head: b.start + Math.min(x - b.end, 1),
          tick: h.tick + 1,
          takes: f(h, b.end),
          recordStart: h.recording ? (k && h.punchIn < b.end ? Math.max(b.start, h.punchIn) : b.start) : null,
          recordEnd: h.recording && A && h.punchOut > b.start ? h.punchOut : null,
        });
        return;
      }
      if (!N && h.recording && h.recordEnd !== null && x >= h.recordEnd) {
        (i({ head: x, tick: h.tick + 1, takes: f(h, h.recordEnd), recording: !1, recordStart: null, recordEnd: null }),
          h.notify("Punch out — prise terminée"));
        return;
      }
      if (x >= rl) {
        (i({ head: rl }), o());
        return;
      }
      i({ head: x, tick: h.tick + 1 });
    },
    setCycle: (p) => i({ cycle: p, ...(p && { loopRange: Cl(r().head) }) }),
    setRepeat: (p) => i({ repeat: p, ...(p && { loopRange: Cl(r().head) }) }),
    setPreroll: (p) => i({ preroll: p }),
    setMetronome: (p) => i({ metronome: p }),
    setListen: (p) => i({ listen: p }),
    setMonitorVolume: (p) => i({ monitorVolume: p }),
    setMonitoring: (p) => i((h) => ({ monitoring: { ...h.monitoring, ...p } })),
    setInput: (p) =>
      i((h) => {
        const b = (N) => ({ ...Su, ...h.inputs[N], ...p }),
          x = { ...h.inputs, [h.selectedTrack]: b(h.selectedTrack) };
        return (
          "phaseInvert" in p &&
            x[h.selectedTrack].polarityLink &&
            h.channels
              .filter((N) => N.arm)
              .forEach((N) => {
                x[N.id] = { ...Su, ...h.inputs[N.id], phaseInvert: p.phaseInvert };
              }),
          { inputs: x }
        );
      }),
    setCompressor: (p, h) =>
      i((b) => {
        const x = b.compression[b.selectedTrack] ?? Cs();
        return {
          compression: { ...b.compression, [b.selectedTrack]: x.map((N, k) => (k === p ? { ...N, ...h } : N)) },
        };
      }),
    setSelected: (p) =>
      i((h) => ({
        selected: p,
        selectedSlot: h.selected === p ? h.selectedSlot : l2(h.channels.find((b) => b.id === p)),
        selectedTrack: h.tracks.some((b) => b.id === p) ? p : h.selectedTrack,
        selectedRegion: h.selectedRegion?.track === p ? h.selectedRegion : null,
      })),
    selectSlot: (p, h) => {
      (r().setSelected(p), i({ selectedSlot: h }));
    },
    selectRegion: (p) => {
      (r().setSelected(p.track), i({ selectedRegion: p }));
    },
    channel: (p) => r().channels.find((h) => h.id === p),
    level: (p, h = 0) => n2(r(), p, h),
    update: (p, h) => i((b) => ({ channels: b.channels.map((x) => (x.id === p ? { ...x, ...h } : x)) })),
    assignPlugin: (p) => {
      const h = r().channel(r().selected),
        b = r().selectedSlot;
      (r().update(h.id, { inserts: h.inserts.map((x, N) => (N === b ? ep(p) : x)) }),
        r().notify(`${p} → « ${h.name} », insert ${b + 1}`));
    },
    toggleBypass: (p, h) =>
      r().update(p, {
        inserts: r()
          .channel(p)
          .inserts.map((b, x) => (x === h && b ? { ...b, bypass: !b.bypass } : b)),
      }),
    removeInsert: (p, h) =>
      r().update(p, {
        inserts: r()
          .channel(p)
          .inserts.map((b, x) => (x === h ? null : b)),
      }),
    setRegion: (p, h) => i((b) => ({ regions: { ...b.regions, [p]: { ...ap, ...b.regions[p], ...h } } })),
    setLimiter: (p) => i((h) => ({ limiter: { ...h.limiter, ...p } })),
    addTrack: (p) => {
      const h = r().tracks.length + 1,
        b = `t${Date.now()}`,
        x = p === "mic" ? `Voix ${h}` : `Piste audio ${h}`;
      (i((N) => ({
        tracks: [
          ...N.tracks,
          { id: b, name: x, kind: p, icon: "#38bdf8", region: "#0e5a73", clip: "", wave: "#7dd3fc", x1: 0, x2: 0 },
        ],
        channels: [...N.channels, Wt(b, x, "#0e5a73", 0, [])],
      })),
        r().setSelected(b));
    },
    notify: (p) => {
      (clearTimeout(D1), i({ toast: p }), (D1 = setTimeout(() => i({ toast: "" }), 2200)));
    },
  };
});
function tt(...i) {
  return ye(
    u2((r) => {
      const f = {};
      for (const o of i) f[o] = r[o];
      return f;
    }),
  );
}
function o2() {
  const i = ye((r) => r.playing);
  (F.useEffect(() => {
    const r = setInterval(() => ye.getState().tickMeters(0.08), 80);
    return () => clearInterval(r);
  }, []),
    F.useEffect(() => {
      if (!i) return;
      const r = setInterval(() => ye.getState().advance(0.05), 50);
      return () => clearInterval(r);
    }, [i]),
    F.useEffect(() => {
      const r = (f) => {
        const o = f.target;
        f.code !== "Space" || o.closest("input,select,button,textarea") || (f.preventDefault(), ye.getState().play());
      };
      return (window.addEventListener("keydown", r), () => window.removeEventListener("keydown", r));
    }, []));
}
const se = (i, r) =>
    function ({ size: f = 24, strokeWidth: o = 2, className: d = void 0, ...g }) {
      return u.jsx("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: f,
        height: f,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: o,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        className: ["lucide", `lucide-${i}`, d].filter(Boolean).join(" "),
        ...g,
        children: r.map(([p, h], b) => F.createElement(p, { key: b, ...h })),
      });
    },
  s2 = se("audio-lines", [
    ["path", { d: "M2 10v3" }],
    ["path", { d: "M6 6v11" }],
    ["path", { d: "M10 3v18" }],
    ["path", { d: "M14 8v7" }],
    ["path", { d: "M18 5v13" }],
    ["path", { d: "M22 10v3" }],
  ]),
  f2 = se("blend", [
    ["circle", { cx: "15", cy: "9", r: "7" }],
    ["circle", { cx: "9", cy: "15", r: "7" }],
  ]),
  d2 = se("cable", [
    ["path", { d: "M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z" }],
    ["path", { d: "M17 21v-2" }],
    ["path", { d: "M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10" }],
    ["path", { d: "M21 21v-2" }],
    ["path", { d: "M3 5V3" }],
    ["path", { d: "M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z" }],
    ["path", { d: "M7 5V3" }],
  ]),
  h2 = se("chart-column", [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }],
    ["path", { d: "M18 17V9" }],
    ["path", { d: "M13 17V5" }],
    ["path", { d: "M8 17v-3" }],
  ]),
  op = se("chevron-down", [["path", { d: "m6 9 6 6 6-6" }]]),
  p2 = se("circle", [["circle", { cx: "12", cy: "12", r: "10" }]]),
  m2 = se("clipboard-paste", [
    ["path", { d: "M12 14h8" }],
    ["path", { d: "M16 4h2a2 2 0 0 1 2 2v2.37" }],
    ["path", { d: "m17 17 3-3-3-3" }],
    ["path", { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.37" }],
    ["rect", { x: "8", y: "2", width: "8", height: "4", rx: "1" }],
  ]),
  g2 = se("crop", [
    ["path", { d: "M6 2v14a2 2 0 0 0 2 2h14" }],
    ["path", { d: "M18 22V8a2 2 0 0 0-2-2H2" }],
  ]),
  b2 = se("diamond", [
    [
      "path",
      {
        d: "M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z",
      },
    ],
  ]),
  x2 = se("eighth-note", [
    ["path", { d: "m19 6-5.2-3.9a.5.5 0 0 0-.8.4V18" }],
    ["circle", { cx: "9", cy: "18", r: "4" }],
  ]),
  v2 = se("eraser", [
    [
      "path",
      {
        d: "M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21",
      },
    ],
    ["path", { d: "m5.082 11.09 8.828 8.828" }],
  ]),
  Ds = se("headphones", [
    [
      "path",
      {
        d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
      },
    ],
  ]),
  ef = se("link-horizontal", [
    ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2" }],
    ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2" }],
    ["line", { x1: "8", x2: "16", y1: "12", y2: "12" }],
  ]),
  y2 = se("lock", [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4" }],
  ]),
  w2 = se("maximize-2", [
    ["path", { d: "M15 3h6v6" }],
    ["path", { d: "m21 3-7 7" }],
    ["path", { d: "m3 21 7-7" }],
    ["path", { d: "M9 21H3v-6" }],
  ]),
  tf = se("mic", [
    ["path", { d: "M12 19v3" }],
    ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2" }],
    ["rect", { x: "9", y: "2", width: "6", height: "13", rx: "3" }],
  ]),
  R1 = se("mouse-pointer-2", [
    [
      "path",
      {
        d: "M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z",
      },
    ],
  ]),
  S2 = se("panel-top", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }],
    ["path", { d: "M3 9h18" }],
  ]),
  j2 = se("pause", [
    ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1" }],
    ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1" }],
  ]),
  M2 = se("pin", [
    ["path", { d: "M12 17v5" }],
    [
      "path",
      {
        d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",
      },
    ],
  ]),
  z2 = se("play", [
    ["path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }],
  ]),
  N2 = se("plus", [
    ["path", { d: "M5 12h14" }],
    ["path", { d: "M12 5v14" }],
  ]),
  k2 = se("refresh-cw", [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }],
    ["path", { d: "M21 3v5h-5" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }],
    ["path", { d: "M8 16H3v5" }],
  ]),
  E2 = se("repeat", [
    ["path", { d: "m17 2 4 4-4 4" }],
    ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14" }],
    ["path", { d: "m7 22-4-4 4-4" }],
    ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3" }],
  ]),
  T2 = se("rewind", [
    ["path", { d: "M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z" }],
    ["path", { d: "M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z" }],
  ]),
  A2 = se("scan-line", [
    ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }],
    ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }],
    ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }],
    ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }],
    ["path", { d: "M7 12h10" }],
  ]),
  U1 = se("scissors", [
    ["circle", { cx: "6", cy: "6", r: "3" }],
    ["path", { d: "M8.12 8.12 12 12" }],
    ["path", { d: "M20 4 8.12 15.88" }],
    ["circle", { cx: "6", cy: "18", r: "3" }],
    ["path", { d: "M14.8 14.8 20 20" }],
  ]),
  sp = se("search", [
    ["path", { d: "m21 21-4.34-4.34" }],
    ["circle", { cx: "11", cy: "11", r: "8" }],
  ]),
  C2 = se("sliders-horizontal", [
    ["path", { d: "M10 5H3" }],
    ["path", { d: "M12 19H3" }],
    ["path", { d: "M14 3v4" }],
    ["path", { d: "M16 17v4" }],
    ["path", { d: "M21 12h-9" }],
    ["path", { d: "M21 19h-5" }],
    ["path", { d: "M21 5h-7" }],
    ["path", { d: "M8 10v4" }],
    ["path", { d: "M8 12H3" }],
  ]),
  fp = se("sliders-vertical", [
    ["path", { d: "M10 8h4" }],
    ["path", { d: "M12 21v-9" }],
    ["path", { d: "M12 8V3" }],
    ["path", { d: "M17 16h4" }],
    ["path", { d: "M19 12V3" }],
    ["path", { d: "M19 21v-5" }],
    ["path", { d: "M3 14h4" }],
    ["path", { d: "M5 10V3" }],
    ["path", { d: "M5 21v-7" }],
  ]),
  O2 = se("split", [
    ["path", { d: "M16 3h5v5" }],
    ["path", { d: "M8 3H3v5" }],
    ["path", { d: "M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" }],
    ["path", { d: "m15 9 6-6" }],
  ]),
  _2 = se("square", [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }]]),
  D2 = se("triangle", [["path", { d: "M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" }]]),
  dp = se("volume-2", [
    [
      "path",
      {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      },
    ],
    ["path", { d: "M16 9a5 5 0 0 1 0 6" }],
    ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728" }],
  ]),
  hp = se("volume-x", [
    [
      "path",
      {
        d: "M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z",
      },
    ],
    ["path", { d: "m16.5 14.5 5-5" }],
    ["path", { d: "m16.5 9.5 5 5" }],
  ]),
  R2 = se("waves-horizontal", [
    ["path", { d: "M2 12q2.5 2 5 0t5 0 5 0 5 0" }],
    ["path", { d: "M2 19q2.5 2 5 0t5 0 5 0 5 0" }],
    ["path", { d: "M2 5q2.5 2 5 0t5 0 5 0 5 0" }],
  ]),
  U2 = se("x", [
    ["path", { d: "M18 6 6 18" }],
    ["path", { d: "m6 6 12 12" }],
  ]),
  U = (i, r, f, o) => ({ position: "absolute", left: i, top: r, width: f, height: o }),
  Mu = (i, r, f) => Math.min(f, Math.max(r, i)),
  pp = { current: 1 },
  mp = "linear-gradient(90deg,#16a34a 0%,#4ade36 65%,#e5d21a 80%,#f59e0b 90%,#ef4444 100%)";
function Ui({ level: i, className: r = "" }) {
  return u.jsxs("div", {
    className: `${r.includes("absolute") ? "" : "relative"} overflow-hidden bg-[#0b0c0e] ${r}`,
    children: [
      u.jsx("div", {
        className: "absolute inset-0",
        style: { background: mp, clipPath: `inset(0 ${100 - i * 100}% 0 0)` },
      }),
      u.jsx("div", {
        className: "absolute inset-0",
        style: { background: "repeating-linear-gradient(90deg,transparent 0 3px,#0b0c0e 3px 4px)" },
      }),
    ],
  });
}
function Rs({ level: i, className: r = "" }) {
  return u.jsx("div", {
    className: `relative overflow-hidden bg-[#0b0c0e] ${r}`,
    children: u.jsx("div", {
      className: "absolute inset-0",
      style: { background: mp.replace("90deg", "0deg"), clipPath: `inset(${100 - i * 100}% 0 0 0)` },
    }),
  });
}
const Hu = (i) => `${i.toFixed(1).replace(".", ",")} dB`;
function Gi({ value: i, onChange: r, className: f = "", label: o, color: d = "#1e90ff" }) {
  return u.jsx("input", {
    type: "range",
    min: 0,
    max: 100,
    value: i,
    "aria-label": o,
    onChange: (g) => r(+g.target.value),
    className: `hslider touch-none ${f}`,
    style: { "--v": `${i}%`, "--c": d },
  });
}
const H1 = ({ on: i, onChange: r, label: f }) =>
    u.jsx("button", {
      role: "switch",
      "aria-checked": i,
      "aria-label": f,
      onClick: () => r(!i),
      className: `relative h-[20px] w-[36px] shrink-0 rounded-full transition ${i ? "bg-[#1683ff]" : "bg-[#3b3b40]"}`,
      children: u.jsx("span", {
        className: `absolute top-[2px] size-4 rounded-full bg-white transition-all ${i ? "left-[18px]" : "left-[2px]"}`,
      }),
    }),
  zn = ({ on: i, onChange: r, children: f }) =>
    u.jsxs("label", {
      className: "flex cursor-pointer items-center gap-4",
      children: [
        u.jsx("input", {
          type: "checkbox",
          checked: i,
          onChange: (o) => r(o.target.checked),
          className: "size-[16px] accent-[#1683ff]",
        }),
        u.jsx("span", { children: f }),
      ],
    });
function ra({ options: i, value: r, onChange: f, className: o = "", label: d }) {
  const [g, p] = F.useState(i[0]);
  return u.jsxs("span", {
    className: `relative inline-flex items-center rounded-md border border-white/10 bg-[#1b1c20] ${o}`,
    children: [
      u.jsx("select", {
        "aria-label": d,
        value: r ?? g,
        onChange: (h) => {
          if (d !== "Zoom" && d !== "Compteur avant") return ye.getState().soon();
          (p(h.target.value), f?.(h.target.value));
        },
        className:
          "h-full w-full cursor-pointer appearance-none bg-transparent pl-2.5 pr-6 outline-none [&>option]:bg-[#222]",
        children: i.map((h) => u.jsx("option", { children: h }, h)),
      }),
      u.jsx(op, { size: 14, className: "pointer-events-none absolute right-1.5" }),
    ],
  });
}
function Ft({ label: i, items: r, className: f = "", children: o = void 0, onOpen: d = void 0 }) {
  const { notify: g } = tt("notify"),
    [p, h] = F.useState(!1),
    b = F.useRef(null);
  return (
    F.useEffect(() => {
      if (!p) return;
      const x = (N) => !b.current?.contains(N.target) && h(!1);
      return (window.addEventListener("pointerdown", x), () => window.removeEventListener("pointerdown", x));
    }, [p]),
    u.jsxs("div", {
      ref: b,
      className: "relative inline-block",
      children: [
        u.jsxs("button", {
          onClick: () => (d ? d() : h(!p)),
          "aria-expanded": p,
          className: `flex items-center gap-1.5 whitespace-nowrap ${f}`,
          children: [o ?? i, " ", u.jsx(op, { size: 14 })],
        }),
        p &&
          u.jsx("div", {
            className:
              "absolute left-0 top-full z-40 mt-1 min-w-48 rounded-lg border border-white/15 bg-[#26272b] p-1 text-[15px] shadow-2xl",
            children: r.map(([x, N]) =>
              u.jsx(
                "button",
                {
                  onClick: () => {
                    (h(!1), N ? N() : g("Bientôt"));
                  },
                  className: "block w-full whitespace-nowrap rounded px-3 py-1.5 text-left hover:bg-[#1668d9]",
                  children: x,
                },
                x,
              ),
            ),
          }),
      ],
    })
  );
}
function H2(i, r, f, o, d) {
  const g = pp,
    p = F.useRef(null);
  return {
    role: "slider",
    tabIndex: 0,
    "aria-valuemin": r,
    "aria-valuemax": f,
    "aria-valuenow": Math.round(i * 10) / 10,
    onPointerDown: (h) => {
      (ye.getState().soon(), h.currentTarget.setPointerCapture(h.pointerId), (p.current = { y: h.clientY, v: i }));
    },
    onPointerMove: (h) => {
      if (!p.current) return;
      const b = (p.current.y - h.clientY) / g.current;
      o(Mu(p.current.v + (b / 140) * (f - r), r, f));
    },
    onPointerUp: () => (p.current = null),
    onPointerCancel: () => (p.current = null),
    onDoubleClick: () => d !== void 0 && o(d),
    onKeyDown: (h) => {
      const b = (f - r) / 50;
      ((h.key === "ArrowUp" || h.key === "ArrowRight") && (h.preventDefault(), o(Mu(i + b, r, f))),
        (h.key === "ArrowDown" || h.key === "ArrowLeft") && (h.preventDefault(), o(Mu(i - b, r, f))));
    },
  };
}
function Bl({
  value: i,
  min: r = -100,
  max: f = 100,
  onChange: o,
  size: d = 32,
  label: g,
  def: p,
  variant: h = "grey",
}) {
  const b = H2(i, r, f, o, p),
    x = -135 + ((i - r) / (f - r)) * 270,
    N = {
      grey: ["radial-gradient(circle at 40% 30%,#a5a5aa,#5d5d63 70%)", "#fff"],
      black: ["radial-gradient(circle at 38% 30%,#55555c,#0c0c0e 70%)", "#fff"],
      silver: ["conic-gradient(from 20deg,#eee,#888,#ddd,#777,#eee,#999,#eee)", "#111"],
      cream: ["radial-gradient(circle at 40% 30%,#fff6dc,#b9a77e 75%)", "#222"],
    }[h];
  return u.jsx("div", {
    ...b,
    "aria-label": g,
    title: `${g} — glisser verticalement, double-clic : réinitialiser`,
    className:
      "relative shrink-0 cursor-ns-resize touch-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
    style: { width: d, height: d, background: N[0], boxShadow: "0 3px 5px #0009, inset 0 0 0 1px #0006" },
    children: u.jsx("div", {
      className: "absolute inset-0",
      style: { transform: `rotate(${x}deg)` },
      children: u.jsx("div", {
        className: "absolute left-1/2 -translate-x-1/2 rounded-full",
        style: { top: 2, width: Math.max(2, d / 14), height: d * 0.38, background: N[1] },
      }),
    }),
  });
}
const Aa = ({ x: i, y: r, w: f, h: o, children: d = void 0, className: g = "" }) =>
    u.jsx("div", {
      style: U(i, r, f, o),
      className: `rounded-lg border border-white/10 bg-[#222327] ${g}`,
      children: d,
    }),
  B2 = 3612.618,
  q2 = 240;
function Y2(i) {
  const { live: r, pps: f } = ye.getState(),
    o = r ? Math.max(0, (i - Xe) / f) : Math.max(0, B2 + ((i - En) / Et) * Yi),
    d = (g) => String(Math.floor(g)).padStart(2, "0");
  return `${d(o / 3600)}:${d((o / 60) % 60)}:${d(o % 60)}:${d((o * 25) % 25)}.${d((o * 2500) % 100)}`;
}
function L2(i) {
  const { live: r, pps: f } = ye.getState(),
    o = Math.max(0, r ? ((i - Xe) / f - ye.getState().gridOffset) / (240 / ye.getState().bpm) : (i - Xe) / Et),
    d = o * qi,
    g = d * 4;
  return {
    bar: Math.floor(o) + 1,
    beat: Math.floor(d % qi) + 1,
    division: Math.floor(g % 4) + 1,
    tick: Math.floor((g % 1) * q2) + 1,
  };
}
function G2(i) {
  const { bar: r, beat: f, division: o, tick: d } = L2(i);
  return [r, f, o, d].join("  ");
}
function X2() {
  const i = tt(
      "listen",
      "monitorVolume",
      "selectedTrack",
      "bpm",
      "signature",
      "preroll",
      "setPreroll",
      "cycle",
      "setCycle",
      "repeat",
      "setRepeat",
      "seek",
      "playing",
      "play",
      "recording",
      "stop",
      "record",
      "head",
      "metronome",
      "setMetronome",
      "setListen",
      "tick",
      "level",
      "channels",
      "limiter",
      "regions",
      "meters",
      "monitoring",
    ),
    r = (k, A, G, X, H, L) =>
      u.jsxs("button", {
        style: U(k, 36, A, 66),
        onClick: L,
        "aria-pressed": H,
        className: `flex flex-col items-center justify-center gap-2 rounded-lg text-[16px] hover:bg-white/5 ${H ? "bg-white/10 text-sky-400" : "text-zinc-200"}`,
        children: [X, G],
      }),
    f = (k, A, G, X) =>
      u.jsx("button", {
        "aria-label": k,
        title: k,
        onClick: A,
        className: `flex h-[46px] w-[56px] items-center justify-center rounded-full shadow-inner transition hover:brightness-125 ${G}`,
        children: X,
      }),
    o = (k, A, G, X) =>
      u.jsxs("div", {
        style: U(k, 36, A, 64),
        className: "flex flex-col items-center justify-center border-l border-white/10",
        children: [
          u.jsx("div", { className: "text-[21px] leading-7", children: G }),
          u.jsx("div", { className: "text-[15px] text-zinc-300", children: X }),
        ],
      }),
    d = i.listen ? (i.monitorVolume / 100) * 2 : 0,
    g = Ps(i.meters.input),
    p = i.channels.some((k) => k.arm),
    { history: h } = i.meters,
    b = i.monitoring.source === "Avec effets" ? 1 : 0,
    x =
      i.monitoring.enabled && p
        ? (h[0] ?? 0) +
          b * (i.monitoring.delay / 100) * (h[4] ?? 0) +
          b * (i.monitoring.reverb / 100) * Math.max(0, ...h.map((k, A) => k * 0.85 ** A))
        : 0,
    N = i.playing ? i.level("stereo") : Math.min(1, x * 0.85 * d);
  return u.jsxs(u.Fragment, {
    children: [
      u.jsxs("div", {
        style: U(0, 0, 2048, 28),
        className: "border-b border-black bg-[#2b2c30] text-center text-[17px] leading-[26px] text-zinc-300",
        children: [
          "2SI Studio - Enregistrement Vocal",
          u.jsx("div", {
            className: "absolute left-3 top-[5px] flex gap-3",
            children: ["#ff5f57", "#febc2e", "#28c840"].map((k) =>
              u.jsx("span", { className: "size-4 rounded-full", style: { background: k } }, k),
            ),
          }),
        ],
      }),
      u.jsx("div", {
        style: U(0, 28, 2048, 81),
        className: "border-b border-black bg-gradient-to-b from-[#303135] to-[#28292d]",
      }),
      r(22, 90, "Pré-roll", u.jsx(S2, { size: 24 }), i.preroll, () => i.setPreroll(!i.preroll)),
      r(116, 90, "Cycle", u.jsx(k2, { size: 24 }), i.cycle, () => i.setCycle(!i.cycle)),
      r(208, 96, "Répétition", u.jsx(A2, { size: 24 }), i.repeat, () => i.setRepeat(!i.repeat)),
      u.jsxs("div", {
        style: U(370, 40, 332, 54),
        className: "flex items-center justify-between rounded-full border border-white/10 bg-[#1c1d20] px-1",
        children: [
          f("Retour au début", () => i.seek(Xe), "bg-[#3a3b40]", u.jsx(T2, { fill: "currentColor", size: 22 })),
          f(
            i.playing ? "Pause" : "Lecture",
            i.play,
            "bg-[#178a2b]",
            i.playing && !i.recording
              ? u.jsx(j2, { fill: "currentColor", size: 22 })
              : u.jsx(z2, { fill: "currentColor", size: 24 }),
          ),
          f("Arrêt", i.stop, "bg-[#3a3b40]", u.jsx(_2, { fill: "currentColor", size: 20 })),
          f(
            "Enregistrer",
            i.record,
            `bg-[#6b1d20] ${i.recording ? "animate-pulse ring-2 ring-red-400" : ""}`,
            u.jsx(p2, { className: "text-[#ff2d35]", fill: "currentColor", size: 24 }),
          ),
          f("Boucle", () => i.setCycle(!i.cycle), i.cycle ? "bg-[#1668d9]" : "bg-[#3a3b40]", u.jsx(E2, { size: 24 })),
        ],
      }),
      u.jsx("div", { style: U(712, 34, 625, 68), className: "rounded-xl border border-white/10 bg-[#141518]" }),
      u.jsxs("div", {
        style: U(720, 36, 190, 64),
        className: "flex flex-col items-center justify-center tabular-nums",
        children: [
          u.jsx("div", {
            className: `text-[21px] leading-7 ${i.recording ? "text-red-400" : ""}`,
            children: Y2(i.head),
          }),
          u.jsx("div", { className: "whitespace-pre text-[15px] text-zinc-300", children: G2(i.head) }),
        ],
      }),
      o(918, 86, String(i.bpm), "BPM"),
      u.jsx("button", { "aria-label": "Régler le BPM", onClick: Ob, style: U(918, 36, 86, 64) }),
      o(1005, 88, i.signature.join("/"), "Métrique"),
      o(1094, 132, "La mineur", "Tonalité"),
      o(1227, 108, "48 kHz", "24 bit"),
      r(1352, 118, "Métronome", u.jsx(D2, { size: 24 }), i.metronome, () => i.setMetronome(!i.metronome)),
      u.jsx("div", { style: U(1472, 42, 1, 54), className: "bg-white/10" }),
      r(1480, 104, "Écoute", i.listen ? u.jsx(dp, { size: 26 }) : u.jsx(hp, { size: 26 }), !i.listen, () =>
        i.setListen(!i.listen),
      ),
      u.jsxs("div", {
        style: U(1614, 38, 182, 60),
        className: "rounded-lg border border-white/10 bg-[#1c1d20] px-3 py-1.5 text-[16px]",
        children: [
          u.jsx("div", { children: "CPU" }),
          u.jsxs("div", { className: "mt-1", children: [12, "%"] }),
          u.jsx(Ui, { level: 0.6, className: "absolute left-[58px] top-[13px] h-[17px] w-[112px]" }),
          u.jsx(Ui, { level: 0.28, className: "absolute left-[58px] top-[37px] h-[10px] w-[112px] opacity-60" }),
        ],
      }),
      u.jsxs("div", {
        style: U(1810, 40, 70, 56),
        className: "text-[16px] leading-7",
        children: ["Entrée", u.jsx("br", {}), "Sortie"],
      }),
      u.jsxs("div", {
        style: U(1882, 38, 154, 60),
        className: "rounded-lg border border-white/10 bg-[#1c1d20]",
        children: [
          u.jsx(Ui, { level: g, className: "absolute left-4 top-[13px] h-[17px] w-[124px]" }),
          u.jsx(Ui, { level: N, className: "absolute left-4 top-[37px] h-[10px] w-[124px] opacity-70" }),
        ],
      }),
    ],
  });
}
function gp({ x: i, y: r, w: f }) {
  const { mode: o, setMode: d } = tt("mode", "setMode"),
    g = (p, h, b) =>
      u.jsxs("button", {
        onClick: () => d(p),
        "aria-pressed": o === p,
        className: `flex flex-1 items-center justify-center gap-3 rounded-lg text-[17px] font-medium transition ${o === p ? "bg-[#1673f0] text-white shadow-lg shadow-blue-900/40" : "text-zinc-400 hover:text-white"}`,
        children: [b, h],
      });
  return u.jsxs("div", {
    style: U(i, r, f, o === "rec" ? 36 : 46),
    className: "z-20 flex gap-1 rounded-xl border border-white/5 bg-[#141518] p-[2px]",
    children: [g("rec", "Enregistrement", u.jsx(tf, { size: 18 })), g("mix", "Mixage", u.jsx(C2, { size: 18 }))],
  });
}
const bp = (i, r) => {
    const { pps: f, bpm: o } = ye.getState(),
      d = 240 / o;
    return Math.abs(f * d - Et) < 0.01 ? r : String(Math.floor(Math.max(0, i - Xe) / f / d + 1.02));
  },
  V2 = {
    rec: {
      left: 10,
      width: 410,
      tlX: 424,
      tlW: 1188,
      k: 1,
      ruler: 163,
      marker: 198,
      top: 219,
      bottom: 708,
      rowTop: 219,
      rowH: 79,
      clipTop: 240,
      clipH: 69,
      clipStep: 74.4,
    },
    mix: {
      left: 268,
      width: 368,
      tlX: 640,
      tlW: 1018,
      k: 0.857,
      ruler: 125,
      marker: 159,
      top: 180,
      bottom: 652,
      rowTop: 180,
      rowH: 76.6,
      clipTop: 200,
      clipH: 66,
      clipStep: 71.6,
    },
  },
  Q2 = [
    [428, "1"],
    [603, "9"],
    [835, "17"],
    [1127, "25"],
    [1369, "33"],
    [1590, "41"],
  ],
  Z2 = (i) => Math.max(0, Math.min(100, ((i + 30) / 36) * 100));
function K2({ t: i, i: r, g: f }) {
  const o = tt(
      "channel",
      "mode",
      "selected",
      "setSelected",
      "recording",
      "update",
      "level",
      "channels",
      "limiter",
      "regions",
      "playing",
      "tick",
    ),
    d = o.channel(i.id),
    g = o.mode === "mix",
    p = i.kind === "mic" ? tf : i.kind === "note" ? x2 : s2,
    h = (N, k, A, G, X) =>
      u.jsx("button", {
        title: X,
        "aria-pressed": k,
        onClick: (H) => {
          (H.stopPropagation(), G());
        },
        className: `flex h-[24px] w-[25px] items-center justify-center rounded text-[15px] ${k ? A : "bg-[#3d3e43] hover:bg-[#505157]"}`,
        children: N,
      }),
    b = o.selected === i.id,
    x = g
      ? { num: 26, icon: 59, name: 111, slider: 236, knob: 328 }
      : { num: 27, icon: 59, name: 123, slider: 262, knob: 367 };
  return u.jsxs("div", {
    onClick: () => o.setSelected(i.id),
    style: U(0, r * f.rowH, f.width, f.rowH - 2),
    className: `border-b border-black/60 ${b ? "bg-[#34363c]" : "bg-[#2a2b2f]"}`,
    children: [
      u.jsx("div", { className: "absolute inset-y-0 left-0 w-[15px] opacity-70", style: { background: i.icon } }),
      u.jsx("span", { style: U(x.num, 27, 20, 20), className: "text-[16px]", children: r + 1 }),
      u.jsx(p, { style: { ...U(x.icon, 18, 42, 42), color: i.icon }, strokeWidth: 2.4 }),
      u.jsx("div", {
        style: U(x.name, 10, 130, 22),
        className: "whitespace-nowrap text-[16px] font-semibold",
        children: i.name,
      }),
      r === 0 &&
        u.jsx("span", {
          style: U(x.name + 112, 16, 10, 10),
          className: `${g ? "rounded-[2px]" : "rounded-full"} bg-red-500 ${o.recording && d.arm ? "animate-ping" : ""}`,
        }),
      u.jsxs("div", {
        style: { position: "absolute", left: x.name, top: 37 },
        className: "flex gap-[5px]",
        children: [
          i.kind !== "wave" &&
            h("R", d.arm, "bg-[#d5242b]", () => o.update(i.id, { arm: !d.arm }), "Armer pour l'enregistrement"),
          i.kind !== "wave" &&
            h("1", d.input, "bg-[#e58a0b]", () => o.update(i.id, { input: !d.input }), "Écoute de l'entrée"),
          h("M", d.mute, "bg-[#1683ff]", () => o.update(i.id, { mute: !d.mute }), "Muet"),
          h("S", d.solo, "bg-[#d8b10c] text-black", () => o.update(i.id, { solo: !d.solo }), "Solo"),
        ],
      }),
      u.jsxs("div", {
        style: U(x.slider, 26, g ? 84 : 98, 22),
        className: "rounded bg-[#131416]",
        children: [
          u.jsx("div", {
            className: "absolute left-1.5 top-[8px] h-[6px] rounded-sm bg-gradient-to-r from-green-500 to-yellow-400",
            style: { width: `${o.level(i.id) * 86}%` },
          }),
          u.jsx(Gi, {
            label: `Volume ${i.name}`,
            value: Z2(d.db),
            color: "transparent",
            onChange: (N) => o.update(i.id, { db: Math.round(((N / 100) * 36 - 30) * 10) / 10 }),
            className: "faint absolute inset-0 w-full",
          }),
        ],
      }),
      u.jsx("div", {
        style: { position: "absolute", left: x.knob - (g ? 3 : 0), top: 21 },
        children: u.jsx(Bl, {
          label: `Panoramique ${i.name}`,
          value: d.pan,
          def: 0,
          size: g ? 30 : 32,
          onChange: (N) => o.update(i.id, { pan: N }),
        }),
      }),
    ],
  });
}
F.memo(function ({ seed: i, color: r, points: f = 420 }) {
  let o = i * 9301 + 49297;
  const d = () => (o = (o * 9301 + 49297) % 233280) / 233280,
    g = Array.from({ length: f }, (b, x) => {
      const N = 0.45 + 0.4 * Math.abs(Math.sin(x / 9 + i)) + 0.15 * Math.sin(x / 3.3);
      return Mu(N * (0.25 + d() * 0.85), 0.04, 1) * 48;
    }),
    p = g.map((b, x) => `${x},${50 - b}`).join(" "),
    h = g
      .map((b, x) => `${x},${50 + b * 0.85}`)
      .reverse()
      .join(" ");
  return u.jsx("svg", {
    viewBox: `0 0 ${f - 1} 100`,
    preserveAspectRatio: "none",
    className: "h-full w-full",
    children: u.jsx("polygon", { points: `${p} ${h}`, fill: r }),
  });
});
function B1({ peaks: i, color: r }) {
  const f = i.map((d, g) => `${g},${50 - d * 48}`).join(" "),
    o = i
      .map((d, g) => `${g},${50 + d * 48 * 0.85}`)
      .reverse()
      .join(" ");
  return u.jsx("svg", {
    viewBox: `0 0 ${i.length - 1} 100`,
    preserveAspectRatio: "none",
    className: "h-full w-full",
    children: u.jsx("polygon", { points: `${f} ${o}`, fill: r }),
  });
}
function xp() {
  const { files: i, pps: r } = tt("files", "pps"),
    f = tt(
      "mode",
      "seek",
      "tracks",
      "head",
      "channel",
      "recording",
      "recordStart",
      "selectRegion",
      "setSelected",
      "selected",
      "takes",
      "channels",
      "regions",
      "selectedRegion",
      "recordEnd",
      "autoPunch",
      "punchIn",
      "punchOut",
      "livePeaks",
      "bpm",
      "markers",
      "gridOffset",
      "pps",
    ),
    o = V2[f.mode],
    d = (A) => (A - 424) * o.k,
    g = F.useRef(null),
    p = F.useRef(null),
    h = (A, G) => {
      A && G && Math.abs(G.scrollTop - A.scrollTop) > 1 && (G.scrollTop = A.scrollTop);
    },
    b = (A) => {
      const G = A.currentTarget.getBoundingClientRect();
      f.seek(424 + ((A.clientX - G.left) / G.width) * (o.tlW / o.k));
    },
    x = tp(f.channels),
    N = Math.max(f.tracks.length, 6),
    k = d(f.head);
  return u.jsxs(u.Fragment, {
    children: [
      u.jsx("div", {
        ref: g,
        onScroll: () => h(g.current, p.current),
        style: U(o.left, o.top, o.width, o.bottom - o.top),
        className: "no-scrollbar overflow-y-auto rounded-b-lg bg-[#222327]",
        children: u.jsx("div", {
          style: { height: N * o.rowH, position: "relative" },
          children: f.tracks.map((A, G) => u.jsx(K2, { t: A, i: G, g: o }, A.id)),
        }),
      }),
      u.jsxs("div", {
        style: U(o.tlX, o.ruler, o.tlW, o.bottom - o.ruler),
        className: "overflow-hidden bg-[#1c1d20]",
        children: [
          u.jsx("div", {
            onPointerDown: b,
            className: "absolute inset-x-0 top-0 cursor-pointer border-b border-white/15",
            style: {
              height: o.marker - o.ruler,
              background: `${ext.ui.gridBackground(o.k, "#ffffff30", 29)} bottom/100% 7px no-repeat`,
            },
            children: ext.ui.rulerLabels(Q2).map(([A, G]) =>
              u.jsx(
                "span",
                {
                  className: "absolute top-0 h-full border-l border-white/30 pl-1 text-[15px] leading-5",
                  style: { left: d(A) },
                  children: G,
                },
                G,
              ),
            ),
          }),
          f.autoPunch &&
            [f.punchIn, f.punchOut].map((A, G) =>
              u.jsx(
                "span",
                {
                  title: G ? "Punch out" : "Punch in",
                  className: "pointer-events-none absolute top-0 z-10 h-[16px] w-[3px] bg-red-500",
                  style: { left: d(ext.punchX(A)) - (G ? 3 : 0) },
                },
                G,
              ),
            ),
          ext.ui.blocks().map((A) =>
            u.jsx(
              "button",
              {
                onClick: () => f.seek(Math.max(428, A.x1)),
                className: "absolute rounded-[3px] pl-2 text-left text-[16px] font-semibold hover:brightness-125",
                style: {
                  left: d(A.x1),
                  width: (A.x2 - A.x1) * o.k,
                  top: o.marker - o.ruler,
                  height: 33,
                  background: A.color,
                },
                children: A.name,
              },
              A.id,
            ),
          ),
          u.jsx(ext.ui.CycleZone, { k: o.k, height: o.marker - o.ruler }),
        ],
      }),
      u.jsx("div", {
        ref: p,
        onScroll: () => h(p.current, g.current),
        onPointerDown: b,
        style: {
          ...U(o.tlX, o.marker + 35, o.tlW, o.bottom - o.marker - 35),
          background: ext.ui.gridBackground(o.k, "#ffffff12", 29 * o.k),
        },
        className: "no-scrollbar overflow-y-auto overflow-x-hidden",
        children: u.jsx("div", {
          className: "relative",
          style: { height: N * o.clipStep + 6 },
          children: f.tracks.map((A, G) => {
            const X = f.channel(A.id),
              H = X.mute || (x && !X.solo),
              L = o.clipTop - o.marker - 35 + G * o.clipStep,
              Be =
                f.recording && X.arm && f.recordStart !== null && f.head > f.recordStart
                  ? [{ track: A.id, x1: f.recordStart, x2: Math.min(f.head, f.recordEnd ?? f.head), live: !0 }]
                  : [],
              lt = Li(f.regions, A.id, A.clip),
              ue = cp(f),
              Se = i[A.id],
              Ke = Se ? Xe : A1(A.x1, lt),
              Re = Os(lt);
            return u.jsxs(
              "div",
              {
                children: [
                  A.clip &&
                    (Se?.clips ?? [{ id: 0, x: Ke, w: Se ? Se.duration * r : A.x2 - A.x1, peaks: Se?.clip }]).map(
                      (K, Ae) =>
                        u.jsxs(
                          "div",
                          {
                            onPointerDown: () => f.selectRegion({ track: A.id, name: A.clip }),
                            onClick: () => !f.recording && Hl({ type: "clip", track: A.id, takeId: K.id }),
                            "data-region": A.id,
                            className: `absolute overflow-hidden rounded-md border ${ue?.track === A.id && ue.name === A.clip ? "outline outline-2 outline-amber-300" : ""}`,
                            style: {
                              left: d(Se?.clips ? Xe + K.start * r : K.x),
                              width: (Se?.clips ? K.duration * r : K.w) * o.k,
                              top: L,
                              height: o.clipH,
                              background: A.region,
                              borderColor: f.selected === A.id ? "#fff9" : A.wave + "66",
                              opacity: H ? 0.35 : 1,
                            },
                            children: [
                              Se &&
                                u.jsx("div", {
                                  className: "absolute inset-x-0 bottom-1 top-[20px]",
                                  children: u.jsx(B1, { peaks: K.peaks, color: A.wave }),
                                }),
                              u.jsx("span", {
                                className: "absolute left-1.5 top-0.5 whitespace-nowrap text-[16px] font-semibold",
                                children: A.clip.replace(/01$/, String(Ae + 1).padStart(2, "0")),
                              }),
                              Re.length > 0 &&
                                u.jsx("span", {
                                  className:
                                    "absolute right-1 top-0.5 z-10 whitespace-nowrap rounded bg-black/70 px-1 text-[12px] text-amber-200",
                                  children: Re.join(" · "),
                                }),
                              A.id === "instr" &&
                                u.jsxs("svg", {
                                  className: "absolute inset-0 h-full w-full",
                                  viewBox: "0 0 100 100",
                                  preserveAspectRatio: "none",
                                  children: [
                                    u.jsx("path", {
                                      d: "M0 34 H93 L100 92",
                                      fill: "none",
                                      stroke: "#d1fae5",
                                      strokeWidth: "1.5",
                                      vectorEffect: "non-scaling-stroke",
                                    }),
                                    u.jsx("path", { d: "M93 34 H100 V92 Z", fill: "#0006" }),
                                  ],
                                }),
                            ],
                          },
                          K.id,
                        ),
                    ),
                  [...f.takes.filter((K) => K.track === A.id), ...Be].map((K, Ae) => {
                    const $e = `Prise ${Ae + 1}`,
                      je = Li(f.regions, A.id, $e),
                      q = Os(je);
                    return u.jsxs(
                      "div",
                      {
                        onPointerDown: () => f.selectRegion({ track: A.id, name: $e }),
                        className: `absolute overflow-hidden rounded-md border border-red-300 bg-red-700/90 ${ue?.track === A.id && ue.name === $e ? "outline outline-2 outline-amber-300" : ""}`,
                        style: { left: d(A1(K.x1, je)), width: (K.x2 - K.x1) * o.k, top: L, height: o.clipH },
                        children: [
                          u.jsx("span", {
                            className: "absolute left-1 top-0.5 whitespace-nowrap text-[13px]",
                            children: [$e, ...q].join(" · "),
                          }),
                          u.jsx("div", {
                            className: "absolute inset-x-0 bottom-1 top-5",
                            style: { transform: `scaleY(${up(je.velocity)})` },
                            children:
                              K.live && f.livePeaks.length > 1
                                ? u.jsx(B1, { peaks: f.livePeaks, color: "#fecaca" })
                                : null,
                          }),
                        ],
                      },
                      Ae,
                    );
                  }),
                ],
              },
              A.id,
            );
          }),
        }),
      }),
      u.jsx("div", {
        style: U(o.tlX + 8, o.bottom + 3, o.tlW - 16, 9),
        className: "rounded-full bg-[#2b2c30]",
        children: u.jsx("div", {
          className: "h-full rounded-full bg-[#55565c]",
          style: { width: f.mode === "rec" ? "94%" : "64%" },
        }),
      }),
      u.jsxs("div", {
        className: "pointer-events-none z-10",
        style: U(o.tlX + k - 1, o.ruler + 20, 2, o.bottom - o.ruler - 20),
        children: [
          u.jsx("div", { className: "absolute inset-0 bg-white" }),
          u.jsx("div", {
            className: "absolute -left-[5px] top-0 h-[16px] w-[12px] bg-zinc-200",
            style: { clipPath: "polygon(0 0,100% 0,100% 60%,50% 100%,0 60%)" },
          }),
        ],
      }),
    ],
  });
}
const q1 = 183,
  Ge = 1427,
  kn = 225,
  Di = Ge - 50,
  Nn = 50,
  xu = 249,
  vp = 760,
  Us = Ge / (vp - 1);
function $2(i, r) {
  return i.reduce((f, o) => {
    if (r < o.from || r > o.to) return f;
    const d = (r - o.from) / (o.to - o.from);
    return f * (o.type === "in" ? d : 1 - d);
  }, 1);
}
function J2(i) {
  const r = [];
  let f = -1;
  for (let o = 0; o <= i.length; o++)
    i[o] === 0 && f < 0 ? (f = o) : i[o] !== 0 && f >= 0 && (r.push([f * Us, Math.min(Ge, o * Us)]), (f = -1));
  return r;
}
const W2 = (i) => `${((i / kn) * Yi).toFixed(2).replace(".", ",")} s`;
function F2() {
  const i = tt("tracks", "selectedTrack", "selectedRegion", "head", "notify", "regions", "files"),
    [r, f] = F.useState("Sélection"),
    [o, d] = F.useState("Piste"),
    [g, p] = F.useState([479, 826]),
    [h, b] = F.useState({}),
    [x, N] = F.useState({}),
    [k, A] = F.useState(null),
    [G, X] = F.useState("Intelligent"),
    [H, L] = F.useState("Zoom"),
    [Be, lt] = F.useState(Nn),
    [ue, Se] = F.useState([479, 826]),
    Ke = F.useRef(null),
    Re = F.useRef(null),
    K = i.selectedTrack,
    Ae = i.tracks.find((R) => R.id === K);
  i.tracks.indexOf(Ae) * 7 + 2;
  const { files: $e, duration: je } = ye.getState(),
    q = { samples: $e[K]?.editor ?? [], splits: [], fades: [], crop: null },
    me = x[K],
    ot = me ?? (K === "lead" ? "#4aa8ff" : Ae.wave),
    nt = o === "Région",
    Ve = nt ? Math.min(8, Math.max(1, (Di * 0.86) / (ue[1] - ue[0]))) : H === "×2" ? 2 : H === "×4" ? 4 : 1,
    T = Ge * Ve - Di,
    Y = (R) => Math.max(Math.min(Nn, T), Math.min(T, R)),
    W = Y(nt ? ((ue[0] + ue[1]) / 2) * Ve - Di / 2 : Be),
    ae = (R) => R * Ve,
    we = je
      ? Math.min(Ge, ((i.head - Xe) / ye.getState().pps / je) * Ge)
      : (((689 + (i.head - En) * (kn / Et)) % Ge) + Ge) % Ge;
  F.useEffect(() => d("Piste"), [K]);
  const w = (R) => {
      const ee = R === "×2" ? 2 : R === "×4" ? 4 : 1,
        Me = (g[0] + g[1]) / 2;
      (d("Piste"), L(R), lt(ee === 1 ? Nn : Me * ee - Di / 2));
    },
    D = () => ye.getState().soon(),
    B = (R) => (R === "Sélection" ? f(R) : ye.getState().soon()),
    V = (R) => {
      if (G === "Désactivé") return R;
      const ee = G === "Mesure" ? kn : kn / 4,
        Me = xu + Math.round((R - xu) / ee) * ee;
      if (G !== "Intelligent") return Math.max(0, Math.min(Ge, Me));
      const Je = [Me, we, ...q.splits, ...J2(q.samples).flat()].reduce((fa, gt) =>
        Math.abs(gt - R) < Math.abs(fa - R) ? gt : fa,
      );
      return Math.abs(Je - R) * Ve <= 10 ? Math.max(0, Math.min(Ge, Je)) : R;
    },
    P = (R) => {
      const ee = R.currentTarget.getBoundingClientRect();
      return Math.max(0, Math.min(Ge, ((R.clientX - ee.left) / ee.width) * Ge));
    },
    ie = (R) => {
      R.currentTarget.setPointerCapture(R.pointerId);
      const ee = P(R);
      if (Math.abs(ee - g[0]) * Ve < 12) Ke.current = "a";
      else if (Math.abs(ee - g[1]) * Ve < 12) Ke.current = "b";
      else {
        const Me = V(ee);
        ((Ke.current = Me), p([Me, Me]));
      }
    },
    ge = (R) => {
      const ee = Ke.current;
      if (ee === null) return;
      const Me = V(P(R));
      p(([Je, fa]) =>
        ee === "a"
          ? [Math.min(Me, fa), fa]
          : ee === "b"
            ? [Je, Math.max(Me, Je)]
            : [Math.min(ee, Me), Math.max(ee, Me)],
      );
    },
    st = (R) => {
      const ee = P(R),
        Me = [0, ...q.splits, Ge],
        Je = Me.findIndex((fa) => fa > ee);
      Je > 0 && p([Me[Je - 1], Me[Je]]);
    },
    Ue = q.samples.map((R, ee) => R * $2(q.fades, ee * Us)),
    Da = Li(i.regions, K, Ae.clip),
    dl = up(Da.velocity),
    Hn = [
      ...Ue.map((R, ee) => `${ee},${50 - R * dl}`),
      ...Ue.map((R, ee) => `${ee},${50 + R * 0.85 * dl}`).reverse(),
    ].join(" "),
    ec =
      G === "Temps" || (G !== "Désactivé" && Ve >= 2)
        ? Array.from({ length: 26 }, (R, ee) => xu + (ee - 4) * (kn / 4)).filter((R) => R > 0 && R < Ge)
        : [],
    la = 84 / Ve,
    Bn = T > Nn ? ((W - Nn) / (T - Nn)) * (100 - la) : 0,
    qn = [
      ["Sélection", R1],
      ["Couper", U1],
      ["Coller", m2],
      ["Fondre", f2],
      ["Scinder", O2],
      ["Rogner", g2],
    ],
    Iu = [
      [190, 36, R1, "Sélection"],
      [238, 36, U1, "Couper"],
      [285, 30, v2, "Effacer les modifications"],
      [319, 32, R2, "Forme d'onde"],
      [357, 34, fp, "Réglages"],
      [402, 36, ef, "Lier"],
      [447, 26, b2, "Marqueur"],
    ],
    Ra = () => () => ye.getState().soon();
  return u.jsxs(u.Fragment, {
    children: [
      u.jsx(Aa, { x: 12, y: 731, w: 1602, h: 329 }),
      u.jsxs("div", {
        style: U(25, 740, 600, 30),
        className: "flex items-center gap-3 text-[16px]",
        children: [
          u.jsx(Ft, {
            label: "Édition",
            className: "btn",
            items: [
              ["Annuler les modifications", () => Hl({ type: "edit" })],
              ["Couper la sélection", () => B("Couper")],
              ["Coller", () => B("Coller")],
            ],
          }),
          u.jsx(Ft, {
            label: "Fonctions",
            className: "btn",
            items: [["Fondu sur la sélection", () => B("Fondre")], ["Normaliser"], ["Inverser la phase"]],
          }),
          u.jsx(Ft, {
            label: "Présentation",
            className: "btn",
            items: [
              ["Zoom ×1", () => w("Zoom")],
              ["Zoom ×2", () => w("×2")],
              ["Zoom ×4", () => w("×4")],
            ],
          }),
        ],
      }),
      u.jsxs("div", {
        style: U(705, 741, 260, 28),
        className: "flex gap-1 text-[16px]",
        children: [
          ["Piste", "Région"].map((R) =>
            u.jsx(
              "button",
              {
                "aria-pressed": o === R,
                onClick: () => {
                  if (R === "Région") {
                    if (g[1] - g[0] < 4) return i.notify("Sélectionnez d'abord une région");
                    Se(g);
                  }
                  d(R);
                },
                className: `w-[72px] rounded-md ${o === R ? "bg-[#1673f0]" : "hover:bg-white/10"}`,
                children: R,
              },
              R,
            ),
          ),
          u.jsx(Ft, {
            label: "Couleur",
            className: `btn h-full ${me ? "!border-[#1673f0]" : ""}`,
            items: [
              ["Couleur de piste", Ra()],
              ["Turquoise", Ra()],
              ["Rose", Ra()],
              ["Orange", Ra()],
              ["Vert", Ra()],
            ],
          }),
        ],
      }),
      nt &&
        u.jsxs("div", {
          style: U(980, 745, 420, 22),
          className: "truncate text-[14px] text-sky-300",
          children: [
            i.selectedRegion?.name ?? Ae.clip ?? Ae.name,
            " · mesure",
            " ",
            (je ? ((ue[0] / Ge) * je) / Yi + 1 : 15 + (ue[0] - xu) / kn).toFixed(2).replace(".", ","),
            " · durée",
            " ",
            je ? `${(((ue[1] - ue[0]) / Ge) * je).toFixed(2).replace(".", ",")} s` : W2(ue[1] - ue[0]),
            Os(Da).map((R) => ` · ${R}`),
          ],
        }),
      u.jsxs("div", {
        style: U(1418, 741, 190, 28),
        className: "flex items-center gap-2 text-[16px]",
        children: [
          "Aimant : ",
          u.jsx(ra, {
            label: "Aimant",
            options: ["Intelligent", "Mesure", "Temps", "Désactivé"],
            value: G,
            onChange: X,
            className: "h-[28px] flex-1",
          }),
        ],
      }),
      u.jsx("div", {
        style: U(14, 776, 160, 282),
        className: "border-r border-t border-white/10 pt-2",
        children: qn.map(([R, ee]) =>
          u.jsxs(
            "button",
            {
              onClick: () => B(R),
              className: `mx-2 flex h-[34.5px] w-[142px] items-center gap-4 rounded-md px-2 text-[16px] ${r === R ? "bg-white/10" : "hover:bg-white/5"}`,
              children: [u.jsx(ee, { size: 20 }), " ", R],
            },
            R,
          ),
        ),
      }),
      u.jsx("div", { style: U(q1, 780, Ge, 36), className: "border-y border-white/10 bg-[#26272b]" }),
      Iu.map(([R, ee, Me, Je]) =>
        u.jsx(
          "button",
          {
            title: Je,
            "aria-label": Je,
            style: U(R, 785, ee, 26),
            onClick: () =>
              Je === "Effacer les modifications"
                ? D()
                : Je === "Couper" || Je === "Sélection"
                  ? B(Je)
                  : Je === "Marqueur"
                    ? ext.ui.addMarker()
                    : i.notify("Bientôt"),
            className: `flex items-center justify-center rounded border border-white/10 ${r === Je ? "bg-white/15" : "bg-[#1d1e22] hover:bg-white/10"}`,
            children: u.jsx(Me, { size: 17 }),
          },
          Je,
        ),
      ),
      u.jsx("div", {
        style: U(486, 785, 80, 26),
        children: u.jsx(ra, {
          label: "Zoom",
          options: ["Zoom", "×2", "×4"],
          value: H,
          onChange: w,
          className: "h-full w-full text-[15px]",
        }),
      }),
      u.jsx("div", {
        style: U(q1, 817, 50, 224),
        className: "bg-[#232428] text-right text-[13px] text-zinc-400",
        children: [
          ["0 dB", 26],
          ["-6", 70],
          ["0", 104],
          ["-6", 146],
          ["-∞", 186],
        ].map(([R, ee], Me) => u.jsx("span", { className: "absolute right-1", style: { top: ee }, children: R }, Me)),
      }),
      u.jsx("div", {
        style: U(233, 817, Di, 224),
        className: "overflow-hidden",
        onWheel: (R) => !nt && lt(Y(W + R.deltaX + R.deltaY)),
        children: u.jsxs("div", {
          "data-testid": "wave",
          onPointerDown: ie,
          onPointerMove: ge,
          onPointerUp: () => (Ke.current = null),
          onDoubleClick: st,
          className: "absolute top-0 h-full cursor-crosshair touch-none",
          style: { left: -W, width: ae(Ge) },
          children: [
            u.jsx("div", {
              className: "absolute inset-x-0 bottom-0 top-[32px] bg-[#0b3a7a]",
              style: me ? { background: `color-mix(in srgb, ${me} 28%, #101216)` } : void 0,
            }),
            u.jsx("div", {
              className: "absolute inset-x-0 bottom-1 top-[36px]",
              children: u.jsx("svg", {
                viewBox: `0 0 ${vp - 1} 100`,
                preserveAspectRatio: "none",
                className: "h-full w-full",
                children: u.jsx("polygon", { points: Hn, fill: ot }),
              }),
            }),
            ec.map((R) =>
              u.jsx(
                "div",
                {
                  className: "absolute bottom-0 top-[32px] border-l border-dashed border-white/10",
                  style: { left: ae(R) },
                },
                R,
              ),
            ),
            [0, 1, 2, 3, 4, 5].map((R) =>
              u.jsx(
                "div",
                {
                  className: "absolute inset-y-0 border-l border-white/20 pl-1 text-[15px]",
                  style: { left: ae([249, 479, 704, 929, 1152, 1374][R]) },
                  children: je ? Math.floor((([249, 479, 704, 929, 1152, 1374][R] / Ge) * je) / Yi) + 1 : 15 + R,
                },
                R,
              ),
            ),
            [].map(([R, ee]) =>
              u.jsx(
                "div",
                {
                  "data-testid": "silence",
                  className: "absolute bottom-0 top-[32px] flex items-center justify-center bg-[#10192b]",
                  style: { left: ae(R), width: ae(ee - R) },
                  children: u.jsx("div", { className: "h-px w-full bg-blue-300/60" }),
                },
                R,
              ),
            ),
            q.fades.map((R) =>
              u.jsxs(
                "svg",
                {
                  "data-testid": "fade",
                  viewBox: "0 0 100 100",
                  preserveAspectRatio: "none",
                  className: "pointer-events-none absolute top-[32px] h-[calc(100%-32px)]",
                  style: { left: ae(R.from), width: ae(R.to - R.from) },
                  children: [
                    u.jsx("polygon", {
                      points: R.type === "in" ? "0,0 100,0 0,100" : "0,0 100,0 100,100",
                      fill: "#1c1d20",
                      opacity: "0.75",
                    }),
                    u.jsx("line", {
                      x1: "0",
                      y1: R.type === "in" ? 100 : 0,
                      x2: "100",
                      y2: R.type === "in" ? 0 : 100,
                      stroke: "#fff",
                      strokeWidth: "1.5",
                      vectorEffect: "non-scaling-stroke",
                    }),
                  ],
                },
                `${R.from}-${R.to}`,
              ),
            ),
            q.crop,
            nt &&
              [
                [0, ue[0]],
                [ue[1], Ge],
              ].map(([R, ee], Me) =>
                u.jsx(
                  "div",
                  {
                    className: "pointer-events-none absolute bottom-0 top-[32px] bg-black/50",
                    style: { left: ae(R), width: ae(ee - R) },
                  },
                  Me,
                ),
              ),
            q.splits.map((R) =>
              u.jsx(
                "div",
                {
                  "data-testid": "split",
                  className: "absolute bottom-0 top-[32px] w-[2px] bg-yellow-300",
                  style: { left: ae(R) },
                },
                R,
              ),
            ),
            u.jsx("div", {
              className: "pointer-events-none absolute bottom-[6px] top-[32px] border-2 border-white/80 bg-sky-200/25",
              style: { left: ae(g[0]), width: ae(g[1] - g[0]) },
              children: [
                "-left-[5px] -top-[1px]",
                "-right-[5px] -top-[1px]",
                "-left-[5px] -bottom-[1px]",
                "-right-[5px] -bottom-[1px]",
              ].map((R) => u.jsx("span", { className: `absolute size-[9px] rounded-[2px] bg-white ${R}` }, R)),
            }),
            u.jsx("div", {
              className: "pointer-events-none absolute inset-y-0 w-[2px] bg-white",
              style: { left: ae(we) },
              children: u.jsx("span", {
                className: "absolute -left-[6px] top-0 h-[17px] w-[14px] bg-zinc-200",
                style: { clipPath: "polygon(0 0,100% 0,100% 60%,50% 100%,0 60%)" },
              }),
            }),
          ],
        }),
      }),
      u.jsx("div", {
        style: U(226, 1044, 1375, 10),
        className: "rounded-full bg-[#2e2f33]",
        children: u.jsx("div", {
          className: "absolute h-full cursor-grab touch-none rounded-full bg-[#56575d]",
          style: { width: `${la}%`, left: `${Bn}%` },
          onPointerDown: (R) => {
            (R.currentTarget.setPointerCapture(R.pointerId), (Re.current = { x: R.clientX, pan: W }));
          },
          onPointerMove: (R) => {
            const ee = Re.current,
              Me = R.currentTarget.parentElement.getBoundingClientRect().width;
            ee && !nt && lt(Y(ee.pan + ((R.clientX - ee.x) / Me) * Ge * Ve));
          },
          onPointerUp: () => (Re.current = null),
        }),
      }),
    ],
  });
}
function _n({ label: i, value: r, options: f, onChange: o, disabled: d, className: g = "" }) {
  return u.jsx("select", {
    "aria-label": i,
    title: i,
    value: r,
    disabled: d,
    onChange: (p) => o(p.target.value),
    className: `min-w-0 cursor-pointer rounded border border-white/10 bg-[#1b1c20] px-1 outline-none disabled:cursor-default disabled:opacity-40 ${g}`,
    children: f.map((p) => {
      const [h, b] = Array.isArray(p) ? p : [p, p];
      return u.jsx("option", { value: h, children: b }, h);
    }),
  });
}
function af(i) {
  const r = i.id;
  return {
    sendLocked: ["master", "stereo"].includes(r),
    sends: lp.filter(([f]) => !(f === "bus1" && r === "delay") && !(f === "bus2" && r === "reverb")),
    outputLocked: ["master", "stereo"].includes(r),
    outputs: r === "stereo" ? [["stereo", "Matérielle"]] : np.filter(([f]) => !(f === "bus1" && r === "delay")),
  };
}
const yp = (i) =>
  i === "Off" ? "bg-[#48494f]" : i === "Read" ? "bg-green-700" : i === "Write" ? "bg-red-700" : "bg-amber-700";
function wp({ channel: i }) {
  const { update: r } = tt("update"),
    f = af(i);
  return [
    ["Envoi", "send", f.sends, f.sendLocked],
    ["Sortie", "output", f.outputs, f.outputLocked],
    ["Automation", "auto", Bi, !1],
  ].map(([o, d, g, p]) =>
    u.jsxs(
      "label",
      {
        className: "flex h-[24px] items-center justify-between gap-2 text-[14px]",
        children: [
          u.jsx("span", { className: "text-zinc-300", children: o }),
          u.jsx(_n, {
            label: `${o} ${i.name}`,
            value: i[d],
            options: g,
            disabled: p,
            onChange: (h) => r(i.id, { [d]: h }),
            className: "h-[22px] w-[122px]",
          }),
        ],
      },
      d,
    ),
  );
}
function xs({ label: i, value: r, min: f, max: o, unit: d, onChange: g }) {
  const p = (h) => Math.max(f, Math.min(o, Math.round(h) || 0));
  return u.jsxs("div", {
    className: "flex items-center gap-1",
    children: [
      u.jsx("input", {
        "aria-label": i,
        type: "range",
        min: f,
        max: o,
        value: r,
        onChange: (h) => g(+h.target.value),
        onDoubleClick: () => g(0),
        className: "h-[16px] w-[66px] accent-[#1683ff]",
      }),
      u.jsx("input", {
        "aria-label": `${i} (valeur)`,
        type: "number",
        min: f,
        max: o,
        value: r,
        onChange: (h) => g(p(+h.target.value)),
        className: "h-[22px] w-[46px] rounded border border-white/10 bg-[#1b1c20] px-1 text-right",
      }),
      u.jsx("span", { className: "w-[14px] text-[11px] text-zinc-500", children: d }),
    ],
  });
}
function Sp() {
  const i = tt("selectedRegion", "selectedTrack", "tracks", "regions", "setRegion"),
    r = cp(i),
    f = i.tracks.find((p) => p.id === r?.track);
  if (!r)
    return u.jsx("p", {
      className: "text-[13px] text-zinc-400",
      children: "Aucune région sur cette piste. Enregistrez une prise.",
    });
  const o = Li(i.regions, r.track, r.name),
    d = (p) => i.setRegion(ip(r.track, r.name), p),
    g = (p, h) =>
      u.jsxs("div", {
        className: "flex h-[27px] items-center justify-between text-[14px]",
        children: [u.jsx("span", { className: "text-zinc-300", children: p }), h],
      });
  return u.jsxs("section", {
    "aria-label": "Paramètres de région",
    children: [
      u.jsxs("h3", {
        className: "mb-1 truncate text-[15px] font-semibold",
        title: `${r.name} — ${f?.name}`,
        children: ["Région : ", r.name],
      }),
      g(
        "Source",
        u.jsx(_n, {
          label: "Source",
          value: o.source,
          options: t2,
          onChange: (p) => d({ source: p }),
          className: "h-[22px] w-[130px]",
        }),
      ),
      g(
        "Quantification",
        u.jsx(_n, {
          label: "Quantification",
          value: o.quant,
          options: a2,
          onChange: (p) => d({ quant: p }),
          className: "h-[22px] w-[110px]",
        }),
      ),
      u.jsx("div", {
        className: o.quant === "Désactivé" ? "opacity-50" : "",
        title: "Actif avec une quantification",
        children: g(
          "Q-Swing",
          u.jsx(xs, {
            label: "Q-Swing",
            value: o.swing,
            min: 0,
            max: 100,
            unit: "%",
            onChange: (p) => d({ swing: p }),
          }),
        ),
      }),
      g(
        "Transposition",
        u.jsx(xs, {
          label: "Transposition",
          value: o.transpose,
          min: -24,
          max: 24,
          unit: "st",
          onChange: (p) => d({ transpose: p }),
        }),
      ),
      g(
        "Vélocité",
        u.jsx(xs, {
          label: "Vélocité",
          value: o.velocity,
          min: -99,
          max: 99,
          unit: "",
          onChange: (p) => d({ velocity: p }),
        }),
      ),
    ],
  });
}
function jp({ channel: i, rowClass: r = "h-[19px] text-[12.5px]", showNumbers: f = !1 }) {
  const o = tt("selected", "selectedSlot", "selectSlot", "toggleBypass", "removeInsert");
  return u.jsx("div", {
    className: "flex w-full flex-col gap-[2px]",
    children: i.inserts.map((d, g) => {
      const p = o.selected === i.id && o.selectedSlot === g,
        h = d
          ? d.bypass
            ? "bg-[#3a3b40] text-zinc-500 line-through"
            : "bg-[#1561bd] hover:bg-[#1c74dd]"
          : "border border-dashed border-white/15 text-zinc-500 hover:bg-white/10";
      return u.jsxs(
        "div",
        {
          className: `group flex w-full shrink-0 items-center gap-[2px] rounded-[4px] ${r} ${p ? "outline outline-2 outline-amber-400" : ""}`,
          children: [
            d &&
              u.jsx("button", {
                "aria-label": `Bypass ${d.name} (${i.name})`,
                "aria-pressed": d.bypass,
                title: d.bypass ? "Réactiver" : "Contourner (bypass)",
                onClick: () => o.toggleBypass(i.id, g),
                className: `h-full w-[17px] shrink-0 rounded-l-[4px] text-[11px] ${d.bypass ? "bg-[#2b2c30] text-zinc-500" : "bg-[#0e4a94] text-sky-200"}`,
                children: "⏻",
              }),
            u.jsxs("button", {
              "aria-label": `${i.name}, insert ${g + 1} : ${d?.name ?? "libre"}`,
              "aria-pressed": p,
              title: d?.name ?? "Emplacement libre — choisir un plug-in dans la bibliothèque",
              onClick: () => {
                (o.selectSlot(i.id, g),
                  ye.getState().mode !== "mix" &&
                    ye.getState().notify(`Insert ${g + 1} ciblé — bibliothèque disponible en Mixage`));
              },
              onContextMenu: (b) => {
                (b.preventDefault(), o.removeInsert(i.id, g));
              },
              className: `h-full min-w-0 flex-1 truncate px-1 ${d ? "rounded-r-[4px]" : "rounded-[4px]"} ${h}`,
              children: [
                f && u.jsx("span", { className: "mr-1 opacity-60", children: g + 1 }),
                d?.name ?? "Insert libre",
              ],
            }),
            d &&
              u.jsx("button", {
                "aria-label": `Retirer ${d.name} (${i.name})`,
                title: "Retirer",
                onClick: () => o.removeInsert(i.id, g),
                className:
                  "hidden h-full w-[15px] shrink-0 rounded bg-black/40 group-focus-within:block group-hover:block hover:bg-red-700",
                children: "×",
              }),
          ],
        },
        g,
      );
    }),
  });
}
function Mp() {
  const i = tt("channel", "selected", "channels", "level", "update", "playing", "tick", "limiter", "regions"),
    r = i.channel(i.selected),
    f = r.send === "bus1" || r.output === "bus1";
  return u.jsxs("section", {
    "aria-label": "Piste",
    children: [
      u.jsxs("h3", { className: "mb-1.5 truncate text-[15px] font-semibold", children: ["Piste : ", r.name] }),
      u.jsx(jp, { channel: r, rowClass: "h-[22px] text-[13px]", showNumbers: !0 }),
      u.jsx("div", { className: "mt-2 flex flex-col gap-[3px]", children: u.jsx(wp, { channel: r }) }),
      u.jsxs("div", {
        className: "mt-1.5 flex items-center justify-center gap-1.5 text-[12.5px]",
        "aria-label": "Chemin du signal",
        children: [
          u.jsx("span", {
            className: `rounded px-2 py-0.5 ${f ? "bg-[#1668d9]" : "bg-[#3a3b40] text-zinc-500"}`,
            children: "Bus 1",
          }),
          u.jsx(ef, { size: 14, className: f ? "text-sky-400" : "text-zinc-600" }),
          u.jsx("span", { className: "rounded bg-[#47484e] px-2 py-0.5", children: "Stereo Out" }),
        ],
      }),
      u.jsxs("div", {
        className: "mt-2 flex items-center justify-center gap-4",
        children: [
          u.jsx(Bl, {
            label: `Panoramique ${r.name}`,
            value: r.pan,
            def: 0,
            size: 36,
            onChange: (o) => i.update(r.id, { pan: o }),
          }),
          u.jsxs("div", {
            className: "flex h-[24px] w-[92px] items-center justify-between rounded bg-[#121316] px-2 text-[14px]",
            children: [Hu(r.db), u.jsx(Rs, { level: i.level(r.id), className: "h-[18px] w-[8px]" })],
          }),
        ],
      }),
    ],
  });
}
function I2() {
  return u.jsxs("div", {
    style: U(14, 109, 250, 572),
    className: "no-scrollbar overflow-y-auto rounded-lg border border-white/10 bg-[#27282c] px-2.5 py-2",
    children: [u.jsx(Sp, {}), u.jsx("div", { className: "my-2 h-px bg-black/60" }), u.jsx(Mp, {})],
  });
}
function P2() {
  const i = tt("channel", "selectedTrack", "selected", "channels", "update"),
    r = i.channel(i.selected),
    f = (o, d, g) =>
      u.jsx("button", {
        "aria-label": `${o} ${r.name} (inspecteur)`,
        "aria-pressed": r[d],
        onClick: () => i.update(r.id, { [d]: !r[d] }),
        className: `h-[26px] w-[44px] rounded ${r[d] ? g : "bg-[#48494f]"}`,
        children: o,
      });
  return u.jsxs(Aa, {
    x: 1627,
    y: 155,
    w: 411,
    h: 903,
    className: "no-scrollbar overflow-y-auto p-4",
    children: [
      u.jsx(Sp, {}),
      u.jsx("div", { className: "my-3 h-px bg-white/10" }),
      u.jsx(Mp, {}),
      u.jsxs("div", {
        className: "mt-3 flex items-center gap-3 text-[14px]",
        children: [
          u.jsx("span", { children: "Volume" }),
          u.jsx(Gi, {
            label: `Volume ${r.name} (inspecteur)`,
            value: ((Math.max(-60, Math.min(6, r.db)) + 60) / 66) * 100,
            onChange: (o) => i.update(r.id, { db: Math.round(((o / 100) * 66 - 60) * 10) / 10 }),
            className: "flex-1",
          }),
        ],
      }),
      u.jsxs("div", {
        className: "mt-3 flex justify-center gap-4",
        children: [
          f("M", "mute", "bg-[#1683ff]"),
          f("S", "solo", "bg-[#d8b10c] text-black"),
          f("R", "arm", "bg-[#d5242b]"),
        ],
      }),
    ],
  });
}
function ex({ gr: i, w: r, h: f }) {
  const o = 42 - Math.min(20, i) * 4.2;
  return u.jsx("div", {
    title: `Réduction de gain : -${i.toFixed(1)} dB`,
    className: "relative shrink-0 overflow-hidden rounded-[3px] border-2 border-[#111]",
    style: {
      width: r,
      height: f,
      background: "radial-gradient(ellipse at 50% 100%,#ffe7a3,#f5b841 80%,#c98a1c)",
      boxShadow: "inset 0 1px 4px #0008",
    },
    children: u.jsxs("svg", {
      viewBox: "0 0 100 60",
      className: "h-full w-full",
      children: [
        u.jsx("path", { d: "M14 32 Q50 6 86 32", fill: "none", stroke: "#3b2a08", strokeWidth: "1" }),
        [0, 1, 2, 3, 4, 5, 6, 7, 8].map((d) =>
          u.jsx(
            "line",
            {
              x1: "50",
              y1: "10",
              x2: "50",
              y2: "17",
              stroke: d < 3 ? "#b91c1c" : "#3b2a08",
              strokeWidth: "1.2",
              transform: `rotate(${-42 + d * 10.5} 50 60)`,
            },
            d,
          ),
        ),
        u.jsx("text", { x: "10", y: "24", fontSize: "8", fill: "#3b2a08", children: "20" }),
        u.jsx("text", { x: "84", y: "24", fontSize: "8", fill: "#3b2a08", children: "0" }),
        u.jsx("text", {
          x: "50",
          y: "43",
          fontSize: "8",
          textAnchor: "middle",
          fill: "#3b2a08",
          fontWeight: "700",
          children: "RÉD. dB",
        }),
        u.jsx("line", {
          x1: "50",
          y1: "60",
          x2: "50",
          y2: "12",
          stroke: "#111",
          strokeWidth: "1.6",
          style: { transform: `rotate(${o}deg)`, transformOrigin: "50px 60px", transition: "transform .12s" },
        }),
        u.jsx("circle", { cx: "50", cy: "60", r: "7", fill: "#1c1917" }),
      ],
    }),
  });
}
const Y1 = ({ s: i = 8 }) =>
  u.jsx("span", {
    className: "block rounded-full",
    style: {
      width: i,
      height: i,
      background:
        "linear-gradient(135deg,transparent 42%,#222 45% 55%,transparent 58%),radial-gradient(circle at 35% 30%,#fff,#777)",
    },
  });
function L1({ m: i, p: r, set: f, gr: o, large: d, onExpand: g }) {
  const p = i.id === "opto",
    h = d ? 64 : p ? 30 : i.id === "bus" ? 24 : 23,
    b = Kb.map(([x, N, k]) =>
      u.jsxs(
        "div",
        {
          className: "flex flex-col items-center leading-none",
          style: { width: d ? 108 : 38, gap: d ? 8 : 1 },
          children: [
            u.jsx("span", { className: "uppercase tracking-tighter", style: { fontSize: d ? 14 : 8 }, children: N }),
            u.jsx(Bl, {
              variant: i.knob,
              size: h,
              label: `${i.name} — ${N}`,
              value: r[x],
              min: i.ranges[x][0],
              max: i.ranges[x][1],
              def: i.init[x],
              onChange: (A) => f({ [x]: A }),
            }),
            u.jsx("span", {
              className: "whitespace-nowrap tabular-nums opacity-80",
              style: { fontSize: d ? 15 : 9 },
              children: k(r[x]),
            }),
          ],
        },
        x,
      ),
    );
  return u.jsxs("div", {
    onClick: (x) => {
      g && !x.target.closest("button,[role=slider],[role=switch]") && g();
    },
    title: g ? `Ouvrir les réglages : ${i.name}` : void 0,
    className: `flex items-stretch overflow-hidden rounded-[5px] border border-black ${g ? "cursor-pointer hover:brightness-110" : ""}`,
    style: {
      height: d ? 220 : i.h,
      color: i.ink,
      background: i.face,
      boxShadow: "inset 0 1px 0 #fff3,0 2px 4px #0008",
    },
    children: [
      u.jsx(vs, { s: d ? 16 : void 0 }),
      u.jsxs("div", {
        className: "flex min-w-0 flex-1 flex-col justify-center",
        children: [
          (p || d) &&
            u.jsxs("div", {
              className: "flex items-center justify-between px-2 leading-none",
              style: { fontSize: d ? 18 : 11 },
              children: [
                u.jsx("b", { className: "uppercase tracking-wide", children: i.name }),
                u.jsx("span", { className: "opacity-70", style: { fontSize: d ? 13 : 9 }, children: i.sub }),
              ],
            }),
          u.jsxs("div", {
            className: "flex items-center justify-between px-1.5",
            style: { marginTop: d ? 16 : p ? 6 : 0 },
            children: [
              u.jsxs("div", {
                className: "flex flex-col items-center gap-1",
                children: [
                  u.jsx(G1, { on: r.on, color: "#4ade80", size: d ? 12 : 7 }),
                  u.jsx(X1, { big: d, on: r.on, label: `${i.name} : en service`, onClick: () => f({ on: !r.on }) }),
                  u.jsx("span", {
                    className: "uppercase",
                    style: { fontSize: d ? 12 : 7 },
                    children: r.on ? "Actif" : "Contourné",
                  }),
                ],
              }),
              u.jsx("div", { className: "flex items-center", children: b }),
              u.jsxs("div", {
                className: "flex flex-col items-center gap-1",
                children: [
                  u.jsx(G1, { on: r.on && o > 6, size: d ? 12 : 7 }),
                  u.jsx(X1, {
                    big: d,
                    on: r.sw,
                    label: `${i.swLabel[0]} / ${i.swLabel[1]}`,
                    onClick: () => f({ sw: !r.sw }),
                  }),
                  u.jsx("span", {
                    className: "whitespace-nowrap uppercase",
                    style: { fontSize: d ? 12 : 7 },
                    children: i.swLabel[r.sw ? 1 : 0],
                  }),
                ],
              }),
              u.jsx(ex, { gr: o, w: d ? 190 : p ? 76 : 68, h: d ? 118 : p ? 52 : 40 }),
            ],
          }),
          !p &&
            !d &&
            u.jsx("div", {
              className: "px-9 text-center text-[8px] font-bold uppercase leading-[9px] tracking-widest opacity-75",
              children: i.name,
            }),
          d &&
            u.jsxs("div", {
              className: "mt-2 text-center text-[14px] tabular-nums opacity-80",
              children: ["Réduction de gain : −", o.toFixed(1), " dB"],
            }),
        ],
      }),
      g &&
        u.jsx("button", {
          onClick: g,
          "aria-label": `Agrandir ${i.name}`,
          title: "Agrandir la façade",
          className: "flex shrink-0 text-black",
          children: u.jsx(vs, { children: u.jsx(w2, { size: 11 }) }),
        }),
      d && u.jsx(vs, { s: 16 }),
    ],
  });
}
const tx = Cs();
function ax() {
  const i = ye((r) => r.toast);
  return (
    i &&
    u.jsx("div", {
      role: "status",
      style: { bottom: 24 },
      className:
        "fixed left-1/2 z-50 -translate-x-1/2 rounded-lg border border-white/15 bg-[#2b2c31] px-5 py-2.5 text-[17px] shadow-2xl",
      children: i,
    })
  );
}
function lx() {
  const i = tt("selectedTrack", "compression", "setCompressor", "meters"),
    r = i.compression[i.selectedTrack] ?? tx,
    [f, o] = F.useState(null),
    d = (p) => (h) =>
      i.setCompressor(p, { ...(h.sw !== void 0 && Ri[p].id === "fet" ? { ratio: h.sw ? 20 : 4 } : {}), ...h }),
    g = i.meters.gr.map((p) => Math.min(20, p));
  return (
    F.useEffect(() => {
      if (f === null) return;
      const p = (h) => h.key === "Escape" && o(null);
      return (window.addEventListener("keydown", p), () => window.removeEventListener("keydown", p));
    }, [f]),
    u.jsxs(u.Fragment, {
      children: [
        u.jsx("div", {
          className: "flex flex-col gap-[5px]",
          children: Ri.map((p, h) => u.jsx(L1, { m: p, p: r[h], set: d(h), gr: g[h], onExpand: () => o(h) }, p.id)),
        }),
        f !== null &&
          Cb.createPortal(
            u.jsx("div", {
              className: "fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3",
              onPointerDown: (p) => p.target === p.currentTarget && o(null),
              children: u.jsx("div", {
                className: "max-w-full overflow-auto",
                children: u.jsxs("div", {
                  style: { width: 1e3 },
                  children: [
                    u.jsxs("div", {
                      className: "mb-2 flex justify-between text-sm text-zinc-300",
                      children: [
                        u.jsx("span", {
                          children:
                            "Glissez les boutons verticalement · double-clic pour réinitialiser · Échap pour fermer",
                        }),
                        u.jsx("button", { onClick: () => o(null), "aria-label": "Fermer", children: u.jsx(U2, {}) }),
                      ],
                    }),
                    u.jsxs("div", {
                      className: "mb-2 flex justify-end gap-2 text-sm",
                      children: [
                        u.jsx("button", {
                          "aria-pressed": !r[f].on,
                          onClick: () => d(f)({ on: !r[f].on }),
                          className: `rounded-md border border-white/15 px-4 py-1.5 font-semibold ${r[f].on ? "bg-[#26272b] text-zinc-200" : "bg-amber-500 text-black"}`,
                          children: r[f].on ? "Bypass" : "Bypass activé",
                        }),
                        u.jsx("button", {
                          onClick: () => d(f)(Ri[f].init),
                          className: "rounded-md border border-white/15 bg-[#26272b] px-4 py-1.5 text-zinc-200",
                          children: "Réinitialiser",
                        }),
                      ],
                    }),
                    u.jsx(L1, { large: !0, m: Ri[f], p: r[f], set: d(f), gr: g[f] }),
                    u.jsx(ax, {}),
                  ],
                }),
              }),
            }),
            document.body,
          ),
      ],
    })
  );
}
const vs = ({ s: i, children: r }) =>
    u.jsxs("div", {
      className: "flex shrink-0 flex-col items-center justify-between rounded-[3px] py-1.5",
      style: { width: i ? 30 : 17, background: "linear-gradient(90deg,#8d8d93,#d4d4d8 45%,#77777d)" },
      children: [u.jsx(Y1, { s: i }), r, u.jsx(Y1, { s: i })],
    }),
  G1 = ({ on: i, color: r = "#ef4444", size: f = 7 }) =>
    u.jsx("span", {
      className: "block shrink-0 rounded-full",
      style: { width: f, height: f, background: i ? r : "#3f1d1d", boxShadow: i ? `0 0 6px 1px ${r}` : "none" },
    }),
  X1 = ({ on: i, onClick: r, label: f, big: o }) =>
    u.jsx("button", {
      role: "switch",
      "aria-checked": i,
      "aria-label": f,
      title: f,
      onClick: r,
      className: "relative shrink-0 rounded-full border border-black bg-[#0a0a0a]",
      style: { width: o ? 24 : 13, height: o ? 40 : 24 },
      children: u.jsx("span", {
        className: "absolute left-1/2 -translate-x-1/2 rounded-full transition-all",
        style: {
          width: o ? 18 : 9,
          height: o ? 20 : 12,
          top: i ? 1 : o ? 17 : 10,
          background: "linear-gradient(#fff,#8a8a90)",
        },
      }),
    });
function nx() {
  const i = tt(
      "meters",
      "seek",
      "setRecord",
      "setNote",
      "notes",
      "punchInOn",
      "punchIn",
      "punchOutOn",
      "punchOut",
      "punchGrid",
      "autoPunch",
      "recMode",
      "takeFolder",
      "countInBars",
      "setCycle",
      "cycle",
      "selectedTrack",
      "inputs",
      "setInput",
      "monitoring",
      "setMonitoring",
      "record",
      "recording",
    ),
    [r, f] = F.useState("insp"),
    o = { ...Su, ...i.inputs[i.selectedTrack] },
    d = o.gain,
    g = (q) => i.setInput({ gain: q }),
    p = o.phantom,
    h = (q) => i.setInput({ phantom: q }),
    b = o.lowCut,
    x = (q) => i.setInput({ lowCut: q }),
    N = o.antiNoise,
    k = (q) => i.setInput({ antiNoise: q }),
    A = o.polarityLink,
    G = (q) => i.setInput({ polarityLink: q }),
    X = o.phaseInvert,
    H = (q) => i.setInput({ phaseInvert: q }),
    L = i.monitoring.enabled,
    Be = (q) => i.setMonitoring({ enabled: q }),
    [lt, ue] = F.useState(""),
    Se = i.meters.input,
    Ke = Ps(Se),
    Re = Math.max(rl - Xe, (Qu() / (240 / ye.getState().bpm)) * Et),
    K = Math.round(((i.punchIn - Xe) / Re) * 100),
    Ae = (q) => {
      const me = e2(Xe + (q / 100) * Re, i.punchGrid),
        ot = Math.min(me, Xe + Re - Et);
      i.setRecord({ punchIn: ot, ...(i.punchOut <= ot && { punchOut: ot + Et }) });
    },
    $e = () => {
      const q = Pb(lt);
      q === null || q <= i.punchIn ? ue(ju(i.punchOut)) : i.setRecord({ punchOut: q });
    },
    je = (q, me) => u.jsx("div", { style: U(1640, q, 384, 24), className: "flex items-center", children: me });
  return (
    F.useEffect(() => ue(ju(i.punchOut)), [i.punchOut]),
    u.jsxs(u.Fragment, {
      children: [
        u.jsx("div", {
          style: U(1631, 119, 410, 27),
          className: "flex gap-1 text-[15px]",
          children: [
            ["insp", "Inspecteur Enregistrement", "w-[210px]"],
            ["mix", "Mixage", "w-[90px]"],
            ["marks", "Marqueurs", "w-[104px]"],
          ].map(([q, me, ot]) =>
            u.jsx(
              "button",
              {
                "aria-pressed": r === q,
                onClick: () => f(q),
                className: `${ot} rounded ${r === q ? "bg-[#14508f]" : "text-zinc-300"}`,
                children: me,
              },
              q,
            ),
          ),
        }),
        r === "mix"
          ? u.jsx(P2, {})
          : r === "marks"
            ? u.jsx(Aa, {
                x: 1627,
                y: 155,
                w: 411,
                h: 903,
                className: "p-3",
                children: u.jsx(ext.ui.MarkerList, {}),
              })
            : u.jsxs(u.Fragment, {
                children: [
                  u.jsx(Aa, { x: 1627, y: 155, w: 411, h: 318 }),
                  u.jsx(tf, { style: U(1644, 164, 24, 26) }),
                  u.jsx("div", {
                    style: U(1685, 161, 200, 24),
                    className: "text-[16px] font-semibold",
                    children: "Entrée audio",
                  }),
                  u.jsx(d2, { style: U(1648, 197, 22, 22), className: "text-zinc-400" }),
                  u.jsx("div", {
                    style: U(1686, 190, 336, 30),
                    className: "text-[16px]",
                    children: u.jsx(ra, {
                      value: o.device,
                      onChange: (q) => i.setInput({ device: q }),
                      label: "Entrée audio",
                      options: ["Interface audio — Entrée 1", "Interface audio — Entrée 2", "Micro intégré"],
                      className: "h-full w-full justify-center",
                    }),
                  }),
                  u.jsxs("div", {
                    style: U(1686, 227, 336, 27),
                    className: "flex items-center gap-2 text-[15px]",
                    children: [
                      u.jsx("span", { className: "ml-5", children: "Microphone :" }),
                      u.jsx(ra, {
                        value: o.microphone,
                        onChange: (q) => i.setInput({ microphone: q }),
                        label: "Microphone",
                        options: ["Micro à condensateur", "Micro dynamique", "Micro à ruban"],
                        className: "h-full flex-1",
                      }),
                    ],
                  }),
                  u.jsx("div", { style: U(1627, 261, 411, 1), className: "bg-white/10" }),
                  u.jsxs("div", {
                    style: U(1643, 267, 96, 96),
                    className: "rounded-full",
                    children: [
                      u.jsxs("svg", {
                        viewBox: "0 0 100 100",
                        className: "absolute inset-0",
                        children: [
                          u.jsx("circle", {
                            cx: "50",
                            cy: "50",
                            r: "45",
                            fill: "none",
                            stroke: "#111",
                            strokeWidth: "8",
                            strokeDasharray: "212 283",
                            transform: "rotate(135 50 50)",
                          }),
                          u.jsx("circle", {
                            cx: "50",
                            cy: "50",
                            r: "45",
                            fill: "none",
                            stroke: "#2a8cff",
                            strokeWidth: "8",
                            strokeDasharray: `${(d / 70) * 212} 283`,
                            transform: "rotate(135 50 50)",
                          }),
                        ],
                      }),
                      u.jsx("div", {
                        className: "absolute left-[13px] top-[13px]",
                        children: u.jsx(Bl, {
                          label: "Gain d'entrée",
                          min: 0,
                          max: 70,
                          def: 46,
                          value: d,
                          onChange: g,
                          size: 70,
                        }),
                      }),
                    ],
                  }),
                  u.jsxs("div", {
                    style: U(1633, 362, 116, 50),
                    className: "text-center text-[16px]",
                    children: [
                      u.jsxs("div", { className: "font-semibold", children: [d.toFixed(1), " dB"] }),
                      u.jsx("div", { className: "mt-1.5", children: "Gain d'entrée" }),
                    ],
                  }),
                  u.jsx("div", { style: U(1766, 261, 1, 162), className: "bg-white/10" }),
                  [
                    [275, "Alimentation Phantom 48V", p, h],
                    [314, "Filtre coupe-bas 80 Hz", b, x],
                    [393, "Filtre anti-bruit", N, k],
                  ].map(([q, me, ot, nt]) =>
                    u.jsxs(
                      "div",
                      {
                        style: U(1788, q, 236, 22),
                        className: "flex items-center justify-between text-[15px]",
                        children: [me, u.jsx(H1, { label: me, on: ot, onChange: nt })],
                      },
                      me,
                    ),
                  ),
                  u.jsxs("div", {
                    style: U(1788, 350, 236, 26),
                    className: "flex items-center text-[15px]",
                    children: [
                      "Polarité :",
                      u.jsx("button", {
                        "aria-pressed": A,
                        title: "Liaison",
                        onClick: () => G(!A),
                        className: `ml-4 flex h-6 w-[52px] items-center justify-center rounded-full ${A ? "bg-black/50" : "bg-white/5 text-zinc-500"}`,
                        children: u.jsx(ef, { size: 15 }),
                      }),
                      u.jsx("button", {
                        "aria-pressed": X,
                        title: "Inverser la phase",
                        onClick: () => H(!X),
                        className: `ml-auto mr-6 flex size-6 items-center justify-center rounded-full text-[18px] ${X ? "bg-sky-600" : ""}`,
                        children: "Ø",
                      }),
                    ],
                  }),
                  u.jsx("div", { style: U(1766, 384, 272, 1), className: "bg-white/10" }),
                  u.jsx("div", { style: U(1627, 423, 411, 1), className: "bg-white/10" }),
                  u.jsx("span", {
                    style: U(1646, 442, 14, 14),
                    className: `rounded-full ${Se > -1 ? "bg-red-500 shadow-[0_0_8px_#ef4444]" : Se > -60 ? "bg-green-500 shadow-[0_0_8px_#22c55e]" : "bg-zinc-600"}`,
                  }),
                  u.jsx("div", {
                    style: U(1670, 438, 296, 22),
                    className: "rounded bg-[#0b0c0e] p-1",
                    title: `Niveau d'entrée : ${Se <= Eu ? "silence" : `${Se.toFixed(1)} dBFS`}`,
                    children: u.jsx(Ui, { level: Ke, className: "h-full w-full" }),
                  }),
                  u.jsxs("div", {
                    style: U(1980, 439, 50, 20),
                    className: "text-[15px]",
                    children: [d.toFixed(0), " dB"],
                  }),
                  u.jsx(Aa, { x: 1627, y: 480, w: 411, h: 252 }),
                  u.jsxs("div", {
                    style: U(1643, 486, 385, 22),
                    className: "flex items-center gap-3 text-[16px]",
                    children: [
                      u.jsx(fp, { size: 20 }),
                      u.jsx("b", { children: "Chaîne de compression" }),
                      u.jsx("span", { className: "ml-auto text-[14px] text-zinc-400", children: "3 modules" }),
                    ],
                  }),
                  u.jsx("div", { style: U(1628, 513, 409, 216), children: u.jsx(lx, {}) }),
                  u.jsx(Aa, { x: 1627, y: 736, w: 411, h: 322 }),
                  u.jsx(Ds, { style: U(1640, 742, 22, 22) }),
                  u.jsx("div", {
                    style: U(1674, 742, 200, 22),
                    className: "text-[16px] font-semibold",
                    children: "Monitoring",
                  }),
                  u.jsx("div", {
                    style: U(1986, 743, 40, 20),
                    children: u.jsx(H1, { label: "Monitoring", on: L, onChange: Be }),
                  }),
                  u.jsx("div", { style: U(1627, 771, 411, 1), className: "bg-white/10" }),
                  u.jsxs("div", {
                    className: "text-[15px]",
                    children: [
                      je(
                        775,
                        u.jsxs(zn, {
                          on: L && i.monitoring.source === "Son direct",
                          onChange: (q) =>
                            i.setMonitoring({ source: q ? "Son direct" : "Avec effets", ...(q && { enabled: !0 }) }),
                          children: ["Écoute directe (sans effet)", L ? "" : " — coupée"],
                        }),
                      ),
                      je(
                        807,
                        u.jsxs(u.Fragment, {
                          children: [
                            u.jsx(zn, {
                              on: i.punchInOn,
                              onChange: (q) => i.setRecord({ punchInOn: q }),
                              children: "Punch in :",
                            }),
                            u.jsxs("div", {
                              className:
                                "ml-auto flex h-[22px] w-[206px] items-center gap-2 rounded border border-white/10 bg-[#1b1c20] px-2",
                              children: [
                                u.jsx(Gi, {
                                  label: "Position punch in",
                                  value: K,
                                  onChange: Ae,
                                  className: "w-[130px]",
                                  color: "#777",
                                }),
                                u.jsx("span", {
                                  className: "ml-auto whitespace-nowrap tabular-nums",
                                  children: ju(i.punchIn),
                                }),
                              ],
                            }),
                          ],
                        }),
                      ),
                      je(
                        834,
                        u.jsxs(u.Fragment, {
                          children: [
                            u.jsx(zn, {
                              on: i.punchOutOn,
                              onChange: (q) => i.setRecord({ punchOutOn: q }),
                              children: "Punch out :",
                            }),
                            u.jsx("input", {
                              "aria-label": "Position punch out",
                              title: "mesure.temps.division",
                              value: lt,
                              onChange: (q) => ue(q.target.value),
                              onBlur: $e,
                              onKeyDown: (q) => q.key === "Enter" && $e(),
                              className: "ml-auto h-[22px] w-[56px] rounded border border-white/10 bg-[#1b1c20] px-1.5",
                            }),
                            u.jsx(ra, {
                              label: "Subdivision",
                              options: ["1 1", "1 2", "1 4"],
                              value: i.punchGrid,
                              onChange: (q) => i.setRecord({ punchGrid: q }),
                              className: "ml-1 h-[22px] w-[146px]",
                            }),
                          ],
                        }),
                      ),
                      je(
                        861,
                        u.jsxs(u.Fragment, {
                          children: [
                            "Mode :",
                            u.jsx(ra, {
                              label: "Mode",
                              options: ["Remplacer", "Superposer", "Fusionner"],
                              value: i.recMode,
                              onChange: (q) => i.setRecord({ recMode: q }),
                              className: "ml-auto h-[24px] w-[206px]",
                            }),
                          ],
                        }),
                      ),
                      je(
                        891,
                        u.jsx(zn, {
                          on: i.autoPunch,
                          onChange: (q) => i.setRecord({ autoPunch: q }),
                          children: "Auto Punch",
                        }),
                      ),
                      je(917, u.jsx(zn, { on: i.cycle, onChange: i.setCycle, children: "Enregistrement en boucle" })),
                      je(
                        940,
                        u.jsx(zn, {
                          on: i.takeFolder,
                          onChange: (q) => i.setRecord({ takeFolder: q }),
                          children: "Créer un dossier de prises",
                        }),
                      ),
                      je(
                        967,
                        u.jsxs(u.Fragment, {
                          children: [
                            u.jsx("span", {
                              className: "whitespace-nowrap",
                              children: "Compteur avant enregistrement :",
                            }),
                            u.jsx(ra, {
                              label: "Compteur avant",
                              options: ["2 mesures", "1 mesure", "4 mesures", "Aucun"],
                              value:
                                i.countInBars === 0
                                  ? "Aucun"
                                  : `${i.countInBars} mesure${i.countInBars > 1 ? "s" : ""}`,
                              onChange: (q) => i.setRecord({ countInBars: parseInt(q) || 0 }),
                              className: "ml-auto h-[23px] w-[114px]",
                            }),
                          ],
                        }),
                      ),
                      je(
                        996,
                        u.jsxs(u.Fragment, {
                          children: [
                            "Notes :",
                            u.jsx("input", {
                              "aria-label": "Notes",
                              placeholder: "Ajouter une note…",
                              value: i.notes[i.selectedTrack] ?? "",
                              onChange: (q) => i.setNote(q.target.value),
                              className: "ml-auto h-[26px] w-[254px] rounded bg-[#1b1c20] px-2",
                            }),
                          ],
                        }),
                      ),
                    ],
                  }),
                  u.jsxs("button", {
                    onClick: i.record,
                    style: U(1767, 1033, 232, 23),
                    className: `flex items-center gap-4 rounded px-3 text-[15px] font-semibold ${i.recording ? "animate-pulse bg-red-600" : "bg-[#9c1c22] hover:bg-[#b9222a]"}`,
                    children: [
                      u.jsx("span", { className: `size-3 bg-white ${i.recording ? "" : "rounded-full"}` }),
                      i.recording ? "Arrêter" : "Enregistrer",
                    ],
                  }),
                ],
              }),
      ],
    })
  );
}
function ix() {
  const i = tt(
      "recording",
      "countIn",
      "head",
      "recordStart",
      "monitorVolume",
      "setMonitorVolume",
      "setListen",
      "listen",
      "monitoring",
      "setMonitoring",
    ),
    { enabled: r, reverb: f, delay: o, source: d } = i.monitoring,
    g = (h) => i.setMonitoring({ reverb: h }),
    p = (h) => i.setMonitoring({ delay: h });
  return u.jsxs(u.Fragment, {
    children: [
      u.jsx(Aa, { x: 12, y: 1068, w: 1422, h: 74 }),
      u.jsx(h2, { style: U(26, 1084, 36, 36), className: "text-[#2a8cff]", strokeWidth: 5 }),
      u.jsx("div", {
        style: U(78, 1090, 250, 22),
        className: `text-[16px] ${i.recording ? "text-red-400" : ""}`,
        children:
          i.countIn > 0
            ? `Décompte : ${Math.ceil(i.countIn)} temps…`
            : i.recording && i.recordStart > i.head
              ? `En attente du punch in (${ju(i.recordStart)})`
              : i.recording
                ? "Enregistrement en cours…"
                : "Prêt pour l'enregistrement",
      }),
      u.jsx(Ds, { style: U(368, 1088, 30, 30) }),
      u.jsxs("div", {
        style: U(412, 1092, 220, 22),
        className: "flex items-center gap-1.5 text-[16px]",
        children: [
          r ? "Monitoring : Activé " : "Monitoring : Désactivé ",
          u.jsx("span", { className: `size-3 rounded-full ${r ? "bg-green-500" : "bg-zinc-600"}` }),
        ],
      }),
      u.jsx("div", { style: U(646, 1092, 260, 22), className: "text-[16px]", children: "Latence : 128 échantillons" }),
      u.jsx("button", { "aria-label": "Régler la latence", onClick: _b, style: U(636, 1074, 290, 60) }),
      u.jsx("div", {
        style: U(1122, 1093, 180, 20),
        children: u.jsx(Gi, {
          label: "Volume d'écoute",
          value: i.monitorVolume,
          onChange: i.setMonitorVolume,
          className: "w-full",
        }),
      }),
      u.jsx("button", {
        "aria-label": "Couper l'écoute",
        onClick: () => i.setListen(!i.listen),
        style: U(1324, 1090, 30, 26),
        children: i.listen ? u.jsx(dp, {}) : u.jsx(hp, { className: "text-red-400" }),
      }),
      u.jsx(Aa, { x: 1440, y: 1068, w: 600, h: 78 }),
      u.jsx("div", {
        style: U(1455, 1087, 48, 48),
        className: "flex items-center justify-center rounded-full bg-black/40 text-[#2a8cff]",
        children: u.jsx(Ds, { size: 34, strokeWidth: 2.6 }),
      }),
      u.jsx("div", {
        style: U(1522, 1074, 320, 20),
        className: "text-[15px] font-bold text-[#2a8cff]",
        children: "ÉCOUTE CASQUE — NON IMPRIMÉE",
      }),
      [
        [1099, "Réverb", f, g],
        [1122, "Delay", o, p],
      ].map(([h, b, x, N]) =>
        u.jsxs(
          "div",
          {
            style: U(1522, h, 336, 20),
            title: d === "Son direct" ? "Inactif en « Son direct »" : void 0,
            className: `flex items-center text-[15px] ${d === "Son direct" ? "opacity-50" : ""}`,
            children: [
              u.jsxs("span", { className: "w-[60px]", children: [b, " :"] }),
              u.jsxs("span", { className: "w-[40px] text-right", children: [x, " %"] }),
              u.jsx(Gi, { label: b, value: x, onChange: N, className: "ml-2 flex-1" }),
            ],
          },
          b,
        ),
      ),
      u.jsx("div", {
        style: U(1880, 1112, 142, 27),
        className: "text-[15px]",
        children: u.jsx(ra, {
          value: d,
          onChange: (h) => i.setMonitoring({ source: h }),
          label: "Source casque",
          options: ["Son direct", "Avec effets"],
          className: "h-full w-full",
        }),
      }),
    ],
  });
}
function cx() {
  const i = tt("channels", "update", "notify", "addTrack");
  return u.jsxs(u.Fragment, {
    children: [
      u.jsx(Aa, { x: 10, y: 111, w: 1604, h: 612, className: "!bg-[#1f2024]" }),
      u.jsx("div", {
        style: U(18, 121, 90, 28),
        className: "z-20 text-[16px]",
        children: u.jsx(Ft, {
          label: "Édition",
          className: "btn h-[28px] edit-hit",
          onOpen: () => Hl({ type: "edit" }),
          items: [
            ["Tout désarmer", () => i.channels.forEach((r) => i.update(r.id, { arm: !1 }))],
            ["Réactiver toutes les pistes", () => i.channels.forEach((r) => i.update(r.id, { mute: !1, solo: !1 }))],
          ],
        }),
      }),
      u.jsx(gp, { x: 120, y: 115, w: 422 }),
      u.jsxs("div", {
        style: U(1090, 121, 520, 29),
        className: "flex items-center justify-end gap-2 text-[15px]",
        children: [
          "Magnétisme : ",
          u.jsx(ra, {
            label: "Magnétisme",
            options: ["Intelligent", "Absolu", "Désactivé"],
            className: "h-full w-[136px]",
          }),
          u.jsx("span", { className: "ml-2", children: "Grille :" }),
          " ",
          u.jsx(ra, { label: "Grille", options: ["Mesures", "Temps", "Secondes"], className: "h-full w-[122px]" }),
          u.jsx("button", {
            "aria-label": "Rechercher une piste",
            onClick: () => i.notify("Bientôt"),
            className: "ml-1 flex h-full w-[38px] items-center justify-center rounded-md border border-white/10",
            children: u.jsx(sp, { size: 18 }),
          }),
        ],
      }),
      u.jsx("div", {
        style: U(22, 165, 260, 28),
        className: "z-20 flex items-center text-[16px]",
        children: u.jsxs(Ft, {
          label: "Ajouter une piste",
          items: [
            ["Piste vocale", () => i.addTrack("mic")],
            ["Piste audio", () => i.addTrack("note")],
            ["Importer un beat", () => ye.getState().importFile("instr")],
            ["Importer une voix", () => ye.getState().importFile("lead")],
          ],
          children: [u.jsx(N2, { size: 20 }), " Ajouter une piste"],
        }),
      }),
      u.jsx(xp, {}),
      u.jsx(F2, {}),
      u.jsx(nx, {}),
      u.jsx(ix, {}),
    ],
  });
}
const ux = (i) => Math.max(0, Math.min(1, i >= -20 ? 0.2 + ((i + 20) / 26) * 0.8 : ((i + 60) / 40) * 0.2)),
  rx = (i) => (i >= 0.2 ? ((i - 0.2) / 0.8) * 26 - 20 : (i / 0.2) * 40 - 60);
function ox({ channel: i, locked: r, onChange: f }) {
  const o = F.useRef(!1),
    d = (p) => !r && f(Math.round(Math.max(-60, Math.min(6, p)) * 10) / 10),
    g = (p) => {
      if (!o.current) return;
      const h = p.currentTarget.getBoundingClientRect();
      d(rx(Math.max(0, Math.min(1, 1 - (p.clientY - h.top) / h.height))));
    };
  return u.jsxs("div", {
    role: "slider",
    tabIndex: 0,
    "aria-label": `Volume ${i.name}`,
    "aria-valuemin": -60,
    "aria-valuemax": 6,
    "aria-valuenow": i.db,
    "aria-disabled": r,
    onPointerDown: (p) => {
      ((o.current = !0), p.currentTarget.setPointerCapture(p.pointerId), g(p));
    },
    onPointerMove: g,
    onPointerUp: () => (o.current = !1),
    onPointerCancel: () => (o.current = !1),
    onDoubleClick: () => d(0),
    onKeyDown: (p) => {
      (p.key === "ArrowUp" || p.key === "ArrowDown") &&
        (p.preventDefault(), d(i.db + (p.key === "ArrowUp" ? 0.5 : -0.5)));
    },
    className: `relative h-full w-[30px] touch-none outline-none focus-visible:ring-1 focus-visible:ring-sky-400 ${r ? "cursor-not-allowed opacity-50" : "cursor-ns-resize"}`,
    children: [
      u.jsx("div", { className: "absolute inset-y-0 left-[13px] w-[4px] rounded bg-[#111]" }),
      u.jsx("div", {
        className: "absolute left-[2px] h-[30px] w-[26px] rounded-[4px] border border-black/50 shadow-lg",
        style: {
          bottom: `calc(${ux(i.db)} * (100% - 30px))`,
          background: "linear-gradient(#e6e6e9,#9a9aa0 45%,#222 47% 53%,#d0d0d4 55%,#8b8b91)",
        },
      }),
    ],
  });
}
const sx = ["6", "0", "3", "6", "10", "15", "20", "30", "40", "∞"];
function fx({ channel: i, locked: r }) {
  const f = tt("selected", "level", "setSelected", "update", "channels", "playing", "tick", "limiter", "regions"),
    o = f.selected === i.id,
    d = af(i),
    g = (b) => f.update(i.id, b),
    p = (b, x, N) =>
      u.jsx("button", {
        "aria-label": `${b} ${i.name}`,
        "aria-pressed": i[x],
        onClick: () => g({ [x]: !i[x] }),
        className: `h-[22px] w-[36px] rounded text-[14px] ${i[x] ? N : "bg-[#48494f] hover:bg-[#5a5b62]"}`,
        children: b,
      }),
    h = Bi[(Bi.indexOf(i.auto) + 1) % Bi.length];
  return u.jsxs("div", {
    "data-channel": i.id,
    onPointerDownCapture: () => f.setSelected(i.id),
    className: `flex h-full w-full flex-col items-center rounded-md border pt-1 ${o ? "border-sky-500/70 bg-[#3a3c42]" : "border-black/40 bg-[#303135]"}`,
    children: [
      u.jsx("div", { className: "w-[156px]", children: u.jsx(jp, { channel: i }) }),
      u.jsxs("div", {
        className: "mt-1.5 flex w-[164px] gap-1 text-[11.5px]",
        children: [
          u.jsx(_n, {
            label: `Bus ${i.name}`,
            value: i.send,
            options: d.sends,
            disabled: d.sendLocked,
            onChange: (b) => g({ send: b }),
            className: "h-[22px] w-[64px] !px-0",
          }),
          u.jsx(_n, {
            label: `Sortie ${i.name}`,
            value: i.output,
            options: d.outputs,
            disabled: d.outputLocked,
            onChange: (b) => g({ output: b }),
            className: "h-[22px] flex-1 !px-0",
          }),
        ],
      }),
      u.jsx("button", {
        "aria-label": `Automation ${i.name} : ${i.auto}`,
        title: `Automation : ${i.auto} — cliquer pour passer à ${h}`,
        onClick: () => g({ auto: h }),
        className: `mt-1 h-[20px] w-[156px] shrink-0 rounded text-[12.5px] ${yp(i.auto)}`,
        children: i.auto,
      }),
      u.jsxs("div", {
        className: "mt-1 flex h-[38px] w-[156px] items-center justify-between",
        children: [
          u.jsx(Bl, { label: `Panoramique ${i.name}`, value: i.pan, def: 0, size: 34, onChange: (b) => g({ pan: b }) }),
          u.jsx("div", {
            className: "h-[22px] w-[90px] rounded bg-[#141518] text-center text-[14px] leading-[22px] tabular-nums",
            children: Hu(i.db),
          }),
        ],
      }),
      u.jsxs("div", {
        className: "mt-1 flex min-h-0 flex-1 justify-center gap-3 py-0.5",
        children: [
          u.jsx(ox, { channel: i, locked: r, onChange: (b) => g({ db: b }) }),
          u.jsx("div", {
            className: "flex w-[18px] flex-col justify-between text-right text-[9px] leading-none text-zinc-400",
            children: sx.map((b, x) => u.jsx("span", { children: b }, x)),
          }),
          u.jsxs("div", {
            className: "flex gap-[2px] rounded-sm bg-black p-[1px]",
            children: [
              u.jsx(Rs, { level: f.level(i.id), className: "w-[10px]" }),
              u.jsx(Rs, { level: f.level(i.id, 2), className: "w-[10px]" }),
            ],
          }),
        ],
      }),
      u.jsxs("div", {
        className: "my-1.5 flex w-[124px] justify-between",
        children: [
          p("M", "mute", "bg-[#1683ff]"),
          p("S", "solo", "bg-[#d8b10c] text-black"),
          p("R", "arm", "bg-[#d5242b]"),
        ],
      }),
      u.jsx("div", {
        style: { background: i.color },
        className: "h-[32px] w-full shrink-0 truncate rounded-b-[5px] px-1 text-center text-[15px] leading-[32px]",
        children: i.name,
      }),
    ],
  });
}
function dx() {
  const i = tt("limiter", "setLimiter", "channels", "playing", "tick", "setSelected", "level"),
    { on: r, ceiling: f, gain: o, release: d } = i.limiter,
    { reduction: g } = _s(i.channels, i.limiter),
    p = i.level("master") > 0,
    h = r && p ? Math.max(0, g) : 0,
    b = (x, N, k, A, G, X, H) =>
      u.jsxs("div", {
        className: "flex flex-col items-center",
        children: [
          u.jsx(Bl, {
            label: x,
            value: N,
            min: k,
            max: A,
            def: G,
            size: 46,
            onChange: (L) => i.setLimiter({ [X]: Math.round(L * 10) / 10 }),
          }),
          u.jsx("span", { className: "mt-0.5 text-[12px] text-zinc-400", children: H }),
          u.jsx("span", { className: "text-[13px] tabular-nums", children: Hu(N) }),
        ],
      });
  return u.jsxs("section", {
    "aria-label": "Limiteur Master",
    style: U(1917, 725, 120, 414),
    className: "flex flex-col items-center gap-1.5 rounded-md bg-[#303135] py-2",
    children: [
      u.jsx("h3", { className: "text-[14px] font-semibold", children: "Limiteur Master" }),
      u.jsx("button", {
        "aria-pressed": r,
        "aria-label": "Activer le limiteur",
        onClick: () => i.setLimiter({ on: !r }),
        className: `w-[96px] rounded text-[13px] ${r ? "bg-[#1668d9]" : "bg-[#48494f]"}`,
        children: r ? "Actif" : "Bypass",
      }),
      u.jsxs("div", {
        className: `flex flex-col items-center gap-1.5 ${r ? "" : "opacity-45"}`,
        children: [
          b("Plafond du limiteur", f, -12, 0, -0.3, "ceiling", "Plafond"),
          b("Gain du limiteur", o, 0, 12, 0, "gain", "Gain"),
          u.jsx(_n, {
            label: "Relâchement du limiteur",
            value: d,
            options: ["50 ms", "200 ms", "500 ms", "1 s"],
            onChange: (x) => i.setLimiter({ release: x }),
            className: "h-[22px] w-[96px] text-[13px]",
          }),
          u.jsx("svg", {
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            className: "h-[54px] w-[96px] rounded bg-[#0c2139]",
            children: u.jsx("path", {
              d: `M0 100 L${100 + f * 6 - o * 4} ${-f * 6} H100`,
              fill: "none",
              stroke: "#4aa8ff",
              strokeWidth: "2",
            }),
          }),
          u.jsxs("div", {
            className: "w-[96px] text-[12px]",
            children: [
              u.jsxs("div", {
                className: "flex justify-between",
                children: [
                  u.jsx("span", { children: "GR" }),
                  u.jsxs("span", {
                    "data-testid": "gr",
                    className: "tabular-nums",
                    children: [h >= 0.05 ? "-" : "", h.toFixed(1).replace(".", ","), " dB"],
                  }),
                ],
              }),
              u.jsx("div", {
                className: "h-[6px] rounded bg-black",
                children: u.jsx("div", {
                  className: "ml-auto h-full rounded bg-amber-500",
                  style: { width: `${Math.min(100, (h / 12) * 100)}%` },
                }),
              }),
            ],
          }),
        ],
      }),
      u.jsx("button", {
        onClick: () => i.setSelected("master"),
        className: "mt-auto w-[96px] rounded bg-[#48494f] text-[13px]",
        children: "Voir Master",
      }),
    ],
  });
}
const ys = ["lead", "double", "adlib", "back", "instr", "fx", "delay", "reverb", "master", "stereo"],
  V1 = 173.5;
function hx() {
  const i = tt("channel", "channels", "selected", "update", "setSelected", "notify"),
    [r, f] = F.useState("Pistes"),
    [o, d] = F.useState(!1),
    [g, p] = F.useState(!1),
    h = i.channel(i.selected),
    b = i.channel("stereo"),
    x = af(h),
    N = i.channels.map((H) => H.id).filter((H) => !ys.includes(H) && H !== "comp"),
    k = [...ys.slice(0, 5), ...N, ...ys.slice(5)],
    A =
      r === "Simple"
        ? [...new Set([i.selected, "master", "stereo"])]
        : r === "Tout"
          ? [k[0], "comp", ...k.slice(1)]
          : k.includes(i.selected)
            ? k
            : [...k.slice(0, 1), i.selected, ...k.slice(1)],
    G = (H) => () => i.channels.forEach((L) => i.update(L.id, H)),
    X = (H, L) => () => i.update(h.id, { [H]: L });
  return u.jsxs(u.Fragment, {
    children: [
      u.jsx("div", { style: U(14, 686, 2026, 460), className: "rounded-lg border border-white/10 bg-[#242529]" }),
      u.jsx("div", { style: U(16, 687, 2022, 32), className: "border-b border-black/50 bg-[#2c2d31]" }),
      u.jsx("button", {
        "aria-label": "Épingler les sorties",
        title: "Garder Master et Stereo Out visibles",
        "aria-pressed": o,
        onClick: () => d(!o),
        style: U(28, 691, 22, 24),
        className: o ? "text-sky-400" : "",
        children: u.jsx(M2, { size: 16 }),
      }),
      u.jsx("button", {
        "aria-label": "Verrouiller les faders",
        title: "Verrouiller les faders",
        "aria-pressed": g,
        onClick: () => p(!g),
        style: U(55, 691, 22, 24),
        className: g ? "text-amber-400" : "",
        children: u.jsx(y2, { size: 16 }),
      }),
      u.jsxs("div", {
        style: U(93, 689, 420, 26),
        className: "z-30 flex gap-7 text-[16px]",
        children: [
          u.jsx(Ft, {
            label: "Édition",
            items: [
              ["Réinitialiser les panoramiques", G({ pan: 0 })],
              ["Désactiver tous les solos", G({ solo: !1 })],
            ],
          }),
          u.jsx(Ft, { label: "Options", items: [["Réactiver toutes les pistes", G({ mute: !1 })], ["Créer un bus"]] }),
          u.jsx(Ft, {
            label: "Présentation",
            items: [
              ["Vue simple", () => f("Simple")],
              ["Vue pistes", () => f("Pistes")],
              ["Vue complète", () => f("Tout")],
            ],
          }),
        ],
      }),
      u.jsx("div", {
        style: U(892, 688, 270, 28),
        className: "flex rounded-md bg-[#1b1c20] text-[16px]",
        children: ["Simple", "Pistes", "Tout"].map((H) =>
          u.jsx(
            "button",
            {
              "aria-pressed": r === H,
              onClick: () => f(H),
              className: `w-[90px] rounded-md ${r === H ? "bg-[#1673f0]" : ""}`,
              children: H,
            },
            H,
          ),
        ),
      }),
      u.jsxs("div", {
        style: U(1190, 689, 840, 26),
        className: "z-30 flex items-center justify-end gap-3 text-[15px]",
        children: [
          u.jsx("span", { className: "min-w-0 truncate text-zinc-400", children: h.name }),
          u.jsx("span", { className: "whitespace-nowrap", children: "Assignations :" }),
          u.jsx(Ft, {
            label: `Bus : ${lp.find(([H]) => H === h.send)[1]}`,
            className: "btn",
            items: x.sendLocked
              ? [["Aucun envoi sur une sortie", () => {}]]
              : x.sends.map(([H, L]) => [L, X("send", H)]),
          }),
          u.jsx(Ft, {
            label: `Sortie : ${h.id === "stereo" ? "Matérielle" : np.find(([H]) => H === h.output)[1]}`,
            className: "btn",
            items: x.outputLocked ? [["Sortie fixe", () => {}]] : x.outputs.map(([H, L]) => [L, X("output", H)]),
          }),
          u.jsx(Ft, {
            label: `Automation : ${h.auto}`,
            className: `btn ${yp(h.auto)}`,
            items: Bi.map((H) => [H, X("auto", H)]),
          }),
        ],
      }),
      u.jsxs("div", {
        style: U(20, 725, 155, 414),
        className: "rounded-md bg-[#303135] p-1.5",
        children: [
          u.jsx("div", { className: "mb-1 truncate text-center text-[14px] font-semibold", children: h.name }),
          u.jsx("div", {
            className:
              "flex flex-col gap-1 [&_label]:h-auto [&_label]:flex-col [&_label]:items-stretch [&_label]:gap-0 [&_select]:w-full",
            children: u.jsx(wp, { channel: h }),
          }),
          u.jsxs("div", {
            className: "mt-6 flex flex-col items-center gap-1 text-[13px]",
            children: [
              u.jsx("span", { children: "Stereo Out" }),
              u.jsx(Bl, {
                label: "Niveau de sortie stéréo",
                min: -60,
                max: 6,
                def: 0,
                value: b.db,
                size: 52,
                onChange: (H) => i.update("stereo", { db: Math.round(H * 10) / 10 }),
              }),
              u.jsx("span", { className: "tabular-nums", children: Hu(b.db) }),
            ],
          }),
        ],
      }),
      u.jsx("div", {
        style: U(178, 725, 1736, 414),
        className: "overflow-x-auto overflow-y-hidden [scrollbar-width:thin]",
        children: u.jsx("div", {
          className: "flex h-full w-max min-w-full",
          children: A.map((H) => {
            const L = o && (H === "master" || H === "stereo");
            return u.jsx(
              "div",
              {
                style: { width: V1, right: L ? (H === "stereo" ? 0 : V1) : void 0 },
                className: `h-full shrink-0 px-px ${L ? "sticky z-10 bg-[#242529]" : ""}`,
                children: u.jsx(fx, { channel: i.channel(H), locked: g }),
              },
              H,
            );
          }),
        }),
      }),
      u.jsx(dx, {}),
    ],
  });
}
const ut = (i, r = "#4aa8ff", f = 2.5) => u.jsx("path", { d: i, fill: "none", stroke: r, strokeWidth: f }),
  vu = (i, r) =>
    i.map((f, o) =>
      u.jsx("rect", { x: 7 + o * 10, y: 60 - f, width: "7", height: f, fill: r, opacity: 0.55 + (o % 3) * 0.2 }, o),
    ),
  ws = (i) =>
    u.jsxs(u.Fragment, {
      children: [
        u.jsx("circle", {
          cx: "40",
          cy: "32",
          r: "20",
          fill: "#3c3f46",
          stroke: i,
          strokeWidth: "4",
          strokeDasharray: "95 126",
          transform: "rotate(135 40 32)",
        }),
        ut("M40 32V15", "#fff", 3),
      ],
    }),
  Q1 = (i) =>
    [0, 1, 2, 3].map((r) =>
      u.jsx("circle", { cx: 20 + r * 15, cy: "32", r: 15 - r * 3, fill: i, opacity: 1 - r * 0.22 }, r),
    ),
  px = [
    "Tout",
    "Dynamique",
    "E/S",
    "Modulation",
    "Réverbération",
    "Delay",
    "Distorsion",
    "Filtre",
    "Imagerie stéréo",
    "Utilitaires",
    "Unités audio",
  ],
  qe = (i, r, f) => ({ name: i, cat: r, art: f }),
  mx = [
    qe("Compresseur", "Dynamique", ws("#4aa8ff")),
    qe("Dé-esseur", "Dynamique", ut("M5 32h12l4-8 4 18 5-26 5 30 5-22 5 14 4-9 5 3h21")),
    qe("Limiteur", "Dynamique", ut("M6 58L42 20H74", "#f59e0b")),
    qe("Porte de bruit", "Dynamique", ut("M6 56H30V16H58V56H74", "#4ade80")),
    qe("Maximiseur", "Dynamique", vu([40, 48, 52, 52, 52, 48, 52], "#f59e0b")),
    qe("Gain", "E/S", ws("#a3e635")),
    qe("Module d'entrée/sortie", "E/S", ut("M8 22H58l-9-9M72 42H22l9 9", "#9fd0ff", 3)),
    qe(
      "Chorus",
      "Modulation",
      u.jsxs(u.Fragment, {
        children: [
          ut("M5 28q9-18 18 0t18 0 18 0 16 0", "#c084fc"),
          ut("M5 40q9-18 18 0t18 0 18 0 16 0", "#f0abfc", 1.5),
        ],
      }),
    ),
    qe("Flanger", "Modulation", ut("M5 32q5-24 10 0t12 0 14 0 16 0 18 0", "#c084fc")),
    qe("Correction tonale", "Modulation", ut("M10 48H28V36H44V24H60V16H72", "#2a8cff", 4)),
    qe("Réverbération", "Réverbération", vu([30, 46, 38, 52, 26, 40, 20], "#2a8cff")),
    qe("Réverbération à plaque", "Réverbération", vu([52, 44, 37, 30, 23, 17, 12], "#22d3ee")),
    qe("Delay écho", "Delay", Q1("#f472b6")),
    qe("Delay stéréo", "Delay", Q1("#fb7185")),
    qe("Saturation", "Distorsion", ut("M6 56C30 56 30 12 48 12H74", "#fb923c", 3)),
    qe("Distorsion", "Distorsion", ut("M5 32L14 14H28L34 50H48L54 14H68L75 32", "#ef4444")),
    qe(
      "Égaliseur de canal",
      "Filtre",
      u.jsxs(u.Fragment, {
        children: [
          ut("M5 32H75M27 6V58M53 6V58", "#ffffff20", 1),
          ut("M5 55C20 50 22 22 40 20S60 18 75 14", "#9fd0ff"),
        ],
      }),
    ),
    qe("Filtre passe-haut", "Filtre", ut("M8 58C18 30 24 20 40 20H74", "#4ade80", 3)),
    qe("Élargisseur stéréo", "Imagerie stéréo", ut("M36 14L12 32l24 18M44 14l24 18-24 18", "#2dd4bf", 3)),
    qe("Analyseur de spectre", "Utilitaires", vu([18, 34, 50, 42, 30, 22, 14], "#4ade80")),
    qe(
      "Accordeur",
      "Utilitaires",
      u.jsxs(u.Fragment, { children: [ut("M14 48A28 28 0 0 1 66 48", "#9fd0ff"), ut("M40 50L46 20", "#4ade80", 3)] }),
    ),
    qe("Instrument audio générique", "Unités audio", ut("M12 16h56v32H12zM24 16v18M36 16v18M52 16v18", "#d4d4d8", 2)),
    qe("Finalisation", "Unités audio", ws("#f472b6")),
  ],
  Z1 = (i) => i.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function gx() {
  const i = tt("assignPlugin", "toggleBypass", "removeInsert", "channel", "selected", "selectedSlot", "channels"),
    [r, f] = F.useState(""),
    [o, d] = F.useState("Tout"),
    g = i.channel(i.selected),
    p = g.inserts[i.selectedSlot],
    h = mx.filter((x) => (o === "Tout" || x.cat === o) && Z1(x.name).includes(Z1(r.trim()))),
    b = "h-[22px] rounded px-2 text-[13px] disabled:opacity-35";
  return u.jsxs("div", {
    style: U(1668, 109, 372, 572),
    className: "flex flex-col rounded-lg border border-white/10 bg-[#27282c] p-2",
    children: [
      u.jsx("h2", { className: "px-1 text-[16px] font-semibold", children: "Bibliothèque de plug-ins" }),
      u.jsxs("div", {
        className: "mt-1 flex items-center gap-2 rounded-md border border-amber-400/40 bg-[#1b1c20] px-2 py-1",
        children: [
          u.jsxs("div", {
            className: "min-w-0 flex-1 text-[13px] leading-4",
            children: [
              u.jsxs("div", {
                className: "truncate text-amber-300",
                children: ["Cible : ", g.name, " · insert ", i.selectedSlot + 1],
              }),
              u.jsx("div", {
                className: "truncate text-zinc-400",
                children: p ? `${p.name}${p.bypass ? " (contourné)" : ""}` : "Emplacement libre",
              }),
            ],
          }),
          u.jsx("button", {
            disabled: !p,
            "aria-pressed": !!p?.bypass,
            onClick: () => i.toggleBypass(g.id, i.selectedSlot),
            className: `${b} ${p?.bypass ? "bg-amber-600" : "bg-[#47484e]"}`,
            children: "Bypass",
          }),
          u.jsx("button", {
            disabled: !p,
            onClick: () => i.removeInsert(g.id, i.selectedSlot),
            className: `${b} bg-[#47484e]`,
            children: "Retirer",
          }),
        ],
      }),
      u.jsxs("div", {
        className: "mt-1.5 flex h-[31px] shrink-0 items-center gap-2 rounded-md bg-[#1b1c20] px-2",
        children: [
          u.jsx(sp, { size: 17, className: "text-zinc-400" }),
          u.jsx("input", {
            "aria-label": "Rechercher des plug-ins",
            placeholder: "Rechercher des plug-ins",
            value: r,
            onChange: (x) => f(x.target.value),
            className: "w-full bg-transparent text-[15px] outline-none",
          }),
          r &&
            u.jsx("button", {
              "aria-label": "Effacer la recherche",
              onClick: () => f(""),
              className: "text-zinc-400",
              children: "×",
            }),
        ],
      }),
      u.jsxs("div", {
        className: "mt-2 flex min-h-0 flex-1 gap-2",
        children: [
          u.jsx("div", {
            className: "w-[130px] shrink-0 border-r border-white/10 pr-1 text-[14px]",
            children: px.map((x) =>
              u.jsx(
                "button",
                {
                  "aria-pressed": o === x,
                  onClick: () => d(x),
                  className: `block h-[27px] w-full truncate rounded px-2 text-left ${o === x ? "bg-[#1668d9]" : "hover:bg-white/10"}`,
                  children: x,
                },
                x,
              ),
            ),
          }),
          u.jsxs("div", {
            className: "grid flex-1 grid-cols-2 content-start gap-x-2 gap-y-2.5 overflow-y-auto [scrollbar-width:thin]",
            children: [
              h.map((x) => {
                const N = p?.name === x.name;
                return u.jsxs(
                  "button",
                  {
                    onClick: () => i.assignPlugin(x.name),
                    title: `Assigner à « ${g.name} », insert ${i.selectedSlot + 1}`,
                    className: "group flex flex-col items-center",
                    children: [
                      u.jsx("svg", {
                        viewBox: "0 0 80 64",
                        className: `h-[62px] w-[80px] rounded-md border bg-[#15171c] group-hover:border-sky-400 ${N ? "border-amber-400" : "border-white/15"}`,
                        children: x.art,
                      }),
                      u.jsx("span", { className: "mt-1 text-center text-[12.5px] leading-[14px]", children: x.name }),
                    ],
                  },
                  x.name,
                );
              }),
              !h.length &&
                u.jsx("div", {
                  className: "col-span-2 mt-4 text-center text-[14px] text-zinc-400",
                  children: "Aucun plug-in dans cette sélection",
                }),
            ],
          }),
        ],
      }),
    ],
  });
}
function bx() {
  return u.jsxs(u.Fragment, {
    children: [
      u.jsx("div", { style: U(268, 108, 1392, 573), className: "rounded-lg border border-white/10 bg-[#1f2024]" }),
      u.jsx(gp, { x: 272, y: 109, w: 362 }),
      u.jsx(xp, {}),
      u.jsx(I2, {}),
      u.jsx(gx, {}),
      u.jsx(hx, {}),
    ],
  });
}
const Ss = 2048,
  js = 1152;
function xx() {
  const i = ye((g) => g.mode),
    r = ye((g) => g.toast),
    [f, o] = F.useState({ w: window.innerWidth, h: window.innerHeight });
  (o2(),
    F.useEffect(() => {
      const g = () => o({ w: window.innerWidth, h: window.innerHeight });
      return (window.addEventListener("resize", g), () => window.removeEventListener("resize", g));
    }, []));
  const d = Math.min(f.w / Ss, f.h / js);
  return (
    (pp.current = d),
    u.jsx("div", {
      className: "fixed inset-0 overflow-hidden bg-black",
      children: u.jsxs("main", {
        className: "absolute select-none overflow-hidden bg-[#17181b] text-zinc-100",
        style: {
          width: Ss,
          height: js,
          transformOrigin: "0 0",
          transform: `translate(${(f.w - Ss * d) / 2}px, ${(f.h - js * d) / 2}px) scale(${d})`,
        },
        children: [
          u.jsx(X2, {}),
          u.jsx("div", { hidden: i !== "rec", children: u.jsx(cx, {}) }),
          u.jsx("div", { hidden: i !== "mix", children: u.jsx(bx, {}) }),
          r &&
            u.jsx("div", {
              role: "status",
              className:
                "absolute bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-white/15 bg-[#2b2c31] px-5 py-2.5 text-[17px] shadow-2xl",
              children: r,
            }),
        ],
      }),
    })
  );
}
const Un = ["instr", "lead", "comp", "double", "back", "adlib"];
let Bt = null,
  zu = !1,
  Dn,
  Hs,
  qs = [];
const zp = {};
let Np = () => {},
  Ls = () => !1;
function vx(i) {
  ((Np = i.onInterrupted), (Ls = i.keepContext));
}
function qu(i) {
  try {
    const r = navigator.audioSession;
    r && (r.type = i);
  } catch {}
}
function sa() {
  if (Bt && Bt.state !== "closed" && (!zu || Ls())) return Bt;
  (Bt && ((Bt.onstatechange = null), Bt.state !== "closed" && Bt.close().catch(() => {})),
    (zu = !1),
    Ls() || qu("playback"));
  const i = window.AudioContext ?? window.webkitAudioContext,
    r = new i(),
    f = r.createGain();
  ((Hs = r.createAnalyser()), f.connect(Hs).connect(r.destination), (Dn = {}));
  for (const d of Un) {
    const g = r.createGain(),
      p = r.createAnalyser();
    ((g.gain.value = zp[d] ?? 1), g.connect(p).connect(f), (Dn[d] = { gain: g, analyser: p }));
  }
  let o = !1;
  return (
    (r.onstatechange = () => {
      r.state === "running" ? (o = !0) : o && ((o = !1), (zu = !0), Np());
    }),
    (Bt = r),
    r
  );
}
function $i() {
  const i = sa();
  if (i.state !== "running") {
    i.resume().catch(() => {});
    const r = i.createBufferSource();
    ((r.buffer = i.createBuffer(1, 1, i.sampleRate)), r.connect(i.destination), r.start());
  }
}
function yx() {
  zu = !0;
}
function wx(i, r) {
  ((zp[i] = r), Bt && Dn && Dn[i].gain.gain.setTargetAtTime(r, Bt.currentTime, 0.015));
}
/* 2SI+ lecture, boucle et métronome : src/ext/transport.ts */
function Ep(i, r, f, opts) {
  $i();
  const o = sa();
  ext.transport.start({
    ctx: o,
    tracks: i,
    order: Un,
    dest: (d) => Dn[d].gain,
    from: r,
    at: f ?? o.currentTime + 0.05,
    ...opts,
  });
}
function Ji() {
  return ext.transport.position();
}
function Yu() {
  ext.transport.stop();
}
function Sx(i, r, f, o) {
  const d = sa();
  for (let g = 0; g < r; g++) qs.push(ext.click(d, i + g * f, g % o === 0));
}
function Tp() {
  for (const i of qs) {
    try {
      i.stop();
    } catch {}
    i.disconnect();
  }
  qs = [];
}
function Ap(i) {
  const r = new Float32Array(i.fftSize);
  i.getFloatTimeDomainData(r);
  let f = 0;
  for (const o of r) f = Math.max(f, Math.abs(o));
  return f;
}
const Gs = (i) => (i > 0 ? 20 * Math.log10(i) : -1 / 0);
function K1(i) {
  return !Bt || !ext.transport.running ? -1 / 0 : Gs(Ap(i === "out" ? Hs : Dn[i].analyser));
}
async function Cp(i) {
  const r = await i.arrayBuffer(),
    f = sa();
  return new Promise((o, d) => {
    f.decodeAudioData(r, o, d);
  });
}
function jx(i, r, f, o) {
  const d = new Array(o).fill(0),
    g = r * i.sampleRate,
    p = (f * i.sampleRate) / o;
  for (let h = 0; h < i.numberOfChannels; h++) {
    const b = i.getChannelData(h);
    for (let x = 0; x < o; x++) {
      const N = Math.floor(g + x * p),
        k = Math.min(b.length, Math.max(N + 1, Math.floor(g + (x + 1) * p)));
      let A = d[x];
      for (let G = N; G < k; G++) {
        const X = Math.abs(b[G]);
        X > A && (A = X);
      }
      d[x] = Math.min(1, A);
    }
  }
  return d;
}
const Mx = ["audio/mp4;codecs=mp4a.40.2", "audio/mp4", "audio/webm;codecs=opus", "audio/webm"];
function zx() {
  return !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder < "u";
}
function Nx() {
  return (
    qu("play-and-record"),
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: !1, noiseSuppression: !1, autoGainControl: !1 } })
  );
}
function Op(i) {
  (i.getTracks().forEach((r) => {
    ((r.onended = null), (r.onmute = null), r.stop());
  }),
    qu("playback"));
}
class kx {
  constructor(r, f) {
    this.stream = r;
    const o = sa(),
      d = Mx.find((g) => MediaRecorder.isTypeSupported(g));
    ((this.recorder = new MediaRecorder(r, d ? { mimeType: d } : void 0)),
      (this.recorder.ondataavailable = (g) => {
        g.data.size && this.chunks.push(g.data);
      }),
      (this.recorder.onerror = f),
      (this.source = o.createMediaStreamSource(r)),
      (this.analyser = o.createAnalyser()),
      (this.analyser.fftSize = 2048),
      this.source.connect(this.analyser));
    for (const g of r.getAudioTracks())
      ((g.onended = f),
        (g.onmute = () => {
          setTimeout(() => g.muted && f(), 1e3);
        }));
  }
  stream;
  chunks = [];
  recorder;
  source;
  analyser;
  startTime = 0;
  start() {
    const r = sa();
    return new Promise((f) => {
      let o = !1;
      const d = () => {
        o || ((o = !0), (this.startTime = r.currentTime), f());
      };
      ((this.recorder.onstart = d), setTimeout(d, 600), this.recorder.start(500));
    });
  }
  peak() {
    return Ap(this.analyser);
  }
  async stop() {
    return (
      this.recorder.state !== "inactive" &&
        (await new Promise((r) => {
          ((this.recorder.onstop = () => r()), setTimeout(r, 1500));
          try {
            this.recorder.stop();
          } catch {
            r();
          }
        })),
      this.source.disconnect(),
      Op(this.stream),
      new Blob(this.chunks, { type: this.recorder.mimeType || this.chunks[0]?.type })
    );
  }
}
function Ex(i = 20) {
  let r = [],
    f = [];
  return {
    push(o) {
      (r.push(o), r.length > i && r.shift(), (f = []));
    },
    undo(o) {
      const d = r.pop();
      return d === void 0 ? null : (f.push(o), d);
    },
    redo(o) {
      const d = f.pop();
      return d === void 0 ? null : (r.push(o), d);
    },
    clear() {
      ((r = []), (f = []));
    },
    canUndo: () => r.length > 0,
    canRedo: () => f.length > 0,
  };
}
const Tx = "2si-studio",
  Dl = "project",
  Oa = "audio",
  _p = "current";
let Tn = null,
  An = new Set();
function Lu() {
  return (
    (Tn ??= new Promise((i, r) => {
      const f = indexedDB.open(Tx, 1);
      ((f.onupgradeneeded = () => {
        (f.result.createObjectStore(Dl), f.result.createObjectStore(Oa));
      }),
        (f.onsuccess = () => {
          const o = f.result;
          ((o.onclose = () => (Tn = null)), i(o));
        }),
        (f.onerror = () => r(f.error)));
    }).catch((i) => {
      throw ((Tn = null), i);
    })),
    Tn
  );
}
const Xs = (i) =>
    new Promise((r, f) => {
      ((i.onsuccess = () => r(i.result)), (i.onerror = () => f(i.error)));
    }),
  Dp = (i) =>
    new Promise((r, f) => {
      ((i.oncomplete = () => r()), (i.onerror = () => f(i.error)), (i.onabort = () => f(i.error)));
    });
async function lf(i) {
  try {
    return await i();
  } catch (r) {
    if (r?.name === "QuotaExceededError") throw r;
    return (Tn?.then((f) => f.close()).catch(() => {}), (Tn = null), i());
  }
}
function Ax() {
  return lf(async () => {
    const i = (await Lu()).transaction([Dl, Oa], "readonly"),
      r = Xs(i.objectStore(Dl).get(_p)),
      f = Xs(i.objectStore(Oa).getAllKeys());
    return ((An = new Set((await f).map(String))), (await r) ?? null);
  });
}
async function Cx(i) {
  const r = (await Lu()).transaction(Oa, "readonly"),
    f = await Xs(r.objectStore(Oa).get(i));
  if (!f) throw new Error("audio absent");
  return new Blob([f.data], { type: f.type });
}
function Ox(i, r) {
  return lf(async () => {
    const f = new Set(i.takes.map((b) => b.audioId));
    i.beat && f.add(i.beat.audioId);
    const o = [];
    for (const b of f) {
      const x = r.get(b);
      !An.has(b) && x && o.push([b, { data: await x.arrayBuffer(), type: x.type }]);
    }
    const d = [...An].filter((b) => !f.has(b)),
      g = (await Lu()).transaction([Dl, Oa], "readwrite"),
      p = Dp(g),
      h = g.objectStore(Oa);
    (d.forEach((b) => h.delete(b)),
      o.forEach(([b, x]) => h.put(x, b)),
      g.objectStore(Dl).put(i, _p),
      await p,
      d.forEach((b) => An.delete(b)),
      o.forEach(([b]) => An.add(b)));
  });
}
function _x() {
  return lf(async () => {
    const i = (await Lu()).transaction([Dl, Oa], "readwrite"),
      r = Dp(i);
    (i.objectStore(Dl).clear(), i.objectStore(Oa).clear(), await r, An.clear());
  });
}
const kt = 428,
  Rn = 1600,
  Dx = 29,
  Vs = Dx / ((60 / 105) * 4),
  yu = 760,
  Rx = 600,
  nf = ["lead", "comp", "double", "back", "adlib"],
  cf = ye,
  J = () => cf.getState(),
  pe = (i) => cf.setState(i);
let et = null,
  rt = [],
  Gu = 1,
  On = {};
const Xu = new Map(),
  Wi = Ex(20);
let ce = null,
  ul = !1,
  sl = Rp("2si-latency", 0, -500, 500);
const Xi = new Map();
function Rp(i, r, f, o) {
  try {
    const d = localStorage.getItem(i),
      g = d === null ? NaN : Number(d);
    return Number.isFinite(g) ? Math.min(o, Math.max(f, g)) : r;
  } catch {
    return r;
  }
}
function uf(i, r) {
  try {
    localStorage.setItem(i, String(r));
  } catch {}
}
const Up = (i) => nf.includes(i),
  Ms = (i) => Un.includes(i),
  $1 = (i) => J().tracks.find((r) => r.id === i)?.name ?? i;
function Vu(i) {
  const r = i.start + ((i.recorded ? sl : 0) + i.shiftMs) / 1e3,
    f = Math.max(0, -r);
  return {
    id: i.id,
    buffer: i.buffer,
    at: r + f,
    offset: i.offset + f,
    duration: Math.max(0, i.duration - f),
    fadeIn: i.fadeIn,
    fadeOut: i.fadeOut,
  };
}
function Qu() {
  let i = et?.buffer.duration ?? 0;
  for (const r of rt) {
    if (!r.active) continue;
    const f = Vu(r);
    i = Math.max(i, f.at + f.duration);
  }
  return i;
}
const Hp = (i) => (i > 0 ? Math.min(Vs, (Rn - kt) / i) : Vs),
  Nu = () => Qu() || (Rn - kt) / J().pps,
  rf = () => (J().head - kt) / J().pps,
  fl = (i) => Math.min(Rn, kt + i * J().pps),
  Bp = (i) => rt.filter((r) => r.track === i && r.active).sort((r, f) => r.start - f.start);
function zs(i, r, f, o, d) {
  let g = Xi.get(i);
  return (g || ((g = jx(r, f, o, d)), Xi.set(i, g)), g);
}
function Zu() {
  const i = rf(),
    r = Qu(),
    f = Hp(r),
    o = {},
    d = (g) => {
      const p = new Array(yu).fill(0),
        h = r / yu;
      for (const b of g) {
        const x = Math.min(yu - 1, Math.floor(b.at / h)),
          N = Math.max(1, Math.min(yu - x, Math.round(b.duration / h)));
        zs(`${b.key}:e:${b.offset}:${b.duration}:${N}`, b.buffer, b.offset, b.duration, N).forEach((k, A) => {
          p[x + A] = Math.max(p[x + A], k * 48);
        });
      }
      return p;
    };
  if (et) {
    const { buffer: g } = et,
      p = { key: `beat${et.audioId}`, buffer: g, at: 0, offset: 0, duration: g.duration };
    o.instr = { duration: g.duration, clip: zs(`${p.key}:c`, g, 0, g.duration, 420), editor: d([p]) };
  }
  for (const g of nf) {
    const p = Bp(g)
      .map(Vu)
      .filter((h) => h.duration > 0.01);
    p.length &&
      (o[g] = {
        duration: r,
        editor: d(p.map((h) => ({ ...h, key: `v${h.id}` }))),
        clips: p.map((h) => {
          const b = Math.max(8, Math.min(420, Math.round(h.duration * f * 1.5)));
          return {
            id: h.id,
            start: h.at,
            duration: h.duration,
            peaks: zs(`v${h.id}:c:${h.offset}:${h.duration}:${b}`, h.buffer, h.offset, h.duration, b),
          };
        }),
      });
  }
  (Xi.size > 400 && Xi.clear(), pe({ files: o, pps: f, duration: r, head: Math.min(Rn, kt + i * f), live: !0 }));
}
function qp() {
  const i = J().channels,
    r = i.some((o) => o.solo && o.id !== "master" && o.id !== "stereo"),
    f = {};
  for (const o of Un) {
    const d = i.find((p) => p.id === o),
      g = !d.mute && (!r || d.solo) && d.db > -60;
    f[o] = g ? 10 ** (d.db / 20) : 0;
  }
  return f;
}
function Vi() {
  const i = qp();
  for (const r of Un) wx(r, i[r]);
}
function of(i) {
  const r = {};
  et && (r.instr = [{ buffer: et.buffer, at: 0, offset: 0, duration: et.buffer.duration }]);
  for (const f of nf) f !== i && (r[f] = Bp(f).map(Vu));
  return r;
}
function Au(i) {
  (It(), Ep(of(), i, void 0, { loop: ext.loopRange() }), pe({ playing: !0, live: !0, head: fl(i), tick: J().tick + 1 }));
}
function aa() {
  const looping = ext.transport.looping;
  (Yu(), pe({ playing: !1, head: fl(Math.min(Ji(), looping ? 1 / 0 : Nu())), tick: J().tick + 1 }));
}
function Cn(i, r) {
  Fs({ title: i, message: r, cancel: "OK" });
}
function Cu(i = {}) {
  pe({ playing: !1, recording: !1, countIn: 0, recordStart: null, livePeaks: [], ...i });
}
function Ux() {
  if (ce) return Ol();
  const i = J(),
    r = i.channels.find((d) => d.arm && Up(d.id));
  if (!r) return i.notify("Armez au moins une piste (bouton R)");
  if (ul) return i.notify("Finalisation de la prise…");
  if (!zx()) return Cn("Micro indisponible", "Ouvrez l'application dans Safari à jour, avec une adresse en https://.");
  (i.playing && aa(), It());
  const f = r.id;
  let o = Math.max(0, rf());
  const punch = ext.planPunch(o); /* 2SI+ */
  if (typeof punch == "string") return i.notify(punch);
  if (punch) o = punch.recStart;
  else if (et && o >= et.buffer.duration - 0.05) o = 0;
  /* 2SI+ avec décompte, la prise part du début de la mesure : clics et grille restent en phase */
  if (!punch) o = ext.recordStart(o);
  Hx(f, o, punch);
}
async function Hx(i, r, punch) {
  if (ce || ul) return;
  const f = J(),
    o = punch && punch.inT - r >= 0.99 * (240 / f.bpm) ? 0 : f.countInBars * f.signature[0],
    d = {
      phase: "requesting",
      punch,
      track: i,
      start: r,
      beats: o,
      beatSeconds: 60 / f.bpm,
      beatStart: 0,
      take: null,
      live: [],
    };
  ((ce = d), (ul = !0));
  const g = (b) => {
      (b ? Op(b) : qu("playback"), (ul = !1), ce === d && ((ce = null), Cu()));
    },
    p = Nx();
  ($i(), Cu({ recording: !0, countIn: o, recordStart: fl(r), head: fl(r), live: !0 }));
  let h;
  try {
    h = await p;
  } catch (b) {
    const x = ce === d;
    if ((g(), !x)) return;
    const N = b.name;
    N === "NotAllowedError" || N === "SecurityError"
      ? Cn(
          "Accès au micro refusé",
          "Pour enregistrer, autorisez le micro : dans Safari, touchez « aA » (ou ⋯) près de l'adresse > Réglages du site web > Micro > Autoriser. Sinon : Réglages de l'iPhone > Apps > Safari > Micro. Puis touchez de nouveau Enregistrer.",
        )
      : N === "NotFoundError"
        ? Cn("Aucun micro détecté", "Branchez ou activez un micro, puis réessayez.")
        : Cn(
            "Micro indisponible",
            "Le micro est peut-être utilisé par une autre application (appel en cours ?). Réessayez.",
          );
    return;
  }
  if (ce !== d) return g(h);
  try {
    const b = sa();
    if (
      (b.state !== "running" && (await Promise.race([b.resume(), new Promise((k) => setTimeout(k, 1500))])),
      b.state !== "running")
    )
      throw new Error("audio");
    const x = new kx(h, () => {
      ce === d && Ol(!0);
    });
    if (((d.take = x), await x.start(), ce !== d)) {
      (await x.stop(), (ul = !1));
      return;
    }
    const N = b.currentTime + 0.15;
    ((d.beatStart = N + o * d.beatSeconds),
      Sx(N, o, d.beatSeconds, f.signature[0]),
      Ep(punch ? of() : of(i), r, d.beatStart, punch ? { punch: { track: i, inT: punch.inT, outT: punch.outT } } : void 0),
      (d.phase = "running"),
      pe({ playing: !0 }));
  } catch {
    (Yu(), Tp());
    const b = d.take;
    (b && (await b.stop()),
      g(b ? void 0 : h),
      Cn("Enregistrement impossible", "L'audio n'a pas pu démarrer. Touchez de nouveau Enregistrer."));
  }
}
async function Ol(i = !1) {
  const r = ce;
  if (!r) return;
  if (((ce = null), Tp(), r.phase !== "running")) {
    (Cu(), J().notify("Enregistrement annulé"));
    return;
  }
  const f = sa().currentTime - r.beatStart;
  (Yu(), Cu({ head: fl(r.start), tick: J().tick + 1 }));
  const o = r.take;
  try {
    const d = await o.stop();
    if (f < 0.2) return J().notify("Enregistrement annulé");
    const g = await Cp(d),
      p = Math.max(0, r.beatStart - o.startTime),
      h = Math.min(f, g.duration - p);
    if (h < 0.1) return J().notify("Aucun son capté");
    if (r.punch) {
      /* 2SI+ punch : découpe après l'enregistrement (src/ext/punch.ts) */
      const cut = ext.applyPunch(
        rt,
        {
          track: r.track,
          inT: r.punch.inT,
          outT: r.punch.outT,
          recStart: r.start,
          buffer: g,
          audioId: Qs(d),
          bufferOffset: p,
          captured: h,
          latency: sl / 1e3,
        },
        takeShift,
        Yp,
      );
      if (!cut) return J().notify("Punch annulé : arrêt avant le point d'entrée, rien n'a changé");
      (Ii(), (rt = cut.takes), Pi(), Ju(), pe({ head: fl(cut.at) }));
      J().notify(`Punch enregistré sur ${$1(r.track)}`);
      return;
    }
    (Lp(Yp(r.track, g, Qs(d), { offset: p, start: r.start, duration: h, recorded: !0 })),
      J().notify(i ? `Interruption : prise conservée sur ${$1(r.track)}` : `Prise enregistrée sur ${$1(r.track)}`));
  } catch {
    Cn("Prise illisible", "Le son capté n'a pas pu être relu. L'ancien enregistrement est conservé.");
  } finally {
    ((ul = !1), yx());
  }
}
const takeShift = (i) => ((i.recorded ? sl : 0) + i.shiftMs) / 1e3;
const Ku = (i, r) => {
  const a = i.start + takeShift(i),
    b = r.start + takeShift(r);
  return i.track === r.track && a < b + r.duration - 0.02 && b < a + i.duration - 0.02;
};
function Qs(i) {
  const r = `a${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  return (Xu.set(r, i), r);
}
function Yp(i, r, f, o) {
  const d = (On[i] ?? 0) + 1;
  return (
    (On = { ...On, [i]: d }),
    { id: Gu++, track: i, number: d, name: `Prise ${d}`, buffer: r, audioId: f, shiftMs: 0, active: !0, ...o }
  );
}
function Lp(i) {
  (Ii(),
    (rt = [...rt.map((r) => (r.active && Ku(r, i) ? { ...r, active: !1 } : r)), i]),
    Pi(),
    Ju(),
    pe({ head: fl(i.start) }));
}
function Gp(i) {
  const r = [...i];
  for (const f of [...i].sort((o, d) => d.id - o.id)) {
    const o = r.findIndex((d) => d.id === f.id);
    !r[o].active && !r.some((d) => d.active && Ku(d, f)) && (r[o] = { ...r[o], active: !0 });
  }
  return r;
}
const qt = () => !!ce || ul,
  Ns = () => et?.buffer.duration ?? 0;
function Bx(i, r) {
  const f = rt.filter((g) => g.track === i),
    o = f.find((g) => g.id === r);
  if (!o) return f.sort((g, p) => g.number - p.number);
  const d = new Set([o]);
  for (const g of d) for (const p of f) Ku(g, p) && d.add(p);
  return [...d].sort((g, p) => g.number - p.number);
}
const Ca = (i) => rt.find((r) => r.id === i);
function $u(i, r = !0) {
  qt() || (It(), r && Ii(), (rt = i()), Pi());
}
function qx(i) {
  const r = Ca(i);
  !r ||
    r.active ||
    ($u(() => Gp(rt.map((f) => (f.id === i ? { ...f, active: !0 } : Ku(f, r) ? { ...f, active: !1 } : f)))), Kp());
}
function Yx(i, r) {
  const f = r.trim().slice(0, 40);
  !f || Ca(i)?.name === f || $u(() => rt.map((o) => (o.id === i ? { ...o, name: f } : o)));
}
function Lx(i) {
  const r = Ca(i);
  r &&
    ($u(() => {
      const f = ext.restoreAfterDelete(
        rt.filter((o) => o.id !== i),
        r,
      );
      return r.active ? Gp(f) : f;
    }),
    Kp());
}
function Gx(i, r) {
  const f = Math.min(500, Math.max(-500, Math.round(r))),
    o = Ca(i);
  !o ||
    o.shiftMs === f ||
    qt() ||
    (Vp(`shift:${i}`), $u(() => rt.map((d) => (d.id === i ? { ...d, shiftMs: f } : d)), !1));
}
function Xx() {
  !et || qt() || (J().playing && aa(), Ii(), (et = null), Pi());
}
let oa = null;
function It() {
  if (oa) {
    oa.onended = null;
    try {
      oa.stop();
    } catch {}
    (oa.disconnect(), (oa = null), pe({ previewId: null }));
  }
}
function Vx(i) {
  const r = J().previewId === i;
  It();
  const f = Ca(i);
  if (r || !f || qt()) return;
  (J().playing && aa(), $i());
  const o = sa(),
    d = Vu(f);
  if (!(oa = ext.scheduleSource(o, { ...d, at: 0 }, o.destination, o.currentTime))) return;
  ((oa.onended = It),
    pe({ previewId: i }));
}
const Xp = () => ({ beat: et, takes: rt, dbs: Object.fromEntries(J().channels.map((i) => [i.id, i.db])) });
let Rl = null,
  J1 = 0,
  Zs = !1;
const Fi = () => pe({ rev: J().rev + 1 });
function Ii() {
  ((Rl = null), Wi.push(Xp()), Fi());
}
function Vp(i) {
  (Rl !== i && (Ii(), (Rl = i)), Qp());
}
function Qp() {
  (clearTimeout(J1), Zs || (J1 = window.setTimeout(() => (Rl = null), 600)));
}
function Zp(i) {
  if (qt()) return;
  const r = Xp(),
    f = Wi[i](r);
  if (!f) return;
  ((Rl = null), It());
  const o = f.beat !== r.beat || f.takes !== r.takes;
  (o && J().playing && aa(),
    (et = f.beat),
    (rt = f.takes),
    pe({ channels: J().channels.map((d) => (d.db === f.dbs[d.id] ? d : { ...d, db: f.dbs[d.id] ?? d.db })) }),
    o ? Pi() : Fi(),
    J().notify(i === "undo" ? "Action annulée" : "Action rétablie"));
}
const Qx = () => Zp("undo"),
  Zx = () => Zp("redo"),
  Kx = () => !qt() && Wi.canUndo(),
  $x = () => !qt() && Wi.canRedo();
function Pi() {
  (Zu(), Vi(), Fi(), Wu());
}
function Kp() {
  J().playing && Au(Ji());
}
let _l = !1,
  Ou = !1,
  _u = 0,
  Du = Promise.resolve(),
  Ru = [],
  Qi = null,
  $p = {};
function Jx() {
  const i = J();
  return {
    version: 1,
    beat: et ? { audioId: et.audioId } : Qi,
    takes: [...rt.map(({ buffer: r, ...f }) => f), ...Ru],
    channels: i.channels.map(({ id: r, db: f, mute: o, solo: d, arm: g }) => ({
      id: r,
      db: f,
      mute: o,
      solo: d,
      arm: g,
    })),
    bpm: i.bpm,
    countInBars: i.countInBars,
    latency: sl,
    ext: ext.serialize(i),
    nextId: Gu,
    counters: On,
  };
}
function Ks(i) {
  if (!i) return pe({ saveState: "Sauvegardé", saveStamp: Date.now() });
  const r = i?.name === "QuotaExceededError",
    f = r ? "Stockage plein : projet non sauvegardé" : "Erreur : projet non sauvegardé",
    o = J().saveState !== f;
  (pe({ saveState: f, saveStamp: Date.now() }),
    o &&
      r &&
      !ce &&
      Fs({
        title: "Stockage plein",
        message:
          "Le projet n'a pas pu être sauvegardé. Supprimez des prises ou libérez de l'espace sur l'iPhone, puis modifiez un réglage pour réessayer.",
        cancel: "OK",
      }));
}
function Ju() {
  (clearTimeout(_u),
    _l &&
      ((Ou = !1),
      (Du = Du.then(async () => {
        try {
          (await Ox(Jx(), Xu), Ks());
        } catch (i) {
          ((Ou = !0), Ks(i));
        }
      }))));
}
function Wu() {
  _l && ((Ou = !0), clearTimeout(_u), (_u = window.setTimeout(Ju, 250)));
}
async function W1(i) {
  const r = await Cx(i),
    f = await r.arrayBuffer(),
    o = new OfflineAudioContext(1, 1, 48e3),
    d = await new Promise((g, p) => {
      o.decodeAudioData(f, g, p);
    });
  return (Xu.set(i, r), d);
}
async function Wx() {
  navigator.storage?.persist?.().catch(() => {});
  try {
    const i = await Ax();
    if (i) {
      if ((pe({ restoring: !0 }), i.beat))
        try {
          et = { audioId: i.beat.audioId, buffer: await W1(i.beat.audioId) };
        } catch {
          Qi = i.beat;
        }
      const decoded = new Map();
      const load = (id) => decoded.get(id) ?? decoded.set(id, W1(id)).get(id);
      for (const r of i.takes)
        try {
          rt = [...rt, { ...r, track: r.track, buffer: await load(r.audioId) }];
        } catch {
          Ru.push(r);
        }
      ((Gu = i.nextId),
        (On = i.counters),
        (sl = i.latency),
        uf("2si-latency", sl),
        pe({
          ...ext.restore(i.ext),
          bpm: ext.clampBpm(i.bpm),
          countInBars: i.countInBars,
          channels: J().channels.map((r) => ({ ...r, ...i.channels.find((f) => f.id === r.id) })),
        }),
        Zu(),
        Vi(),
        pe({ head: kt }),
        (Ru.length || Qi) && J().notify("Certains sons sauvegardés sont illisibles"));
    }
    _l = !0;
  } catch {
    pe({ saveState: "Erreur : sauvegarde indisponible dans ce navigateur", saveStamp: Date.now() });
  } finally {
    (pe({ restoring: !1 }), Fi());
  }
}
function Fx() {
  qt() ||
    !_l ||
    (It(),
    J().playing && aa(),
    clearTimeout(_u),
    (_l = !1),
    pe({ restoring: !0 }),
    (Du = Du.then(async () => {
      try {
        await _x();
      } catch (i) {
        ((_l = !0), pe({ restoring: !1 }), Ks(i));
        return;
      }
      ((et = null),
        (rt = []),
        (Ru = []),
        (Qi = null),
        (On = {}),
        (Gu = 1),
        (sl = 0),
        (Rl = null),
        Wi.clear(),
        Xu.clear(),
        Xi.clear());
      try {
        for (const i of ["2si-latency", "2si-bpm", "2si-notes"]) localStorage.removeItem(i);
      } catch {}
      (pe({ ...$p, restoring: !1 }),
        pe({ head: kt }),
        Zu(),
        Vi(),
        pe({ head: kt }),
        Fi(),
        (_l = !0),
        Wu(),
        J().notify("Nouveau projet"));
    })));
}
function Ix() {
  if (qt()) return J().notify("Arrêtez d'abord l'enregistrement");
  Fs({
    title: "Nouveau projet ?",
    message: "Le beat, les voix, toutes les prises et les réglages seront définitivement effacés.",
    confirm: "Tout effacer",
    cancel: "Annuler",
    onConfirm: Fx,
  });
}
const Px = () => ({ tracks: of(), gains: qp(), seconds: Qu() });
function ev() {
  (It(), J().playing && aa());
}
async function tv(i, r) {
  let f, o;
  try {
    ((o = new Blob([await r.arrayBuffer()], { type: r.type })), (f = await Cp(o)));
  } catch {
    J().notify("Fichier audio illisible");
    return;
  }
  qt() ||
    (J().playing && aa(),
    It(),
    i === "instr"
      ? (Ii(), (et = { buffer: f, audioId: Qs(o) }), (Qi = null), Pi(), Ju())
      : Lp(Yp("lead", f, Qs(o), { offset: 0, start: 0, duration: f.duration, recorded: !1 })),
    pe({ head: kt }));
}
function av(i) {
  if (ce) return J().notify("Arrêtez d'abord l'enregistrement");
  const r = document.createElement("input");
  ((r.type = "file"),
    (r.accept = "audio/mpeg,audio/wav,audio/x-wav,audio/mp4,audio/x-m4a,.mp3,.wav,.m4a"),
    (r.dataset.slot = i),
    (r.style.display = "none"),
    (r.onchange = () => {
      const f = r.files?.[0];
      (r.remove(), f && tv(i, f));
    }),
    document.querySelectorAll("input[data-slot]").forEach((f) => f.remove()),
    document.body.appendChild(r),
    $i(),
    r.click());
}
const Uu = () => sl;
function lv(i) {
  ((sl = Math.min(500, Math.max(-500, Math.round(i)))),
    uf("2si-latency", sl),
    Wu(),
    !(ce || !rt.length) && (Zu(), J().playing && Au(Ji())));
}
function nv(i) {
  if (ce) return;
  const r = ext.clampBpm(i);
  (uf("2si-bpm", r), pe({ bpm: r, tick: J().tick + 1 }));
}
function iv() {
  ext = createExtension({
    React: F,
    getState: J,
    setState: pe,
    subscribeStore: cf.subscribe,
    Button: Oe,
    styles: () => ({ card: Fu, row: vt, hint: Ki }),
    setBpm: nv,
    position: () => (ext.transport.running ? Ji() : Math.max(0, rf())),
    duration: Qu,
    scale: () => pp.current || 1,
    openPanel: (panel) => Ul({ panel }),
    closePanel: Ws,
    save: Wu,
    restartPlayback: (from) => !ce && Au(from),
    notify: (message) => J().notify(message),
  });
  const i = J(),
    r = () => J().notify("Bientôt"),
    f = (h) => Math.max(0, Math.min(1, h >= -20 ? 0.72 + h * 0.022 : 0.28 * Math.max(0, (h + 60) / 40)));
  vx({
    keepContext: () => ul,
    onInterrupted: () => {
      ce?.phase === "running" ? Ol(!0) : !ce && J().playing && aa();
    },
  });
  for (const h of ["touchend", "pointerup", "click", "keydown"])
    window.addEventListener(h, $i, { capture: !0, passive: !0 });
  const o = () => {
    ce && Ol(!0);
  };
  (document.addEventListener("visibilitychange", () => document.hidden && o()), window.addEventListener("pagehide", o));
  const d = Object.fromEntries(
    [
      "setRepeat",
      "setPreroll",
      "setListen",
      "setMonitorVolume",
      "setMonitoring",
      "setInput",
      "setCompressor",
      "setLimiter",
      "setRegion",
      "assignPlugin",
      "toggleBypass",
      "removeInsert",
    ].map((h) => [h, r]),
  );
  (pe({
    ...d,
    files: {},
    pps: Vs,
    duration: 0,
    live: !1,
    livePeaks: [],
    bpm: Rp("2si-bpm", i.bpm, 60, 200),
    ...ext.defaults(),
    channels: i.channels.map((h) => ({ ...h, arm: h.id === "lead" })),
    importFile: av,
    soon: r,
    record: Ux,
    selectSlot: (h, b) => {
      (J().setSelected(h), pe({ selectedSlot: b }), r());
    },
    setRecord: (h) => {
      const b = Object.keys(h);
      const usable = ["countInBars", "punchInOn", "punchIn", "punchOutOn", "punchOut", "punchGrid", "autoPunch"];
      if (!b.every((k) => usable.includes(k))) return r(); /* 2SI+ */
      pe(h);
    },
    update: (h, b) => {
      const x = J().channel(h),
        N = Object.keys(b).filter((k) => b[k] !== x[k]);
      if (N.length) {
        if ((N.includes("db") && Ms(h) && !qt() && Vp(`db:${h}`), N.includes("arm"))) {
          if (ce) return J().notify("Arrêtez l'enregistrement pour changer de piste");
          if (b.arm && !Up(h)) return J().notify("Enregistrement : pistes 1 à 5");
          pe({
            channels: J().channels.map((k) => (k.id === h ? { ...k, arm: b.arm } : b.arm ? { ...k, arm: !1 } : k)),
          });
          return;
        }
        if (!Ms(h) || N.some((k) => !["db", "mute", "solo"].includes(k))) return r();
        i.update(h, b);
      }
    },
    play: () => {
      if (ce) return void Ol();
      if (J().playing) return aa();
      let h = rf();
      (h >= Nu() - 0.02 && (h = 0), Au(ext.playFrom(Math.max(0, h))));
    },
    stop: () => {
      if (ce) return void Ol();
      if (J().playing) return aa();
      (Yu(), pe({ head: kt, live: !0 }));
    },
    seek: (h) => {
      if (ce) return;
      const b = et ? Nu() : (Rn - kt) / J().pps,
        x = Math.max(0, Math.min((h - kt) / J().pps, b));
      if (J().playing) return Au(x);
      pe({ head: fl(x), live: !0 });
    },
    advance: () => {
      const h = J();
      if (!h.playing) return;
      if (ce) {
        if (ce.phase !== "running") return;
        const x = sa().currentTime - ce.beatStart;
        if (x < 0) {
          pe({ countIn: Math.min(ce.beats, -x / ce.beatSeconds), tick: h.tick + 1 });
          return;
        }
        if (x >= Rx || (ce.punch && ce.start + x >= ce.punch.outT + 0.5 + Math.max(0, -sl / 1e3))) return void Ol(); /* 2SI+ */
        const N = ce.start + x,
          k = Hp(Math.max(Qu(), N));
        ce.live.push(ce.take.peak());
        const A = Math.ceil(ce.live.length / 300),
          G = ce.live.filter((X, H) => H % A === 0);
        pe({
          countIn: 0,
          pps: k,
          head: Math.min(Rn, kt + N * k),
          recordStart: kt + (ce.punch ? Math.max(ce.start, ce.punch.inT) : ce.start) * k,
          livePeaks: G,
          tick: h.tick + 1,
        });
        return;
      }
      const b = Ji();
      if (!ext.transport.looping && b >= Nu()) return aa();
      pe({ head: fl(b), tick: h.tick + 1 });
    },
    tickMeters: (h) => {
      const b = ce?.take?.peak() ?? 0,
        x = Math.max(-90, Math.min(0, Gs(b))),
        N = J().meters;
      pe({ meters: { time: N.time + h, input: x, out: x, gr: [0, 0, 0], history: [] } });
    },
    level: (h, b = 0) =>
      ce?.take && h === ce.track
        ? f(Gs(ce.take.peak()))
        : J().playing
          ? Ms(h)
            ? f(K1(h))
            : h === "master" || h === "stereo"
              ? f(K1("out"))
              : 0
          : i.level(h, b),
  }),
    pe({ rev: 0, previewId: null, restoring: !1, saveState: "", saveStamp: 0 }),
    cf.subscribe((h, b) => {
      (h.channels !== b.channels && Vi(),
        (h.channels !== b.channels || h.bpm !== b.bpm || h.countInBars !== b.countInBars) && Wu());
    }),
    window.addEventListener(
      "pointerdown",
      () => {
        ((Zs = !0), (Rl = null));
      },
      { capture: !0, passive: !0 },
    ));
  for (const h of ["pointerup", "pointercancel"])
    window.addEventListener(
      h,
      () => {
        ((Zs = !1), Qp());
      },
      { capture: !0, passive: !0 },
    );
  const g = () => {
    Ou && Ju();
  };
  (document.addEventListener("visibilitychange", () => document.hidden && g()),
    window.addEventListener("pagehide", g),
    Vi(),
    ($p = {
      ...ext.defaults(),
      channels: J().channels,
      bpm: i.bpm,
      countInBars: i.countInBars,
      notes: {},
      selected: i.selected,
      selectedTrack: i.selectedTrack,
      selectedRegion: null,
    }),
    Wx());
}
iv();
const Zi = {
    position: "fixed",
    inset: 0,
    zIndex: 100,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    background: "rgba(0,0,0,.45)",
    touchAction: "manipulation",
  },
  Fu = {
    width: "min(320px, 100%)",
    maxHeight: "100%",
    overflowY: "auto",
    padding: 14,
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,.15)",
    background: "#26272b",
    color: "#f4f4f5",
    fontSize: 14,
    lineHeight: 1.4,
    boxShadow: "0 20px 50px #000c",
  },
  vt = { display: "flex", gap: 8, marginTop: 12 },
  Ki = { marginTop: 8, fontSize: 12, color: "#a1a1aa" };
function Oe(i) {
  return u.jsx("button", {
    onClick: i.onClick,
    disabled: i.disabled,
    style: {
      flex: 1,
      minHeight: 44,
      minWidth: 44,
      padding: "0 6px",
      borderRadius: 8,
      fontWeight: 600,
      background: i.primary ? "#1668d9" : "#3a3b40",
      opacity: i.disabled ? 0.4 : 1,
    },
    children: i.children,
  });
}
function sf(i) {
  const { value: r, onChange: f, steps: o } = i,
    [d, g] = o;
  return u.jsxs("div", {
    style: Fu,
    role: "dialog",
    "aria-label": i.title,
    onClick: (p) => p.stopPropagation(),
    children: [
      u.jsxs("div", {
        style: { display: "flex", justifyContent: "space-between", gap: 8, fontWeight: 600 },
        children: [
          u.jsx("span", { children: i.title }),
          u.jsxs("span", {
            style: { fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
            children: [r > 0 && i.min < 0 ? "+" : "", r, " ", i.unit],
          }),
        ],
      }),
      u.jsx("input", {
        type: "range",
        className: "hslider",
        "aria-label": i.title,
        min: i.min,
        max: i.max,
        value: r,
        onChange: (p) => f(+p.target.value),
        style: { width: "100%", marginTop: 10, "--c": "#1e90ff", "--v": `${((r - i.min) / (i.max - i.min)) * 100}%` },
      }),
      u.jsx("div", {
        style: vt,
        children: [-g, -d, d, g].map((p) =>
          u.jsx(Oe, { onClick: () => f(r + p), children: p > 0 ? `+${p}` : `−${-p}` }, p),
        ),
      }),
      i.children,
    ],
  });
}
const Hi = 48e3,
  F1 = Hi * 2,
  ks = () => new Promise((i) => setTimeout(i, 0));
async function cv(i, r, f, o) {
  const d = Math.ceil(f * Hi),
    g = new OfflineAudioContext(2, d, Hi);
  for (const X of Un) {
    const H = g.createGain();
    ((H.gain.value = r[X] ?? 1), H.connect(g.destination));
    for (const L of i[X] ?? []) ext.scheduleSource(g, L, H);
  }
  for (let X = 1; X < 10; X++)
    try {
      g.suspend((f * X) / 10)
        .then(async () => {
          (o((X / 10) * 0.7), await ks(), await g.resume());
        })
        .catch(() => {});
    } catch {
      break;
    }
  const p = await g.startRendering();
  (o(0.7), await ks());
  const h = [p.getChannelData(0), p.getChannelData(1)];
  let b = 0;
  for (const X of h)
    for (let H = 0; H < X.length; H++) {
      const L = Math.abs(X[H]);
      L > b && (b = L);
    }
  const x = b > 1 ? 1 / b : 1,
    N = d * 4,
    k = new DataView(new ArrayBuffer(44 + N)),
    A = (X, H) => {
      for (let L = 0; L < H.length; L++) k.setUint8(X + L, H.charCodeAt(L));
    };
  (A(0, "RIFF"),
    k.setUint32(4, 36 + N, !0),
    A(8, "WAVE"),
    A(12, "fmt "),
    k.setUint32(16, 16, !0),
    k.setUint16(20, 1, !0),
    k.setUint16(22, 2, !0),
    k.setUint32(24, Hi, !0),
    k.setUint32(28, Hi * 4, !0),
    k.setUint16(32, 4, !0),
    k.setUint16(34, 16, !0),
    A(36, "data"),
    k.setUint32(40, N, !0));
  const G = (X) => Math.max(-32768, Math.min(32767, Math.round(X * x * 32767)));
  for (let X = 0; X < d; X += F1) {
    const H = Math.min(d, X + F1);
    for (let L = X; L < H; L++) (k.setInt16(44 + L * 4, G(h[0][L]), !0), k.setInt16(46 + L * 4, G(h[1][L]), !0));
    (o(0.7 + (H / d) * 0.3), await ks());
  }
  return new Blob([k.buffer], { type: "audio/wav" });
}
function _a(i) {
  return F.useSyncExternalStore(ye.subscribe, () => i(ye.getState()));
}
const uv = { ...Fu, width: "min(360px, 100%)" },
  rv = { fontWeight: 700 },
  $s = (i) => `${Math.floor(i / 60)}:${(i % 60).toFixed(1).padStart(4, "0")}`,
  Jp = (i) => `${i > 0 ? "+" : ""}${i} ms`;
function ol() {
  (It(), Db());
}
function ff({ label: i, children: r }) {
  return u.jsx("div", {
    style: Zi,
    onClick: ol,
    children: u.jsxs("div", {
      style: uv,
      role: "dialog",
      "aria-label": i,
      onClick: (f) => f.stopPropagation(),
      children: [u.jsx("div", { style: rv, children: i }), r],
    }),
  });
}
function df() {
  return u.jsxs("div", {
    style: vt,
    children: [
      u.jsx(Oe, { onClick: Qx, disabled: !Kx(), children: "↶ Annuler" }),
      u.jsx(Oe, { onClick: Zx, disabled: !$x(), children: "↷ Rétablir" }),
    ],
  });
}
function ov() {
  const i = _a((g) => g.channels),
    r = _a((g) => g.recording),
    f = ye.getState(),
    o = () => {
      (i.forEach((g) => f.update(g.id, { arm: !1 })), ol());
    },
    d = () => {
      (i.forEach((g) => f.update(g.id, { mute: !1, solo: !1 })), ol());
    };
  return u.jsxs(ff, {
    label: "Édition",
    children: [
      u.jsx(df, {}),
      u.jsxs("div", {
        style: vt,
        children: [
          u.jsx(Oe, { onClick: o, disabled: r, children: "Tout désarmer" }),
          u.jsx(Oe, { onClick: d, children: "Réactiver toutes les pistes" }),
        ],
      }),
      u.jsxs("div", {
        style: vt,
        children: [
          u.jsx(Oe, {
            primary: !0,
            disabled: qt(),
            onClick: () => Hl({ type: "export" }),
            children: "Exporter en WAV",
          }),
          u.jsx(Oe, {
            disabled: qt(),
            onClick: () => {
              (It(), Ix());
            },
            children: "Nouveau projet",
          }),
        ],
      }),
      u.jsx(sv, {}),
      u.jsx("div", { style: vt, children: u.jsx(Oe, { onClick: ol, children: "Fermer" }) }),
    ],
  });
}
function sv() {
  const i = _a((r) => r.saveState);
  return i ? u.jsx("div", { style: { ...Ki, color: i === "Sauvegardé" ? "#a1a1aa" : "#f87171" }, children: i }) : null;
}
function fv({ take: i }) {
  const r = _a((g) => g.previewId === i.id),
    [f, o] = F.useState(null),
    d = () => {
      (f !== null && Yx(i.id, f), o(null));
    };
  return u.jsxs("div", {
    style: {
      marginTop: 10,
      padding: 8,
      borderRadius: 10,
      background: "#1c1d20",
      border: i.active ? "1px solid #1e90ff" : "1px solid rgba(255,255,255,.1)",
    },
    children: [
      f === null
        ? u.jsxs("div", {
            style: { display: "flex", justifyContent: "space-between", gap: 8 },
            children: [
              u.jsx("span", { style: { fontWeight: 600, overflowWrap: "anywhere" }, children: i.name }),
              u.jsxs("span", {
                style: { color: "#a1a1aa", fontSize: 12, textAlign: "right" },
                children: ["à ", $s(i.start), " · ", $s(i.duration), i.shiftMs ? ` · ${Jp(i.shiftMs)}` : ""],
              }),
            ],
          })
        : u.jsxs("form", {
            style: { display: "flex", gap: 8 },
            onSubmit: (g) => {
              (g.preventDefault(), d());
            },
            children: [
              u.jsx("input", {
                autoFocus: !0,
                "aria-label": "Nom de la prise",
                value: f,
                maxLength: 40,
                onChange: (g) => o(g.target.value),
                style: {
                  flex: 1,
                  minWidth: 0,
                  minHeight: 44,
                  fontSize: 16,
                  padding: "0 8px",
                  borderRadius: 8,
                  background: "#0b0c0e",
                },
              }),
              u.jsx("button", {
                type: "submit",
                style: { minWidth: 56, minHeight: 44, borderRadius: 8, fontWeight: 600, background: "#1668d9" },
                children: "OK",
              }),
            ],
          }),
      u.jsxs("div", {
        style: { ...vt, marginTop: 8 },
        children: [
          u.jsx(Oe, { onClick: () => Vx(i.id), children: r ? "■ Stop" : "▶ Écouter" }),
          u.jsx(Oe, {
            primary: i.active,
            disabled: i.active,
            onClick: () => qx(i.id),
            children: i.active ? "✓ Active" : "Choisir",
          }),
        ],
      }),
      u.jsxs("div", {
        style: { ...vt, marginTop: 8 },
        children: [
          u.jsx(Oe, {
            onClick: () => {
              (It(), Hl({ type: "shift", track: i.track, takeId: i.id }));
            },
            children: "Calage",
          }),
          u.jsx(Oe, { onClick: () => o(i.name), children: "Renommer" }),
          u.jsx(Oe, { onClick: () => Lx(i.id), children: "Supprimer" }),
        ],
      }),
    ],
  });
}
function dv({ track: i, takeId: r }) {
  const f = _a((b) => b.tracks.find((x) => x.id === i)?.name ?? i),
    o = F.useRef(new Set()),
    d = Ca(r) ? r : [...o.current].find((b) => Ca(b));
  (d === void 0 && o.current.size ? [] : Bx(i, d ?? 0)).forEach((b) => o.current.add(b.id));
  const p = [...o.current]
      .map(Ca)
      .filter((b) => !!b)
      .sort((b, x) => b.number - x.number),
    h = (b) => {
      (ol(), ye.getState().importFile(b));
    };
  return u.jsxs(ff, {
    label: i === "instr" ? f : `Prises · ${f}`,
    children: [
      i === "instr"
        ? u.jsxs(u.Fragment, {
            children: [
              u.jsx("div", { style: Ki, children: Ns() ? `Beat importé · ${$s(Ns())}` : "Aucun beat importé." }),
              u.jsxs("div", {
                style: vt,
                children: [
                  u.jsx(Oe, { onClick: () => h("instr"), children: "Importer un beat" }),
                  Ns() > 0 && u.jsx(Oe, { onClick: Xx, children: "Retirer le beat" }),
                ],
              }),
            ],
          })
        : u.jsxs(u.Fragment, {
            children: [
              p.map((b) => u.jsx(fv, { take: b }, b.id)),
              !p.length && u.jsx("div", { style: Ki, children: "Aucune prise sur cette piste." }),
              i === "lead" &&
                u.jsx("div", {
                  style: vt,
                  children: u.jsx(Oe, { onClick: () => h("lead"), children: "Importer une voix" }),
                }),
            ],
          }),
      u.jsx(df, {}),
      u.jsxs("div", {
        style: vt,
        children: [
          u.jsx(Oe, { onClick: () => Hl({ type: "edit" }), children: "Projet / Export" }),
          u.jsx(Oe, { onClick: ol, children: "Fermer" }),
        ],
      }),
    ],
  });
}
function hv({ track: i, takeId: r }) {
  const f = Ca(r),
    o = () => Hl({ type: "clip", track: i, takeId: r });
  if (!f) return null;
  const d = (g) => Gx(r, g);
  return u.jsx("div", {
    style: Zi,
    onClick: ol,
    children: u.jsxs(sf, {
      title: `Calage · ${f.name}`,
      value: f.shiftMs,
      unit: "ms",
      min: -500,
      max: 500,
      steps: [1, 10],
      onChange: d,
      children: [
        u.jsxs("div", {
          style: Ki,
          children: [
            "Voix en retard : valeur négative. En avance : positive. Effet à la lecture suivante.",
            f.recorded && Uu() !== 0 && ` Le réglage général (${Jp(Uu())}) s'ajoute.`,
          ],
        }),
        u.jsx(df, {}),
        u.jsxs("div", {
          style: vt,
          children: [
            u.jsx(Oe, { onClick: () => d(0), children: "Remettre à 0" }),
            u.jsx(Oe, { primary: !0, onClick: o, children: "OK" }),
          ],
        }),
      ],
    }),
  });
}
function pv() {
  const [i, r] = F.useState(0),
    [f, o] = F.useState(null),
    [d, g] = F.useState("");
  F.useEffect(() => {
    let b = !1;
    const x = setTimeout(async () => {
      ev();
      const N = Px();
      if (N.seconds <= 0) return g("Rien à exporter : importez un beat ou enregistrez une voix.");
      try {
        const k = await cv(N.tracks, N.gains, N.seconds, (G) => !b && r(G)),
          A = new Date().toLocaleString("sv-SE").slice(0, 16).replace(" ", "-").replace(":", "h");
        b || o(new File([k], `2SI-Studio-mix-${A}.wav`, { type: "audio/wav" }));
      } catch {
        b || g("L'export a échoué (mémoire insuffisante ?). Fermez d'autres applications et réessayez.");
      }
    }, 0);
    return () => {
      ((b = !0), clearTimeout(x));
    };
  }, []);
  const p = (b) => {
      const x = URL.createObjectURL(b),
        N = document.createElement("a");
      ((N.href = x),
        (N.download = b.name),
        document.body.appendChild(N),
        N.click(),
        N.remove(),
        setTimeout(() => URL.revokeObjectURL(x), 6e4));
    },
    h = () => {
      f &&
        (navigator.share && navigator.canShare?.({ files: [f] })
          ? navigator.share({ files: [f] }).catch((b) => b?.name !== "AbortError" && p(f))
          : p(f));
    };
  return u.jsxs(ff, {
    label: "Exporter le mix (WAV)",
    children: [
      d
        ? u.jsx("div", { style: { marginTop: 8 }, children: d })
        : u.jsxs(u.Fragment, {
            children: [
              u.jsx("div", {
                style: { marginTop: 10, height: 8, borderRadius: 4, background: "#0b0c0e", overflow: "hidden" },
                children: u.jsx("div", {
                  style: { height: "100%", width: `${(f ? 1 : i) * 100}%`, background: "#1e90ff" },
                }),
              }),
              u.jsx("div", {
                style: Ki,
                role: "status",
                children: f
                  ? `${f.name} · ${(f.size / 1e6).toFixed(1)} Mo`
                  : `Mixage en cours… ${Math.round(i * 100)} %`,
              }),
            ],
          }),
      u.jsxs("div", {
        style: vt,
        children: [
          u.jsx(Oe, { onClick: ol, children: "Fermer" }),
          f && u.jsx(Oe, { primary: !0, onClick: h, children: "Partager / Enregistrer" }),
        ],
      }),
    ],
  });
}
function mv({ sheet: i }) {
  return (
    _a((f) => f.rev),
    _a((f) => f.restoring)
      ? u.jsx("div", {
          style: Zi,
          children: u.jsx("div", { style: Fu, role: "status", children: "Chargement du projet…" }),
        })
      : i
        ? i.type === "edit"
          ? u.jsx(ov, {})
          : i.type === "export"
            ? u.jsx(pv, {})
            : i.type === "shift"
              ? u.jsx(hv, { ...i })
              : u.jsx(dv, { track: i.track, takeId: i.takeId }, `${i.track}-${i.takeId}`)
        : null
  );
}
function gv() {
  const i = _a((g) => g.saveState),
    r = _a((g) => g.saveStamp),
    [f, o] = F.useState(!1),
    d = i === "Sauvegardé";
  return (
    F.useEffect(() => {
      if (!r || (o(!0), !d)) return;
      const g = setTimeout(() => o(!1), 1500);
      return () => clearTimeout(g);
    }, [r, d]),
    f
      ? u.jsx("div", {
          role: "status",
          style: {
            position: "fixed",
            right: "calc(6px + env(safe-area-inset-right))",
            bottom: "calc(6px + env(safe-area-inset-bottom))",
            zIndex: 110,
            pointerEvents: "none",
            padding: "2px 8px",
            borderRadius: 6,
            fontSize: 11,
            border: "1px solid rgba(255,255,255,.15)",
            background: "#2b2c31",
            color: d ? "#d4d4d8" : "#f87171",
          },
          children: i,
        })
      : null
  );
}
function bv() {
  const [i, r] = F.useState(Uu),
    f = (o) => {
      (lv(o), r(Uu()));
    };
  return u.jsxs(sf, {
    title: "Décalage de la voix",
    value: i,
    unit: "ms",
    min: -500,
    max: 500,
    steps: [5, 25],
    onChange: f,
    children: [
      u.jsx("div", {
        style: { marginTop: 8, fontSize: 12, color: "#a1a1aa" },
        children: "Voix en retard sur le beat : choisissez une valeur négative. En avance : positive.",
      }),
      u.jsxs("div", {
        style: vt,
        children: [
          u.jsx(Oe, { onClick: () => f(0), children: "Remettre à 0" }),
          u.jsx(Oe, { primary: !0, onClick: Ws, children: "OK" }),
        ],
      }),
    ],
  });
}
function vv() {
  const { panel: i, dialog: r, sheet: f } = F.useSyncExternalStore(S1.subscribe, S1.get);
  return r
    ? u.jsx("div", {
        style: Zi,
        children: u.jsxs("div", {
          style: Fu,
          role: "alertdialog",
          "aria-label": r.title,
          children: [
            u.jsx("div", { style: { fontWeight: 700, marginBottom: 6 }, children: r.title }),
            u.jsx("div", { children: r.message }),
            u.jsxs("div", {
              style: vt,
              children: [
                u.jsx(Oe, { onClick: j1, children: r.cancel }),
                r.confirm &&
                  u.jsx(Oe, {
                    primary: !0,
                    onClick: () => {
                      (j1(), r.onConfirm?.());
                    },
                    children: r.confirm,
                  }),
              ],
            }),
          ],
        }),
      })
    : i
      ? u.jsx("div", { style: Zi, onClick: Ws, children:
          i === "bpm" ? u.jsx(ext.ui.TempoPanel, {}) : i.startsWith("marker:") ? u.jsx(ext.ui.MarkerPanel, { id: Number(i.slice(7)) }, i) : u.jsx(bv, {}) })
      : u.jsx(mv, { sheet: f });
}
function yv() {
  return u.jsxs(u.Fragment, { children: [u.jsx(vv, {}), u.jsx(gv, {}), u.jsx(ext.ui.Countdown, {})] });
}
function wv() {
  return u.jsxs(u.Fragment, { children: [u.jsx(xx, {}), u.jsx(yv, {})] });
}
const Wp = document.createElement("style");
Wp.textContent = Ab;
document.head.appendChild(Wp);
Tb.createRoot(document.getElementById("root")).render(u.jsx(F.StrictMode, { children: u.jsx(wv, {}) }));
