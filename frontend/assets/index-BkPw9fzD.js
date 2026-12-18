(function () {
  const o = document.createElement("link").relList;
  if (o && o.supports && o.supports("modulepreload")) return;
  for (const C of document.querySelectorAll('link[rel="modulepreload"]')) d(C);
  new MutationObserver((C) => {
    for (const j of C)
      if (j.type === "childList")
        for (const $ of j.addedNodes)
          $.tagName === "LINK" && $.rel === "modulepreload" && d($);
  }).observe(document, { childList: !0, subtree: !0 });
  function z(C) {
    const j = {};
    return (
      C.integrity && (j.integrity = C.integrity),
      C.referrerPolicy && (j.referrerPolicy = C.referrerPolicy),
      C.crossOrigin === "use-credentials"
        ? (j.credentials = "include")
        : C.crossOrigin === "anonymous"
          ? (j.credentials = "omit")
          : (j.credentials = "same-origin"),
      j
    );
  }
  function d(C) {
    if (C.ep) return;
    C.ep = !0;
    const j = z(C);
    fetch(C.href, j);
  }
})();
function Ug(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default")
    ? s.default
    : s;
}
var _f = { exports: {} },
  ru = {};
var oh;
function Rg() {
  if (oh) return ru;
  oh = 1;
  var s = Symbol.for("react.transitional.element"),
    o = Symbol.for("react.fragment");
  function z(d, C, j) {
    var $ = null;
    if (
      (j !== void 0 && ($ = "" + j),
      C.key !== void 0 && ($ = "" + C.key),
      "key" in C)
    ) {
      j = {};
      for (var tt in C) tt !== "key" && (j[tt] = C[tt]);
    } else j = C;
    return (
      (C = j.ref),
      { $$typeof: s, type: d, key: $, ref: C !== void 0 ? C : null, props: j }
    );
  }
  return ((ru.Fragment = o), (ru.jsx = z), (ru.jsxs = z), ru);
}
var rh;
function Hg() {
  return (rh || ((rh = 1), (_f.exports = Rg())), _f.exports);
}
var f = Hg(),
  jf = { exports: {} },
  lt = {};
var dh;
function wg() {
  if (dh) return lt;
  dh = 1;
  var s = Symbol.for("react.transitional.element"),
    o = Symbol.for("react.portal"),
    z = Symbol.for("react.fragment"),
    d = Symbol.for("react.strict_mode"),
    C = Symbol.for("react.profiler"),
    j = Symbol.for("react.consumer"),
    $ = Symbol.for("react.context"),
    tt = Symbol.for("react.forward_ref"),
    at = Symbol.for("react.suspense"),
    H = Symbol.for("react.memo"),
    U = Symbol.for("react.lazy"),
    b = Symbol.for("react.activity"),
    w = Symbol.for("react.view_transition"),
    ct = Symbol.iterator;
  function R(h) {
    return h === null || typeof h != "object"
      ? null
      : ((h = (ct && h[ct]) || h["@@iterator"]),
        typeof h == "function" ? h : null);
  }
  var V = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    st = Object.assign,
    Qt = {};
  function Bt(h, A, G) {
    ((this.props = h),
      (this.context = A),
      (this.refs = Qt),
      (this.updater = G || V));
  }
  ((Bt.prototype.isReactComponent = {}),
    (Bt.prototype.setState = function (h, A) {
      if (typeof h != "object" && typeof h != "function" && h != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, h, A, "setState");
    }),
    (Bt.prototype.forceUpdate = function (h) {
      this.updater.enqueueForceUpdate(this, h, "forceUpdate");
    }));
  function te() {}
  te.prototype = Bt.prototype;
  function Kt(h, A, G) {
    ((this.props = h),
      (this.context = A),
      (this.refs = Qt),
      (this.updater = G || V));
  }
  var ee = (Kt.prototype = new te());
  ((ee.constructor = Kt), st(ee, Bt.prototype), (ee.isPureReactComponent = !0));
  var Ut = Array.isArray;
  function et() {}
  var ot = { H: null, A: null, T: null, S: null },
    le = Object.prototype.hasOwnProperty;
  function Nt(h, A, G) {
    var X = G.ref;
    return {
      $$typeof: s,
      type: h,
      key: A,
      ref: X !== void 0 ? X : null,
      props: G,
    };
  }
  function qt(h, A) {
    return Nt(h.type, A, h.props);
  }
  function Mt(h) {
    return typeof h == "object" && h !== null && h.$$typeof === s;
  }
  function St(h) {
    var A = { "=": "=0", ":": "=2" };
    return (
      "$" +
      h.replace(/[=:]/g, function (G) {
        return A[G];
      })
    );
  }
  var M = /\/+/g;
  function rt(h, A) {
    return typeof h == "object" && h !== null && h.key != null
      ? St("" + h.key)
      : A.toString(36);
  }
  function O(h) {
    switch (h.status) {
      case "fulfilled":
        return h.value;
      case "rejected":
        throw h.reason;
      default:
        switch (
          (typeof h.status == "string"
            ? h.then(et, et)
            : ((h.status = "pending"),
              h.then(
                function (A) {
                  h.status === "pending" &&
                    ((h.status = "fulfilled"), (h.value = A));
                },
                function (A) {
                  h.status === "pending" &&
                    ((h.status = "rejected"), (h.reason = A));
                },
              )),
          h.status)
        ) {
          case "fulfilled":
            return h.value;
          case "rejected":
            throw h.reason;
        }
    }
    throw h;
  }
  function J(h, A, G, X, mt) {
    var Y = typeof h;
    (Y === "undefined" || Y === "boolean") && (h = null);
    var nt = !1;
    if (h === null) nt = !0;
    else
      switch (Y) {
        case "bigint":
        case "string":
        case "number":
          nt = !0;
          break;
        case "object":
          switch (h.$$typeof) {
            case s:
            case o:
              nt = !0;
              break;
            case U:
              return ((nt = h._init), J(nt(h._payload), A, G, X, mt));
          }
      }
    if (nt)
      return (
        (mt = mt(h)),
        (nt = X === "" ? "." + rt(h, 0) : X),
        Ut(mt)
          ? ((G = ""),
            nt != null && (G = nt.replace(M, "$&/") + "/"),
            J(mt, A, G, "", function (ae) {
              return ae;
            }))
          : mt != null &&
            (Mt(mt) &&
              (mt = qt(
                mt,
                G +
                  (mt.key == null || (h && h.key === mt.key)
                    ? ""
                    : ("" + mt.key).replace(M, "$&/") + "/") +
                  nt,
              )),
            A.push(mt)),
        1
      );
    nt = 0;
    var B = X === "" ? "." : X + ":";
    if (Ut(h))
      for (var P = 0; P < h.length; P++)
        ((X = h[P]), (Y = B + rt(X, P)), (nt += J(X, A, G, Y, mt)));
    else if (((P = R(h)), typeof P == "function"))
      for (h = P.call(h), P = 0; !(X = h.next()).done;)
        ((X = X.value), (Y = B + rt(X, P++)), (nt += J(X, A, G, Y, mt)));
    else if (Y === "object") {
      if (typeof h.then == "function") return J(O(h), A, G, X, mt);
      throw (
        (A = String(h)),
        Error(
          "Objects are not valid as a React child (found: " +
            (A === "[object Object]"
              ? "object with keys {" + Object.keys(h).join(", ") + "}"
              : A) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return nt;
  }
  function k(h, A, G) {
    if (h == null) return h;
    var X = [],
      mt = 0;
    return (
      J(h, X, "", "", function (Y) {
        return A.call(G, Y, mt++);
      }),
      X
    );
  }
  function bt(h) {
    if (h._status === -1) {
      var A = h._result,
        G = A();
      (G.then(
        function (X) {
          (h._status === 0 || h._status === -1) &&
            ((h._status = 1),
            (h._result = X),
            G.status === void 0 && ((G.status = "fulfilled"), (G.value = X)));
        },
        function (X) {
          (h._status === 0 || h._status === -1) &&
            ((h._status = 2),
            (h._result = X),
            G.status === void 0 && ((G.status = "rejected"), (G.reason = X)));
        },
      ),
        h._status === -1 && ((h._status = 0), (h._result = G)));
    }
    if (h._status === 1) return h._result.default;
    throw h._result;
  }
  var dt =
    typeof reportError == "function"
      ? reportError
      : function (h) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var A = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof h == "object" &&
                h !== null &&
                typeof h.message == "string"
                  ? String(h.message)
                  : String(h),
              error: h,
            });
            if (!window.dispatchEvent(A)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", h);
            return;
          }
          console.error(h);
        };
  function F(h) {
    var A = ot.T,
      G = {};
    ((G.types = A !== null ? A.types : null), (ot.T = G));
    try {
      var X = h(),
        mt = ot.S;
      (mt !== null && mt(G, X),
        typeof X == "object" &&
          X !== null &&
          typeof X.then == "function" &&
          X.then(et, dt));
    } catch (Y) {
      dt(Y);
    } finally {
      (A !== null && G.types !== null && (A.types = G.types), (ot.T = A));
    }
  }
  function At(h) {
    var A = ot.T;
    if (A !== null) {
      var G = A.types;
      G === null ? (A.types = [h]) : G.indexOf(h) === -1 && G.push(h);
    } else F(At.bind(null, h));
  }
  var pe = {
    map: k,
    forEach: function (h, A, G) {
      k(
        h,
        function () {
          A.apply(this, arguments);
        },
        G,
      );
    },
    count: function (h) {
      var A = 0;
      return (
        k(h, function () {
          A++;
        }),
        A
      );
    },
    toArray: function (h) {
      return (
        k(h, function (A) {
          return A;
        }) || []
      );
    },
    only: function (h) {
      if (!Mt(h))
        throw Error(
          "React.Children.only expected to receive a single React element child.",
        );
      return h;
    },
  };
  return (
    (lt.Activity = b),
    (lt.Children = pe),
    (lt.Component = Bt),
    (lt.Fragment = z),
    (lt.Profiler = C),
    (lt.PureComponent = Kt),
    (lt.StrictMode = d),
    (lt.Suspense = at),
    (lt.ViewTransition = w),
    (lt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ot),
    (lt.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (h) {
        return ot.H.useMemoCache(h);
      },
    }),
    (lt.addTransitionType = At),
    (lt.cache = function (h) {
      return function () {
        return h.apply(null, arguments);
      };
    }),
    (lt.cacheSignal = function () {
      return null;
    }),
    (lt.cloneElement = function (h, A, G) {
      if (h == null)
        throw Error(
          "The argument must be a React element, but you passed " + h + ".",
        );
      var X = st({}, h.props),
        mt = h.key;
      if (A != null)
        for (Y in (A.key !== void 0 && (mt = "" + A.key), A))
          !le.call(A, Y) ||
            Y === "key" ||
            Y === "__self" ||
            Y === "__source" ||
            (Y === "ref" && A.ref === void 0) ||
            (X[Y] = A[Y]);
      var Y = arguments.length - 2;
      if (Y === 1) X.children = G;
      else if (1 < Y) {
        for (var nt = Array(Y), B = 0; B < Y; B++) nt[B] = arguments[B + 2];
        X.children = nt;
      }
      return Nt(h.type, mt, X);
    }),
    (lt.createContext = function (h) {
      return (
        (h = {
          $$typeof: $,
          _currentValue: h,
          _currentValue2: h,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (h.Provider = h),
        (h.Consumer = { $$typeof: j, _context: h }),
        h
      );
    }),
    (lt.createElement = function (h, A, G) {
      var X,
        mt = {},
        Y = null;
      if (A != null)
        for (X in (A.key !== void 0 && (Y = "" + A.key), A))
          le.call(A, X) &&
            X !== "key" &&
            X !== "__self" &&
            X !== "__source" &&
            (mt[X] = A[X]);
      var nt = arguments.length - 2;
      if (nt === 1) mt.children = G;
      else if (1 < nt) {
        for (var B = Array(nt), P = 0; P < nt; P++) B[P] = arguments[P + 2];
        mt.children = B;
      }
      if (h && h.defaultProps)
        for (X in ((nt = h.defaultProps), nt))
          mt[X] === void 0 && (mt[X] = nt[X]);
      return Nt(h, Y, mt);
    }),
    (lt.createRef = function () {
      return { current: null };
    }),
    (lt.forwardRef = function (h) {
      return { $$typeof: tt, render: h };
    }),
    (lt.isValidElement = Mt),
    (lt.lazy = function (h) {
      return { $$typeof: U, _payload: { _status: -1, _result: h }, _init: bt };
    }),
    (lt.memo = function (h, A) {
      return { $$typeof: H, type: h, compare: A === void 0 ? null : A };
    }),
    (lt.startTransition = F),
    (lt.unstable_useCacheRefresh = function () {
      return ot.H.useCacheRefresh();
    }),
    (lt.use = function (h) {
      return ot.H.use(h);
    }),
    (lt.useActionState = function (h, A, G) {
      return ot.H.useActionState(h, A, G);
    }),
    (lt.useCallback = function (h, A) {
      return ot.H.useCallback(h, A);
    }),
    (lt.useContext = function (h) {
      return ot.H.useContext(h);
    }),
    (lt.useDebugValue = function () {}),
    (lt.useDeferredValue = function (h, A) {
      return ot.H.useDeferredValue(h, A);
    }),
    (lt.useEffect = function (h, A) {
      return ot.H.useEffect(h, A);
    }),
    (lt.useEffectEvent = function (h) {
      return ot.H.useEffectEvent(h);
    }),
    (lt.useId = function () {
      return ot.H.useId();
    }),
    (lt.useImperativeHandle = function (h, A, G) {
      return ot.H.useImperativeHandle(h, A, G);
    }),
    (lt.useInsertionEffect = function (h, A) {
      return ot.H.useInsertionEffect(h, A);
    }),
    (lt.useLayoutEffect = function (h, A) {
      return ot.H.useLayoutEffect(h, A);
    }),
    (lt.useMemo = function (h, A) {
      return ot.H.useMemo(h, A);
    }),
    (lt.useOptimistic = function (h, A) {
      return ot.H.useOptimistic(h, A);
    }),
    (lt.useReducer = function (h, A, G) {
      return ot.H.useReducer(h, A, G);
    }),
    (lt.useRef = function (h) {
      return ot.H.useRef(h);
    }),
    (lt.useState = function (h) {
      return ot.H.useState(h);
    }),
    (lt.useSyncExternalStore = function (h, A, G) {
      return ot.H.useSyncExternalStore(h, A, G);
    }),
    (lt.useTransition = function () {
      return ot.H.useTransition();
    }),
    (lt.version = "19.3.1"),
    lt
  );
}
var mh;
function Lf() {
  return (mh || ((mh = 1), (jf.exports = wg())), jf.exports);
}
var Z = Lf();
const qg = Ug(Z);
var Of = { exports: {} },
  du = {},
  Mf = { exports: {} },
  Df = {};
var hh;
function Lg() {
  return (
    hh ||
      ((hh = 1),
      (function (s) {
        function o(O, J) {
          var k = O.length;
          O.push(J);
          t: for (; 0 < k;) {
            var bt = (k - 1) >>> 1,
              dt = O[bt];
            if (0 < C(dt, J)) ((O[bt] = J), (O[k] = dt), (k = bt));
            else break t;
          }
        }
        function z(O) {
          return O.length === 0 ? null : O[0];
        }
        function d(O) {
          if (O.length === 0) return null;
          var J = O[0],
            k = O.pop();
          if (k !== J) {
            O[0] = k;
            t: for (var bt = 0, dt = O.length, F = dt >>> 1; bt < F;) {
              var At = 2 * (bt + 1) - 1,
                pe = O[At],
                h = At + 1,
                A = O[h];
              if (0 > C(pe, k))
                h < dt && 0 > C(A, pe)
                  ? ((O[bt] = A), (O[h] = k), (bt = h))
                  : ((O[bt] = pe), (O[At] = k), (bt = At));
              else if (h < dt && 0 > C(A, k))
                ((O[bt] = A), (O[h] = k), (bt = h));
              else break t;
            }
          }
          return J;
        }
        function C(O, J) {
          var k = O.sortIndex - J.sortIndex;
          return k !== 0 ? k : O.id - J.id;
        }
        if (
          ((s.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var j = performance;
          s.unstable_now = function () {
            return j.now();
          };
        } else {
          var $ = Date,
            tt = $.now();
          s.unstable_now = function () {
            return $.now() - tt;
          };
        }
        var at = [],
          H = [],
          U = 1,
          b = null,
          w = 3,
          ct = !1,
          R = !1,
          V = !1,
          st = !1,
          Qt = typeof setTimeout == "function" ? setTimeout : null,
          Bt = typeof clearTimeout == "function" ? clearTimeout : null,
          te = typeof setImmediate < "u" ? setImmediate : null;
        function Kt(O) {
          for (var J = z(H); J !== null;) {
            if (J.callback === null) d(H);
            else if (J.startTime <= O)
              (d(H), (J.sortIndex = J.expirationTime), o(at, J));
            else break;
            J = z(H);
          }
        }
        function ee(O) {
          if (((V = !1), Kt(O), !R))
            if (z(at) !== null) ((R = !0), Ut || ((Ut = !0), Mt()));
            else {
              var J = z(H);
              J !== null && rt(ee, J.startTime - O);
            }
        }
        var Ut = !1,
          et = -1,
          ot = 5,
          le = -1;
        function Nt() {
          return st ? !0 : !(s.unstable_now() - le < ot);
        }
        function qt() {
          if (((st = !1), Ut)) {
            var O = s.unstable_now();
            le = O;
            var J = !0;
            try {
              t: {
                ((R = !1), V && ((V = !1), Bt(et), (et = -1)), (ct = !0));
                var k = w;
                try {
                  e: {
                    for (
                      Kt(O), b = z(at);
                      b !== null && !(b.expirationTime > O && Nt());
                    ) {
                      var bt = b.callback;
                      if (typeof bt == "function") {
                        ((b.callback = null), (w = b.priorityLevel));
                        var dt = bt(b.expirationTime <= O);
                        if (((O = s.unstable_now()), typeof dt == "function")) {
                          ((b.callback = dt), Kt(O), (J = !0));
                          break e;
                        }
                        (b === z(at) && d(at), Kt(O));
                      } else d(at);
                      b = z(at);
                    }
                    if (b !== null) J = !0;
                    else {
                      var F = z(H);
                      (F !== null && rt(ee, F.startTime - O), (J = !1));
                    }
                  }
                  break t;
                } finally {
                  ((b = null), (w = k), (ct = !1));
                }
                J = void 0;
              }
            } finally {
              J ? Mt() : (Ut = !1);
            }
          }
        }
        var Mt;
        if (typeof te == "function")
          Mt = function () {
            te(qt);
          };
        else if (typeof MessageChannel < "u") {
          var St = new MessageChannel(),
            M = St.port2;
          ((St.port1.onmessage = qt),
            (Mt = function () {
              M.postMessage(null);
            }));
        } else
          Mt = function () {
            Qt(qt, 0);
          };
        function rt(O, J) {
          et = Qt(function () {
            O(s.unstable_now());
          }, J);
        }
        ((s.unstable_IdlePriority = 5),
          (s.unstable_ImmediatePriority = 1),
          (s.unstable_LowPriority = 4),
          (s.unstable_NormalPriority = 3),
          (s.unstable_Profiling = null),
          (s.unstable_UserBlockingPriority = 2),
          (s.unstable_cancelCallback = function (O) {
            O.callback = null;
          }),
          (s.unstable_forceFrameRate = function (O) {
            0 > O || 125 < O
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (ot = 0 < O ? Math.floor(1e3 / O) : 5);
          }),
          (s.unstable_getCurrentPriorityLevel = function () {
            return w;
          }),
          (s.unstable_next = function (O) {
            switch (w) {
              case 1:
              case 2:
              case 3:
                var J = 3;
                break;
              default:
                J = w;
            }
            var k = w;
            w = J;
            try {
              return O();
            } finally {
              w = k;
            }
          }),
          (s.unstable_requestPaint = function () {
            st = !0;
          }),
          (s.unstable_runWithPriority = function (O, J) {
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
            var k = w;
            w = O;
            try {
              return J();
            } finally {
              w = k;
            }
          }),
          (s.unstable_scheduleCallback = function (O, J, k) {
            var bt = s.unstable_now();
            switch (
              (typeof k == "object" && k !== null
                ? ((k = k.delay),
                  (k = typeof k == "number" && 0 < k ? bt + k : bt))
                : (k = bt),
              O)
            ) {
              case 1:
                var dt = -1;
                break;
              case 2:
                dt = 250;
                break;
              case 5:
                dt = 1073741823;
                break;
              case 4:
                dt = 1e4;
                break;
              default:
                dt = 5e3;
            }
            return (
              (dt = k + dt),
              (O = {
                id: U++,
                callback: J,
                priorityLevel: O,
                startTime: k,
                expirationTime: dt,
                sortIndex: -1,
              }),
              k > bt
                ? ((O.sortIndex = k),
                  o(H, O),
                  z(at) === null &&
                    O === z(H) &&
                    (V ? (Bt(et), (et = -1)) : (V = !0), rt(ee, k - bt)))
                : ((O.sortIndex = dt),
                  o(at, O),
                  R || ct || ((R = !0), Ut || ((Ut = !0), Mt()))),
              O
            );
          }),
          (s.unstable_shouldYield = Nt),
          (s.unstable_wrapCallback = function (O) {
            var J = w;
            return function () {
              var k = w;
              w = J;
              try {
                return O.apply(this, arguments);
              } finally {
                w = k;
              }
            };
          }));
      })(Df)),
    Df
  );
}
var vh;
function Bg() {
  return (vh || ((vh = 1), (Mf.exports = Lg())), Mf.exports);
}
var Uf = { exports: {} },
  ge = {};
var gh;
function Yg() {
  if (gh) return ge;
  gh = 1;
  var s = Lf();
  function o(U) {
    var b = "https://react.dev/errors/" + U;
    if (1 < arguments.length) {
      b += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var w = 2; w < arguments.length; w++)
        b += "&args[]=" + encodeURIComponent(arguments[w]);
    }
    return (
      "Minified React error #" +
      U +
      "; visit " +
      b +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function z() {}
  var d = {
      d: {
        f: z,
        r: function () {
          throw Error(o(522));
        },
        D: z,
        C: z,
        L: z,
        m: z,
        X: z,
        S: z,
        M: z,
      },
      p: 0,
      findDOMNode: null,
    },
    C = Symbol.for("react.portal"),
    j = Symbol.for("react.recoverable"),
    $ = Symbol.for("react.optimistic_key");
  function tt(U, b, w) {
    var ct =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: C,
      key: ct == null ? null : ct === $ ? $ : "" + ct,
      children: U,
      containerInfo: b,
      implementation: w,
    };
  }
  var at = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function H(U, b) {
    if (U === "font") return "";
    if (typeof b == "string") return b === "use-credentials" ? b : "";
  }
  return (
    (ge.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = d),
    (ge.browser = function (U) {
      return { $$typeof: j, _reason: U };
    }),
    (ge.createPortal = function (U, b) {
      var w =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!b || (b.nodeType !== 1 && b.nodeType !== 9 && b.nodeType !== 11))
        throw Error(o(299));
      return tt(U, b, null, w);
    }),
    (ge.flushSync = function (U) {
      var b = at.T,
        w = d.p;
      try {
        if (((at.T = null), (d.p = 2), U)) return U();
      } finally {
        ((at.T = b), (d.p = w), d.d.f());
      }
    }),
    (ge.preconnect = function (U, b) {
      typeof U == "string" &&
        (b
          ? ((b = b.crossOrigin),
            (b =
              typeof b == "string"
                ? b === "use-credentials"
                  ? b
                  : ""
                : void 0))
          : (b = null),
        d.d.C(U, b));
    }),
    (ge.prefetchDNS = function (U) {
      typeof U == "string" && d.d.D(U);
    }),
    (ge.preinit = function (U, b) {
      if (typeof U == "string" && b && typeof b.as == "string") {
        var w = b.as,
          ct = H(w, b.crossOrigin),
          R = typeof b.integrity == "string" ? b.integrity : void 0,
          V = typeof b.fetchPriority == "string" ? b.fetchPriority : void 0;
        w === "style"
          ? d.d.S(U, typeof b.precedence == "string" ? b.precedence : void 0, {
              crossOrigin: ct,
              integrity: R,
              fetchPriority: V,
            })
          : w === "script" &&
            d.d.X(U, {
              crossOrigin: ct,
              integrity: R,
              fetchPriority: V,
              nonce: typeof b.nonce == "string" ? b.nonce : void 0,
            });
      }
    }),
    (ge.preinitModule = function (U, b) {
      if (typeof U == "string")
        if (typeof b == "object" && b !== null) {
          if (b.as == null || b.as === "script") {
            var w = H(b.as, b.crossOrigin);
            d.d.M(U, {
              crossOrigin: w,
              integrity: typeof b.integrity == "string" ? b.integrity : void 0,
              nonce: typeof b.nonce == "string" ? b.nonce : void 0,
              fetchPriority:
                typeof b.fetchPriority == "string" ? b.fetchPriority : void 0,
            });
          }
        } else b == null && d.d.M(U);
    }),
    (ge.preload = function (U, b) {
      if (
        typeof U == "string" &&
        typeof b == "object" &&
        b !== null &&
        typeof b.as == "string"
      ) {
        var w = b.as,
          ct = H(w, b.crossOrigin);
        d.d.L(U, w, {
          crossOrigin: ct,
          integrity: typeof b.integrity == "string" ? b.integrity : void 0,
          nonce: typeof b.nonce == "string" ? b.nonce : void 0,
          type: typeof b.type == "string" ? b.type : void 0,
          fetchPriority:
            typeof b.fetchPriority == "string" ? b.fetchPriority : void 0,
          referrerPolicy:
            typeof b.referrerPolicy == "string" ? b.referrerPolicy : void 0,
          imageSrcSet:
            typeof b.imageSrcSet == "string" ? b.imageSrcSet : void 0,
          imageSizes: typeof b.imageSizes == "string" ? b.imageSizes : void 0,
          media: typeof b.media == "string" ? b.media : void 0,
        });
      }
    }),
    (ge.preloadModule = function (U, b) {
      if (typeof U == "string")
        if (b) {
          var w = H(b.as, b.crossOrigin);
          d.d.m(U, {
            as: typeof b.as == "string" && b.as !== "script" ? b.as : void 0,
            crossOrigin: w,
            integrity: typeof b.integrity == "string" ? b.integrity : void 0,
            nonce: typeof b.nonce == "string" ? b.nonce : void 0,
            fetchPriority:
              typeof b.fetchPriority == "string" ? b.fetchPriority : void 0,
          });
        } else d.d.m(U);
    }),
    (ge.requestFormReset = function (U) {
      d.d.r(U);
    }),
    (ge.unstable_batchedUpdates = function (U, b) {
      return U(b);
    }),
    (ge.useFormState = function (U, b, w) {
      return at.H.useFormState(U, b, w);
    }),
    (ge.useFormStatus = function () {
      return at.H.useHostTransitionStatus();
    }),
    (ge.version = "19.3.1"),
    ge
  );
}
var yh;
function Ch() {
  if (yh) return Uf.exports;
  yh = 1;
  function s() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (o) {
        console.error(o);
      }
  }
  return (s(), (Uf.exports = Yg()), Uf.exports);
}
var ph;
function Qg() {
  if (ph) return du;
  ph = 1;
  var s = Bg(),
    o = Lf(),
    z = Ch();
  function d(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return (
      "Minified React error #" +
      t +
      "; visit " +
      e +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function C(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function j(t) {
    for (var e = t, l = e; l && !l.alternate;)
      ((e = l), (e.flags & 4098) !== 0 && (t = e.return), (l = e.return));
    for (; e.return;) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function $(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function tt(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function at(t) {
    if (j(t) !== t) throw Error(d(188));
  }
  function H(t) {
    var e = t.alternate;
    if (!e) {
      if (((e = j(t)), e === null)) throw Error(d(188));
      return e !== t ? null : t;
    }
    for (var l = t, a = e; ;) {
      var n = l.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (((a = n.return), a !== null)) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u;) {
          if (u === l) return (at(n), t);
          if (u === a) return (at(n), e);
          u = u.sibling;
        }
        throw Error(d(188));
      }
      if (l.return !== a.return) ((l = n), (a = u));
      else {
        for (var i = !1, c = n.child; c;) {
          if (c === l) {
            ((i = !0), (l = n), (a = u));
            break;
          }
          if (c === a) {
            ((i = !0), (a = n), (l = u));
            break;
          }
          c = c.sibling;
        }
        if (!i) {
          for (c = u.child; c;) {
            if (c === l) {
              ((i = !0), (l = u), (a = n));
              break;
            }
            if (c === a) {
              ((i = !0), (a = u), (l = n));
              break;
            }
            c = c.sibling;
          }
          if (!i) throw Error(d(189));
        }
      }
      if (l.alternate !== a) throw Error(d(190));
    }
    if (l.tag !== 3) throw Error(d(188));
    return l.stateNode.current === l ? t : e;
  }
  function U(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null;) {
      if (((e = U(t)), e !== null)) return e;
      t = t.sibling;
    }
    return null;
  }
  function b(t, e, l, a, n, u) {
    for (; t !== null;) {
      if (
        ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, a, n, u)) ||
        ((t.tag !== 22 || t.memoizedState === null) &&
          (e || (t.tag !== 5 && t.tag !== 27)) &&
          b(t.child, e, l, a, n, u))
      )
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function w(t) {
    for (t = t.return; t !== null;) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function ct(t) {
    var e = !1;
    for (
      t = t.return;
      t !== null &&
      (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27));
    )
      t = t.return;
    return e;
  }
  function R(t) {
    var e = [null, null],
      l = w(t);
    return (l === null || V(e, t, l.child, { foundSelf: !1 }), e);
  }
  function V(t, e, l, a) {
    for (; l !== null;) {
      if (l === e) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return ((t[1] = l), !0);
        t[0] = l;
      } else if (
        (l.tag !== 22 || l.memoizedState === null) &&
        V(t, e, l.child, a)
      )
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function st(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(d(559));
    }
  }
  var Qt = null,
    Bt = null;
  function te(t, e, l) {
    return t === l ? !0 : t === e ? ((Qt = t), !0) : !1;
  }
  function Kt(t, e, l) {
    return t === l
      ? ((Bt = t), !1)
      : t === e
        ? (Bt !== null && (Qt = t), !0)
        : !1;
  }
  function ee(t) {
    if (t === null) return null;
    do t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function Ut(t, e, l) {
    for (var a = 0, n = t; n; n = l(n)) a++;
    n = 0;
    for (var u = e; u; u = l(u)) n++;
    for (; 0 < a - n;) ((t = l(t)), a--);
    for (; 0 < n - a;) ((e = l(e)), n--);
    for (; a--;) {
      if (t === e || (e !== null && t === e.alternate)) return t;
      ((t = l(t)), (e = l(e)));
    }
    return null;
  }
  var et = Object.assign,
    ot = Symbol.for("react.element"),
    le = Symbol.for("react.transitional.element"),
    Nt = Symbol.for("react.portal"),
    qt = Symbol.for("react.fragment"),
    Mt = Symbol.for("react.strict_mode"),
    St = Symbol.for("react.profiler"),
    M = Symbol.for("react.consumer"),
    rt = Symbol.for("react.context"),
    O = Symbol.for("react.forward_ref"),
    J = Symbol.for("react.suspense"),
    k = Symbol.for("react.suspense_list"),
    bt = Symbol.for("react.memo"),
    dt = Symbol.for("react.lazy"),
    F = Symbol.for("react.activity"),
    At = Symbol.for("react.legacy_hidden"),
    pe = Symbol.for("react.memo_cache_sentinel"),
    h = Symbol.for("react.view_transition"),
    A = Symbol.for("react.recoverable"),
    G = Symbol.iterator;
  function X(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (G && t[G]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var mt = Symbol.for("react.client.reference");
  function Y(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === mt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case qt:
        return "Fragment";
      case St:
        return "Profiler";
      case Mt:
        return "StrictMode";
      case J:
        return "Suspense";
      case k:
        return "SuspenseList";
      case F:
        return "Activity";
      case h:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case Nt:
          return "Portal";
        case rt:
          return t.displayName || "Context";
        case M:
          return (t._context.displayName || "Context") + ".Consumer";
        case O:
          var e = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = e.displayName || e.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case bt:
          return (
            (e = t.displayName || null),
            e !== null ? e : Y(t.type) || "Memo"
          );
        case dt:
          ((e = t._payload), (t = t._init));
          try {
            return Y(t(e));
          } catch {}
      }
    return null;
  }
  var nt = Array.isArray,
    B = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    P = z.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    ae = { pending: !1, data: null, method: null, action: null },
    Ca = [],
    dl = -1;
  function se(t) {
    return { current: t };
  }
  function Vt(t) {
    0 > dl || ((t.current = Ca[dl]), (Ca[dl] = null), dl--);
  }
  function jt(t, e) {
    (dl++, (Ca[dl] = t.current), (t.current = e));
  }
  var N = se(null),
    _ = se(null),
    q = se(null),
    I = se(null);
  function wt(t, e) {
    switch ((jt(q, e), jt(_, t), jt(N, null), e.nodeType)) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Sm(t) : 0;
        break;
      default:
        if (((t = e.tagName), (e = e.namespaceURI)))
          ((e = Sm(e)), (t = bm(e, t)));
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    (Vt(N), jt(N, t));
  }
  function fe() {
    (Vt(N), Vt(_), Vt(q));
  }
  function Ji(t) {
    var e = t.memoizedState;
    (e !== null && ((vn._currentValue = e.memoizedState), jt(I, t)),
      (e = N.current));
    var l = bm(e, t.type);
    e !== l && (jt(_, t), jt(N, l));
  }
  function vu(t) {
    (_.current === t && (Vt(N), Vt(_)),
      I.current === t && (Vt(I), (vn._currentValue = ae)));
  }
  var ki, Bf;
  function Ol(t) {
    if (ki === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        ((ki = (e && e[1]) || ""),
          (Bf =
            -1 <
            l.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < l.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      ki +
      t +
      Bf
    );
  }
  var Fi = !1;
  function $i(t, e) {
    if (!t || Fi) return "";
    Fi = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function () {
          try {
            if (e) {
              var E = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(E.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(E, []);
                } catch (D) {
                  var v = D;
                }
                Reflect.construct(t, [], E);
              } else {
                try {
                  E.call();
                } catch (D) {
                  v = D;
                }
                E = !1;
                try {
                  var S = Object.getOwnPropertyDescriptor(t.prototype, "props");
                  (Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function () {
                      throw Error();
                    },
                  }),
                    (E = !0),
                    new t());
                } finally {
                  E &&
                    (S !== void 0
                      ? Object.defineProperty(t.prototype, "props", S)
                      : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (D) {
                v = D;
              }
              (E = t()) &&
                typeof E.catch == "function" &&
                E.catch(function () {});
            }
          } catch (D) {
            if (D && v && typeof D.stack == "string") return [D.stack, v.stack];
          }
          return [null, null];
        },
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name",
      );
      n &&
        n.configurable &&
        Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var u = a.DetermineComponentFrameRoot(),
        i = u[0],
        c = u[1];
      if (i && c) {
        var r = i.split(`
`),
          y = c.split(`
`);
        for (
          n = a = 0;
          a < r.length && !r[a].includes("DetermineComponentFrameRoot");
        )
          a++;
        for (; n < y.length && !y[n].includes("DetermineComponentFrameRoot");)
          n++;
        if (a === r.length || n === y.length)
          for (
            a = r.length - 1, n = y.length - 1;
            1 <= a && 0 <= n && r[a] !== y[n];
          )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (r[a] !== y[n]) {
            if (a !== 1 || n !== 1)
              do
                if ((a--, n--, 0 > n || r[a] !== y[n])) {
                  var x =
                    `
` + r[a].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      x.includes("<anonymous>") &&
                      (x = x.replace("<anonymous>", t.displayName)),
                    x
                  );
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      ((Fi = !1), (Error.prepareStackTrace = l));
    }
    return (l = t ? t.displayName || t.name : "") ? Ol(l) : "";
  }
  function qh(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Ol(t.type);
      case 16:
        return Ol("Lazy");
      case 13:
        return t.child !== e && e !== null
          ? Ol("Suspense Fallback")
          : Ol("Suspense");
      case 19:
        return Ol("SuspenseList");
      case 0:
      case 15:
        return $i(t.type, !1);
      case 11:
        return $i(t.type.render, !1);
      case 1:
        return $i(t.type, !0);
      case 31:
        return Ol("Activity");
      case 30:
        return Ol("ViewTransition");
      default:
        return "";
    }
  }
  function Yf(t) {
    try {
      var e = "",
        l = null;
      do ((e += qh(t, l)), (l = t), (t = t.return));
      while (t);
      return e;
    } catch (a) {
      return (
        `
Error generating stack: ` +
        a.message +
        `
` +
        a.stack
      );
    }
  }
  var Pi = Object.prototype.hasOwnProperty,
    Ii = s.unstable_scheduleCallback,
    Wi = s.unstable_cancelCallback,
    Lh = s.unstable_shouldYield,
    Bh = s.unstable_requestPaint,
    je = s.unstable_now,
    Yh = s.unstable_getCurrentPriorityLevel,
    Qf = s.unstable_ImmediatePriority,
    Gf = s.unstable_UserBlockingPriority,
    gu = s.unstable_NormalPriority,
    Qh = s.unstable_LowPriority,
    Xf = s.unstable_IdlePriority,
    Gh = s.log,
    Xh = s.unstable_setDisableYieldValue,
    pn = null,
    Oe = null;
  function Ml(t) {
    if (
      (typeof Gh == "function" && Xh(t),
      Oe && typeof Oe.setStrictMode == "function")
    )
      try {
        Oe.setStrictMode(pn, t);
      } catch {}
  }
  var Me = Math.clz32 ? Math.clz32 : Kh,
    Vh = Math.log,
    Zh = Math.LN2;
  function Kh(t) {
    return ((t >>>= 0), t === 0 ? 32 : (31 - ((Vh(t) / Zh) | 0)) | 0);
  }
  var yu = 256,
    pu = 262144,
    Su = 4194304;
  function na(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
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
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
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
        return t;
    }
  }
  function bu(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0,
      u = t.suspendedLanes,
      i = t.pingedLanes;
    t = t.warmLanes;
    var c = a & 134217727;
    return (
      c !== 0
        ? ((a = c & ~u),
          a !== 0
            ? (n = na(a))
            : ((i &= c),
              i !== 0
                ? (n = na(i))
                : l || ((l = c & ~t), l !== 0 && (n = na(l)))))
        : ((c = a & ~u),
          c !== 0
            ? (n = na(c))
            : i !== 0
              ? (n = na(i))
              : l || ((l = a & ~t), l !== 0 && (n = na(l)))),
      n === 0
        ? 0
        : e !== 0 &&
            e !== n &&
            (e & u) === 0 &&
            ((u = n & -n),
            (l = e & -e),
            u >= l || (u === 32 && (l & 4194048) !== 0))
          ? e
          : n
    );
  }
  function Sn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Vf(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l;) {
        var a = 31 - Me(l),
          n = 1 << a;
        ((e |= t[a]), (l &= ~n));
      }
    return e;
  }
  function Jh(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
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
        return e + 5e3;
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
  function Zf() {
    var t = Su;
    return ((Su <<= 1), (Su & 62914560) === 0 && (Su = 4194304), t);
  }
  function tc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function bn(t, e) {
    ((t.pendingLanes |= e),
      e !== 268435456 &&
        ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
  }
  function kh(t, e, l, a, n, u) {
    var i = t.pendingLanes;
    ((t.pendingLanes = l),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= l),
      (t.entangledLanes &= l),
      (t.errorRecoveryDisabledLanes &= l),
      (t.shellSuspendCounter = 0));
    var c = t.entanglements,
      r = t.expirationTimes,
      y = t.hiddenUpdates;
    for (l = i & ~l; 0 < l;) {
      var x = 31 - Me(l),
        E = 1 << x;
      ((c[x] = 0), (r[x] = -1));
      var v = y[x];
      if (v !== null)
        for (y[x] = null, x = 0; x < v.length; x++) {
          var S = v[x];
          S !== null && (S.lane &= -536870913);
        }
      l &= ~E;
    }
    (a !== 0 && Kf(t, a, 0),
      u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(i & ~e)));
  }
  function Kf(t, e, l) {
    ((t.pendingLanes |= e), (t.suspendedLanes &= ~e));
    var a = 31 - Me(e);
    ((t.entangledLanes |= e),
      (t.entanglements[a] = t.entanglements[a] | 1073741824 | (l & 261930)));
  }
  function Jf(t, e) {
    var l = (t.entangledLanes |= e);
    for (t = t.entanglements; l;) {
      var a = 31 - Me(l),
        n = 1 << a;
      ((n & e) | (t[a] & e) && (t[a] |= e), (l &= ~n));
    }
  }
  function kf(t, e) {
    var l = e & -e;
    return (
      (l = (l & 42) !== 0 ? 1 : ec(l)),
      (l & (t.suspendedLanes | e)) !== 0 ? 0 : l
    );
  }
  function ec(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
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
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function lc(t) {
    return (
      (t &= -t),
      2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function Ff() {
    var t = P.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : ah(t.type));
  }
  function $f(t, e) {
    var l = P.p;
    try {
      return ((P.p = t), e());
    } finally {
      P.p = l;
    }
  }
  var ml = Math.random().toString(36).slice(2),
    oe = "__reactFiber$" + ml,
    Ee = "__reactProps$" + ml,
    _a = "__reactContainer$" + ml,
    Pf = "__reactEvents$" + ml,
    Fh = "__reactListeners$" + ml,
    $h = "__reactHandles$" + ml,
    If = "__reactResources$" + ml,
    xn = "__reactMarker$" + ml,
    xu = "__reactLoad$" + ml;
  function Tu(t) {
    (delete t[oe], delete t[Ee], delete t[Fh], delete t[$h]);
  }
  function ua(t) {
    var e;
    if ((e = t[oe])) return e;
    for (var l = t.parentNode; l;) {
      if ((e = l[_a] || l[oe])) {
        if (
          ((l = e.alternate),
          e.child !== null || (l !== null && l.child !== null))
        )
          for (t = qm(t); t !== null;) {
            if ((l = t[oe])) return l;
            t = qm(t);
          }
        return e;
      }
      ((t = l), (l = t.parentNode));
    }
    return null;
  }
  function ja(t) {
    if ((t = t[oe] || t[_a])) {
      var e = t.tag;
      if (
        e === 5 ||
        e === 6 ||
        e === 13 ||
        e === 31 ||
        e === 26 ||
        e === 27 ||
        e === 3
      )
        return t;
    }
    return null;
  }
  function Tn(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(d(33));
  }
  function Oa(t) {
    var e = t[If];
    return (
      e ||
        (e = t[If] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      e
    );
  }
  function ne(t) {
    t[xn] = !0;
  }
  function Wf(t) {
    t[xu] = void 0;
  }
  var to = new Set(),
    eo = {};
  function ia(t, e) {
    (Ma(t, e), Ma(t + "Capture", e));
  }
  function Ma(t, e) {
    for (eo[t] = e, t = 0; t < e.length; t++) to.add(e[t]);
  }
  var Ph = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    lo = {},
    ao = {};
  function Ih(t) {
    return Pi.call(ao, t)
      ? !0
      : Pi.call(lo, t)
        ? !1
        : Ph.test(t)
          ? (ao[t] = !0)
          : ((lo[t] = !0), !1);
  }
  var xt = !1;
  function no() {
    var t = xt;
    return ((xt = !1), t);
  }
  function Eu(t, e, l) {
    if (Ih(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var a = e.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, l);
      }
  }
  function Nu(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, l);
    }
  }
  function hl(t, e, l, a) {
    if (a === null) t.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, a);
    }
  }
  function De(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function uo(t) {
    var e = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (e === "checkbox" || e === "radio")
    );
  }
  function Wh(t, e, l) {
    var a = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
    if (
      !t.hasOwnProperty(e) &&
      typeof a < "u" &&
      typeof a.get == "function" &&
      typeof a.set == "function"
    ) {
      var n = a.get,
        u = a.set;
      return (
        Object.defineProperty(t, e, {
          configurable: !0,
          get: function () {
            return n.call(this);
          },
          set: function (i) {
            ((l = "" + i), u.call(this, i));
          },
        }),
        Object.defineProperty(t, e, { enumerable: a.enumerable }),
        {
          getValue: function () {
            return l;
          },
          setValue: function (i) {
            l = "" + i;
          },
          stopTracking: function () {
            ((t._valueTracker = null), delete t[e]);
          },
        }
      );
    }
  }
  function ac(t) {
    if (!t._valueTracker) {
      var e = uo(t) ? "checked" : "value";
      t._valueTracker = Wh(t, e, "" + t[e]);
    }
  }
  function io(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(),
      a = "";
    return (
      t && (a = uo(t) ? (t.checked ? "true" : "false") : t.value),
      (t = a),
      t !== l ? (e.setValue(t), !0) : !1
    );
  }
  var tv = /[\n"\\]/g;
  function Ye(t) {
    return t.replace(tv, function (e) {
      return "\\" + e.charCodeAt(0).toString(16) + " ";
    });
  }
  function nc(t, e, l, a, n, u, i, c) {
    ((t.name = ""),
      i != null &&
      typeof i != "function" &&
      typeof i != "symbol" &&
      typeof i != "boolean"
        ? (t.type = i)
        : t.removeAttribute("type"),
      e != null
        ? i === "number"
          ? ((e === 0 && t.value === "") || t.value != e) &&
            (t.value = "" + De(e))
          : t.value !== "" + De(e) && (t.value = "" + De(e))
        : (i !== "submit" && i !== "reset") || t.removeAttribute("value"),
      e != null
        ? i === "number" && t.value == e
          ? uc(t, De(t.value))
          : uc(t, De(e))
        : l != null
          ? uc(t, De(l))
          : a != null && t.removeAttribute("value"),
      n == null && u != null && (t.defaultChecked = !!u),
      n != null &&
        (t.checked = n && typeof n != "function" && typeof n != "symbol"),
      c != null &&
      typeof c != "function" &&
      typeof c != "symbol" &&
      typeof c != "boolean"
        ? (t.name = "" + De(c))
        : t.removeAttribute("name"));
  }
  function co(t, e, l, a, n, u, i, c) {
    if (
      (u != null &&
        typeof u != "function" &&
        typeof u != "symbol" &&
        typeof u != "boolean" &&
        (t.type = u),
      e != null || l != null)
    ) {
      if (!((u !== "submit" && u !== "reset") || e != null)) {
        ac(t);
        return;
      }
      ((l = l != null ? "" + De(l) : ""),
        (e = e != null ? "" + De(e) : l),
        c || e === t.value || (t.value = e),
        (t.defaultValue = e));
    }
    ((a = a ?? n),
      (a = typeof a != "function" && typeof a != "symbol" && !!a),
      (t.checked = c ? t.checked : !!a),
      (t.defaultChecked = !!a),
      i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        typeof i != "boolean" &&
        (t.name = i),
      ac(t));
  }
  function uc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Da(t, e, l, a) {
    if (((t = t.options), e)) {
      e = {};
      for (var n = 0; n < l.length; n++) e["$" + l[n]] = !0;
      for (l = 0; l < t.length; l++)
        ((n = e.hasOwnProperty("$" + t[l].value)),
          t[l].selected !== n && (t[l].selected = n),
          n && a && (t[l].defaultSelected = !0));
    } else {
      for (l = "" + De(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          ((t[n].selected = !0), a && (t[n].defaultSelected = !0));
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function so(t, e, l) {
    if (
      e != null &&
      ((e = "" + De(e)), e !== t.value && (t.value = e), l == null)
    ) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + De(l) : "";
  }
  function fo(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(d(92));
        if (nt(a)) {
          if (1 < a.length) throw Error(d(93));
          a = a[0];
        }
        l = a;
      }
      (l == null && (l = ""), (e = l));
    }
    ((l = De(e)),
      (t.defaultValue = l),
      (a = t.textContent),
      a === l && a !== "" && a !== null && (t.value = a),
      ac(t));
  }
  function Ua(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var ev = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function oo(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === ""
      ? a
        ? t.setProperty(e, "")
        : e === "float"
          ? (t.cssFloat = "")
          : (t[e] = "")
      : a
        ? t.setProperty(e, l)
        : typeof l != "number" || l === 0 || ev.has(e)
          ? e === "float"
            ? (t.cssFloat = l)
            : (t[e] = ("" + l).trim())
          : (t[e] = l + "px");
  }
  function ro(t, e, l) {
    if (e != null && typeof e != "object") throw Error(d(62));
    if (((t = t.style), l != null)) {
      for (var a in l)
        !l.hasOwnProperty(a) ||
          (e != null && e.hasOwnProperty(a)) ||
          (a.indexOf("--") === 0
            ? t.setProperty(a, "")
            : a === "float"
              ? (t.cssFloat = "")
              : (t[a] = ""),
          (xt = !0));
      for (var n in e)
        ((a = e[n]),
          e.hasOwnProperty(n) && l[n] !== a && (oo(t, n, a), (xt = !0)));
    } else for (var u in e) e.hasOwnProperty(u) && oo(t, u, e[u]);
  }
  function ic(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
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
  var lv = new Map([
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
      ["xHeight", "x-height"],
    ]),
    av =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Au(t) {
    return av.test("" + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t;
  }
  function el() {}
  var cc = null;
  function sc(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var Ra = null,
    Ha = null;
  function mo(t) {
    var e = ja(t);
    if (e && (t = e.stateNode)) {
      var l = t[Ee] || null;
      t: switch (((t = e.stateNode), e.type)) {
        case "input":
          if (
            (nc(
              t,
              l.value,
              l.defaultValue,
              l.defaultValue,
              l.checked,
              l.defaultChecked,
              l.type,
              l.name,
            ),
            (e = l.name),
            l.type === "radio" && e != null)
          ) {
            for (l = t; l.parentNode;) l = l.parentNode;
            for (
              l = l.querySelectorAll(
                'input[name="' + Ye("" + e) + '"][type="radio"]',
              ),
                e = 0;
              e < l.length;
              e++
            ) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[Ee] || null;
                if (!n) throw Error(d(90));
                nc(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name,
                );
              }
            }
            for (e = 0; e < l.length; e++)
              ((a = l[e]), a.form === t.form && io(a));
          }
          break t;
        case "textarea":
          so(t, l.value, l.defaultValue);
          break t;
        case "select":
          ((e = l.value), e != null && Da(t, !!l.multiple, e, !1));
      }
    }
  }
  var fc = !1;
  function ho(t, e, l) {
    if (fc) return t(e, l);
    fc = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (
        ((fc = !1),
        (Ra !== null || Ha !== null) &&
          (Ai(), Ra && ((e = Ra), (t = Ha), (Ha = Ra = null), mo(e), t)))
      )
        for (e = 0; e < t.length; e++) mo(t[e]);
    }
  }
  function En(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[Ee] || null;
    if (a === null) return null;
    l = a[e];
    t: switch (e) {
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
        ((a = !a.disabled) ||
          ((t = t.type),
          (a = !(
            t === "button" ||
            t === "input" ||
            t === "select" ||
            t === "textarea"
          ))),
          (t = !a));
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function") throw Error(d(231, e, typeof l));
    return l;
  }
  var vl = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    oc = !1;
  if (vl)
    try {
      var Nn = {};
      (Object.defineProperty(Nn, "passive", {
        get: function () {
          oc = !0;
        },
      }),
        window.addEventListener("test", Nn, Nn),
        window.removeEventListener("test", Nn, Nn));
    } catch {
      oc = !1;
    }
  var Dl = null,
    rc = null,
    zu = null;
  function vo() {
    if (zu) return zu;
    var t,
      e = rc,
      l = e.length,
      a,
      n = "value" in Dl ? Dl.value : Dl.textContent,
      u = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++);
    var i = l - t;
    for (a = 1; a <= i && e[l - a] === n[u - a]; a++);
    return (zu = n.slice(t, 1 < a ? 1 - a : void 0));
  }
  function Cu(t) {
    var e = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
        : (t = e),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function _u() {
    return !0;
  }
  function go() {
    return !1;
  }
  function Se(t) {
    function e(l, a, n, u, i) {
      ((this._reactName = l),
        (this._targetInst = n),
        (this.type = a),
        (this.nativeEvent = u),
        (this.target = i),
        (this.currentTarget = null));
      for (var c in t)
        t.hasOwnProperty(c) && ((l = t[c]), (this[c] = l ? l(u) : u[c]));
      return (
        (this.isDefaultPrevented = (
          u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1
        )
          ? _u
          : go),
        (this.isPropagationStopped = go),
        this
      );
    }
    return (
      et(e.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var l = this.nativeEvent;
          l &&
            (l.preventDefault
              ? l.preventDefault()
              : typeof l.returnValue != "unknown" && (l.returnValue = !1),
            (this.isDefaultPrevented = _u));
        },
        stopPropagation: function () {
          var l = this.nativeEvent;
          l &&
            (l.stopPropagation
              ? l.stopPropagation()
              : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
            (this.isPropagationStopped = _u));
        },
        persist: function () {},
        isPersistent: _u,
      }),
      e
    );
  }
  var Ul = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    ju = Se(Ul),
    An = et({}, Ul, { view: 0, detail: 0 }),
    nv = Se(An),
    dc,
    mc,
    zn,
    Ou = et({}, An, {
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
      getModifierState: vc,
      button: 0,
      buttons: 0,
      relatedTarget: function (t) {
        return t.relatedTarget === void 0
          ? t.fromElement === t.srcElement
            ? t.toElement
            : t.fromElement
          : t.relatedTarget;
      },
      movementX: function (t) {
        return "movementX" in t
          ? t.movementX
          : (t !== zn &&
              (zn && t.type === "mousemove"
                ? ((dc = t.screenX - zn.screenX), (mc = t.screenY - zn.screenY))
                : (mc = dc = 0),
              (zn = t)),
            dc);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : mc;
      },
    }),
    yo = Se(Ou),
    uv = et({}, Ou, { dataTransfer: 0 }),
    iv = Se(uv),
    cv = et({}, An, { relatedTarget: 0 }),
    hc = Se(cv),
    sv = et({}, Ul, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    fv = Se(sv),
    ov = et({}, Ul, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    rv = Se(ov),
    dv = et({}, Ul, { data: 0 }),
    po = Se(dv),
    mv = {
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
    hv = {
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
    vv = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function gv(t) {
    var e = this.nativeEvent;
    return e.getModifierState
      ? e.getModifierState(t)
      : (t = vv[t])
        ? !!e[t]
        : !1;
  }
  function vc() {
    return gv;
  }
  var yv = et({}, An, {
      key: function (t) {
        if (t.key) {
          var e = mv[t.key] || t.key;
          if (e !== "Unidentified") return e;
        }
        return t.type === "keypress"
          ? ((t = Cu(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
            ? hv[t.keyCode] || "Unidentified"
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
      getModifierState: vc,
      charCode: function (t) {
        return t.type === "keypress" ? Cu(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? Cu(t)
          : t.type === "keydown" || t.type === "keyup"
            ? t.keyCode
            : 0;
      },
    }),
    pv = Se(yv),
    Sv = et({}, Ou, {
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
    So = Se(Sv),
    bv = et({}, Ul, { submitter: 0 }),
    xv = Se(bv),
    Tv = et({}, An, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: vc,
    }),
    Ev = Se(Tv),
    Nv = et({}, Ul, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Av = Se(Nv),
    zv = et({}, Ou, {
      deltaX: function (t) {
        return "deltaX" in t
          ? t.deltaX
          : "wheelDeltaX" in t
            ? -t.wheelDeltaX
            : 0;
      },
      deltaY: function (t) {
        return "deltaY" in t
          ? t.deltaY
          : "wheelDeltaY" in t
            ? -t.wheelDeltaY
            : "wheelDelta" in t
              ? -t.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    Cv = Se(zv),
    _v = et({}, Ul, { newState: 0, oldState: 0, source: 0 }),
    jv = Se(_v),
    Ov = [9, 13, 27, 32],
    gc = vl && "CompositionEvent" in window,
    Cn = null;
  vl && "documentMode" in document && (Cn = document.documentMode);
  var Mv = vl && "TextEvent" in window && !Cn,
    bo = vl && (!gc || (Cn && 8 < Cn && 11 >= Cn)),
    xo = " ",
    To = !1;
  function Eo(t, e) {
    switch (t) {
      case "keyup":
        return Ov.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function No(t) {
    return (
      (t = t.detail),
      typeof t == "object" && "data" in t ? t.data : null
    );
  }
  var wa = !1;
  function Dv(t, e) {
    switch (t) {
      case "compositionend":
        return No(e);
      case "keypress":
        return e.which !== 32 ? null : ((To = !0), xo);
      case "textInput":
        return ((t = e.data), t === xo && To ? null : t);
      default:
        return null;
    }
  }
  function Uv(t, e) {
    if (wa)
      return t === "compositionend" || (!gc && Eo(t, e))
        ? ((t = vo()), (zu = rc = Dl = null), (wa = !1), t)
        : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || (e.ctrlKey && e.altKey)) {
          if (e.char && 1 < e.char.length) return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return bo && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var Rv = {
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
  function Ao(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!Rv[t.type] : e === "textarea";
  }
  function zo(t, e, l, a) {
    (Ra ? (Ha ? Ha.push(a) : (Ha = [a])) : (Ra = a),
      (e = Mi(e, "onChange")),
      0 < e.length &&
        ((l = new ju("onChange", "change", null, l, a)),
        t.push({ event: l, listeners: e })));
  }
  var _n = null,
    jn = null;
  function Hv(t) {
    mm(t, 0);
  }
  function Mu(t) {
    var e = Tn(t);
    if (io(e)) return t;
  }
  function Co(t, e) {
    if (t === "change") return e;
  }
  var _o = !1;
  if (vl) {
    var yc;
    if (vl) {
      var pc = "oninput" in document;
      if (!pc) {
        var jo = document.createElement("div");
        (jo.setAttribute("oninput", "return;"),
          (pc = typeof jo.oninput == "function"));
      }
      yc = pc;
    } else yc = !1;
    _o = yc && (!document.documentMode || 9 < document.documentMode);
  }
  function Oo() {
    _n && (_n.detachEvent("onpropertychange", Mo), (jn = _n = null));
  }
  function Mo(t) {
    if (t.propertyName === "value" && Mu(jn)) {
      var e = [];
      (zo(e, jn, t, sc(t)), ho(Hv, e));
    }
  }
  function wv(t, e, l) {
    t === "focusin"
      ? (Oo(), (_n = e), (jn = l), _n.attachEvent("onpropertychange", Mo))
      : t === "focusout" && Oo();
  }
  function qv(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Mu(jn);
  }
  function Lv(t, e) {
    if (t === "click") return Mu(e);
  }
  function Bv(t, e) {
    if (t === "input" || t === "change") return Mu(e);
  }
  function Yv(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
  }
  var Ue = typeof Object.is == "function" ? Object.is : Yv;
  function On(t, e) {
    if (Ue(t, e)) return !0;
    if (
      typeof t != "object" ||
      t === null ||
      typeof e != "object" ||
      e === null
    )
      return !1;
    var l = Object.keys(t),
      a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!Pi.call(e, n) || !Ue(t[n], e[n])) return !1;
    }
    return !0;
  }
  function Sc(t) {
    if (
      ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
    )
      return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Do(t) {
    for (; t && t.firstChild;) t = t.firstChild;
    return t;
  }
  function Uo(t, e) {
    var l = Do(t);
    t = 0;
    for (var a; l;) {
      if (l.nodeType === 3) {
        if (((a = t + l.textContent.length), t <= e && a >= e))
          return { node: l, offset: e - t };
        t = a;
      }
      t: {
        for (; l;) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = Do(l);
    }
  }
  function Ro(t, e) {
    return t && e
      ? t === e
        ? !0
        : t && t.nodeType === 3
          ? !1
          : e && e.nodeType === 3
            ? Ro(t, e.parentNode)
            : "contains" in t
              ? t.contains(e)
              : t.compareDocumentPosition
                ? !!(t.compareDocumentPosition(e) & 16)
                : !1
      : !1;
  }
  function Ho(t) {
    t =
      t != null &&
      t.ownerDocument != null &&
      t.ownerDocument.defaultView != null
        ? t.ownerDocument.defaultView
        : window;
    for (var e = Sc(t.document); e instanceof t.HTMLIFrameElement;) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Sc(t.document);
    }
    return e;
  }
  function bc(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return (
      e &&
      ((e === "input" &&
        (t.type === "text" ||
          t.type === "search" ||
          t.type === "tel" ||
          t.type === "url" ||
          t.type === "password")) ||
        e === "textarea" ||
        t.contentEditable === "true")
    );
  }
  var Qv = vl && "documentMode" in document && 11 >= document.documentMode,
    qa = null,
    xc = null,
    Mn = null,
    Tc = !1;
  function wo(t, e, l) {
    var a =
      l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Tc ||
      qa == null ||
      qa !== Sc(a) ||
      ((a = qa),
      "selectionStart" in a && bc(a)
        ? (a = { start: a.selectionStart, end: a.selectionEnd })
        : ((a = (
            (a.ownerDocument && a.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset,
          })),
      (Mn && On(Mn, a)) ||
        ((Mn = a),
        (a = Mi(xc, "onSelect")),
        0 < a.length &&
          ((e = new ju("onSelect", "select", null, e, l)),
          t.push({ event: e, listeners: a }),
          (e.target = qa))));
  }
  function ca(t, e) {
    var l = {};
    return (
      (l[t.toLowerCase()] = e.toLowerCase()),
      (l["Webkit" + t] = "webkit" + e),
      (l["Moz" + t] = "moz" + e),
      l
    );
  }
  var La = {
      animationend: ca("Animation", "AnimationEnd"),
      animationiteration: ca("Animation", "AnimationIteration"),
      animationstart: ca("Animation", "AnimationStart"),
      transitionrun: ca("Transition", "TransitionRun"),
      transitionstart: ca("Transition", "TransitionStart"),
      transitioncancel: ca("Transition", "TransitionCancel"),
      transitionend: ca("Transition", "TransitionEnd"),
    },
    Ec = {},
    qo = {};
  vl &&
    ((qo = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete La.animationend.animation,
      delete La.animationiteration.animation,
      delete La.animationstart.animation),
    "TransitionEvent" in window || delete La.transitionend.transition);
  function sa(t) {
    if (Ec[t]) return Ec[t];
    if (!La[t]) return t;
    var e = La[t],
      l;
    for (l in e) if (e.hasOwnProperty(l) && l in qo) return (Ec[t] = e[l]);
    return t;
  }
  var Lo = sa("animationend"),
    Bo = sa("animationiteration"),
    Yo = sa("animationstart"),
    Gv = sa("transitionrun"),
    Xv = sa("transitionstart"),
    Vv = sa("transitioncancel"),
    Qo = sa("transitionend"),
    Go = new Map(),
    Nc =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  Nc.push("scrollEnd");
  function Fe(t, e) {
    (Go.set(t, e), ia(e, [t]));
  }
  var Zv = 0;
  function gl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = We.identifierPrefix;
    var l = Zv++;
    return ((t = "_" + t + "t_" + l.toString(32) + "_"), (e.autoName = t));
  }
  function Xo(t) {
    if (t == null || typeof t == "string") return t;
    var e = null,
      l = nn;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = t[l[a]];
        if (n != null) {
          if (n === "none") return "none";
          e = e == null ? n : e + (" " + n);
        }
      }
    return e ?? t.default;
  }
  function yl(t, e) {
    return (
      (t = Xo(t)),
      (e = Xo(e)),
      e == null ? (t === "auto" ? null : t) : e === "auto" ? null : e
    );
  }
  var Du =
      typeof reportError == "function"
        ? reportError
        : function (t) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var e = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof t == "object" &&
                  t !== null &&
                  typeof t.message == "string"
                    ? String(t.message)
                    : String(t),
                error: t,
              });
              if (!window.dispatchEvent(e)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", t);
              return;
            }
            console.error(t);
          },
    Qe = [],
    Ba = 0,
    Ac = 0;
  function Uu() {
    for (var t = Ba, e = (Ac = Ba = 0); e < t;) {
      var l = Qe[e];
      Qe[e++] = null;
      var a = Qe[e];
      Qe[e++] = null;
      var n = Qe[e];
      Qe[e++] = null;
      var u = Qe[e];
      if (((Qe[e++] = null), a !== null && n !== null)) {
        var i = a.pending;
        (i === null ? (n.next = n) : ((n.next = i.next), (i.next = n)),
          (a.pending = n));
      }
      u !== 0 && Vo(l, n, u);
    }
  }
  function Ru(t, e, l, a) {
    ((Qe[Ba++] = t),
      (Qe[Ba++] = e),
      (Qe[Ba++] = l),
      (Qe[Ba++] = a),
      (Ac |= a),
      (t.lanes |= a),
      (t = t.alternate),
      t !== null && (t.lanes |= a));
  }
  function zc(t, e, l, a) {
    return (Ru(t, e, l, a), Hu(t));
  }
  function fa(t, e) {
    return (Ru(t, null, null, e), Hu(t));
  }
  function Vo(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null;)
      ((u.childLanes |= l),
        (a = u.alternate),
        a !== null && (a.childLanes |= l),
        u.tag === 22 &&
          ((t = u.stateNode), t === null || t._visibility & 1 || (n = !0)),
        (t = u),
        (u = u.return));
    return t.tag === 3
      ? ((u = t.stateNode),
        n &&
          e !== null &&
          ((n = 31 - Me(l)),
          (t = u.hiddenUpdates),
          (a = t[n]),
          a === null ? (t[n] = [e]) : a.push(e),
          (e.lane = l | 536870912)),
        u)
      : null;
  }
  function Hu(t) {
    if (50 < Wn) throw ((Wn = 0), (Ni = null), Error(d(185)));
    for (var e = t.return; e !== null;) ((t = e), (e = t.return));
    return t.tag === 3 ? t.stateNode : null;
  }
  var Ya = {};
  function Kv(t, e, l, a) {
    ((this.tag = t),
      (this.key = l),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = e),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = a),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function Ne(t, e, l, a) {
    return new Kv(t, e, l, a);
  }
  function Cc(t) {
    return ((t = t.prototype), !(!t || !t.isReactComponent));
  }
  function pl(t, e) {
    var l = t.alternate;
    return (
      l === null
        ? ((l = Ne(t.tag, e, t.key, t.mode)),
          (l.elementType = t.elementType),
          (l.type = t.type),
          (l.stateNode = t.stateNode),
          (l.alternate = t),
          (t.alternate = l))
        : ((l.pendingProps = e),
          (l.type = t.type),
          (l.flags = 0),
          (l.subtreeFlags = 0),
          (l.deletions = null)),
      (l.flags = t.flags & 1206910976),
      (l.childLanes = t.childLanes),
      (l.lanes = t.lanes),
      (l.child = t.child),
      (l.memoizedProps = t.memoizedProps),
      (l.memoizedState = t.memoizedState),
      (l.updateQueue = t.updateQueue),
      (e = t.dependencies),
      (l.dependencies =
        e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
      (l.sibling = t.sibling),
      (l.index = t.index),
      (l.ref = t.ref),
      (l.refCleanup = t.refCleanup),
      l
    );
  }
  function Zo(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return (
      l === null
        ? ((t.childLanes = 0),
          (t.lanes = e),
          (t.child = null),
          (t.subtreeFlags = 0),
          (t.memoizedProps = null),
          (t.memoizedState = null),
          (t.updateQueue = null),
          (t.dependencies = null),
          (t.stateNode = null))
        : ((t.childLanes = l.childLanes),
          (t.lanes = l.lanes),
          (t.child = l.child),
          (t.subtreeFlags = 0),
          (t.deletions = null),
          (t.memoizedProps = l.memoizedProps),
          (t.memoizedState = l.memoizedState),
          (t.updateQueue = l.updateQueue),
          (t.type = l.type),
          (e = l.dependencies),
          (t.dependencies =
            e === null
              ? null
              : { lanes: e.lanes, firstContext: e.firstContext })),
      t
    );
  }
  function wu(t, e, l, a, n, u) {
    var i = 0;
    if (((a = t), typeof a == "function")) Cc(a) && (i = 1);
    else if (typeof a == "string")
      i = bg(t, l, N.current)
        ? 26
        : t === "html" || t === "head" || t === "body"
          ? 27
          : 5;
    else
      t: switch (a) {
        case F:
          return ((t = Ne(31, l, e, n)), (t.elementType = F), (t.lanes = u), t);
        case qt:
          return oa(l.children, n, u, e);
        case Mt:
          ((i = 8), (n |= 24));
          break;
        case St:
          return (
            (t = Ne(12, l, e, n | 2)),
            (t.elementType = St),
            (t.lanes = u),
            t
          );
        case J:
          return ((t = Ne(13, l, e, n)), (t.elementType = J), (t.lanes = u), t);
        case k:
          return ((t = Ne(19, l, e, n)), (t.elementType = k), (t.lanes = u), t);
        case At:
        case h:
          return (
            (t = n | 32),
            (t = Ne(30, l, e, t)),
            (t.elementType = h),
            (t.lanes = u),
            (t.stateNode = {
              autoName: null,
              paired: null,
              clones: null,
              ref: null,
            }),
            t
          );
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case rt:
                i = 10;
                break t;
              case M:
                i = 9;
                break t;
              case O:
                i = 11;
                break t;
              case bt:
                i = 14;
                break t;
              case dt:
                ((i = 16), (a = null));
                break t;
            }
          ((i = 29),
            (l = Error(d(130, t === null ? "null" : typeof t, ""))),
            (a = null));
      }
    return (
      (e = Ne(i, l, e, n)),
      (e.elementType = t),
      (e.type = a),
      (e.lanes = u),
      e
    );
  }
  function oa(t, e, l, a) {
    return ((t = Ne(7, t, a, e)), (t.lanes = l), t);
  }
  function _c(t, e, l) {
    return ((t = Ne(6, t, null, e)), (t.lanes = l), t);
  }
  function Ko(t) {
    var e = Ne(18, null, null, 0);
    return ((e.stateNode = t), e);
  }
  function jc(t, e, l) {
    return (
      (e = Ne(4, t.children !== null ? t.children : [], t.key, e)),
      (e.lanes = l),
      (e.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      e
    );
  }
  var Jo = new WeakMap();
  function Ge(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = Jo.get(t);
      return l !== void 0
        ? l
        : ((e = { value: t, source: e, stack: Yf(e) }), Jo.set(t, e), e);
    }
    return { value: t, source: e, stack: Yf(e) };
  }
  var Qa = [],
    Ga = 0,
    qu = null,
    Dn = 0,
    Xe = [],
    Ve = 0,
    Rl = null,
    ll = 1,
    al = "";
  function Sl(t, e) {
    ((Qa[Ga++] = Dn), (Qa[Ga++] = qu), (qu = t), (Dn = e));
  }
  function ko(t, e, l) {
    ((Xe[Ve++] = ll), (Xe[Ve++] = al), (Xe[Ve++] = Rl), (Rl = t));
    var a = ll;
    t = al;
    var n = 32 - Me(a) - 1;
    ((a &= ~(1 << n)), (l += 1));
    var u = 32 - Me(e) + n;
    if (30 < u) {
      var i = n - (n % 5);
      ((u = (a & ((1 << i) - 1)).toString(32)),
        (a >>= i),
        (n -= i),
        (ll = (1 << (32 - Me(e) + n)) | (l << n) | a),
        (al = u + t));
    } else ((ll = (1 << u) | (l << n) | a), (al = t));
  }
  function Lu(t) {
    t.return !== null && (Sl(t, 1), ko(t, 1, 0));
  }
  function Oc(t) {
    for (; t === qu;)
      ((qu = Qa[--Ga]), (Qa[Ga] = null), (Dn = Qa[--Ga]), (Qa[Ga] = null));
    for (; t === Rl;)
      ((Rl = Xe[--Ve]),
        (Xe[Ve] = null),
        (al = Xe[--Ve]),
        (Xe[Ve] = null),
        (ll = Xe[--Ve]),
        (Xe[Ve] = null));
  }
  function Fo(t, e) {
    ((Xe[Ve++] = ll),
      (Xe[Ve++] = al),
      (Xe[Ve++] = Rl),
      (ll = e.id),
      (al = e.overflow),
      (Rl = t));
  }
  var ue = null,
    Rt = null,
    ft = !1,
    Hl = null,
    Ze = !1,
    Mc = Error(d(519));
  function wl(t) {
    var e = Error(
      d(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (Un(Ge(e, t)), Mc);
  }
  function $o(t) {
    var e = t.stateNode,
      l = t.type,
      a = t.memoizedProps;
    switch (((e[oe] = t), (e[Ee] = a), l)) {
      case "dialog":
        (vt("cancel", e), vt("close", e));
        break;
      case "iframe":
      case "object":
      case "embed":
        vt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < eu.length; l++) vt(eu[l], e);
        break;
      case "source":
        vt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        (vt("error", e), vt("load", e));
        break;
      case "details":
        vt("toggle", e);
        break;
      case "input":
        (vt("invalid", e),
          co(
            e,
            a.value,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name,
            !0,
          ));
        break;
      case "select":
        vt("invalid", e);
        break;
      case "textarea":
        (vt("invalid", e), fo(e, a.value, a.defaultValue, a.children));
    }
    ((l = a.children),
      (typeof l != "string" && typeof l != "number" && typeof l != "bigint") ||
      e.textContent === "" + l ||
      a.suppressHydrationWarning === !0 ||
      ym(e.textContent, l)
        ? (a.popover != null && (vt("beforetoggle", e), vt("toggle", e)),
          a.onScroll != null && vt("scroll", e),
          a.onScrollEnd != null && vt("scrollend", e),
          a.onClick != null && (e.onclick = el),
          (e = !0))
        : (e = !1),
      e || wl(t, !0));
  }
  function Bu(t) {
    for (ue = t.return; ue;)
      switch (ue.tag) {
        case 5:
        case 31:
        case 13:
          Ze = !1;
          return;
        case 27:
        case 3:
          Ze = !0;
          return;
        default:
          ue = ue.return;
      }
  }
  function Xa(t) {
    if (t !== ue) return !1;
    if (!ft) return (Bu(t), (ft = !0), !1);
    var e = t.tag,
      l;
    if (
      ((l = e !== 3 && e !== 27) &&
        ((l = e === 5) &&
          ((l = t.type),
          (l =
            !(l !== "form" && l !== "button") || sf(t.type, t.memoizedProps))),
        (l = !l)),
      l && Rt && wl(t),
      Bu(t),
      e === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(d(317));
      Rt = wm(t);
    } else if (e === 31) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(d(317));
      Rt = wm(t);
    } else
      e === 27
        ? ((e = Rt), Il(t.type) ? ((t = yf), (yf = null), (Rt = t)) : (Rt = e))
        : (Rt = ue ? Je(t.stateNode.nextSibling) : null);
    return !0;
  }
  function ra() {
    ((Rt = ue = null), (ft = !1));
  }
  function Dc() {
    var t = Hl;
    return (
      t !== null &&
        (Ce === null ? (Ce = t) : Ce.push.apply(Ce, t), (Hl = null)),
      t
    );
  }
  function Un(t) {
    Hl === null ? (Hl = [t]) : Hl.push(t);
  }
  var Uc = se(null),
    da = null,
    bl = null;
  function ql(t, e, l) {
    (jt(Uc, e._currentValue), (e._currentValue = l));
  }
  function xl(t) {
    ((t._currentValue = Uc.current), Vt(Uc));
  }
  function Yu(t, e, l) {
    for (; t !== null;) {
      var a = t.alternate;
      if (
        ((t.childLanes & e) !== e
          ? ((t.childLanes |= e), a !== null && (a.childLanes |= e))
          : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e),
        t === l)
      )
        break;
      t = t.return;
    }
  }
  function Rc(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null;) {
      var u = n.dependencies;
      if (u !== null) {
        var i = n.child;
        u = u.firstContext;
        t: for (; u !== null;) {
          var c = u;
          u = n;
          for (var r = 0; r < e.length; r++)
            if (c.context === e[r]) {
              ((u.lanes |= l),
                (c = u.alternate),
                c !== null && (c.lanes |= l),
                Yu(u.return, l, t),
                a || (i = null));
              break t;
            }
          u = c.next;
        }
      } else if (n.tag === 18) {
        if (((i = n.return), i === null)) throw Error(d(341));
        ((i.lanes |= l),
          (u = i.alternate),
          u !== null && (u.lanes |= l),
          Yu(i, l, t),
          (i = null));
      } else
        n.tag === 13 &&
        n.memoizedState !== null &&
        n.memoizedState.dehydrated === null
          ? ((n.lanes |= l),
            (i = n.alternate),
            i !== null && (i.lanes |= l),
            Yu(n.return, l, t),
            (i = n.child),
            (i = i !== null ? i.sibling : null))
          : (i = n.child);
      if (i !== null) i.return = n;
      else
        for (i = n; i !== null;) {
          if (i === t) {
            i = null;
            break;
          }
          if (((n = i.sibling), n !== null)) {
            ((n.return = i.return), (i = n));
            break;
          }
          i = i.return;
        }
      n = i;
    }
  }
  function ma(t, e, l, a) {
    t = null;
    for (var n = e, u = !1; n !== null;) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var i = n.alternate;
        if (i === null) throw Error(d(387));
        if (((i = i.memoizedProps), i !== null)) {
          var c = n.type;
          Ue(n.pendingProps.value, i.value) ||
            (t !== null ? t.push(c) : (t = [c]));
        }
      } else if (n === I.current) {
        if (((i = n.alternate), i === null)) throw Error(d(387));
        i.memoizedState.memoizedState !== n.memoizedState.memoizedState &&
          (t !== null ? t.push(vn) : (t = [vn]));
      }
      n = n.return;
    }
    return (t !== null && Rc(e, t, l, a), (e.flags |= 262144), t !== null);
  }
  function Qu(t) {
    for (t = t.firstContext; t !== null;) {
      if (!Ue(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next;
    }
    return !1;
  }
  function ha(t) {
    ((da = t),
      (bl = null),
      (t = t.dependencies),
      t !== null && (t.firstContext = null));
  }
  function re(t) {
    return Po(da, t);
  }
  function Gu(t, e) {
    return (da === null && ha(t), Po(t, e));
  }
  function Po(t, e) {
    var l = e._currentValue;
    if (((e = { context: e, memoizedValue: l, next: null }), bl === null)) {
      if (t === null) throw Error(d(308));
      ((bl = e),
        (t.dependencies = { lanes: 0, firstContext: e }),
        (t.flags |= 524288));
    } else bl = bl.next = e;
    return l;
  }
  var Jv =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var t = [],
              e = (this.signal = {
                aborted: !1,
                addEventListener: function (l, a) {
                  t.push(a);
                },
              });
            this.abort = function () {
              ((e.aborted = !0),
                t.forEach(function (l) {
                  return l();
                }));
            };
          },
    kv = s.unstable_scheduleCallback,
    Fv = s.unstable_NormalPriority,
    Jt = {
      $$typeof: rt,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function Hc() {
    return { controller: new Jv(), data: new Map(), refCount: 0 };
  }
  function Rn(t) {
    (t.refCount--,
      t.refCount === 0 &&
        kv(Fv, function () {
          t.controller.abort();
        }));
  }
  function Io(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (
        l === null && (l = t.transitionTypes = []), t = 0;
        t < e.length;
        t++
      ) {
        var a = e[t];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var Hn = null;
  function $v(t) {
    var e = t.transitionTypes;
    return ((t.transitionTypes = null), e);
  }
  var wn = null,
    wc = 0,
    va = 0,
    Va = null;
  function Pv(t, e) {
    if (wn === null) {
      var l = (wn = []);
      ((wc = 0),
        (va = Is()),
        (Va = {
          status: "pending",
          value: void 0,
          then: function (a) {
            l.push(a);
          },
        }));
    }
    return (wc++, e.then(Wo, Wo), e);
  }
  function Wo() {
    if (--wc === 0 && ((Hn = null), wn !== null)) {
      Va !== null && (Va.status = "fulfilled");
      var t = wn;
      ((wn = null), (va = 0), (Va = null));
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function Iv(t, e) {
    var l = [],
      a = {
        status: "pending",
        value: null,
        reason: null,
        then: function (n) {
          l.push(n);
        },
      };
    return (
      t.then(
        function () {
          ((a.status = "fulfilled"), (a.value = e));
          for (var n = 0; n < l.length; n++) (0, l[n])(e);
        },
        function (n) {
          for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
            (0, l[n])(void 0);
        },
      ),
      a
    );
  }
  var tr = B.S;
  B.S = function (t, e) {
    if (
      ((Kd = je()),
      typeof e == "object" &&
        e !== null &&
        typeof e.then == "function" &&
        Pv(t, e),
      Hn !== null)
    )
      for (var l = fn; l !== null;) (Io(l, Hn), (l = l.next));
    if (((l = t.types), l !== null)) {
      for (var a = fn; a !== null;) (Io(a, l), (a = a.next));
      if (va !== 0) {
        ((a = Hn), a === null && (a = Hn = []));
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    tr !== null && tr(t, e);
  };
  var ga = se(null);
  function qc() {
    var t = ga.current;
    return t !== null ? t : Dt.pooledCache;
  }
  function Xu(t, e) {
    e === null ? jt(ga, ga.current) : jt(ga, e.pool);
  }
  function er() {
    var t = qc();
    return t === null ? null : { parent: Jt._currentValue, pool: t };
  }
  var Za = Error(d(460)),
    Lc = Error(d(474)),
    Vu = Error(d(542)),
    Zu = { then: function () {} };
  function lr(t) {
    return ((t = t.status), t === "fulfilled" || t === "rejected");
  }
  function ar(t, e, l) {
    switch (
      ((l = t[l]),
      l === void 0 ? t.push(e) : l !== e && (e.then(el, el), (e = l)),
      e.status)
    ) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw (
          (t = e.reason),
          ur(t),
          t === void 0 && !("reason" in e) ? Error(d(600)) : t
        );
      default:
        if (typeof e.status == "string") e.then(el, el);
        else {
          if (((t = Dt), t !== null && 100 < t.shellSuspendCounter))
            throw Error(d(482));
          ((t = e),
            (t.status = "pending"),
            t.then(
              function (a) {
                if (e.status === "pending") {
                  var n = e;
                  ((n.status = "fulfilled"), (n.value = a));
                }
              },
              function (a) {
                if (e.status === "pending") {
                  var n = e;
                  ((n.status = "rejected"), (n.reason = a));
                }
              },
            ));
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw ((t = e.reason), ur(t), t);
        }
        throw ((pa = e), Za);
    }
  }
  function ya(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function"
        ? ((pa = l), Za)
        : l;
    }
  }
  var pa = null;
  function nr() {
    if (pa === null) throw Error(d(459));
    var t = pa;
    return ((pa = null), t);
  }
  function ur(t) {
    if (t === Za || t === Vu) throw Error(d(483));
  }
  var Ka = null,
    qn = 0;
  function Ku(t) {
    var e = qn;
    return ((qn += 1), Ka === null && (Ka = []), ar(Ka, t, e));
  }
  function Ll(t, e) {
    ((e = e.props.ref), (t.ref = e !== void 0 ? e : null));
  }
  function Ju(t, e) {
    throw e.$$typeof === ot
      ? Error(d(525))
      : ((t = Object.prototype.toString.call(e)),
        Error(
          d(
            31,
            t === "[object Object]"
              ? "object with keys {" + Object.keys(e).join(", ") + "}"
              : t,
          ),
        ));
  }
  function ir(t) {
    function e(g, m) {
      if (t) {
        var p = g.deletions;
        p === null ? ((g.deletions = [m]), (g.flags |= 16)) : p.push(m);
      }
    }
    function l(g, m) {
      if (!t) return null;
      for (; m !== null;) (e(g, m), (m = m.sibling));
      return null;
    }
    function a(g) {
      for (var m = new Map(); g !== null;)
        (g.key === null ? m.set(g.index, g) : m.set(g.key, g), (g = g.sibling));
      return m;
    }
    function n(g, m) {
      return ((g = pl(g, m)), (g.index = 0), (g.sibling = null), g);
    }
    function u(g, m, p) {
      return (
        (g.index = p),
        t
          ? ((p = g.alternate),
            p !== null
              ? ((p = p.index), p < m ? ((g.flags |= 2), m) : p)
              : ((g.flags |= 134217730), m))
          : ((g.flags |= 1048576), m)
      );
    }
    function i(g) {
      return (t && g.alternate === null && (g.flags |= 134217730), g);
    }
    function c(g, m, p, T) {
      return m === null || m.tag !== 6
        ? ((m = _c(p, g.mode, T)), (m.return = g), m)
        : ((m = n(m, p)), (m.return = g), m);
    }
    function r(g, m, p, T) {
      var L = p.type;
      return L === qt
        ? ((g = x(g, m, p.props.children, T, p.key)), Ll(g, p), g)
        : m !== null &&
            (m.elementType === L ||
              (typeof L == "object" &&
                L !== null &&
                L.$$typeof === dt &&
                ya(L) === m.type))
          ? ((m = n(m, p.props)), Ll(m, p), (m.return = g), m)
          : ((m = wu(p.type, p.key, p.props, null, g.mode, T)),
            Ll(m, p),
            (m.return = g),
            m);
    }
    function y(g, m, p, T) {
      return m === null ||
        m.tag !== 4 ||
        m.stateNode.containerInfo !== p.containerInfo ||
        m.stateNode.implementation !== p.implementation
        ? ((m = jc(p, g.mode, T)), (m.return = g), m)
        : ((m = n(m, p.children || [])), (m.return = g), m);
    }
    function x(g, m, p, T, L) {
      return m === null || m.tag !== 7
        ? ((m = oa(p, g.mode, T, L)), (m.return = g), m)
        : ((m = n(m, p)), (m.return = g), m);
    }
    function E(g, m, p) {
      if (
        (typeof m == "string" && m !== "") ||
        typeof m == "number" ||
        typeof m == "bigint"
      )
        return ((m = _c("" + m, g.mode, p)), (m.return = g), m);
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case le:
            return (
              (p = wu(m.type, m.key, m.props, null, g.mode, p)),
              Ll(p, m),
              (p.return = g),
              p
            );
          case Nt:
            return ((m = jc(m, g.mode, p)), (m.return = g), m);
          case dt:
            return ((m = ya(m)), E(g, m, p));
        }
        if (nt(m) || X(m))
          return ((m = oa(m, g.mode, p, null)), (m.return = g), m);
        if (typeof m.then == "function") return E(g, Ku(m), p);
        if (m.$$typeof === rt) return E(g, Gu(g, m), p);
        Ju(g, m);
      }
      return null;
    }
    function v(g, m, p, T) {
      var L = m !== null ? m.key : null;
      if (
        (typeof p == "string" && p !== "") ||
        typeof p == "number" ||
        typeof p == "bigint"
      )
        return L !== null ? null : c(g, m, "" + p, T);
      if (typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case le:
            return p.key === L ? r(g, m, p, T) : null;
          case Nt:
            return p.key === L ? y(g, m, p, T) : null;
          case dt:
            return ((p = ya(p)), v(g, m, p, T));
        }
        if (nt(p) || X(p)) return L !== null ? null : x(g, m, p, T, null);
        if (typeof p.then == "function") return v(g, m, Ku(p), T);
        if (p.$$typeof === rt) return v(g, m, Gu(g, p), T);
        Ju(g, p);
      }
      return null;
    }
    function S(g, m, p, T, L) {
      if (
        (typeof T == "string" && T !== "") ||
        typeof T == "number" ||
        typeof T == "bigint"
      )
        return ((g = g.get(p) || null), c(m, g, "" + T, L));
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case le:
            return (
              (g = g.get(T.key === null ? p : T.key) || null),
              r(m, g, T, L)
            );
          case Nt:
            return (
              (g = g.get(T.key === null ? p : T.key) || null),
              y(m, g, T, L)
            );
          case dt:
            return ((T = ya(T)), S(g, m, p, T, L));
        }
        if (nt(T) || X(T)) return ((g = g.get(p) || null), x(m, g, T, L, null));
        if (typeof T.then == "function") return S(g, m, p, Ku(T), L);
        if (T.$$typeof === rt) return S(g, m, p, Gu(m, T), L);
        Ju(m, T);
      }
      return null;
    }
    function D(g, m, p, T) {
      for (
        var L = null, yt = null, K = m, W = (m = 0), $t = null;
        K !== null && W < p.length;
        W++
      ) {
        K.index > W ? (($t = K), (K = null)) : ($t = K.sibling);
        var pt = v(g, K, p[W], T);
        if (pt === null) {
          K === null && (K = $t);
          break;
        }
        (t && K && pt.alternate === null && e(g, K),
          (m = u(pt, m, W)),
          yt === null ? (L = pt) : (yt.sibling = pt),
          (yt = pt),
          (K = $t));
      }
      if (W === p.length) return (l(g, K), ft && Sl(g, W), L);
      if (K === null) {
        for (; W < p.length; W++)
          ((K = E(g, p[W], T)),
            K !== null &&
              ((m = u(K, m, W)),
              yt === null ? (L = K) : (yt.sibling = K),
              (yt = K)));
        return (ft && Sl(g, W), L);
      }
      for (K = a(K); W < p.length; W++)
        (($t = S(K, g, W, p[W], T)),
          $t !== null &&
            (t &&
              ((pt = $t.alternate),
              pt !== null && K.delete(pt.key === null ? W : pt.key)),
            (m = u($t, m, W)),
            yt === null ? (L = $t) : (yt.sibling = $t),
            (yt = $t)));
      return (
        t &&
          K.forEach(function (aa) {
            return e(g, aa);
          }),
        ft && Sl(g, W),
        L
      );
    }
    function Q(g, m, p, T) {
      if (p == null) throw Error(d(151));
      for (
        var L = null, yt = null, K = m, W = (m = 0), $t = null, pt = p.next();
        K !== null && !pt.done;
        W++, pt = p.next()
      ) {
        K.index > W ? (($t = K), (K = null)) : ($t = K.sibling);
        var aa = v(g, K, pt.value, T);
        if (aa === null) {
          K === null && (K = $t);
          break;
        }
        (t && K && aa.alternate === null && e(g, K),
          (m = u(aa, m, W)),
          yt === null ? (L = aa) : (yt.sibling = aa),
          (yt = aa),
          (K = $t));
      }
      if (pt.done) return (l(g, K), ft && Sl(g, W), L);
      if (K === null) {
        for (; !pt.done; W++, pt = p.next())
          ((pt = E(g, pt.value, T)),
            pt !== null &&
              ((m = u(pt, m, W)),
              yt === null ? (L = pt) : (yt.sibling = pt),
              (yt = pt)));
        return (ft && Sl(g, W), L);
      }
      for (K = a(K); !pt.done; W++, pt = p.next())
        ((pt = S(K, g, W, pt.value, T)),
          pt !== null &&
            (t &&
              (($t = pt.alternate),
              $t !== null && K.delete($t.key === null ? W : $t.key)),
            (m = u(pt, m, W)),
            yt === null ? (L = pt) : (yt.sibling = pt),
            (yt = pt)));
      return (
        t &&
          K.forEach(function (Dg) {
            return e(g, Dg);
          }),
        ft && Sl(g, W),
        L
      );
    }
    function it(g, m, p, T) {
      if (
        (typeof p == "object" &&
          p !== null &&
          p.type === qt &&
          p.key === null &&
          p.props.ref === void 0 &&
          (p = p.props.children),
        typeof p == "object" && p !== null)
      ) {
        switch (p.$$typeof) {
          case le:
            t: {
              for (var L = p.key; m !== null;) {
                if (m.key === L) {
                  if (((L = p.type), L === qt)) {
                    if (m.tag === 7) {
                      (l(g, m.sibling),
                        (T = n(m, p.props.children)),
                        Ll(T, p),
                        (T.return = g),
                        (g = T));
                      break t;
                    }
                  } else if (
                    m.elementType === L ||
                    (typeof L == "object" &&
                      L !== null &&
                      L.$$typeof === dt &&
                      ya(L) === m.type)
                  ) {
                    (l(g, m.sibling),
                      (T = n(m, p.props)),
                      Ll(T, p),
                      (T.return = g),
                      (g = T));
                    break t;
                  }
                  l(g, m);
                  break;
                } else e(g, m);
                m = m.sibling;
              }
              p.type === qt
                ? ((T = oa(p.props.children, g.mode, T, p.key)),
                  Ll(T, p),
                  (T.return = g),
                  (g = T))
                : ((T = wu(p.type, p.key, p.props, null, g.mode, T)),
                  Ll(T, p),
                  (T.return = g),
                  (g = T));
            }
            return i(g);
          case Nt:
            t: {
              for (L = p.key; m !== null;) {
                if (m.key === L)
                  if (
                    m.tag === 4 &&
                    m.stateNode.containerInfo === p.containerInfo &&
                    m.stateNode.implementation === p.implementation
                  ) {
                    (l(g, m.sibling),
                      (T = n(m, p.children || [])),
                      (T.return = g),
                      (g = T));
                    break t;
                  } else {
                    l(g, m);
                    break;
                  }
                else e(g, m);
                m = m.sibling;
              }
              ((T = jc(p, g.mode, T)), (T.return = g), (g = T));
            }
            return i(g);
          case dt:
            return ((p = ya(p)), it(g, m, p, T));
        }
        if (nt(p)) return D(g, m, p, T);
        if (X(p)) {
          if (((L = X(p)), typeof L != "function")) throw Error(d(150));
          return ((p = L.call(p)), Q(g, m, p, T));
        }
        if (typeof p.then == "function") return it(g, m, Ku(p), T);
        if (p.$$typeof === rt) return it(g, m, Gu(g, p), T);
        Ju(g, p);
      }
      return (typeof p == "string" && p !== "") ||
        typeof p == "number" ||
        typeof p == "bigint"
        ? ((p = "" + p),
          m !== null && m.tag === 6
            ? (l(g, m.sibling), (T = n(m, p)), (T.return = g), (g = T))
            : (l(g, m), (T = _c(p, g.mode, T)), (T.return = g), (g = T)),
          i(g))
        : l(g, m);
    }
    return function (g, m, p, T) {
      try {
        qn = 0;
        var L = it(g, m, p, T);
        return ((Ka = null), L);
      } catch (K) {
        if (K === Za || K === Vu) throw K;
        var yt = Ne(29, K, null, g.mode);
        return ((yt.lanes = T), (yt.return = g), yt);
      }
    };
  }
  var Sa = ir(!0),
    cr = ir(!1),
    Bl = !1;
  function Bc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function Yc(t, e) {
    ((t = t.updateQueue),
      e.updateQueue === t &&
        (e.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          callbacks: null,
        }));
  }
  function Yl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Ql(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (((a = a.shared), (Tt & 2) !== 0)) {
      var n = a.pending;
      return (
        n === null ? (e.next = e) : ((e.next = n.next), (n.next = e)),
        (a.pending = e),
        (e = Hu(t)),
        Vo(t, null, l),
        e
      );
    }
    return (Ru(t, a, e, l), Hu(t));
  }
  function Ln(t, e, l) {
    if (
      ((e = e.updateQueue), e !== null && ((e = e.shared), (l & 4194048) !== 0))
    ) {
      var a = e.lanes;
      ((a &= t.pendingLanes), (l |= a), (e.lanes = l), Jf(t, l));
    }
  }
  function Qc(t, e) {
    var l = t.updateQueue,
      a = t.alternate;
    if (a !== null && ((a = a.updateQueue), l === a)) {
      var n = null,
        u = null;
      if (((l = l.firstBaseUpdate), l !== null)) {
        do {
          var i = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null,
          };
          (u === null ? (n = u = i) : (u = u.next = i), (l = l.next));
        } while (l !== null);
        u === null ? (n = u = e) : (u = u.next = e);
      } else n = u = e;
      ((l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks,
      }),
        (t.updateQueue = l));
      return;
    }
    ((t = l.lastBaseUpdate),
      t === null ? (l.firstBaseUpdate = e) : (t.next = e),
      (l.lastBaseUpdate = e));
  }
  var Gc = !1;
  function Bn() {
    if (Gc) {
      var t = Va;
      if (t !== null) throw t;
    }
  }
  function Yn(t, e, l, a) {
    Gc = !1;
    var n = t.updateQueue;
    Bl = !1;
    var u = n.firstBaseUpdate,
      i = n.lastBaseUpdate,
      c = n.shared.pending;
    if (c !== null) {
      n.shared.pending = null;
      var r = c,
        y = r.next;
      ((r.next = null), i === null ? (u = y) : (i.next = y), (i = r));
      var x = t.alternate;
      x !== null &&
        ((x = x.updateQueue),
        (c = x.lastBaseUpdate),
        c !== i &&
          (c === null ? (x.firstBaseUpdate = y) : (c.next = y),
          (x.lastBaseUpdate = r)));
    }
    if (u !== null) {
      var E = n.baseState;
      ((i = 0), (x = y = r = null), (c = u));
      do {
        var v = c.lane & -536870913,
          S = v !== c.lane;
        if (S ? (gt & v) === v : (a & v) === v) {
          (v !== 0 && v === va && (Gc = !0),
            x !== null &&
              (x = x.next =
                {
                  lane: 0,
                  tag: c.tag,
                  payload: c.payload,
                  callback: null,
                  next: null,
                }));
          t: {
            var D = t,
              Q = c;
            v = e;
            var it = l;
            switch (Q.tag) {
              case 1:
                if (((D = Q.payload), typeof D == "function")) {
                  E = D.call(it, E, v);
                  break t;
                }
                E = D;
                break t;
              case 3:
                D.flags = (D.flags & -65537) | 128;
              case 0:
                if (
                  ((D = Q.payload),
                  (v = typeof D == "function" ? D.call(it, E, v) : D),
                  v == null)
                )
                  break t;
                E = et({}, E, v);
                break t;
              case 2:
                Bl = !0;
            }
          }
          ((v = c.callback),
            v !== null &&
              ((t.flags |= 64),
              S && (t.flags |= 8192),
              (S = n.callbacks),
              S === null ? (n.callbacks = [v]) : S.push(v)));
        } else
          ((S = {
            lane: v,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null,
          }),
            x === null ? ((y = x = S), (r = E)) : (x = x.next = S),
            (i |= v));
        if (((c = c.next), c === null)) {
          if (((c = n.shared.pending), c === null)) break;
          ((S = c),
            (c = S.next),
            (S.next = null),
            (n.lastBaseUpdate = S),
            (n.shared.pending = null));
        }
      } while (!0);
      (x === null && (r = E),
        (n.baseState = r),
        (n.firstBaseUpdate = y),
        (n.lastBaseUpdate = x),
        u === null && (n.shared.lanes = 0),
        (kl |= i),
        (t.lanes = i),
        (t.memoizedState = E));
    }
  }
  function sr(t, e) {
    if (typeof t != "function") throw Error(d(191, t));
    t.call(e);
  }
  function fr(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++) sr(l[t], e);
  }
  var Gl = se(null),
    ku = se(0);
  function or(t, e) {
    ((t = zl), jt(ku, t), jt(Gl, e), (zl = t | e.baseLanes));
  }
  function Xc() {
    (jt(ku, zl), jt(Gl, Gl.current));
  }
  function Vc() {
    ((zl = ku.current), Vt(Gl), Vt(ku));
  }
  var de = se(null),
    ye = null;
  function Xl(t) {
    var e = t.alternate;
    (jt(me, me.current & 1),
      jt(de, t),
      ye === null &&
        (e === null || Gl.current !== null || e.memoizedState !== null) &&
        (ye = t));
  }
  function Zc(t) {
    (jt(me, me.current), jt(de, t), ye === null && (ye = t));
  }
  function rr(t) {
    t.tag === 22
      ? (jt(me, me.current), jt(de, t), ye === null && (ye = t))
      : Vl();
  }
  function Vl() {
    (jt(me, me.current), jt(de, de.current));
  }
  function Re(t) {
    (Vt(de), ye === t && (ye = null), Vt(me));
  }
  var me = se(0);
  function Qn(t, e) {
    (jt(de, de.current), jt(me, e));
  }
  function Kc(t) {
    (Vt(me), Vt(de), ye === t && (ye = null));
  }
  function Fu(t) {
    for (var e = t; e !== null;) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && ((l = l.dehydrated), l === null || vf(l) || gf(l)))
          return e;
      } else if (
        e.tag === 19 &&
        e.memoizedProps.revealOrder !== "independent"
      ) {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        ((e.child.return = e), (e = e.child));
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null;) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      ((e.sibling.return = e.return), (e = e.sibling));
    }
    return null;
  }
  var Tl = 0,
    ut = null,
    Ot = null,
    kt = null,
    $u = !1,
    Ja = !1,
    ba = !1,
    Pu = 0,
    Gn = 0,
    ka = null,
    Wv = 0;
  function Gt() {
    throw Error(d(321));
  }
  function Jc(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Ue(t[l], e[l])) return !1;
    return !0;
  }
  function kc(t, e, l, a, n, u) {
    return (
      (Tl = u),
      (ut = e),
      (e.memoizedState = null),
      (e.updateQueue = null),
      (e.lanes = 0),
      (B.H = t === null || t.memoizedState === null ? kr : Fr),
      (ba = !1),
      (u = l(a, n)),
      (ba = !1),
      Ja && (u = mr(e, l, a, n)),
      dr(t),
      u
    );
  }
  function dr(t) {
    B.H = ni;
    var e = Ot !== null && Ot.next !== null;
    if (((Tl = 0), (kt = Ot = ut = null), ($u = !1), (Gn = 0), (ka = null), e))
      throw Error(d(300));
    t === null ||
      Ft ||
      ((t = t.dependencies), t !== null && Qu(t) && (Ft = !0));
  }
  function mr(t, e, l, a) {
    ut = t;
    var n = 0;
    do {
      if ((Ja && (ka = null), (Gn = 0), (Ja = !1), 25 <= n))
        throw Error(d(301));
      if (((n += 1), (kt = Ot = null), t.updateQueue != null)) {
        var u = t.updateQueue;
        ((u.lastEffect = null),
          (u.events = null),
          (u.stores = null),
          u.memoCache != null && (u.memoCache.index = 0));
      }
      ((B.H = c0), (u = e(l, a)));
    } while (Ja);
    return u;
  }
  function t0() {
    var t = B.H,
      e = t.useState()[0];
    return (
      (e = typeof e.then == "function" ? Xn(e) : e),
      (t = t.useState()[0]),
      (Ot !== null ? Ot.memoizedState : null) !== t && (ut.flags |= 1024),
      e
    );
  }
  function Fc() {
    var t = Pu !== 0;
    return ((Pu = 0), t);
  }
  function $c(t, e, l) {
    ((e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~l));
  }
  function Pc(t) {
    if ($u) {
      for (t = t.memoizedState; t !== null;) {
        var e = t.queue;
        (e !== null && (e.pending = null), (t = t.next));
      }
      $u = !1;
    }
    ((Tl = 0), (kt = Ot = ut = null), (Ja = !1), (Gn = Pu = 0), (ka = null));
  }
  function be() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (kt === null ? (ut.memoizedState = kt = t) : (kt = kt.next = t), kt);
  }
  function Zt() {
    if (Ot === null) {
      var t = ut.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Ot.next;
    var e = kt === null ? ut.memoizedState : kt.next;
    if (e !== null) ((kt = e), (Ot = t));
    else {
      if (t === null)
        throw ut.alternate === null ? Error(d(467)) : Error(d(310));
      ((Ot = t),
        (t = {
          memoizedState: Ot.memoizedState,
          baseState: Ot.baseState,
          baseQueue: Ot.baseQueue,
          queue: Ot.queue,
          next: null,
        }),
        kt === null ? (ut.memoizedState = kt = t) : (kt = kt.next = t));
    }
    return kt;
  }
  function Iu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Xn(t) {
    var e = Gn;
    return (
      (Gn += 1),
      ka === null && (ka = []),
      (t = ar(ka, t, e)),
      (e = ut),
      (kt === null ? e.memoizedState : kt.next) === null &&
        ((e = e.alternate),
        (B.H = e === null || e.memoizedState === null ? kr : Fr)),
      t
    );
  }
  function Wu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Xn(t);
      if (t.$$typeof === A) return;
      if (t.$$typeof === rt) return re(t);
    }
    throw Error(d(438, String(t)));
  }
  function Ic(t) {
    var e = null,
      l = ut.updateQueue;
    if ((l !== null && (e = l.memoCache), e == null)) {
      var a = ut.alternate;
      a !== null &&
        ((a = a.updateQueue),
        a !== null &&
          ((a = a.memoCache),
          a != null &&
            (e = {
              data: a.data.map(function (n) {
                return n.slice();
              }),
              index: 0,
            })));
    }
    if (
      (e == null && (e = { data: [], index: 0 }),
      l === null && ((l = Iu()), (ut.updateQueue = l)),
      (l.memoCache = e),
      (l = e.data[e.index]),
      l === void 0)
    )
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++) l[a] = pe;
    return (e.index++, l);
  }
  function El(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function ti(t) {
    var e = Zt();
    return Wc(e, Ot, t);
  }
  function Wc(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(d(311));
    a.lastRenderedReducer = l;
    var n = t.baseQueue,
      u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var i = n.next;
        ((n.next = u.next), (u.next = i));
      }
      ((e.baseQueue = n = u), (a.pending = null));
    }
    if (((u = t.baseState), n === null)) t.memoizedState = u;
    else {
      e = n.next;
      var c = (i = null),
        r = null,
        y = e,
        x = !1;
      do {
        var E = y.lane & -536870913;
        if (E !== y.lane ? (gt & E) === E : (Tl & E) === E) {
          var v = y.revertLane;
          if (v === 0)
            (r !== null &&
              (r = r.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: y.action,
                  hasEagerState: y.hasEagerState,
                  eagerState: y.eagerState,
                  next: null,
                }),
              E === va && (x = !0));
          else if ((Tl & v) === v) {
            ((y = y.next), v === va && (x = !0));
            continue;
          } else
            ((E = {
              lane: 0,
              revertLane: y.revertLane,
              gesture: null,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null,
            }),
              r === null ? ((c = r = E), (i = u)) : (r = r.next = E),
              (ut.lanes |= v),
              (kl |= v));
          ((E = y.action),
            ba && l(u, E),
            (u = y.hasEagerState ? y.eagerState : l(u, E)));
        } else
          ((v = {
            lane: E,
            revertLane: y.revertLane,
            gesture: y.gesture,
            action: y.action,
            hasEagerState: y.hasEagerState,
            eagerState: y.eagerState,
            next: null,
          }),
            r === null ? ((c = r = v), (i = u)) : (r = r.next = v),
            (ut.lanes |= E),
            (kl |= E));
        y = y.next;
      } while (y !== null && y !== e);
      if (
        (r === null ? (i = u) : (r.next = c),
        !Ue(u, t.memoizedState) && ((Ft = !0), x && ((l = Va), l !== null)))
      )
        throw l;
      ((t.memoizedState = u),
        (t.baseState = i),
        (t.baseQueue = r),
        (a.lastRenderedState = u));
    }
    return (n === null && (a.lanes = 0), [t.memoizedState, a.dispatch]);
  }
  function ts(t) {
    var e = Zt(),
      l = e.queue;
    if (l === null) throw Error(d(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch,
      n = l.pending,
      u = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var i = (n = n.next);
      do ((u = t(u, i.action)), (i = i.next));
      while (i !== n);
      (Ue(u, e.memoizedState) || (Ft = !0),
        (e.memoizedState = u),
        e.baseQueue === null && (e.baseState = u),
        (l.lastRenderedState = u));
    }
    return [u, a];
  }
  function hr(t, e, l) {
    var a = ut,
      n = Zt(),
      u = ft;
    if (u) {
      if (l === void 0) throw Error(d(407));
      l = l();
    } else l = e();
    var i = !Ue((Ot || n).memoizedState, l);
    if (
      (i && ((n.memoizedState = l), (Ft = !0)),
      (n = n.queue),
      as(yr.bind(null, a, n, t), [t]),
      (t =
        n.getSnapshot !== e ||
        i ||
        (kt !== null && (kt.memoizedState.tag & 1) !== 0)),
      Fa(t ? 9 : 8, { destroy: void 0 }, gr.bind(null, a, n, l, e), null),
      t)
    ) {
      if (((a.flags |= 2048), Dt === null)) throw Error(d(349));
      u || (Tl & 127) !== 0 || vr(a, e, l);
    }
    return l;
  }
  function vr(t, e, l) {
    ((t.flags |= 16384),
      (t = { getSnapshot: e, value: l }),
      (e = ut.updateQueue),
      e === null
        ? ((e = Iu()), (ut.updateQueue = e), (e.stores = [t]))
        : ((l = e.stores), l === null ? (e.stores = [t]) : l.push(t)));
  }
  function gr(t, e, l, a) {
    ((e.value = l), (e.getSnapshot = a), pr(e) && Sr(t));
  }
  function yr(t, e, l) {
    return l(function () {
      pr(e) && Sr(t);
    });
  }
  function pr(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Ue(t, l);
    } catch {
      return !0;
    }
  }
  function Sr(t) {
    var e = fa(t, 2);
    e !== null && _e(e, t, 2);
  }
  function es(t) {
    var e = be();
    if (typeof t == "function") {
      var l = t;
      if (((t = l()), ba)) {
        Ml(!0);
        try {
          l();
        } finally {
          Ml(!1);
        }
      }
    }
    return (
      (e.memoizedState = e.baseState = t),
      (e.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: El,
        lastRenderedState: t,
      }),
      e
    );
  }
  function br(t, e, l, a) {
    return ((t.baseState = l), Wc(t, Ot, typeof a == "function" ? a : El));
  }
  function e0(t, e, l, a, n) {
    if (ai(t)) throw Error(d(485));
    if (((t = e.action), t !== null)) {
      var u = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (i) {
          u.listeners.push(i);
        },
      };
      (B.T !== null ? l(!0) : (u.isTransition = !1),
        a(u),
        (l = e.pending),
        l === null
          ? ((u.next = e.pending = u), xr(e, u))
          : ((u.next = l.next), (e.pending = l.next = u)));
    }
  }
  function xr(t, e) {
    var l = e.action,
      a = e.payload,
      n = t.state;
    if (e.isTransition) {
      var u = B.T,
        i = {};
      ((i.types = u !== null ? u.types : null), (B.T = i));
      try {
        var c = l(n, a),
          r = B.S;
        (r !== null && r(i, c), Tr(t, e, c));
      } catch (y) {
        ls(t, e, y);
      } finally {
        (u !== null && i.types !== null && (u.types = i.types), (B.T = u));
      }
    } else
      try {
        ((u = l(n, a)), Tr(t, e, u));
      } catch (y) {
        ls(t, e, y);
      }
  }
  function Tr(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function"
      ? l.then(
          function (a) {
            Er(t, e, a);
          },
          function (a) {
            return ls(t, e, a);
          },
        )
      : Er(t, e, l);
  }
  function Er(t, e, l) {
    ((e.status = "fulfilled"),
      (e.value = l),
      Nr(e),
      (t.state = l),
      (e = t.pending),
      e !== null &&
        ((l = e.next),
        l === e ? (t.pending = null) : ((l = l.next), (e.next = l), xr(t, l))));
  }
  function ls(t, e, l) {
    var a = t.pending;
    if (((t.pending = null), a !== null)) {
      a = a.next;
      do ((e.status = "rejected"), (e.reason = l), Nr(e), (e = e.next));
      while (e !== a);
    }
    t.action = null;
  }
  function Nr(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Ar(t, e) {
    return e;
  }
  function zr(t, e) {
    if (ft) {
      var l = Dt.formState;
      if (l !== null) {
        t: {
          var a = ut;
          if (ft) {
            if (Rt) {
              e: {
                for (var n = Rt, u = Ze; n.nodeType !== 8;) {
                  if (!u) {
                    n = null;
                    break e;
                  }
                  if (((n = Je(n.nextSibling)), n === null)) {
                    n = null;
                    break e;
                  }
                }
                ((u = n.data), (n = u === "F!" || u === "F" ? n : null));
              }
              if (n) {
                ((Rt = Je(n.nextSibling)), (a = n.data === "F!"));
                break t;
              }
            }
            wl(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return (
      (l = be()),
      (l.memoizedState = l.baseState = e),
      (a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ar,
        lastRenderedState: e,
      }),
      (l.queue = a),
      (l = Zr.bind(null, ut, a)),
      (a.dispatch = l),
      (a = es(!1)),
      (u = ss.bind(null, ut, !1, a.queue)),
      (a = be()),
      (n = { state: e, dispatch: null, action: t, pending: null }),
      (a.queue = n),
      (l = e0.bind(null, ut, n, u, l)),
      (n.dispatch = l),
      (a.memoizedState = t),
      [e, l, !1]
    );
  }
  function Cr(t) {
    var e = Zt();
    return _r(e, Ot, t);
  }
  function _r(t, e, l) {
    if (
      ((e = Wc(t, e, Ar)[0]),
      (t = ti(El)[0]),
      typeof e == "object" && e !== null && typeof e.then == "function")
    )
      try {
        var a = Xn(e);
      } catch (i) {
        throw i === Za ? Vu : i;
      }
    else a = e;
    e = Zt();
    var n = e.queue,
      u = n.dispatch;
    return (
      l !== e.memoizedState &&
        ((ut.flags |= 2048),
        Fa(9, { destroy: void 0 }, l0.bind(null, n, l), null)),
      [a, u, t]
    );
  }
  function l0(t, e) {
    t.action = e;
  }
  function jr(t) {
    var e = Zt(),
      l = Ot;
    if (l !== null) return _r(e, l, t);
    (Zt(), (e = e.memoizedState), (l = Zt()));
    var a = l.queue.dispatch;
    return ((l.memoizedState = t), [e, a, !1]);
  }
  function Fa(t, e, l, a) {
    return (
      (t = { tag: t, create: l, deps: a, inst: e, next: null }),
      (e = ut.updateQueue),
      e === null && ((e = Iu()), (ut.updateQueue = e)),
      (l = e.lastEffect),
      l === null
        ? (e.lastEffect = t.next = t)
        : ((a = l.next), (l.next = t), (t.next = a), (e.lastEffect = t)),
      t
    );
  }
  function Or() {
    return Zt().memoizedState;
  }
  function ei(t, e, l, a) {
    var n = be();
    ((ut.flags |= t),
      (n.memoizedState = Fa(
        1 | e,
        { destroy: void 0 },
        l,
        a === void 0 ? null : a,
      )));
  }
  function li(t, e, l, a) {
    var n = Zt();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    Ot !== null && a !== null && Jc(a, Ot.memoizedState.deps)
      ? (n.memoizedState = Fa(e, u, l, a))
      : ((ut.flags |= t), (n.memoizedState = Fa(1 | e, u, l, a)));
  }
  function Mr(t, e) {
    ei(8390656, 8, t, e);
  }
  function as(t, e) {
    li(2048, 8, t, e);
  }
  function a0(t) {
    ut.flags |= 4;
    var e = ut.updateQueue;
    if (e === null) ((e = Iu()), (ut.updateQueue = e), (e.events = [t]));
    else {
      var l = e.events;
      l === null ? (e.events = [t]) : l.push(t);
    }
  }
  function Dr(t) {
    var e = Zt().memoizedState;
    return (
      a0({ ref: e, nextImpl: t }),
      function () {
        if ((Tt & 2) !== 0) throw Error(d(440));
        return e.impl.apply(void 0, arguments);
      }
    );
  }
  function Ur(t, e) {
    return li(4, 2, t, e);
  }
  function Rr(t, e) {
    return li(4, 4, t, e);
  }
  function Hr(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function () {
        typeof l == "function" ? l() : e(null);
      };
    }
    if (e != null)
      return (
        (t = t()),
        (e.current = t),
        function () {
          e.current = null;
        }
      );
  }
  function wr(t, e, l) {
    ((l = l != null ? l.concat([t]) : null), li(4, 4, Hr.bind(null, e, t), l));
  }
  function ns() {}
  function qr(t, e) {
    var l = Zt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && Jc(e, a[1]) ? a[0] : ((l.memoizedState = [t, e]), t);
  }
  function Lr(t, e) {
    var l = Zt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && Jc(e, a[1])) return a[0];
    if (((a = t()), ba)) {
      Ml(!0);
      try {
        t();
      } finally {
        Ml(!1);
      }
    }
    return ((l.memoizedState = [a, e]), a);
  }
  function us(t, e, l) {
    return l === void 0 || ((Tl & 1073741824) !== 0 && (gt & 261930) === 0)
      ? (t.memoizedState = e)
      : ((t.memoizedState = l), (t = kd()), (ut.lanes |= t), (kl |= t), l);
  }
  function Br(t, e, l, a) {
    return Ue(l, e)
      ? l
      : Gl.current !== null
        ? ((t = us(t, l, a)), Ue(t, e) || (Ft = !0), t)
        : (Tl & 106) === 0 || ((Tl & 1073741824) !== 0 && (gt & 261930) === 0)
          ? ((Ft = !0), (t.memoizedState = l))
          : ((t = kd()), (ut.lanes |= t), (kl |= t), e);
  }
  function Yr(t, e, l, a, n) {
    var u = P.p;
    P.p = u !== 0 && 8 > u ? u : 8;
    var i = B.T,
      c = {};
    ((c.types = i !== null ? i.types : null), (B.T = c), ss(t, !1, e, l));
    try {
      var r = n(),
        y = B.S;
      if (
        (y !== null && y(c, r),
        r !== null && typeof r == "object" && typeof r.then == "function")
      ) {
        var x = Iv(r, a);
        Vn(t, e, x, Le(t));
      } else Vn(t, e, a, Le(t));
    } catch (E) {
      Vn(t, e, { then: function () {}, status: "rejected", reason: E }, Le());
    } finally {
      ((P.p = u),
        i !== null && c.types !== null && (i.types = c.types),
        (B.T = i));
    }
  }
  function n0() {}
  function is(t, e, l, a) {
    if (t.tag !== 5) throw Error(d(476));
    var n = Qr(t).queue;
    Yr(
      t,
      n,
      e,
      ae,
      l === null
        ? n0
        : function () {
            return (Gr(t), l(a));
          },
    );
  }
  function Qr(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: ae,
      baseState: ae,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: El,
        lastRenderedState: ae,
      },
      next: null,
    };
    var l = {};
    return (
      (e.next = {
        memoizedState: l,
        baseState: l,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: El,
          lastRenderedState: l,
        },
        next: null,
      }),
      (t.memoizedState = e),
      (t = t.alternate),
      t !== null && (t.memoizedState = e),
      e
    );
  }
  function Gr(t) {
    var e = Qr(t);
    (e.next === null && (e = t.alternate.memoizedState),
      Vn(t, e.next.queue, {}, Le()));
  }
  function cs() {
    return re(vn);
  }
  function Xr() {
    return Zt().memoizedState;
  }
  function Vr() {
    return Zt().memoizedState;
  }
  function u0(t) {
    for (var e = t.return; e !== null;) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Le();
          t = Yl(l);
          var a = Ql(e, t, l);
          (a !== null && (_e(a, e, l), Ln(a, e, l)),
            (e = { cache: Hc() }),
            (t.payload = e));
          return;
      }
      e = e.return;
    }
  }
  function i0(t, e, l) {
    var a = Le();
    ((l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      ai(t)
        ? Kr(e, l)
        : ((l = zc(t, e, l, a)), l !== null && (_e(l, t, a), Jr(l, e, a))));
  }
  function Zr(t, e, l) {
    var a = Le();
    Vn(t, e, l, a);
  }
  function Vn(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (ai(t)) Kr(e, n);
    else {
      var u = t.alternate;
      if (
        t.lanes === 0 &&
        (u === null || u.lanes === 0) &&
        ((u = e.lastRenderedReducer), u !== null)
      )
        try {
          var i = e.lastRenderedState,
            c = u(i, l);
          if (((n.hasEagerState = !0), (n.eagerState = c), Ue(c, i)))
            return (Ru(t, e, n, 0), Dt === null && Uu(), !1);
        } catch {}
      if (((l = zc(t, e, n, a)), l !== null))
        return (_e(l, t, a), Jr(l, e, a), !0);
    }
    return !1;
  }
  function ss(t, e, l, a) {
    if (
      ((a = {
        lane: 2,
        revertLane: Is(),
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      ai(t))
    ) {
      if (e) throw Error(d(479));
    } else ((e = zc(t, l, a, 2)), e !== null && _e(e, t, 2));
  }
  function ai(t) {
    var e = t.alternate;
    return t === ut || (e !== null && e === ut);
  }
  function Kr(t, e) {
    Ja = $u = !0;
    var l = t.pending;
    (l === null ? (e.next = e) : ((e.next = l.next), (l.next = e)),
      (t.pending = e));
  }
  function Jr(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      ((a &= t.pendingLanes), (l |= a), (e.lanes = l), Jf(t, l));
    }
  }
  var ni = {
      readContext: re,
      use: Wu,
      useCallback: Gt,
      useContext: Gt,
      useEffect: Gt,
      useImperativeHandle: Gt,
      useLayoutEffect: Gt,
      useInsertionEffect: Gt,
      useMemo: Gt,
      useReducer: Gt,
      useRef: Gt,
      useState: Gt,
      useDebugValue: Gt,
      useDeferredValue: Gt,
      useTransition: Gt,
      useSyncExternalStore: Gt,
      useId: Gt,
      useHostTransitionStatus: Gt,
      useFormState: Gt,
      useActionState: Gt,
      useOptimistic: Gt,
      useMemoCache: Gt,
      useCacheRefresh: Gt,
      useEffectEvent: Gt,
    },
    kr = {
      readContext: re,
      use: Wu,
      useCallback: function (t, e) {
        return ((be().memoizedState = [t, e === void 0 ? null : e]), t);
      },
      useContext: re,
      useEffect: Mr,
      useImperativeHandle: function (t, e, l) {
        ((l = l != null ? l.concat([t]) : null),
          ei(4194308, 4, Hr.bind(null, e, t), l));
      },
      useLayoutEffect: function (t, e) {
        return ei(4194308, 4, t, e);
      },
      useInsertionEffect: function (t, e) {
        ei(4, 2, t, e);
      },
      useMemo: function (t, e) {
        var l = be();
        e = e === void 0 ? null : e;
        var a = t();
        if (ba) {
          Ml(!0);
          try {
            t();
          } finally {
            Ml(!1);
          }
        }
        return ((l.memoizedState = [a, e]), a);
      },
      useReducer: function (t, e, l) {
        var a = be();
        if (l !== void 0) {
          var n = l(e);
          if (ba) {
            Ml(!0);
            try {
              l(e);
            } finally {
              Ml(!1);
            }
          }
        } else n = e;
        return (
          (a.memoizedState = a.baseState = n),
          (t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: n,
          }),
          (a.queue = t),
          (t = t.dispatch = i0.bind(null, ut, t)),
          [a.memoizedState, t]
        );
      },
      useRef: function (t) {
        var e = be();
        return ((t = { current: t }), (e.memoizedState = t));
      },
      useState: function (t) {
        t = es(t);
        var e = t.queue,
          l = Zr.bind(null, ut, e);
        return ((e.dispatch = l), [t.memoizedState, l]);
      },
      useDebugValue: ns,
      useDeferredValue: function (t, e) {
        var l = be();
        return us(l, t, e);
      },
      useTransition: function () {
        var t = es(!1);
        return (
          (t = Yr.bind(null, ut, t.queue, !0, !1)),
          (be().memoizedState = t),
          [!1, t]
        );
      },
      useSyncExternalStore: function (t, e, l) {
        var a = ut,
          n = be();
        if (ft) {
          if (l === void 0) throw Error(d(407));
          l = l();
        } else {
          if (((l = e()), Dt === null)) throw Error(d(349));
          (gt & 127) !== 0 || vr(a, e, l);
        }
        n.memoizedState = l;
        var u = { value: l, getSnapshot: e };
        return (
          (n.queue = u),
          Mr(yr.bind(null, a, u, t), [t]),
          (a.flags |= 2048),
          Fa(9, { destroy: void 0 }, gr.bind(null, a, u, l, e), null),
          l
        );
      },
      useId: function () {
        var t = be(),
          e = Dt.identifierPrefix;
        if (ft) {
          var l = al,
            a = ll;
          ((l = (a & ~(1 << (32 - Me(a) - 1))).toString(32) + l),
            (e = "_" + e + "R_" + l),
            (l = Pu++),
            0 < l && (e += "H" + l.toString(32)),
            (e += "_"));
        } else ((l = Wv++), (e = "_" + e + "r_" + l.toString(32) + "_"));
        return (t.memoizedState = e);
      },
      useHostTransitionStatus: cs,
      useFormState: zr,
      useActionState: zr,
      useOptimistic: function (t) {
        var e = be();
        e.memoizedState = e.baseState = t;
        var l = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (e.queue = l),
          (e = ss.bind(null, ut, !0, l)),
          (l.dispatch = e),
          [t, e]
        );
      },
      useMemoCache: Ic,
      useCacheRefresh: function () {
        return (be().memoizedState = u0.bind(null, ut));
      },
      useEffectEvent: function (t) {
        var e = be(),
          l = { impl: t };
        return (
          (e.memoizedState = l),
          function () {
            if ((Tt & 2) !== 0) throw Error(d(440));
            return l.impl.apply(void 0, arguments);
          }
        );
      },
    },
    Fr = {
      readContext: re,
      use: Wu,
      useCallback: qr,
      useContext: re,
      useEffect: as,
      useImperativeHandle: wr,
      useInsertionEffect: Ur,
      useLayoutEffect: Rr,
      useMemo: Lr,
      useReducer: ti,
      useRef: Or,
      useState: function () {
        return ti(El);
      },
      useDebugValue: ns,
      useDeferredValue: function (t, e) {
        var l = Zt();
        return Br(l, Ot.memoizedState, t, e);
      },
      useTransition: function () {
        var t = ti(El)[0],
          e = Zt().memoizedState;
        return [typeof t == "boolean" ? t : Xn(t), e];
      },
      useSyncExternalStore: hr,
      useId: Xr,
      useHostTransitionStatus: cs,
      useFormState: Cr,
      useActionState: Cr,
      useOptimistic: function (t, e) {
        var l = Zt();
        return br(l, Ot, t, e);
      },
      useMemoCache: Ic,
      useCacheRefresh: Vr,
      useEffectEvent: Dr,
    },
    c0 = {
      readContext: re,
      use: Wu,
      useCallback: qr,
      useContext: re,
      useEffect: as,
      useImperativeHandle: wr,
      useInsertionEffect: Ur,
      useLayoutEffect: Rr,
      useMemo: Lr,
      useReducer: ts,
      useRef: Or,
      useState: function () {
        return ts(El);
      },
      useDebugValue: ns,
      useDeferredValue: function (t, e) {
        var l = Zt();
        return Ot === null ? us(l, t, e) : Br(l, Ot.memoizedState, t, e);
      },
      useTransition: function () {
        var t = ts(El)[0],
          e = Zt().memoizedState;
        return [typeof t == "boolean" ? t : Xn(t), e];
      },
      useSyncExternalStore: hr,
      useId: Xr,
      useHostTransitionStatus: cs,
      useFormState: jr,
      useActionState: jr,
      useOptimistic: function (t, e) {
        var l = Zt();
        return Ot !== null
          ? br(l, Ot, t, e)
          : ((l.baseState = t), [t, l.queue.dispatch]);
      },
      useMemoCache: Ic,
      useCacheRefresh: Vr,
      useEffectEvent: Dr,
    };
  function fs(t, e, l, a) {
    ((e = t.memoizedState),
      (l = l(a, e)),
      (l = l == null ? e : et({}, e, l)),
      (t.memoizedState = l),
      t.lanes === 0 && (t.updateQueue.baseState = l));
  }
  var os = {
    enqueueSetState: function (t, e, l) {
      t = t._reactInternals;
      var a = Le(),
        n = Yl(a);
      ((n.payload = e),
        l != null && (n.callback = l),
        (e = Ql(t, n, a)),
        e !== null && (_e(e, t, a), Ln(e, t, a)));
    },
    enqueueReplaceState: function (t, e, l) {
      t = t._reactInternals;
      var a = Le(),
        n = Yl(a);
      ((n.tag = 1),
        (n.payload = e),
        l != null && (n.callback = l),
        (e = Ql(t, n, a)),
        e !== null && (_e(e, t, a), Ln(e, t, a)));
    },
    enqueueForceUpdate: function (t, e) {
      t = t._reactInternals;
      var l = Le(),
        a = Yl(l);
      ((a.tag = 2),
        e != null && (a.callback = e),
        (e = Ql(t, a, l)),
        e !== null && (_e(e, t, l), Ln(e, t, l)));
    },
  };
  function $r(t, e, l, a, n, u, i) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(a, u, i)
        : e.prototype && e.prototype.isPureReactComponent
          ? !On(l, a) || !On(n, u)
          : !0
    );
  }
  function Pr(t, e, l, a) {
    ((t = e.state),
      typeof e.componentWillReceiveProps == "function" &&
        e.componentWillReceiveProps(l, a),
      typeof e.UNSAFE_componentWillReceiveProps == "function" &&
        e.UNSAFE_componentWillReceiveProps(l, a),
      e.state !== t && os.enqueueReplaceState(e, e.state, null));
  }
  function xa(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e) a !== "ref" && (l[a] = e[a]);
    }
    if ((t = t.defaultProps)) {
      l === e && (l = et({}, l));
      for (var n in t) l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function Ir(t) {
    Du(t);
  }
  function Wr(t) {
    console.error(t);
  }
  function td(t) {
    Du(t);
  }
  function ui(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function () {
        throw a;
      });
    }
  }
  function ed(t, e, l) {
    try {
      var a = t.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null,
      });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function rs(t, e, l) {
    return (
      (l = Yl(l)),
      (l.tag = 3),
      (l.payload = { element: null }),
      (l.callback = function () {
        ui(t, e);
      }),
      l
    );
  }
  function ld(t) {
    return ((t = Yl(t)), (t.tag = 3), t);
  }
  function ad(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      ((t.payload = function () {
        return n(u);
      }),
        (t.callback = function () {
          ed(e, l, a);
        }));
    }
    var i = l.stateNode;
    i !== null &&
      typeof i.componentDidCatch == "function" &&
      (t.callback = function () {
        (ed(e, l, a),
          typeof n != "function" &&
            (Fl === null ? (Fl = new Set([this])) : Fl.add(this)));
        var c = a.stack;
        this.componentDidCatch(a.value, {
          componentStack: c !== null ? c : "",
        });
      });
  }
  function s0(t, e, l, a, n) {
    if (
      ((l.flags |= 32768),
      a !== null && typeof a == "object" && typeof a.then == "function")
    ) {
      if (
        ((e = l.alternate),
        e !== null && ma(e, l, n, !0),
        (l = de.current),
        l !== null)
      ) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return (
              ye === null ? zi() : l.alternate === null && Xt === 0 && (Xt = 3),
              (l.flags &= -257),
              (l.flags |= 65536),
              (l.lanes = n),
              a === Zu
                ? (l.flags |= 16384)
                : ((e = l.updateQueue),
                  e === null ? (l.updateQueue = new Set([a])) : e.add(a),
                  Fs(t, a, n)),
              !1
            );
          case 22:
            return (
              (l.flags |= 65536),
              a === Zu
                ? (l.flags |= 16384)
                : ((e = l.updateQueue),
                  e === null
                    ? ((e = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([a]),
                      }),
                      (l.updateQueue = e))
                    : ((l = e.retryQueue),
                      l === null ? (e.retryQueue = new Set([a])) : l.add(a)),
                  Fs(t, a, n)),
              !1
            );
        }
        throw Error(d(435, l.tag));
      }
      return (Fs(t, a, n), zi(), !1);
    }
    if (ft)
      return (
        (e = de.current),
        e !== null
          ? ((e.flags & 65536) === 0 && (e.flags |= 256),
            (e.flags |= 65536),
            (e.lanes = n),
            a !== Mc && ((t = Error(d(422), { cause: a })), Un(Ge(t, l))))
          : (a !== Mc && ((e = Error(d(423), { cause: a })), Un(Ge(e, l))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (n &= -n),
            (t.lanes |= n),
            (a = Ge(a, l)),
            (n = rs(t.stateNode, a, n)),
            Qc(t, n),
            Xt !== 4 && (Xt = 2)),
        !1
      );
    var u = Error(d(520), { cause: a });
    if (
      ((u = Ge(u, l)),
      In === null ? (In = [u]) : In.push(u),
      Xt !== 4 && (Xt = 2),
      e === null)
    )
      return !0;
    ((a = Ge(a, l)), (l = e));
    do {
      switch (l.tag) {
        case 3:
          return (
            (l.flags |= 65536),
            (t = n & -n),
            (l.lanes |= t),
            (t = rs(l.stateNode, a, t)),
            Qc(l, t),
            !1
          );
        case 1:
          if (
            ((e = l.type),
            (u = l.stateNode),
            (l.flags & 128) === 0 &&
              (typeof e.getDerivedStateFromError == "function" ||
                (u !== null &&
                  typeof u.componentDidCatch == "function" &&
                  (Fl === null || !Fl.has(u)))))
          )
            return (
              (l.flags |= 65536),
              (n &= -n),
              (l.lanes |= n),
              (n = ld(n)),
              ad(n, t, l, a),
              Qc(l, n),
              !1
            );
          break;
        case 22:
          if (l.memoizedState !== null) return ((l.flags |= 65536), !1);
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var ds = Error(d(461)),
    Ft = !1;
  function Wt(t, e, l, a) {
    e.child = t === null ? cr(e, null, l, a) : Sa(e, t.child, l, a);
  }
  function nd(t, e, l, a, n) {
    l = l.render;
    var u = e.ref;
    if ("ref" in a) {
      var i = {};
      for (var c in a) c !== "ref" && (i[c] = a[c]);
    } else i = a;
    return (
      ha(e),
      (a = kc(t, e, l, i, u, n)),
      (c = Fc()),
      t !== null && !Ft
        ? ($c(t, e, n), Nl(t, e, n))
        : (ft && c && Lu(e), (e.flags |= 1), Wt(t, e, a, n), e.child)
    );
  }
  function ud(t, e, l, a, n) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" &&
        !Cc(u) &&
        u.defaultProps === void 0 &&
        l.compare === null
        ? ((e.tag = 15), (e.type = u), id(t, e, u, a, n))
        : ((t = wu(l.type, null, a, e, e.mode, n)),
          (t.ref = e.ref),
          (t.return = e),
          (e.child = t));
    }
    if (((u = t.child), !bs(t, n))) {
      var i = u.memoizedProps;
      if (
        ((l = l.compare), (l = l !== null ? l : On), l(i, a) && t.ref === e.ref)
      )
        return Nl(t, e, n);
    }
    return (
      (e.flags |= 1),
      (t = pl(u, a)),
      (t.ref = e.ref),
      (t.return = e),
      (e.child = t)
    );
  }
  function id(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (On(u, a) && t.ref === e.ref)
        if (((Ft = !1), (e.pendingProps = a = u), bs(t, n)))
          (t.flags & 131072) !== 0 && (Ft = !0);
        else return ((e.lanes = t.lanes), Nl(t, e, n));
    }
    return ms(t, e, l, a, n);
  }
  function cd(t, e, l, a) {
    var n = a.children,
      u = t !== null ? t.memoizedState : null;
    if (
      (t === null &&
        e.stateNode === null &&
        (e.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      a.mode === "hidden")
    ) {
      if ((e.flags & 128) !== 0) {
        if (((u = u !== null ? u.baseLanes | l : l), t !== null)) {
          for (a = e.child = t.child, n = 0; a !== null;)
            ((n = n | a.lanes | a.childLanes), (a = a.sibling));
          a = n & ~u;
        } else ((a = 0), (e.child = null));
        return sd(t, e, u, l, a);
      }
      if ((l & 536870912) !== 0)
        ((e.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && Xu(e, u !== null ? u.cachePool : null),
          u !== null ? or(e, u) : Xc(),
          rr(e));
      else
        return (
          (a = e.lanes = 536870912),
          sd(t, e, u !== null ? u.baseLanes | l : l, l, a)
        );
    } else
      u !== null
        ? (Xu(e, u.cachePool), or(e, u), Vl(), (e.memoizedState = null))
        : (t !== null && Xu(e, null), Xc(), Vl());
    return (Wt(t, e, n, l), e.child);
  }
  function Zn(t, e) {
    return (
      (t !== null && t.tag === 22) ||
        e.stateNode !== null ||
        (e.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      e.sibling
    );
  }
  function sd(t, e, l, a, n) {
    var u = qc();
    return (
      (u = u === null ? null : { parent: Jt._currentValue, pool: u }),
      (e.memoizedState = { baseLanes: l, cachePool: u }),
      t !== null && Xu(e, null),
      Xc(),
      rr(e),
      t !== null && ma(t, e, a, !0),
      (e.childLanes = n),
      null
    );
  }
  function ii(t, e) {
    return (
      (e = ci({ mode: e.mode, children: e.children }, t.mode)),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function fd(t, e, l) {
    return (
      Sa(e, t.child, null, l),
      (t = ii(e, e.pendingProps)),
      (t.flags |= 2),
      Re(e),
      (e.memoizedState = null),
      t
    );
  }
  function f0(t, e, l) {
    var a = e.pendingProps,
      n = (e.flags & 128) !== 0;
    if (((e.flags &= -129), t === null)) {
      if (ft) {
        if (a.mode === "hidden")
          return (
            (t = ii(e, a)),
            (e.lanes = 536870912),
            (t.memoizedState = { baseLanes: 0, cachePool: null }),
            Zn(null, t)
          );
        if (
          (Zc(e),
          (t = Rt)
            ? ((t = Hm(t, Ze)),
              (t = t !== null && t.data === "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: Rl !== null ? { id: ll, overflow: al } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = Ko(t)),
                (l.return = e),
                (e.child = l),
                (ue = e),
                (Rt = null)))
            : (t = null),
          t === null)
        )
          throw wl(e);
        return ((e.lanes = 536870912), null);
      }
      return ii(e, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if ((Zc(e), n))
        if (e.flags & 256) ((e.flags &= -257), (e = fd(t, e, l)));
        else if (e.memoizedState !== null)
          ((e.child = t.child), (e.flags |= 128), (e = null));
        else throw Error(d(558));
      else if (
        (Ft || ma(t, e, l, !1), (n = (l & t.childLanes) !== 0), Ft || n)
      ) {
        if (Gl.current === null) {
          if (
            ((a = Dt),
            a !== null && ((i = kf(a, l)), i !== 0 && i !== u.retryLane))
          )
            throw ((u.retryLane = i), fa(t, i), _e(a, t, i), ds);
          zi();
        }
        e = fd(t, e, l);
      } else
        ((t = u.treeContext),
          (Rt = Je(i.nextSibling)),
          (ue = e),
          (ft = !0),
          (Hl = null),
          (Ze = !1),
          t !== null && Fo(e, t),
          (e = ii(e, a)),
          (e.flags |= 134221824));
      return e;
    }
    return (
      (t = pl(t.child, { mode: a.mode, children: a.children })),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function $a(t, e) {
    var l = e.ref;
    if (l === null) t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object") throw Error(d(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function ms(t, e, l, a, n) {
    return (
      ha(e),
      (l = kc(t, e, l, a, void 0, n)),
      (a = Fc()),
      t !== null && !Ft
        ? ($c(t, e, n), Nl(t, e, n))
        : (ft && a && Lu(e), (e.flags |= 1), Wt(t, e, l, n), e.child)
    );
  }
  function od(t, e, l, a, n, u) {
    return (
      ha(e),
      (e.updateQueue = null),
      (l = mr(e, a, l, n)),
      dr(t),
      (a = Fc()),
      t !== null && !Ft
        ? ($c(t, e, u), Nl(t, e, u))
        : (ft && a && Lu(e), (e.flags |= 1), Wt(t, e, l, u), e.child)
    );
  }
  function rd(t, e, l, a, n) {
    if ((ha(e), e.stateNode === null)) {
      var u = Ya,
        i = l.contextType;
      (typeof i == "object" && i !== null && (u = re(i)),
        (u = new l(a, u)),
        (e.memoizedState =
          u.state !== null && u.state !== void 0 ? u.state : null),
        (u.updater = os),
        (e.stateNode = u),
        (u._reactInternals = e),
        (u = e.stateNode),
        (u.props = a),
        (u.state = e.memoizedState),
        (u.refs = {}),
        Bc(e),
        (i = l.contextType),
        (u.context = typeof i == "object" && i !== null ? re(i) : Ya),
        (u.state = e.memoizedState),
        (i = l.getDerivedStateFromProps),
        typeof i == "function" && (fs(e, l, i, a), (u.state = e.memoizedState)),
        typeof l.getDerivedStateFromProps == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function" ||
          (typeof u.UNSAFE_componentWillMount != "function" &&
            typeof u.componentWillMount != "function") ||
          ((i = u.state),
          typeof u.componentWillMount == "function" && u.componentWillMount(),
          typeof u.UNSAFE_componentWillMount == "function" &&
            u.UNSAFE_componentWillMount(),
          i !== u.state && os.enqueueReplaceState(u, u.state, null),
          Yn(e, a, u, n),
          Bn(),
          (u.state = e.memoizedState)),
        typeof u.componentDidMount == "function" && (e.flags |= 4194308),
        (a = !0));
    } else if (t === null) {
      u = e.stateNode;
      var c = e.memoizedProps,
        r = xa(l, c);
      u.props = r;
      var y = u.context,
        x = l.contextType;
      ((i = Ya), typeof x == "object" && x !== null && (i = re(x)));
      var E = l.getDerivedStateFromProps;
      ((x =
        typeof E == "function" ||
        typeof u.getSnapshotBeforeUpdate == "function"),
        (c = e.pendingProps !== c),
        x ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((c || y !== i) && Pr(e, u, a, i)),
        (Bl = !1));
      var v = e.memoizedState;
      ((u.state = v),
        Yn(e, a, u, n),
        Bn(),
        (y = e.memoizedState),
        c || v !== y || Bl
          ? (typeof E == "function" && (fs(e, l, E, a), (y = e.memoizedState)),
            (r = Bl || $r(e, l, r, a, v, y, i))
              ? (x ||
                  (typeof u.UNSAFE_componentWillMount != "function" &&
                    typeof u.componentWillMount != "function") ||
                  (typeof u.componentWillMount == "function" &&
                    u.componentWillMount(),
                  typeof u.UNSAFE_componentWillMount == "function" &&
                    u.UNSAFE_componentWillMount()),
                typeof u.componentDidMount == "function" &&
                  (e.flags |= 4194308))
              : (typeof u.componentDidMount == "function" &&
                  (e.flags |= 4194308),
                (e.memoizedProps = a),
                (e.memoizedState = y)),
            (u.props = a),
            (u.state = y),
            (u.context = i),
            (a = r))
          : (typeof u.componentDidMount == "function" && (e.flags |= 4194308),
            (a = !1)));
    } else {
      ((u = e.stateNode),
        Yc(t, e),
        (i = e.memoizedProps),
        (x = xa(l, i)),
        (u.props = x),
        (E = e.pendingProps),
        (v = u.context),
        (y = l.contextType),
        (r = Ya),
        typeof y == "object" && y !== null && (r = re(y)),
        (c = l.getDerivedStateFromProps),
        (y =
          typeof c == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function") ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((i !== E || v !== r) && Pr(e, u, a, r)),
        (Bl = !1),
        (v = e.memoizedState),
        (u.state = v),
        Yn(e, a, u, n),
        Bn());
      var S = e.memoizedState;
      i !== E ||
      v !== S ||
      Bl ||
      (t !== null && t.dependencies !== null && Qu(t.dependencies))
        ? (typeof c == "function" && (fs(e, l, c, a), (S = e.memoizedState)),
          (x =
            Bl ||
            $r(e, l, x, a, v, S, r) ||
            (t !== null && t.dependencies !== null && Qu(t.dependencies)))
            ? (y ||
                (typeof u.UNSAFE_componentWillUpdate != "function" &&
                  typeof u.componentWillUpdate != "function") ||
                (typeof u.componentWillUpdate == "function" &&
                  u.componentWillUpdate(a, S, r),
                typeof u.UNSAFE_componentWillUpdate == "function" &&
                  u.UNSAFE_componentWillUpdate(a, S, r)),
              typeof u.componentDidUpdate == "function" && (e.flags |= 4),
              typeof u.getSnapshotBeforeUpdate == "function" &&
                (e.flags |= 1024))
            : (typeof u.componentDidUpdate != "function" ||
                (i === t.memoizedProps && v === t.memoizedState) ||
                (e.flags |= 4),
              typeof u.getSnapshotBeforeUpdate != "function" ||
                (i === t.memoizedProps && v === t.memoizedState) ||
                (e.flags |= 1024),
              (e.memoizedProps = a),
              (e.memoizedState = S)),
          (u.props = a),
          (u.state = S),
          (u.context = r),
          (a = x))
        : (typeof u.componentDidUpdate != "function" ||
            (i === t.memoizedProps && v === t.memoizedState) ||
            (e.flags |= 4),
          typeof u.getSnapshotBeforeUpdate != "function" ||
            (i === t.memoizedProps && v === t.memoizedState) ||
            (e.flags |= 1024),
          (a = !1));
    }
    return (
      (u = a),
      $a(t, e),
      (a = (e.flags & 128) !== 0),
      u || a
        ? ((u = e.stateNode),
          (l =
            a && typeof l.getDerivedStateFromError != "function"
              ? null
              : u.render()),
          (e.flags |= 1),
          t !== null && a
            ? ((e.child = Sa(e, t.child, null, n)),
              (e.child = Sa(e, null, l, n)))
            : Wt(t, e, l, n),
          (e.memoizedState = u.state),
          (t = e.child))
        : (t = Nl(t, e, n)),
      t
    );
  }
  function dd(t, e, l, a) {
    return (ra(), (e.flags |= 256), Wt(t, e, l, a), e.child);
  }
  var hs = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function vs(t) {
    return { baseLanes: t, cachePool: er() };
  }
  function gs(t, e, l) {
    return ((t = t !== null ? t.childLanes & ~l : 0), e && (t |= qe), t);
  }
  function md(t, e, l) {
    var a = e.pendingProps,
      n = !1,
      u = (e.flags & 128) !== 0,
      i;
    if (
      ((i = u) ||
        (i =
          t !== null && t.memoizedState === null ? !1 : (me.current & 2) !== 0),
      i && ((n = !0), (e.flags &= -129)),
      (i = (e.flags & 32) !== 0),
      (e.flags &= -33),
      t === null)
    ) {
      if (ft) {
        if (
          (n ? Xl(e) : Vl(),
          (t = Rt)
            ? ((t = Hm(t, Ze)),
              (t = t !== null && t.data !== "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: Rl !== null ? { id: ll, overflow: al } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = Ko(t)),
                (l.return = e),
                (e.child = l),
                (ue = e),
                (Rt = null)))
            : (t = null),
          t === null)
        )
          throw wl(e);
        return (gf(t) ? (e.lanes = 32) : (e.lanes = 536870912), null);
      }
      return (
        (u = a.children),
        (a = a.fallback),
        n
          ? (Vl(),
            (n = e.mode),
            (u = ci({ mode: "hidden", children: u }, n)),
            (a = oa(a, n, l, null)),
            (u.return = e),
            (a.return = e),
            (u.sibling = a),
            (e.child = u),
            (a = e.child),
            (a.memoizedState = vs(l)),
            (a.childLanes = gs(t, i, l)),
            (e.memoizedState = hs),
            Zn(null, a))
          : (Xl(e), ys(e, u))
      );
    }
    var c = t.memoizedState;
    if (c !== null) {
      var r = c.dehydrated;
      if (r !== null) return o0(t, e, u, i, a, r, c, l);
    }
    return n
      ? (Vl(),
        (n = a.fallback),
        (u = e.mode),
        (c = t.child),
        (r = c.sibling),
        (a = pl(c, { mode: "hidden", children: a.children })),
        (a.subtreeFlags = c.subtreeFlags & 1206910976),
        r !== null ? (n = pl(r, n)) : ((n = oa(n, u, l, null)), (n.flags |= 2)),
        (n.return = e),
        (a.return = e),
        (a.sibling = n),
        (e.child = a),
        Zn(null, a),
        (a = e.child),
        (n = t.child.memoizedState),
        n === null
          ? (n = vs(l))
          : ((u = n.cachePool),
            u !== null
              ? ((c = Jt._currentValue),
                (u = u.parent !== c ? { parent: c, pool: c } : u))
              : (u = er()),
            (n = { baseLanes: n.baseLanes | l, cachePool: u })),
        (a.memoizedState = n),
        (a.childLanes = gs(t, i, l)),
        (e.memoizedState = hs),
        Zn(t.child, a))
      : (Xl(e),
        (l = t.child),
        (t = l.sibling),
        (l = pl(l, { mode: "visible", children: a.children })),
        (l.return = e),
        (l.sibling = null),
        t !== null &&
          ((i = e.deletions),
          i === null ? ((e.deletions = [t]), (e.flags |= 16)) : i.push(t)),
        (e.child = l),
        (e.memoizedState = null),
        l);
  }
  function ys(t, e) {
    return (
      (e = ci({ mode: "visible", children: e }, t.mode)),
      (e.return = t),
      (t.child = e)
    );
  }
  function ci(t, e) {
    return ((t = Ne(22, t, null, e)), (t.lanes = 0), t);
  }
  function si(t, e, l) {
    return (
      Sa(e, t.child, null, l),
      (t = ys(e, e.pendingProps.children)),
      (t.flags |= 2),
      (e.memoizedState = null),
      t
    );
  }
  function o0(t, e, l, a, n, u, i, c) {
    if (l)
      return e.flags & 256
        ? (Xl(e), (e.flags &= -257), si(t, e, c))
        : e.memoizedState !== null
          ? (Vl(), (e.child = t.child), (e.flags |= 128), null)
          : (Vl(),
            (u = n.fallback),
            (i = e.mode),
            (n = ci({ mode: "visible", children: n.children }, i)),
            (u = oa(u, i, c, null)),
            (u.flags |= 2),
            (n.return = e),
            (u.return = e),
            (n.sibling = u),
            (e.child = n),
            Sa(e, t.child, null, c),
            (n = e.child),
            (n.memoizedState = vs(c)),
            (n.childLanes = gs(t, a, c)),
            (e.memoizedState = hs),
            Zn(null, n));
    if ((Xl(e), gf(u))) {
      if (((a = u.nextSibling && u.nextSibling.dataset), a)) var r = a.dgst;
      return (
        (a = r),
        a !== "" &&
          ((n = Error(d(419))),
          (n.stack = ""),
          (n.digest = a),
          Un({ value: n, source: null, stack: null })),
        si(t, e, c)
      );
    }
    if ((Ft || ma(t, e, c, !1), (a = (c & t.childLanes) !== 0), Ft || a)) {
      if (Gl.current !== null) return si(t, e, c);
      if (
        ((a = Dt), a !== null && ((n = kf(a, c)), n !== 0 && n !== i.retryLane))
      )
        throw ((i.retryLane = n), fa(t, n), _e(a, t, n), ds);
      return (vf(u) || zi(), si(t, e, c));
    }
    return vf(u)
      ? ((e.flags |= 192), (e.child = t.child), null)
      : ((t = i.treeContext),
        (Rt = Je(u.nextSibling)),
        (ue = e),
        (ft = !0),
        (Hl = null),
        (Ze = !1),
        t !== null && Fo(e, t),
        (e = ys(e, n.children)),
        (e.flags |= 134221824),
        e);
  }
  function hd(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    (a !== null && (a.lanes |= e), Yu(t.return, e, l));
  }
  function vd(t) {
    for (var e = null; t !== null;) {
      var l = t.alternate;
      (l !== null && Fu(l) === null && (e = t), (t = t.sibling));
    }
    return e;
  }
  function fi(t, e, l, a, n, u) {
    var i = t.memoizedState;
    i === null
      ? (t.memoizedState = {
          isBackwards: e,
          rendering: null,
          renderingStartTime: 0,
          last: a,
          tail: l,
          tailMode: n,
          treeForkCount: u,
        })
      : ((i.isBackwards = e),
        (i.rendering = null),
        (i.renderingStartTime = 0),
        (i.last = a),
        (i.tail = l),
        (i.tailMode = n),
        (i.treeForkCount = u));
  }
  function ps(t) {
    var e = t.child;
    for (t.child = null; e !== null;) {
      var l = e.sibling;
      ((e.sibling = t.child), (t.child = e), (e = l));
    }
  }
  function Ss(t, e, l) {
    var a = e.pendingProps,
      n = a.revealOrder,
      u = a.tail;
    a = a.children;
    var i = me.current;
    if (e.flags & 128) return (Qn(e, i), null);
    var c = (i & 2) !== 0;
    if (
      (c ? ((i = (i & 1) | 2), (e.flags |= 128)) : (i &= 1),
      Qn(e, i),
      n === "backwards" && t !== null
        ? (ps(t), Wt(t, e, a, l), ps(t))
        : Wt(t, e, a, l),
      (a = ft ? Dn : 0),
      !c && t !== null && (t.flags & 128) !== 0)
    )
      t: for (t = e.child; t !== null;) {
        if (t.tag === 13) t.memoizedState !== null && hd(t, l, e);
        else if (t.tag === 19) hd(t, l, e);
        else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) break t;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    switch (n) {
      case "backwards":
        ((l = vd(e.child)),
          l === null
            ? ((n = e.child), (e.child = null))
            : ((n = l.sibling), (l.sibling = null), ps(e)),
          fi(e, !0, n, null, u, a));
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = e.child, e.child = null; n !== null;) {
          if (((t = n.alternate), t !== null && Fu(t) === null)) {
            e.child = n;
            break;
          }
          ((t = n.sibling), (n.sibling = l), (l = n), (n = t));
        }
        fi(e, !0, l, null, u, a);
        break;
      case "together":
        fi(e, !1, null, null, void 0, a);
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        ((l = vd(e.child)),
          l === null
            ? ((n = e.child), (e.child = null))
            : ((n = l.sibling), (l.sibling = null)),
          fi(e, !1, n, l, u, a));
    }
    return e.child;
  }
  function gd(t, e, l) {
    var a = e.pendingProps;
    return (ql(e, e.type, a.value), Wt(t, e, a.children, l), e.child);
  }
  function Nl(t, e, l) {
    if (
      (t !== null && (e.dependencies = t.dependencies),
      (kl |= e.lanes),
      (l & e.childLanes) === 0)
    )
      if (t !== null) {
        if ((ma(t, e, l, !1), (l & e.childLanes) === 0)) return null;
      } else return null;
    if (t !== null && e.child !== t.child) throw Error(d(153));
    if (e.child !== null) {
      for (
        t = e.child, l = pl(t, t.pendingProps), e.child = l, l.return = e;
        t.sibling !== null;
      )
        ((t = t.sibling),
          (l = l.sibling = pl(t, t.pendingProps)),
          (l.return = e));
      l.sibling = null;
    }
    return e.child;
  }
  function bs(t, e) {
    return (t.lanes & e) !== 0
      ? !0
      : ((t = t.dependencies), !!(t !== null && Qu(t)));
  }
  function r0(t, e, l) {
    switch (e.tag) {
      case 3:
        (wt(e, e.stateNode.containerInfo),
          ql(e, Jt, t.memoizedState.cache),
          ra());
        break;
      case 27:
      case 5:
        Ji(e);
        break;
      case 4:
        wt(e, e.stateNode.containerInfo);
        break;
      case 10:
        ql(e, e.type, e.memoizedProps.value);
        break;
      case 31:
        if (e.memoizedState !== null) return ((e.flags |= 128), Zc(e), null);
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null) return (Xl(e), (e.flags |= 128), null);
          a = ma(t, e, l, !1);
          var n = e.child.childLanes;
          return a || (l & n) !== 0
            ? md(t, e, l)
            : (Xl(e), (t = Nl(t, e, l)), t !== null ? t.sibling : null);
        }
        Xl(e);
        break;
      case 19:
        if (e.flags & 128) return Ss(t, e, l);
        if (
          ((n = (t.flags & 128) !== 0),
          (a = (l & e.childLanes) !== 0),
          a || (ma(t, e, l, !1), (a = (l & e.childLanes) !== 0)),
          n)
        ) {
          if (a) return Ss(t, e, l);
          e.flags |= 128;
        }
        if (
          ((n = e.memoizedState),
          n !== null &&
            ((n.rendering = null), (n.tail = null), (n.lastEffect = null)),
          Qn(e, me.current),
          a)
        )
          break;
        return null;
      case 22:
        return ((e.lanes = 0), cd(t, e, l, e.pendingProps));
      case 24:
        ql(e, Jt, t.memoizedState.cache);
    }
    return Nl(t, e, l);
  }
  function yd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps) Ft = !0;
      else {
        if (!bs(t, l) && (e.flags & 128) === 0) return ((Ft = !1), r0(t, e, l));
        Ft = (t.flags & 131072) !== 0;
      }
    else ((Ft = !1), ft && (e.flags & 1048576) !== 0 && ko(e, Dn, e.index));
    switch (((e.lanes = 0), e.tag)) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (((t = ya(e.elementType)), (e.type = t), typeof t == "function"))
            Cc(t)
              ? ((a = xa(t, a)), (e.tag = 1), (e = rd(null, e, t, a, l)))
              : ((e.tag = 0), (e = ms(null, e, t, a, l)));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === O) {
                ((e.tag = 11), (e = nd(null, e, t, a, l)));
                break t;
              } else if (n === bt) {
                ((e.tag = 14), (e = ud(null, e, t, a, l)));
                break t;
              } else if (n === rt) {
                ((e.tag = 10), (e.type = t), (e = gd(null, e, l)));
                break t;
              }
            }
            throw ((e = Y(t) || t), Error(d(306, e, "")));
          }
        }
        return e;
      case 0:
        return ms(t, e, e.type, e.pendingProps, l);
      case 1:
        return ((a = e.type), (n = xa(a, e.pendingProps)), rd(t, e, a, n, l));
      case 3:
        t: {
          if ((wt(e, e.stateNode.containerInfo), t === null))
            throw Error(d(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          ((n = u.element), Yc(t, e), Yn(e, a, null, l));
          var i = e.memoizedState;
          if (
            ((a = i.cache),
            ql(e, Jt, a),
            a !== u.cache && Rc(e, [Jt], l, !0),
            Bn(),
            (a = i.element),
            u.isDehydrated)
          )
            if (
              ((u = { element: a, isDehydrated: !1, cache: i.cache }),
              (e.updateQueue.baseState = u),
              (e.memoizedState = u),
              e.flags & 256)
            ) {
              e = dd(t, e, a, l);
              break t;
            } else if (a !== n) {
              ((n = Ge(Error(d(424)), e)), Un(n), (e = dd(t, e, a, l)));
              break t;
            } else
              for (
                t = e.stateNode.containerInfo,
                  t.nodeType === 9
                    ? (t = t.body)
                    : (t = t.nodeName === "HTML" ? t.ownerDocument.body : t),
                  Rt = Je(t.firstChild),
                  ue = e,
                  ft = !0,
                  Hl = null,
                  Ze = !0,
                  l = cr(e, null, a, l),
                  e.child = l;
                l;
              )
                ((l.flags = (l.flags & -3) | 134221824), (l = l.sibling));
          else {
            if ((ra(), a === n)) {
              e = Nl(t, e, l);
              break t;
            }
            Wt(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return (
          $a(t, e),
          t === null
            ? (l = Gm(e.type, null, e.pendingProps, null))
              ? (e.memoizedState = l)
              : ft || (e.stateNode = xm(e.type, e.pendingProps, q.current, e))
            : (e.memoizedState = Gm(
                e.type,
                t.memoizedProps,
                e.pendingProps,
                t.memoizedState,
              )),
          null
        );
      case 27:
        return (
          Ji(e),
          t === null &&
            ft &&
            ((a = e.stateNode = Lm(e.type, e.pendingProps, q.current)),
            (ue = e),
            (Ze = !0),
            (n = Rt),
            Il(e.type) ? ((yf = n), (Rt = Je(a.firstChild))) : (Rt = n)),
          Wt(t, e, e.pendingProps.children, l),
          $a(t, e),
          t === null && (e.flags |= 4194304),
          e.child
        );
      case 5:
        return (
          t === null &&
            ft &&
            ((n = a = Rt) &&
              ((a = ug(a, e.type, e.pendingProps, Ze)),
              a !== null
                ? ((e.stateNode = a),
                  (ue = e),
                  (Rt = Je(a.firstChild)),
                  (Ze = !1),
                  (n = !0))
                : (n = !1)),
            n || wl(e)),
          Ji(e),
          (n = e.type),
          (u = e.pendingProps),
          (i = t !== null ? t.memoizedProps : null),
          (a = u.children),
          sf(n, u) ? (a = null) : i !== null && sf(n, i) && (e.flags |= 32),
          e.memoizedState !== null &&
            ((n = kc(t, e, t0, null, null, l)), (vn._currentValue = n)),
          $a(t, e),
          Wt(t, e, a, l),
          e.child
        );
      case 6:
        return (
          t === null &&
            ft &&
            ((t = l = Rt) &&
              ((l = ig(l, e.pendingProps, Ze)),
              l !== null
                ? ((e.stateNode = l), (ue = e), (Rt = null), (t = !0))
                : (t = !1)),
            t || wl(e)),
          null
        );
      case 13:
        return md(t, e, l);
      case 4:
        return (
          wt(e, e.stateNode.containerInfo),
          (a = e.pendingProps),
          t === null ? (e.child = Sa(e, null, a, l)) : Wt(t, e, a, l),
          e.child
        );
      case 11:
        return nd(t, e, e.type, e.pendingProps, l);
      case 7:
        return ((a = e.pendingProps), $a(t, e), Wt(t, e, a, l), e.child);
      case 8:
        return (Wt(t, e, e.pendingProps.children, l), e.child);
      case 12:
        return (Wt(t, e, e.pendingProps.children, l), e.child);
      case 10:
        return gd(t, e, l);
      case 9:
        return (
          (n = e.type._context),
          (a = e.pendingProps.children),
          ha(e),
          (n = re(n)),
          (a = a(n)),
          (e.flags |= 1),
          Wt(t, e, a, l),
          e.child
        );
      case 14:
        return ud(t, e, e.type, e.pendingProps, l);
      case 15:
        return id(t, e, e.type, e.pendingProps, l);
      case 19:
        return Ss(t, e, l);
      case 31:
        return f0(t, e, l);
      case 22:
        return cd(t, e, l, e.pendingProps);
      case 24:
        return (
          ha(e),
          (a = re(Jt)),
          t === null
            ? ((n = qc()),
              n === null &&
                ((n = Dt),
                (u = Hc()),
                (n.pooledCache = u),
                u.refCount++,
                u !== null && (n.pooledCacheLanes |= l),
                (n = u)),
              (e.memoizedState = { parent: a, cache: n }),
              Bc(e),
              ql(e, Jt, n))
            : ((t.lanes & l) !== 0 && (Yc(t, e), Yn(e, null, null, l), Bn()),
              (n = t.memoizedState),
              (u = e.memoizedState),
              n.parent !== a
                ? ((n = { parent: a, cache: a }),
                  (e.memoizedState = n),
                  e.lanes === 0 &&
                    (e.memoizedState = e.updateQueue.baseState = n),
                  ql(e, Jt, a))
                : ((a = u.cache),
                  ql(e, Jt, a),
                  a !== n.cache && Rc(e, [Jt], l, !0))),
          Wt(t, e, e.pendingProps.children, l),
          e.child
        );
      case 30:
        return (
          e.stateNode === null &&
            (e.stateNode = {
              autoName: null,
              paired: null,
              clones: null,
              ref: null,
            }),
          (a = e.pendingProps),
          a.name != null && a.name !== "auto"
            ? (e.flags |= t === null ? 18882560 : 18874368)
            : ft && Lu(e),
          t !== null && t.memoizedProps.name !== a.name
            ? (e.flags |= 4194816)
            : $a(t, e),
          Wt(t, e, a.children, l),
          e.child
        );
      case 29:
        throw e.pendingProps;
    }
    throw Error(d(156, e.tag));
  }
  function Al(t) {
    t.flags |= 4;
  }
  function xs(t, e, l, a, n) {
    var u;
    if (
      ((u = (t.mode & 32) !== 0) &&
        (u =
          l === null
            ? Km(e, a)
            : Km(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)),
      u)
    ) {
      if (((t.flags |= 16777216), (n & 335544128) === n))
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Id()) t.flags |= 8192;
        else throw ((pa = Zu), Lc);
    } else t.flags &= -16777217;
  }
  function pd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (((t.flags |= 16777216), !Jm(e)))
      if (Id()) t.flags |= 8192;
      else throw ((pa = Zu), Lc);
  }
  function oi(t, e) {
    (e !== null && (t.flags |= 4),
      t.flags & 16384 &&
        ((e = t.tag !== 22 ? Zf() : 536870912), (t.lanes |= e), (en |= e)));
  }
  function Kn(t, e) {
    if (!ft)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = t.tail, a = null; l !== null;)
            (l.alternate !== null && (a = l), (l = l.sibling));
          a === null
            ? e || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (a.sibling = null);
          break;
        default:
          for (e = t.tail, l = null; e !== null;)
            (e.alternate !== null && (l = e), (e = e.sibling));
          l === null ? (t.tail = null) : (l.sibling = null);
      }
  }
  function Ht(t) {
    var e = t.alternate !== null && t.alternate.child === t.child,
      l = 0,
      a = 0;
    if (e)
      for (var n = t.child; n !== null;)
        ((l |= n.lanes | n.childLanes),
          (a |= n.subtreeFlags & 1206910976),
          (a |= n.flags & 1206910976),
          (n.return = t),
          (n = n.sibling));
    else
      for (n = t.child; n !== null;)
        ((l |= n.lanes | n.childLanes),
          (a |= n.subtreeFlags),
          (a |= n.flags),
          (n.return = t),
          (n = n.sibling));
    return ((t.subtreeFlags |= a), (t.childLanes = l), e);
  }
  function d0(t, e, l) {
    var a = e.pendingProps;
    switch ((Oc(e), e.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (Ht(e), null);
      case 1:
        return (Ht(e), null);
      case 3:
        return (
          (l = e.stateNode),
          (a = null),
          t !== null && (a = t.memoizedState.cache),
          e.memoizedState.cache !== a && (e.flags |= 2048),
          xl(Jt),
          fe(),
          l.pendingContext &&
            ((l.context = l.pendingContext), (l.pendingContext = null)),
          (t === null || t.child === null) &&
            (Xa(e)
              ? Al(e)
              : t === null ||
                (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                ((e.flags |= 1024), Dc())),
          Ht(e),
          null
        );
      case 26:
        var n = e.type,
          u = e.memoizedState;
        return (
          t === null
            ? (Al(e),
              u !== null ? (Ht(e), pd(e, u)) : (Ht(e), xs(e, n, null, a, l)))
            : u
              ? u !== t.memoizedState
                ? (Al(e), Ht(e), pd(e, u))
                : (Ht(e), (e.flags &= -16777217))
              : ((t = t.memoizedProps),
                t !== a && Al(e),
                Ht(e),
                xs(e, n, t, a, l)),
          null
        );
      case 27:
        if (
          (vu(e),
          (l = q.current),
          (n = e.type),
          t !== null && e.stateNode != null)
        )
          t.memoizedProps !== a && Al(e);
        else {
          if (!a) {
            if (e.stateNode === null) throw Error(d(166));
            return (Ht(e), (e.subtreeFlags &= -33554433), null);
          }
          ((t = N.current),
            Xa(e) ? $o(e) : ((t = Lm(n, a, l)), (e.stateNode = t), Al(e)));
        }
        return (Ht(e), (e.subtreeFlags &= -33554433), null);
      case 5:
        if ((vu(e), (n = e.type), t !== null && e.stateNode != null))
          t.memoizedProps !== a && Al(e);
        else {
          if (!a) {
            if (e.stateNode === null) throw Error(d(166));
            return (Ht(e), (e.subtreeFlags &= -33554433), null);
          }
          if (((u = N.current), Xa(e))) $o(e);
          else {
            var i = au(q.current);
            switch (u) {
              case 1:
                u = i.createElementNS("http://www.w3.org/2000/svg", n);
                break;
              case 2:
                u = i.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                break;
              default:
                switch (n) {
                  case "svg":
                    u = i.createElementNS("http://www.w3.org/2000/svg", n);
                    break;
                  case "math":
                    u = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n,
                    );
                    break;
                  case "script":
                    ((u = i.createElement("div")),
                      (u.innerHTML = "<script><\/script>"),
                      (u = u.removeChild(u.firstChild)));
                    break;
                  case "select":
                    ((u =
                      typeof a.is == "string"
                        ? i.createElement("select", { is: a.is })
                        : i.createElement("select")),
                      a.multiple
                        ? (u.multiple = !0)
                        : a.size && (u.size = a.size));
                    break;
                  default:
                    u =
                      typeof a.is == "string"
                        ? i.createElement(n, { is: a.is })
                        : i.createElement(n);
                }
            }
            ((u[oe] = e), (u[Ee] = a));
            t: for (i = e.child; i !== null;) {
              if (i.tag === 5 || i.tag === 6) u.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                ((i.child.return = i), (i = i.child));
                continue;
              }
              if (i === e) break t;
              for (; i.sibling === null;) {
                if (i.return === null || i.return === e) break t;
                i = i.return;
              }
              ((i.sibling.return = i.return), (i = i.sibling));
            }
            e.stateNode = u;
            t: switch ((ve(u, n, a), n)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && Al(e);
          }
        }
        return (
          Ht(e),
          (e.subtreeFlags &= -33554433),
          xs(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, l),
          null
        );
      case 6:
        if (t && e.stateNode != null) t.memoizedProps !== a && Al(e);
        else {
          if (typeof a != "string" && e.stateNode === null) throw Error(d(166));
          if (((t = q.current), Xa(e))) {
            if (
              ((t = e.stateNode),
              (l = e.memoizedProps),
              (a = null),
              (n = ue),
              n !== null)
            )
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            ((t[oe] = e),
              (t = !!(
                t.nodeValue === l ||
                (a !== null && a.suppressHydrationWarning === !0) ||
                ym(t.nodeValue, l)
              )),
              t || wl(e, !0));
          } else
            ((t = au(t).createTextNode(a)), (t[oe] = e), (e.stateNode = t));
        }
        return (Ht(e), null);
      case 31:
        if (((l = e.memoizedState), t === null || t.memoizedState !== null)) {
          if (((a = Xa(e)), l !== null)) {
            if (t === null) {
              if (!a) throw Error(d(318));
              if (
                ((t = e.memoizedState),
                (t = t !== null ? t.dehydrated : null),
                !t)
              )
                throw Error(d(557));
              t[oe] = e;
            } else
              (ra(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4));
            (Ht(e), (t = !1));
          } else
            ((l = Dc()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = l),
              (t = !0));
          if (!t) return e.flags & 256 ? (Re(e), e) : (Re(e), null);
          if ((e.flags & 128) !== 0) throw Error(d(558));
        }
        return (Ht(e), null);
      case 13:
        if (
          ((a = e.memoizedState),
          t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (((n = Xa(e)), a !== null && a.dehydrated !== null)) {
            if (t === null) {
              if (!n) throw Error(d(318));
              if (
                ((n = e.memoizedState),
                (n = n !== null ? n.dehydrated : null),
                !n)
              )
                throw Error(d(317));
              n[oe] = e;
            } else
              (ra(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4));
            (Ht(e), (n = !1));
          } else
            ((n = Dc()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = n),
              (n = !0));
          if (!n) return e.flags & 256 ? (Re(e), e) : (Re(e), null);
        }
        return (
          Re(e),
          (e.flags & 128) !== 0
            ? ((e.lanes = l), e)
            : ((l = a !== null),
              (t = t !== null && t.memoizedState !== null),
              l &&
                ((a = e.child),
                (n = null),
                a.alternate !== null &&
                  a.alternate.memoizedState !== null &&
                  a.alternate.memoizedState.cachePool !== null &&
                  (n = a.alternate.memoizedState.cachePool.pool),
                (u = null),
                a.memoizedState !== null &&
                  a.memoizedState.cachePool !== null &&
                  (u = a.memoizedState.cachePool.pool),
                u !== n && (a.flags |= 2048)),
              l !== t && l && (e.child.flags |= 8192),
              oi(e, e.updateQueue),
              Ht(e),
              null)
        );
      case 4:
        return (
          fe(),
          t === null && lf(e.stateNode.containerInfo),
          (e.flags |= 67108864),
          Ht(e),
          null
        );
      case 10:
        return (xl(e.type), Ht(e), null);
      case 19:
        if ((Kc(e), (a = e.memoizedState), a === null)) return (Ht(e), null);
        if (((n = (e.flags & 128) !== 0), (u = a.rendering), u === null))
          if (n) Kn(a, !1);
          else {
            if (Xt !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = e.child; t !== null;) {
                if (((u = Fu(t)), u !== null)) {
                  for (
                    e.flags |= 128,
                      Kn(a, !1),
                      t = u.updateQueue,
                      e.updateQueue = t,
                      oi(e, t),
                      e.subtreeFlags = 0,
                      t = l,
                      l = e.child;
                    l !== null;
                  )
                    (Zo(l, t), (l = l.sibling));
                  return (
                    Qn(e, (me.current & 1) | 2),
                    ft && Sl(e, a.treeForkCount),
                    e.child
                  );
                }
                t = t.sibling;
              }
            a.tail !== null &&
              je() > Ti &&
              ((e.flags |= 128), (n = !0), Kn(a, !1), (e.lanes = 4194304));
          }
        else {
          if (!n)
            if (((t = Fu(u)), t !== null)) {
              if (
                ((e.flags |= 128),
                (n = !0),
                (t = t.updateQueue),
                (e.updateQueue = t),
                oi(e, t),
                Kn(a, !0),
                a.tail === null &&
                  a.tailMode !== "collapsed" &&
                  a.tailMode !== "visible" &&
                  !u.alternate &&
                  !ft)
              )
                return (Ht(e), null);
            } else
              2 * je() - a.renderingStartTime > Ti &&
                l !== 536870912 &&
                ((e.flags |= 128), (n = !0), Kn(a, !1), (e.lanes = 4194304));
          a.isBackwards
            ? ((u.sibling = e.child), (e.child = u))
            : ((t = a.last),
              t !== null ? (t.sibling = u) : (e.child = u),
              (a.last = u));
        }
        if (a.tail !== null) {
          t = a.tail;
          t: {
            for (l = t; l !== null;) {
              if (l.alternate !== null) {
                l = !1;
                break t;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return (
            (a.rendering = t),
            (a.tail = t.sibling),
            (a.renderingStartTime = je()),
            (t.sibling = null),
            (u = me.current),
            (u = n ? (u & 1) | 2 : u & 1),
            a.tailMode === "visible" || a.tailMode === "collapsed" || !l || ft
              ? Qn(e, u)
              : ((l = u), jt(de, e), jt(me, l), ye === null && (ye = e)),
            ft && Sl(e, a.treeForkCount),
            t
          );
        }
        return (Ht(e), null);
      case 22:
      case 23:
        return (
          Re(e),
          Vc(),
          (a = e.memoizedState !== null),
          t !== null
            ? (t.memoizedState !== null) !== a && (e.flags |= 8192)
            : a && (e.flags |= 8192),
          a
            ? (l & 536870912) !== 0 &&
              (e.flags & 128) === 0 &&
              (Ht(e), e.subtreeFlags & 6 && (e.flags |= 8192))
            : Ht(e),
          (l = e.updateQueue),
          l !== null && oi(e, l.retryQueue),
          (l = null),
          t !== null &&
            t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (l = t.memoizedState.cachePool.pool),
          (a = null),
          e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (a = e.memoizedState.cachePool.pool),
          a !== l && (e.flags |= 2048),
          t !== null && Vt(ga),
          null
        );
      case 24:
        return (
          (l = null),
          t !== null && (l = t.memoizedState.cache),
          e.memoizedState.cache !== l && (e.flags |= 2048),
          xl(Jt),
          Ht(e),
          null
        );
      case 25:
        return null;
      case 30:
        return ((e.flags |= 33554432), Ht(e), null);
    }
    throw Error(d(156, e.tag));
  }
  function m0(t, e) {
    switch ((Oc(e), e.tag)) {
      case 1:
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 3:
        return (
          xl(Jt),
          fe(),
          (t = e.flags),
          (t & 65536) !== 0 && (t & 128) === 0
            ? ((e.flags = (t & -65537) | 128), e)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (vu(e), null);
      case 31:
        if (e.memoizedState !== null) {
          if ((Re(e), e.alternate === null)) throw Error(d(340));
          ra();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 13:
        if (
          (Re(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (e.alternate === null) throw Error(d(340));
          ra();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 19:
        return (
          Kc(e),
          (t = e.flags),
          t & 65536
            ? ((e.flags = (t & -65537) | 128),
              (t = e.memoizedState),
              t !== null && ((t.rendering = null), (t.tail = null)),
              (e.flags |= 4),
              e)
            : null
        );
      case 4:
        return (fe(), null);
      case 10:
        return (xl(e.type), null);
      case 22:
      case 23:
        return (
          Re(e),
          Vc(),
          t !== null && Vt(ga),
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 24:
        return (xl(Jt), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Sd(t, e) {
    switch ((Oc(e), e.tag)) {
      case 3:
        (xl(Jt), fe());
        break;
      case 26:
      case 27:
      case 5:
        vu(e);
        break;
      case 4:
        fe();
        break;
      case 31:
        e.memoizedState !== null && Re(e);
        break;
      case 13:
        Re(e);
        break;
      case 19:
        Kc(e);
        break;
      case 10:
        xl(e.type);
        break;
      case 22:
      case 23:
        (Re(e), Vc(), t !== null && Vt(ga));
        break;
      case 24:
        xl(Jt);
    }
  }
  function Jn(t, e) {
    try {
      var l = e.updateQueue,
        a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & t) === t) {
            a = void 0;
            var u = l.create,
              i = l.inst;
            ((a = u()), (i.destroy = a));
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (c) {
      Ct(e, e.return, c);
    }
  }
  function Zl(t, e, l) {
    try {
      var a = e.updateQueue,
        n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            var i = a.inst,
              c = i.destroy;
            if (c !== void 0) {
              ((i.destroy = void 0), (n = e));
              var r = l,
                y = c;
              try {
                y();
              } catch (x) {
                Ct(n, r, x);
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (x) {
      Ct(e, e.return, x);
    }
  }
  function bd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        fr(e, l);
      } catch (a) {
        Ct(t, t.return, a);
      }
    }
  }
  function xd(t, e, l) {
    ((l.props = xa(t.type, t.memoizedProps)), (l.state = t.memoizedState));
    try {
      l.componentWillUnmount();
    } catch (a) {
      Ct(t, e, a);
    }
  }
  function nl(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            var n = t.stateNode,
              u = gl(t.memoizedProps, n);
            ((n.ref === null || n.ref.name !== u) && (n.ref = _m(u)),
              (a = n.ref));
            break;
          case 7:
            if (t.stateNode === null) {
              var i = new Be(t);
              (b(t.child, !1, ag, i, void 0, void 0), (t.stateNode = i));
            }
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof l == "function" ? (t.refCleanup = l(a)) : (l.current = a);
      }
    } catch (c) {
      Ct(t, e, c);
    }
  }
  function he(t, e) {
    var l = t.ref,
      a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Ct(t, e, n);
        } finally {
          ((t.refCleanup = null),
            (t = t.alternate),
            t != null && (t.refCleanup = null));
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Ct(t, e, n);
        }
      else l.current = null;
  }
  function ri(t, e) {
    if (
      (t.tag === 5 || t.tag === 27 || t.tag === 6) &&
      t.alternate === null &&
      e !== null
    )
      for (var l = 0; l < e.length; l++) Rm(t.stateNode, e[l]);
  }
  function Td(t) {
    for (
      var e = t.return;
      e !== null && (Es(e) && Rm(t.stateNode, e.stateNode), !Ts(e));
    )
      e = e.return;
  }
  function kn(t) {
    for (
      var e = t.return;
      e !== null && (Es(e) && ng(t.stateNode, e.stateNode), !Ts(e));
    )
      e = e.return;
  }
  function Ts(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Es(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Ns(t) {
    var e = t.type,
      l = t.memoizedProps,
      a = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break t;
        case "img":
          l.src ? (a.src = l.src) : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      Ct(t, t.return, n);
    }
  }
  function As(t, e, l) {
    try {
      var a = t.stateNode;
      (B0(a, t.type, l, e), (a[Ee] = e));
    } catch (n) {
      Ct(t, t.return, n);
    }
  }
  function Ed(t) {
    return (
      t.tag === 5 ||
      t.tag === 3 ||
      t.tag === 26 ||
      (t.tag === 27 && Il(t.type)) ||
      t.tag === 4
    );
  }
  function zs(t) {
    t: for (;;) {
      for (; t.sibling === null;) {
        if (t.return === null || Ed(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;
      ) {
        if (
          (t.tag === 27 && Il(t.type)) ||
          t.flags & 2 ||
          t.child === null ||
          t.tag === 4
        )
          continue t;
        ((t.child.return = t), (t = t.child));
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Cs(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      ((n = t.stateNode),
        e
          ? (l.nodeType === 9
              ? l.body
              : l.nodeName === "HTML"
                ? l.ownerDocument.body
                : l
            ).insertBefore(n, e)
          : ((e =
              l.nodeType === 9
                ? l.body
                : l.nodeName === "HTML"
                  ? l.ownerDocument.body
                  : l),
            e.appendChild(n),
            (l = l._reactRootContainer),
            l != null || e.onclick !== null || (e.onclick = el)),
        ri(t, a),
        (xt = !0));
    else if (
      n !== 4 &&
      (n === 27 &&
        (ri(t, a), (a = null), Il(t.type) && ((l = t.stateNode), (e = null))),
      (t = t.child),
      t !== null)
    )
      for (Cs(t, e, l, a), t = t.sibling; t !== null;)
        (Cs(t, e, l, a), (t = t.sibling));
  }
  function di(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      ((n = t.stateNode),
        e ? l.insertBefore(n, e) : l.appendChild(n),
        ri(t, a),
        (xt = !0));
    else if (
      n !== 4 &&
      (n === 27 && (ri(t, a), (a = null), Il(t.type) && (l = t.stateNode)),
      (t = t.child),
      t !== null)
    )
      for (di(t, e, l, a), t = t.sibling; t !== null;)
        (di(t, e, l, a), (t = t.sibling));
  }
  function Nd(t) {
    var e = t.stateNode,
      l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length;)
        e.removeAttributeNode(n[0]);
      (ve(e, a, l), (e[oe] = t), (e[Ee] = l));
    } catch (u) {
      Ct(t, t.return, u);
    }
  }
  var mi = !1,
    He = null;
  function Ad(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (mi = !0);
  }
  var ul = null;
  function zd() {
    var t = ul;
    return ((ul = null), t);
  }
  var Ae = 0;
  function Pa(t, e, l, a, n) {
    return ((Ae = 0), Cd(t.child, e, l, a, n));
  }
  function Cd(t, e, l, a, n) {
    for (var u = !1; t !== null;) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (a !== null) {
          var c = rf(i);
          (a.push(c), c.view && (u = !0));
        } else u || (rf(i).view && (u = !0));
        ((mi = !0), zm(i, Ae === 0 ? e : e + "_" + Ae, l), Ae++);
      } else
        (t.tag !== 22 || t.memoizedState === null) &&
          ((t.tag === 30 && n) || (Cd(t.child, e, l, a, n) && (u = !0)));
      t = t.sibling;
    }
    return u;
  }
  function il(t, e) {
    for (; t !== null;)
      (t.tag === 5
        ? Cm(t.stateNode, t.memoizedProps)
        : (t.tag !== 22 || t.memoizedState === null) &&
          ((t.tag === 30 && e) || il(t.child, e)),
        (t = t.sibling));
  }
  function hi(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null;) {
        if (
          (t.tag !== 22 || t.memoizedState === null) &&
          (hi(t),
          t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)
        ) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto") throw Error(d(544));
          var l = e.name;
          ((e = yl(e.default, e.share)),
            e !== "none" && (Pa(t, l, e, null, !1) || il(t.child, !1)));
        }
        t = t.sibling;
      }
  }
  function _s(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode,
        a = t.memoizedProps,
        n = gl(a, l),
        u = yl(a.default, l.paired ? a.share : a.enter);
      u !== "none"
        ? Pa(t, n, u, null, !1)
          ? (hi(t), l.paired || e || un(t, a.onEnter))
          : il(t.child, !1)
        : hi(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) (_s(t, e), (t = t.sibling));
    else hi(t);
  }
  function js(t) {
    if (He !== null && He.size !== 0) {
      var e = He;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null;) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps,
                a = l.name;
              if (a != null && a !== "auto") {
                var n = e.get(a);
                if (n !== void 0) {
                  var u = yl(l.default, l.share);
                  if (
                    (u !== "none" &&
                      (Pa(t, a, u, null, !1)
                        ? ((u = t.stateNode),
                          (n.paired = u),
                          (u.paired = n),
                          un(t, l.onShare))
                        : il(t.child, !1)),
                    e.delete(a),
                    e.size === 0)
                  )
                    break;
                }
              }
            }
            js(t);
          }
          t = t.sibling;
        }
    }
  }
  function Os(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps,
        l = gl(e, t.stateNode),
        a = He !== null ? He.get(l) : void 0,
        n = yl(e.default, a !== void 0 ? e.share : e.exit);
      (n !== "none" &&
        (Pa(t, l, n, null, !1)
          ? a !== void 0
            ? ((n = t.stateNode),
              (a.paired = n),
              (n.paired = a),
              He.delete(l),
              un(t, e.onShare))
            : un(t, e.onExit)
          : il(t.child, !1)),
        He !== null && js(t));
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) (Os(t), (t = t.sibling));
    else He !== null && js(t);
  }
  function _d(t) {
    for (t = t.child; t !== null;) {
      if (t.tag === 30) {
        var e = t.memoizedProps,
          l = gl(e, t.stateNode);
        ((e = yl(e.default, e.update)),
          (t.flags &= -5),
          e !== "none" && Pa(t, l, e, (t.memoizedState = []), !1));
      } else (t.subtreeFlags & 33554432) !== 0 && _d(t);
      t = t.sibling;
    }
  }
  function Ms(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null;) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && ((e.paired = null), il(t.child, !1));
          }
          Ms(t);
        }
        t = t.sibling;
      }
  }
  function vi(t) {
    if (t.tag === 30) ((t.stateNode.paired = null), il(t.child, !1), Ms(t));
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) (vi(t), (t = t.sibling));
    else Ms(t);
  }
  function jd(t) {
    for (t = t.child; t !== null;)
      (t.tag === 30
        ? il(t.child, !1)
        : (t.subtreeFlags & 33554432) !== 0 && jd(t),
        (t = t.sibling));
  }
  function Ds(t, e, l, a, n, u, i) {
    for (var c = !1; e !== null;) {
      if (e.tag === 5) {
        var r = e.stateNode;
        if (u !== null && Ae < u.length) {
          var y = u[Ae],
            x = rf(r);
          (y.view || x.view) && (c = !0);
          var E;
          if ((E = (t.flags & 4) === 0))
            if (x.clip) E = !0;
            else {
              E = y.rect;
              var v = x.rect;
              E =
                E.y !== v.y ||
                E.x !== v.x ||
                E.height !== v.height ||
                E.width !== v.width;
            }
          (E && (t.flags |= 4),
            x.abs
              ? (x = !y.abs)
              : ((y = y.rect),
                (x = x.rect),
                (x = y.height !== x.height || y.width !== x.width)),
            x && (t.flags |= 32));
        } else t.flags |= 32;
        ((t.flags & 4) !== 0 && zm(r, Ae === 0 ? l : l + "_" + Ae, n),
          (c && (t.flags & 4) !== 0) ||
            (ul === null && (ul = []),
            ul.push(r, Ae === 0 ? a : a + "_" + Ae, e.memoizedProps)),
          Ae++);
      } else
        (e.tag !== 22 || e.memoizedState === null) &&
          (e.tag === 30 && i
            ? (t.flags |= e.flags & 32)
            : Ds(t, e.child, l, a, n, u, i) && (c = !0));
      e = e.sibling;
    }
    return c;
  }
  function Od(t, e) {
    for (t = t.child; t !== null;) {
      if (t.tag === 30) {
        var l = t.memoizedProps,
          a = t.stateNode,
          n = gl(l, a),
          u = yl(l.default, l.update),
          i;
        ((i = t.memoizedState), (t.memoizedState = null), (a = t));
        var c = t.child;
        ((Ae = 0),
          (n = Ds(a, c, n, n, u, i, !1)),
          (t.flags & 4) !== 0 && n && un(t, l.onUpdate));
      } else (t.subtreeFlags & 33554432) !== 0 && Od(t);
      t = t.sibling;
    }
  }
  var ie = !1,
    Et = !1,
    cl = !1,
    Us = !1,
    Md = typeof WeakSet == "function" ? WeakSet : Set,
    ce = null,
    sl = !1,
    Fn = !1,
    gi = !1,
    Rs = !1;
  function h0(t, e, l) {
    if (((t = t.containerInfo), (uf = gn), (t = Ho(t)), bc(t))) {
      if ("selectionStart" in t)
        var a = { start: t.selectionStart, end: t.selectionEnd };
      else
        t: {
          a = ((a = t.ownerDocument) && a.defaultView) || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var u = n.anchorOffset,
              i = n.focusNode;
            n = n.focusOffset;
            try {
              (a.nodeType, i.nodeType);
            } catch {
              a = null;
              break t;
            }
            var c = 0,
              r = -1,
              y = -1,
              x = 0,
              E = 0,
              v = t,
              S = null;
            e: for (;;) {
              for (
                var D;
                v !== a || (u !== 0 && v.nodeType !== 3) || (r = c + u),
                  v !== i || (n !== 0 && v.nodeType !== 3) || (y = c + n),
                  v.nodeType === 3 && (c += v.nodeValue.length),
                  (D = v.firstChild) !== null;
              )
                ((S = v), (v = D));
              for (;;) {
                if (v === t) break e;
                if (
                  (S === a && ++x === u && (r = c),
                  S === i && ++E === n && (y = c),
                  (D = v.nextSibling) !== null)
                )
                  break;
                ((v = S), (S = v.parentNode));
              }
              v = D;
            }
            a = r === -1 || y === -1 ? null : { start: r, end: y };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (
      cf = { focusedElem: t, selectionRange: a },
        gn = !1,
        l = (l & 335544064) === l,
        ce = e,
        e = l ? 9270 : 1024;
      ce !== null;
    ) {
      if (((t = ce), l && ((a = t.deletions), a !== null)))
        for (u = 0; u < a.length; u++) l && Os(a[u]);
      if (t.alternate === null && (t.flags & 2) !== 0) (l && Ad(t), yi(l));
      else {
        if (t.tag === 22) {
          if (((a = t.alternate), t.memoizedState !== null)) {
            (a !== null && a.memoizedState === null && l && Os(a), yi(l));
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            (l && Ad(t), yi(l));
            continue;
          }
        }
        ((a = t.child),
          (t.subtreeFlags & e) !== 0 && a !== null
            ? ((a.return = t), (ce = a))
            : (l && _d(t), yi(l)));
      }
    }
    He = null;
  }
  function yi(t) {
    for (; ce !== null;) {
      var e = ce,
        l = t,
        a = e.alternate,
        n = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            ((l = void 0), (n = a.memoizedProps), (a = a.memoizedState));
            var u = e.stateNode;
            try {
              var i = xa(e.type, n);
              ((l = u.getSnapshotBeforeUpdate(i, a)),
                (u.__reactInternalSnapshotBeforeUpdate = l));
            } catch (c) {
              Ct(e, e.return, c);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (((a = e.stateNode.containerInfo), (l = a.nodeType), l === 9))
              hf(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  hf(a);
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
          l &&
            a !== null &&
            ((l = gl(a.memoizedProps, a.stateNode)),
            (n = e.memoizedProps),
            (n = yl(n.default, n.update)),
            n !== "none" && Pa(a, l, n, (a.memoizedState = []), !0));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(d(163));
      }
      if (((a = e.sibling), a !== null)) {
        ((a.return = e.return), (ce = a));
        break;
      }
      ce = e.return;
    }
  }
  function Dd(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        (fl(t, l), a & 4 && Jn(5, l));
        break;
      case 1:
        if ((fl(t, l), a & 4))
          if (((t = l.stateNode), e === null))
            try {
              t.componentDidMount();
            } catch (i) {
              Ct(l, l.return, i);
            }
          else {
            var n = xa(l.type, e.memoizedProps);
            e = e.memoizedState;
            try {
              t.componentDidUpdate(n, e, t.__reactInternalSnapshotBeforeUpdate);
            } catch (i) {
              Ct(l, l.return, i);
            }
          }
        (a & 64 && bd(l), a & 512 && nl(l, l.return));
        break;
      case 3:
        if ((fl(t, l), a & 64 && ((t = l.updateQueue), t !== null))) {
          if (((e = null), l.child !== null))
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            fr(t, e);
          } catch (i) {
            Ct(l, l.return, i);
          }
        }
        break;
      case 27:
        e === null && a & 4 && Nd(l);
      case 26:
      case 5:
        (fl(t, l), e === null && a & 4 && Ns(l), a & 512 && nl(l, l.return));
        break;
      case 12:
        fl(t, l);
        break;
      case 31:
        (fl(t, l), a & 4 && wd(t, l));
        break;
      case 13:
        (fl(t, l),
          a & 4 && qd(t, l),
          a & 64 &&
            ((t = l.memoizedState),
            t !== null &&
              ((t = t.dehydrated),
              t !== null && ((l = z0.bind(null, l)), cg(t, l)))));
        break;
      case 22:
        if (((a = l.memoizedState !== null || ie), !a)) {
          var u = (e !== null && e.memoizedState !== null) || Et;
          ((e = ie),
            (n = Et),
            (ie = a),
            (Et = u) && !n
              ? ((a = 2),
                (l.subtreeFlags & 8772) !== 0 && (a |= 1),
                Ie(t, l, a))
              : fl(t, l),
            (ie = e),
            (Et = n));
        }
        break;
      case 30:
        (fl(t, l), a & 512 && nl(l, l.return));
        break;
      case 7:
        a & 512 && nl(l, l.return);
      default:
        fl(t, l);
    }
  }
  function Hs(t, e) {
    for (t = t.child; t !== null;) (Ud(t, e), (t = t.sibling));
  }
  function Ud(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var a = l.style;
            typeof a.setProperty == "function"
              ? a.setProperty("display", "none", "important")
              : (a.display = "none");
          } else {
            var n = t.stateNode,
              u = t.memoizedProps.style,
              i = u != null && u.hasOwnProperty("display") ? u.display : null;
            n.style.display =
              i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (r) {
          Ct(t, t.return, r);
        }
        ws(t, e);
        break;
      case 6:
        try {
          ((t.stateNode.nodeValue = e ? "" : t.memoizedProps), (xt = !0));
        } catch (r) {
          Ct(t, t.return, r);
        }
        break;
      case 18:
        try {
          var c = t.stateNode;
          e ? Am(c, !0) : Am(t.stateNode, !1);
        } catch (r) {
          Ct(t, t.return, r);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Hs(t, e);
        break;
      default:
        Hs(t, e);
    }
  }
  function ws(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null;) {
        t: {
          var l = t,
            a = e;
          switch (l.tag) {
            case 4:
              Ud(l, a);
              break t;
            case 22:
              l.memoizedState === null && ws(l, a);
              break t;
            default:
              ws(l, a);
          }
        }
        t = t.sibling;
      }
  }
  function Rd(t) {
    var e = t.alternate;
    (e !== null && ((t.alternate = null), Rd(e)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 && ((e = t.stateNode), e !== null && Tu(e)),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null));
  }
  var Lt = null,
    ze = !1;
  function $e(t, e, l) {
    for (l = l.child; l !== null;) (Hd(t, e, l), (l = l.sibling));
  }
  function Hd(t, e, l) {
    if (Oe && typeof Oe.onCommitFiberUnmount == "function")
      try {
        Oe.onCommitFiberUnmount(pn, l);
      } catch {}
    switch (l.tag) {
      case 26:
        (Et || he(l, e),
          $e(t, e, l),
          l.memoizedState
            ? l.memoizedState.count--
            : l.stateNode &&
              !Et &&
              ((l = l.stateNode), l.parentNode.removeChild(l)));
        break;
      case 27:
        (Et || he(l, e), kn(l));
        var a = Lt,
          n = ze;
        (Il(l.type) && ((Lt = l.stateNode), (ze = !1)),
          $e(t, e, l),
          Bm(l.stateNode, l.type, l.memoizedProps),
          (Lt = a),
          (ze = n));
        break;
      case 5:
        (Et || he(l, e), kn(l));
      case 6:
        if (
          (l.tag === 6 && kn(l),
          (a = Lt),
          (n = ze),
          (Lt = null),
          $e(t, e, l),
          (Lt = a),
          (ze = n),
          Lt !== null)
        )
          if (ze)
            try {
              ((Lt.nodeType === 9
                ? Lt.body
                : Lt.nodeName === "HTML"
                  ? Lt.ownerDocument.body
                  : Lt
              ).removeChild(l.stateNode),
                (xt = !0));
            } catch (u) {
              Ct(l, e, u);
            }
          else
            try {
              (Lt.removeChild(l.stateNode), (xt = !0));
            } catch (u) {
              Ct(l, e, u);
            }
        break;
      case 18:
        Lt !== null &&
          (ze
            ? ((t = Lt),
              Nm(
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                    ? t.ownerDocument.body
                    : t,
                l.stateNode,
              ),
              yn(t))
            : Nm(Lt, l.stateNode));
        break;
      case 4:
        ((a = Lt),
          (n = ze),
          (Lt = l.stateNode.containerInfo),
          (ze = !0),
          $e(t, e, l),
          (Lt = a),
          (ze = n));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (Zl(2, l, e), Et || Zl(4, l, e), $e(t, e, l));
        break;
      case 1:
        (Et ||
          (he(l, e),
          (a = l.stateNode),
          typeof a.componentWillUnmount == "function" && xd(l, e, a)),
          $e(t, e, l));
        break;
      case 21:
        $e(t, e, l);
        break;
      case 22:
        ((Et = (a = Et) || l.memoizedState !== null), $e(t, e, l), (Et = a));
        break;
      case 30:
        (he(l, e), $e(t, e, l));
        break;
      case 7:
        (Et || he(l, e), $e(t, e, l));
        break;
      default:
        $e(t, e, l);
    }
  }
  function wd(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate), t !== null && ((t = t.memoizedState), t !== null))
    ) {
      t = t.dehydrated;
      try {
        yn(t);
      } catch (l) {
        Ct(e, e.return, l);
      }
    }
  }
  function qd(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate),
      t !== null &&
        ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
    )
      try {
        yn(t);
      } catch (l) {
        Ct(e, e.return, l);
      }
  }
  function v0(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return (e === null && (e = t.stateNode = new Md()), e);
      case 22:
        return (
          (t = t.stateNode),
          (e = t._retryCache),
          e === null && (e = t._retryCache = new Md()),
          e
        );
      default:
        throw Error(d(435, t.tag));
    }
  }
  function pi(t, e) {
    var l = v0(t);
    e.forEach(function (a) {
      if (!l.has(a)) {
        l.add(a);
        var n = C0.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function xe(t, e, l) {
    var a = e.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n],
          i = t,
          c = e,
          r = c;
        t: for (; r !== null;) {
          switch (r.tag) {
            case 27:
              if (Il(r.type)) {
                ((Lt = r.stateNode), (ze = !1));
                break t;
              }
              break;
            case 5:
              ((Lt = r.stateNode), (ze = !1));
              break t;
            case 3:
            case 4:
              ((Lt = r.stateNode.containerInfo), (ze = !0));
              break t;
          }
          r = r.return;
        }
        if (Lt === null) throw Error(d(160));
        (Hd(i, c, u),
          (Lt = null),
          (ze = !1),
          (i = u.alternate),
          i !== null && (i.return = null),
          (u.return = null));
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null;) (Ld(e, t, l), (e = e.sibling));
  }
  var Pe = null;
  function Ld(t, e, l) {
    var a = t.alternate,
      n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          n & 4 &&
          ((a = t.updateQueue), (a = a !== null ? a.events : null), a !== null)
        )
          for (var u = 0; u < a.length; u++) {
            var i = a[u];
            i.ref.impl = i.nextImpl;
          }
        (xe(e, t, l),
          Te(t),
          n & 4 && (Zl(3, t, t.return), Jn(3, t), Zl(5, t, t.return)));
        break;
      case 1:
        (xe(e, t, l),
          Te(t),
          n & 512 && (Et || a === null || he(a, a.return)),
          n & 64 &&
            ie &&
            ((t = t.updateQueue),
            t !== null &&
              ((e = t.callbacks),
              e !== null &&
                ((l = t.shared.hiddenCallbacks),
                (t.shared.hiddenCallbacks = l === null ? e : l.concat(e))))));
        break;
      case 26:
        if (
          ((u = Pe),
          xe(e, t, l),
          Te(t),
          n & 512 && (Et || a === null || he(a, a.return)),
          n & 4)
        )
          if (
            ((n = a !== null ? a.memoizedState : null),
            (l = t.memoizedState),
            a === null)
          )
            if (l === null)
              if (t.stateNode === null)
                if (ie)
                  t.stateNode = xm(t.type, t.memoizedProps, e.containerInfo, t);
                else {
                  t: {
                    ((e = t.type),
                      (l = t.memoizedProps),
                      (n = u.ownerDocument || u));
                    e: switch (e) {
                      case "title":
                        ((a = n.getElementsByTagName("title")[0]),
                          (!a ||
                            a[xn] ||
                            a[oe] ||
                            a.namespaceURI === "http://www.w3.org/2000/svg" ||
                            a.hasAttribute("itemprop")) &&
                            ((a = n.createElement(e)),
                            n.head.insertBefore(
                              a,
                              n.querySelector("head > title"),
                            )),
                          ve(a, e, l),
                          (a[oe] = t),
                          ne(a),
                          (e = a));
                        break t;
                      case "link":
                        if (
                          (u = Zm("link", "href", n).get(e + (l.href || "")))
                        ) {
                          for (i = 0; i < u.length; i++)
                            if (
                              ((a = u[i]),
                              a.getAttribute("href") ===
                                (l.href == null || l.href === ""
                                  ? null
                                  : l.href) &&
                                a.getAttribute("rel") ===
                                  (l.rel == null ? null : l.rel) &&
                                a.getAttribute("title") ===
                                  (l.title == null ? null : l.title) &&
                                a.getAttribute("crossorigin") ===
                                  (l.crossOrigin == null
                                    ? null
                                    : l.crossOrigin))
                            ) {
                              u.splice(i, 1);
                              break e;
                            }
                        }
                        ((a = n.createElement(e)),
                          ve(a, e, l),
                          n.head.appendChild(a));
                        break;
                      case "meta":
                        if (
                          (u = Zm("meta", "content", n).get(
                            e + (l.content || ""),
                          ))
                        ) {
                          for (i = 0; i < u.length; i++)
                            if (
                              ((a = u[i]),
                              a.getAttribute("content") ===
                                (l.content == null ? null : "" + l.content) &&
                                a.getAttribute("name") ===
                                  (l.name == null ? null : l.name) &&
                                a.getAttribute("property") ===
                                  (l.property == null ? null : l.property) &&
                                a.getAttribute("http-equiv") ===
                                  (l.httpEquiv == null ? null : l.httpEquiv) &&
                                a.getAttribute("charset") ===
                                  (l.charSet == null ? null : l.charSet))
                            ) {
                              u.splice(i, 1);
                              break e;
                            }
                        }
                        ((a = n.createElement(e)),
                          ve(a, e, l),
                          n.head.appendChild(a));
                        break;
                      default:
                        throw Error(d(468, e));
                    }
                    ((a[oe] = t), ne(a), (e = a));
                  }
                  t.stateNode = e;
                }
              else ie || xf(u, t.type, t.stateNode);
            else t.stateNode = Vm(u, l, t.memoizedProps);
          else
            n !== l
              ? (n === null
                  ? ((e = a.stateNode),
                    e === null || Et || e.parentNode.removeChild(e))
                  : n.count--,
                l === null
                  ? ie || xf(u, t.type, t.stateNode)
                  : Vm(u, l, t.memoizedProps))
              : l === null &&
                t.stateNode !== null &&
                As(t, t.memoizedProps, a.memoizedProps);
        break;
      case 27:
        (xe(e, t, l),
          Te(t),
          n & 512 && (Et || a === null || he(a, a.return)),
          a !== null && n & 4 && As(t, t.memoizedProps, a.memoizedProps));
        break;
      case 5:
        if (
          ((u = cl),
          (cl = !1),
          xe(e, t, l),
          (cl = u),
          Te(t),
          n & 512 && (Et || a === null || he(a, a.return)),
          t.flags & 32)
        ) {
          e = t.stateNode;
          try {
            (Ua(e, ""), (xt = !0));
          } catch (x) {
            Ct(t, t.return, x);
          }
        }
        (n & 4 &&
          t.stateNode != null &&
          ((e = t.memoizedProps), As(t, e, a !== null ? a.memoizedProps : e)),
          n & 1024 && (Us = !0));
        break;
      case 6:
        if ((xe(e, t, l), Te(t), n & 4)) {
          if (t.stateNode === null) throw Error(d(162));
          ((e = t.memoizedProps), (l = t.stateNode));
          try {
            ((l.nodeValue = e), (xt = !0));
          } catch (x) {
            Ct(t, t.return, x);
          }
        }
        break;
      case 3:
        if (
          ((xt = !1),
          (Ui = null),
          (u = Pe),
          (Pe = nu(e.containerInfo)),
          xe(e, t, l),
          (Pe = u),
          Te(t),
          n & 4 && a !== null && a.memoizedState.isDehydrated)
        )
          try {
            yn(e.containerInfo);
          } catch (x) {
            Ct(t, t.return, x);
          }
        (Us && ((Us = !1), Bd(t)), (xt = !1));
        break;
      case 4:
        ((n = cl),
          (cl = ie),
          (a = no()),
          (u = Pe),
          (Pe = nu(t.stateNode.containerInfo)),
          xe(e, t, l),
          Te(t),
          (Pe = u),
          xt && Fn && (gi = !0),
          (xt = a),
          (cl = n));
        break;
      case 12:
        (xe(e, t, l), Te(t));
        break;
      case 31:
        (xe(e, t, l),
          Te(t),
          n & 4 &&
            ((e = t.updateQueue),
            e !== null && ((t.updateQueue = null), pi(t, e))));
        break;
      case 13:
        (xe(e, t, l),
          Te(t),
          t.child.flags & 8192 &&
            (t.memoizedState !== null) !=
              (a !== null && a.memoizedState !== null) &&
            (xi = je()),
          n & 4 &&
            ((e = t.updateQueue),
            e !== null && ((t.updateQueue = null), pi(t, e))));
        break;
      case 22:
        ((u = t.memoizedState !== null),
          (i = a !== null && a.memoizedState !== null));
        var c = ie,
          r = Et,
          y = cl;
        ((ie = c || u),
          (cl = y || u),
          (Et = r || i),
          xe(e, t, l),
          (Et = r),
          (cl = y),
          (ie = c),
          Te(t),
          n & 8192 &&
            ((e = t.stateNode),
            (e._visibility = u ? e._visibility & -2 : e._visibility | 1),
            !u ||
              a === null ||
              i ||
              ie ||
              Et ||
              ((e = i || Et),
              (l = ie),
              (a = Et),
              (ie = u || ie),
              (Et = e),
              Kl(t, 2),
              (ie = l),
              (Et = a)),
            (!u && cl) || Hs(t, u)),
          n & 4 &&
            ((e = t.updateQueue),
            e !== null &&
              ((l = e.retryQueue),
              l !== null && ((e.retryQueue = null), pi(t, l)))));
        break;
      case 19:
        (xe(e, t, l),
          Te(t),
          n & 4 &&
            ((e = t.updateQueue),
            e !== null && ((t.updateQueue = null), pi(t, e))));
        break;
      case 30:
        (n & 512 && (Et || a === null || he(a, a.return)),
          (n = no()),
          (u = Fn),
          (i = (l & 335544064) === l),
          (c = t.memoizedProps),
          (Fn = i && yl(c.default, c.update) !== "none"),
          xe(e, t, l),
          Te(t),
          i && a !== null && xt && (t.flags |= 4),
          (Fn = u),
          (xt = n));
        break;
      case 21:
        break;
      case 7:
        (n & 512 && (Et || a === null || he(a, a.return)),
          a && a.stateNode !== null && (a.stateNode._fragmentFiber = t));
      default:
        (xe(e, t, l), Te(t));
    }
  }
  function Te(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null;) {
          if (Ed(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null;) {
          if (Es(n)) {
            var u = n.stateNode;
            a === null ? (a = [u]) : a.push(u);
          }
          if (Ts(n)) break;
          n = n.return;
        }
        var i = a;
        if (l == null) throw Error(d(160));
        switch (l.tag) {
          case 27:
            var c = l.stateNode,
              r = zs(t);
            di(t, r, c, i);
            break;
          case 5:
            var y = l.stateNode;
            l.flags & 32 && (Ua(y, ""), (l.flags &= -33));
            var x = zs(t);
            di(t, x, y, i);
            break;
          case 3:
          case 4:
            var E = l.stateNode.containerInfo,
              v = zs(t);
            Cs(t, v, E, i);
            break;
          default:
            throw Error(d(161));
        }
      } catch (S) {
        Ct(t, t.return, S);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Bd(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null;) {
        var e = t;
        (Bd(e),
          e.tag === 5 &&
            e.flags & 1024 &&
            ((e = e.stateNode), (gn = !0), e.reset(), (gn = !1)),
          (t = t.sibling));
      }
  }
  function Ia(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null;) (Yd(e, t), (e = e.sibling));
    else Od(e);
  }
  function Yd(t, e) {
    var l = t.alternate;
    if (l === null) _s(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (((Rs = sl = !1), zd(), Ia(e, t), !sl && !gi)) {
            if (((t = ul), t !== null))
              for (var a = 0; a < t.length; a += 3) {
                l = t[a];
                var n = t[a + 1];
                (Cm(l, t[a + 2]),
                  (l = l.ownerDocument.documentElement),
                  l !== null &&
                    l.animate(
                      { opacity: [0, 0], pointerEvents: ["none", "none"] },
                      {
                        duration: 0,
                        fill: "forwards",
                        pseudoElement: "::view-transition-group(" + n + ")",
                      },
                    ));
              }
            ((t = e.containerInfo),
              (t =
                t.nodeType === 9
                  ? t.documentElement
                  : t.ownerDocument.documentElement),
              t !== null &&
                t.style.viewTransitionName === "" &&
                ((t.style.viewTransitionName = "none"),
                t.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(root)",
                  },
                ),
                t.animate(
                  { width: [0, 0], height: [0, 0] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition",
                  },
                )),
              (Rs = !0));
          }
          ul = null;
          break;
        case 5:
          Ia(e, t);
          break;
        case 4:
          ((a = sl), (sl = !1), Ia(e, t), sl && (gi = !0), (sl = a));
          break;
        case 22:
          t.memoizedState === null &&
            (l.memoizedState !== null ? _s(t, !1) : Ia(e, t));
          break;
        case 30:
          ((a = sl), (n = zd()), (sl = !1), Ia(e, t), sl && (t.flags |= 4));
          var u = t.memoizedProps,
            i = t.stateNode;
          ((e = gl(u, i)), (i = gl(l.memoizedProps, i)));
          var c = yl(u.default, u.update);
          (c === "none"
            ? (e = !1)
            : ((u = l.memoizedState),
              (l.memoizedState = null),
              (l = t.child),
              (Ae = 0),
              (e = Ds(t, l, e, i, c, u, !0)),
              Ae !== (u === null ? 0 : u.length) && (t.flags |= 32)),
            (t.flags & 4) !== 0 && e
              ? (un(t, t.memoizedProps.onUpdate), (ul = n))
              : n !== null && (n.push.apply(n, ul), (ul = n)),
            (sl = (t.flags & 32) !== 0 ? !0 : a));
          break;
        default:
          Ia(e, t);
      }
  }
  function fl(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null;) (Dd(t, e.alternate, e), (e = e.sibling));
  }
  function Kl(t, e) {
    for (t = t.child; t !== null;) {
      var l = t,
        a = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (Zl(4, l, l.return), Kl(l, a));
          break;
        case 1:
          he(l, l.return);
          var n = l.stateNode;
          (typeof n.componentWillUnmount == "function" && xd(l, l.return, n),
            Kl(l, a));
          break;
        case 27:
          (a & 2) !== 0 && Bm(l.stateNode, l.type, l.memoizedProps);
        case 5:
          (he(l, l.return), (l.tag !== 5 && l.tag !== 27) || kn(l), Kl(l, a));
          break;
        case 6:
          kn(l);
          break;
        case 26:
          (he(l, l.return),
            (n = l.stateNode),
            l.memoizedState !== null ||
              n === null ||
              Et ||
              n.parentNode.removeChild(n),
            Kl(l, a));
          break;
        case 22:
          l.memoizedState === null && Kl(l, a);
          break;
        case 30:
          (he(l, l.return), Kl(l, a));
          break;
        case 7:
          he(l, l.return);
        default:
          Kl(l, a);
      }
      t = t.sibling;
    }
  }
  function Ie(t, e, l) {
    for (
      l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child;
      e !== null;
    ) {
      var a = e.alternate,
        n = t,
        u = e,
        i = u.flags,
        c = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          (Ie(n, u, l), Jn(4, u));
          break;
        case 1:
          if (
            (Ie(n, u, l),
            (a = u),
            (n = a.stateNode),
            typeof n.componentDidMount == "function")
          )
            try {
              n.componentDidMount();
            } catch (x) {
              Ct(a, a.return, x);
            }
          if (((a = u), (n = a.updateQueue), n !== null)) {
            var r = a.stateNode;
            try {
              var y = n.shared.hiddenCallbacks;
              if (y !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < y.length; n++)
                  sr(y[n], r);
            } catch (x) {
              Ct(a, a.return, x);
            }
          }
          (c && i & 64 && bd(u), nl(u, u.return));
          break;
        case 27:
          (l & 2) !== 0 && Nd(u);
        case 5:
          ((u.tag !== 5 && u.tag !== 27) || Td(u),
            Ie(n, u, l),
            c && a === null && i & 4 && Ns(u),
            nl(u, u.return));
          break;
        case 6:
          Td(u);
          break;
        case 26:
          ((r = u.stateNode),
            u.memoizedState !== null ||
              r === null ||
              ie ||
              xf(nu(r.ownerDocument), u.type, r),
            Ie(n, u, l),
            c && a === null && i & 4 && Ns(u),
            nl(u, u.return));
          break;
        case 12:
          Ie(n, u, l);
          break;
        case 31:
          (Ie(n, u, l), c && i & 4 && wd(n, u));
          break;
        case 13:
          (Ie(n, u, l), c && i & 4 && qd(n, u));
          break;
        case 22:
          (u.memoizedState === null && Ie(n, u, l), nl(u, u.return));
          break;
        case 30:
          (Ie(n, u, l), nl(u, u.return));
          break;
        case 7:
          nl(u, u.return);
        default:
          Ie(n, u, l);
      }
      e = e.sibling;
    }
  }
  function qs(t, e) {
    var l = null;
    (t !== null &&
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (l = t.memoizedState.cachePool.pool),
      (t = null),
      e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (t = e.memoizedState.cachePool.pool),
      t !== l && (t != null && t.refCount++, l != null && Rn(l)));
  }
  function Ls(t, e) {
    ((t = null),
      e.alternate !== null && (t = e.alternate.memoizedState.cache),
      (e = e.memoizedState.cache),
      e !== t && (e.refCount++, t != null && Rn(t)));
  }
  function Ke(t, e, l, a) {
    var n = (l & 335544064) === l;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null;) (Qd(t, e, l, a), (e = e.sibling));
    else n && jd(e);
  }
  function Qd(t, e, l, a) {
    var n = (l & 335544064) === l;
    n &&
      e.alternate === null &&
      e.return !== null &&
      e.return.alternate !== null &&
      vi(e);
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (Ke(t, e, l, a), u & 2048 && Jn(9, e));
        break;
      case 1:
        Ke(t, e, l, a);
        break;
      case 3:
        (Ke(t, e, l, a),
          n &&
            Rs &&
            ((t = t.containerInfo),
            (t =
              t.nodeType === 9
                ? t.body
                : t.nodeName === "HTML"
                  ? t.ownerDocument.body
                  : t),
            t.style.viewTransitionName === "root" &&
              (t.style.viewTransitionName = ""),
            (t = t.ownerDocument.documentElement),
            t !== null &&
              t.style.viewTransitionName === "none" &&
              (t.style.viewTransitionName = "")),
          u & 2048 &&
            ((u = null),
            e.alternate !== null && (u = e.alternate.memoizedState.cache),
            (e = e.memoizedState.cache),
            e !== u && (e.refCount++, u != null && Rn(u))));
        break;
      case 12:
        if (u & 2048) {
          (Ke(t, e, l, a), (u = e.stateNode));
          try {
            var i = e.memoizedProps,
              c = i.id,
              r = i.onPostCommit;
            typeof r == "function" &&
              r(
                c,
                e.alternate === null ? "mount" : "update",
                u.passiveEffectDuration,
                -0,
              );
          } catch (y) {
            Ct(e, e.return, y);
          }
        } else Ke(t, e, l, a);
        break;
      case 31:
        Ke(t, e, l, a);
        break;
      case 13:
        Ke(t, e, l, a);
        break;
      case 23:
        break;
      case 22:
        ((i = e.stateNode),
          (c = e.alternate),
          e.memoizedState !== null
            ? (n && c !== null && c.memoizedState === null && vi(c),
              i._visibility & 2 ? Ke(t, e, l, a) : $n(t, e))
            : (n && c !== null && c.memoizedState !== null && vi(e),
              i._visibility & 2
                ? Ke(t, e, l, a)
                : ((i._visibility |= 2),
                  Wa(t, e, l, a, (e.subtreeFlags & 10256) !== 0 || !1))),
          u & 2048 && qs(c, e));
        break;
      case 24:
        (Ke(t, e, l, a), u & 2048 && Ls(e.alternate, e));
        break;
      case 30:
        (n &&
          ((u = e.alternate), u !== null && (il(u.child, !0), il(e.child, !0))),
          Ke(t, e, l, a));
        break;
      default:
        Ke(t, e, l, a);
    }
  }
  function Wa(t, e, l, a, n) {
    for (
      n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child;
      e !== null;
    ) {
      var u = t,
        i = e,
        c = l,
        r = a,
        y = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          (Wa(u, i, c, r, n), Jn(8, i));
          break;
        case 23:
          break;
        case 22:
          var x = i.stateNode;
          (i.memoizedState !== null
            ? x._visibility & 2
              ? Wa(u, i, c, r, n)
              : $n(u, i)
            : ((x._visibility |= 2), Wa(u, i, c, r, n)),
            n && y & 2048 && qs(i.alternate, i));
          break;
        case 24:
          (Wa(u, i, c, r, n), n && y & 2048 && Ls(i.alternate, i));
          break;
        default:
          Wa(u, i, c, r, n);
      }
      e = e.sibling;
    }
  }
  function $n(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) {
        var l = t,
          a = e,
          n = a.flags;
        switch (a.tag) {
          case 22:
            ($n(l, a), n & 2048 && qs(a.alternate, a));
            break;
          case 24:
            ($n(l, a), n & 2048 && Ls(a.alternate, a));
            break;
          default:
            $n(l, a);
        }
        e = e.sibling;
      }
  }
  var Ta = 8192;
  function Ea(t, e, l) {
    if (t.subtreeFlags & Ta)
      for (t = t.child; t !== null;) (Gd(t, e, l), (t = t.sibling));
  }
  function Gd(t, e, l) {
    switch (t.tag) {
      case 26:
        (Ea(t, e, l),
          t.flags & Ta &&
            (t.memoizedState !== null
              ? xg(l, Pe, t.memoizedState, t.memoizedProps)
              : ((t = t.stateNode), (e & 335544128) === e && Fm(l, t))));
        break;
      case 5:
        (Ea(t, e, l),
          t.flags & Ta &&
            ((t = t.stateNode), (e & 335544128) === e && Fm(l, t)));
        break;
      case 3:
      case 4:
        var a = Pe;
        ((Pe = nu(t.stateNode.containerInfo)), Ea(t, e, l), (Pe = a));
        break;
      case 22:
        t.memoizedState === null &&
          ((a = t.alternate),
          a !== null && a.memoizedState !== null
            ? ((a = Ta), (Ta = 16777216), Ea(t, e, l), (Ta = a))
            : Ea(t, e, l));
        break;
      case 30:
        if (
          (t.flags & Ta) !== 0 &&
          ((a = t.memoizedProps.name), a != null && a !== "auto")
        ) {
          var n = t.stateNode;
          ((n.paired = null), He === null && (He = new Map()), He.set(a, n));
        }
        Ea(t, e, l);
        break;
      default:
        Ea(t, e, l);
    }
  }
  function Xd(t) {
    var e = t.alternate;
    if (e !== null && ((t = e.child), t !== null)) {
      e.child = null;
      do ((e = t.sibling), (t.sibling = null), (t = e));
      while (t !== null);
    }
  }
  function Pn(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          ((ce = a), Zd(a, t));
        }
      Xd(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) (Vd(t), (t = t.sibling));
  }
  function Vd(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (Pn(t), t.flags & 2048 && Zl(9, t, t.return));
        break;
      case 3:
        Pn(t);
        break;
      case 12:
        Pn(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null &&
        e._visibility & 2 &&
        (t.return === null || t.return.tag !== 13)
          ? ((e._visibility &= -3), Si(t))
          : Pn(t);
        break;
      default:
        Pn(t);
    }
  }
  function Si(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          ((ce = a), Zd(a, t));
        }
      Xd(t);
    }
    for (t = t.child; t !== null;) {
      switch (((e = t), e.tag)) {
        case 0:
        case 11:
        case 15:
          (Zl(8, e, e.return), Si(e));
          break;
        case 22:
          ((l = e.stateNode),
            l._visibility & 2 && ((l._visibility &= -3), Si(e)));
          break;
        default:
          Si(e);
      }
      t = t.sibling;
    }
  }
  function Zd(t, e) {
    for (; ce !== null;) {
      var l = ce;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Zl(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Rn(l.memoizedState.cache);
      }
      if (((a = l.child), a !== null)) ((a.return = l), (ce = a));
      else
        t: for (l = t; ce !== null;) {
          a = ce;
          var n = a.sibling,
            u = a.return;
          if ((Rd(a), a === l)) {
            ce = null;
            break t;
          }
          if (n !== null) {
            ((n.return = u), (ce = n));
            break t;
          }
          ce = u;
        }
    }
  }
  var g0 = {
      getCacheForType: function (t) {
        var e = re(Jt),
          l = e.data.get(t);
        return (l === void 0 && ((l = t()), e.data.set(t, l)), l);
      },
      cacheSignal: function () {
        return re(Jt).controller.signal;
      },
    },
    y0 = typeof WeakMap == "function" ? WeakMap : Map,
    Tt = 0,
    Dt = null,
    ht = null,
    gt = 0,
    zt = 0,
    we = null,
    Jl = !1,
    tn = !1,
    Bs = !1,
    zl = 0,
    Xt = 0,
    kl = 0,
    Na = 0,
    bi = 0,
    qe = 0,
    en = 0,
    In = null,
    Ce = null,
    Ys = !1,
    xi = 0,
    Kd = 0,
    Ti = 1 / 0,
    Ei = null,
    Fl = null,
    Yt = 0,
    We = null,
    Aa = null,
    ol = 0,
    Qs = 0,
    Gs = null,
    Jd = null,
    ln = null,
    an = null,
    nn = null,
    Wn = 0,
    Ni = null;
  function Le() {
    return (Tt & 2) !== 0 && gt !== 0 ? gt & -gt : B.T !== null ? Is() : Ff();
  }
  function kd() {
    if (qe === 0)
      if ((gt & 536870912) === 0 || ft) {
        var t = pu;
        ((pu <<= 1), (pu & 3932160) === 0 && (pu = 262144), (qe = t));
      } else qe = 536870912;
    return ((t = de.current), t !== null && (t.flags |= 32), qe);
  }
  function un(t, e) {
    if (e != null) {
      var l = t.stateNode,
        a = l.ref;
      (a === null && (a = l.ref = _m(gl(t.memoizedProps, l))),
        an === null && (an = []),
        an.push(e.bind(null, a)));
    }
  }
  function _e(t, e, l) {
    (((t === Dt && (zt === 2 || zt === 9)) || t.cancelPendingCommit !== null) &&
      (cn(t, 0), $l(t, gt, qe, !1)),
      bn(t, l),
      ((Tt & 2) === 0 || t !== Dt) &&
        (t === Dt &&
          ((Tt & 2) === 0 && (Na |= l), Xt === 4 && $l(t, gt, qe, !1)),
        rl(t)));
  }
  function Fd(t, e, l) {
    if ((Tt & 6) !== 0) throw Error(d(327));
    var a = (!l && (e & 127) === 0 && (e & t.expiredLanes) === 0) || Sn(t, e),
      n = a ? b0(t, e) : Vs(t, e, !0),
      u = a;
    do {
      if (n === 0) {
        tn && !a && $l(t, e, 0, !1);
        break;
      } else {
        if (((l = t.current.alternate), u && !p0(l))) {
          ((n = Vs(t, e, !1)), (u = !1));
          continue;
        }
        if (n === 2) {
          if (((u = e), t.errorRecoveryDisabledLanes & u)) var i = 0;
          else
            ((i = t.pendingLanes & -536870913),
              (i = i !== 0 ? i : i & 536870912 ? 536870912 : 0));
          if (i !== 0) {
            e = i;
            t: {
              var c = t;
              n = In;
              var r = c.current.memoizedState.isDehydrated;
              if (
                (r && (cn(c, i).flags |= 256),
                (i = Vs(c, i, !1)),
                i !== 2 && i !== 6)
              ) {
                if (Bs && !r) {
                  ((c.errorRecoveryDisabledLanes |= u), (Na |= u), (n = 4));
                  break t;
                }
                ((u = Ce),
                  (Ce = n),
                  u !== null &&
                    (Ce === null ? (Ce = u) : Ce.push.apply(Ce, u)));
              }
              n = i;
            }
            if (((u = !1), n !== 2)) continue;
          }
        }
        if (n === 1) {
          (cn(t, 0), $l(t, e, 0, !0));
          break;
        }
        t: {
          switch (((a = t), (u = n), u)) {
            case 0:
            case 1:
              throw Error(d(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e) break;
            case 6:
              $l(a, e, qe, !Jl);
              break t;
            case 2:
              Ce = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(d(329));
          }
          if ((e & 62914560) === e && ((n = xi + 300 - je()), 10 < n)) {
            if (($l(a, e, qe, !Jl), bu(a, 0, !0) !== 0)) break t;
            ((ol = e),
              (a.timeoutHandle = of(
                $d.bind(
                  null,
                  a,
                  l,
                  Ce,
                  Ei,
                  Ys,
                  e,
                  qe,
                  Na,
                  en,
                  Jl,
                  u,
                  "Throttled",
                  -0,
                  0,
                ),
                n,
              )));
            break t;
          }
          $d(a, l, Ce, Ei, Ys, e, qe, Na, en, Jl, u, null, -0, 0);
        }
      }
      break;
    } while (!0);
    rl(t);
  }
  function $d(t, e, l, a, n, u, i, c, r, y, x, E, v, S) {
    t.timeoutHandle = -1;
    var D = e.subtreeFlags,
      Q = (u & 335544064) === u;
    if (
      ((E = null),
      (Q || D & 8192 || (D & 16785408) === 16785408) &&
        ((E = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: el,
        }),
        (He = null),
        Gd(e, u, E),
        Q &&
          ((D = E),
          (Q = t.containerInfo),
          (Q = (Q.nodeType === 9 ? Q : Q.ownerDocument).__reactViewTransition),
          Q != null &&
            (D.count++,
            (D.waitingForViewTransition = !0),
            (D = cu.bind(D)),
            Q.finished.then(D, D))),
        (D =
          (u & 62914560) === u
            ? xi - je()
            : (u & 4194048) === u
              ? Kd - je()
              : 0),
        (D = Tg(E, D)),
        D !== null))
    ) {
      ((ol = u),
        (t.cancelPendingCommit = D(
          nm.bind(null, t, e, u, l, a, n, i, c, r, y, x, E, null, v, S),
        )),
        $l(t, u, i, !y));
      return;
    }
    nm(t, e, u, l, a, n, i, c, r, y, x, E);
  }
  function p0(t) {
    for (var e = t; ;) {
      var l = e.tag;
      if (
        (l === 0 || l === 11 || l === 15) &&
        e.flags & 16384 &&
        ((l = e.updateQueue), l !== null && ((l = l.stores), l !== null))
      )
        for (var a = 0; a < l.length; a++) {
          var n = l[a],
            u = n.getSnapshot;
          n = n.value;
          try {
            if (!Ue(u(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (((l = e.child), e.subtreeFlags & 16384 && l !== null))
        ((l.return = e), (e = l));
      else {
        if (e === t) break;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    }
    return !0;
  }
  function $l(t, e, l, a) {
    ((e = Vf(t, e)),
      (e &= ~bi),
      (e &= ~Na),
      (t.suspendedLanes |= e),
      (t.pingedLanes &= ~e),
      a && (t.warmLanes |= e),
      (a = t.expirationTimes));
    for (var n = e; 0 < n;) {
      var u = 31 - Me(n),
        i = 1 << u;
      ((a[u] = -1), (n &= ~i));
    }
    l !== 0 && Kf(t, l, e);
  }
  function Ai() {
    return (Tt & 6) === 0 ? (tu(0), !1) : !0;
  }
  function Xs() {
    if (ht !== null) {
      if (zt === 0) var t = ht.return;
      else ((t = ht), (bl = da = null), Pc(t), (Ka = null), (qn = 0), (t = ht));
      for (; t !== null;) (Sd(t.alternate, t), (t = t.return));
      ht = null;
    }
  }
  function cn(t, e) {
    var l = t.timeoutHandle;
    return (
      l !== -1 && ((t.timeoutHandle = -1), G0(l)),
      (l = t.cancelPendingCommit),
      l !== null && ((t.cancelPendingCommit = null), l()),
      (ol = 0),
      Xs(),
      (Dt = t),
      (ht = l = pl(t.current, null)),
      (gt = e),
      (zt = 0),
      (we = null),
      (Jl = !1),
      (tn = Sn(t, e)),
      (Bs = !1),
      (en = qe = bi = Na = kl = Xt = 0),
      (Ce = In = null),
      (Ys = !1),
      (zl = Vf(t, e)),
      Uu(),
      l
    );
  }
  function Pd(t, e) {
    ((ut = null),
      (B.H = ni),
      e === Za || e === Vu
        ? ((e = nr()), (zt = 3))
        : e === Lc
          ? ((e = nr()), (zt = 4))
          : (zt =
              e === ds
                ? 8
                : e !== null &&
                    typeof e == "object" &&
                    typeof e.then == "function"
                  ? 6
                  : 1),
      (we = e),
      ht === null && ((Xt = 1), ui(t, Ge(e, t.current))));
  }
  function Id() {
    var t = de.current;
    return t === null
      ? !0
      : (gt & 4194048) === gt
        ? ye === null
        : (gt & 62914560) === gt || (gt & 536870912) !== 0
          ? t === ye
          : !1;
  }
  function Wd() {
    var t = B.H;
    return ((B.H = ni), t === null ? ni : t);
  }
  function tm() {
    var t = B.A;
    return ((B.A = g0), t);
  }
  function zi() {
    ((Xt = 4),
      Jl || ((gt & 4194048) !== gt && de.current !== null) || (tn = !0),
      ((kl & 134217727) === 0 && (Na & 134217727) === 0) ||
        Dt === null ||
        $l(Dt, gt, qe, !1));
  }
  function Vs(t, e, l) {
    var a = Tt;
    Tt |= 2;
    var n = Wd(),
      u = tm();
    ((Dt !== t || gt !== e) && ((Ei = null), cn(t, e)), (e = !1));
    var i = Xt;
    t: do
      try {
        if (zt !== 0 && ht !== null) {
          var c = ht,
            r = we;
          switch (zt) {
            case 8:
              (Xs(), (i = 6));
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              de.current === null && (e = !0);
              var y = zt;
              if (((zt = 0), (we = null), sn(t, c, r, y), l && tn)) {
                i = 0;
                break t;
              }
              break;
            default:
              ((y = zt), (zt = 0), (we = null), sn(t, c, r, y));
          }
        }
        (S0(), (i = Xt));
        break;
      } catch (x) {
        Pd(t, x);
      }
    while (!0);
    return (
      e && t.shellSuspendCounter++,
      (bl = da = null),
      (Tt = a),
      (B.H = n),
      (B.A = u),
      ht === null && ((Dt = null), (gt = 0), Uu()),
      i
    );
  }
  function S0() {
    for (; ht !== null;) em(ht);
  }
  function b0(t, e) {
    var l = Tt;
    Tt |= 2;
    var a = Wd(),
      n = tm();
    Dt !== t || gt !== e
      ? ((Ei = null), (Ti = je() + 500), cn(t, e))
      : (tn = Sn(t, e));
    t: do
      try {
        if (zt !== 0 && ht !== null) {
          e = ht;
          var u = we;
          e: switch (zt) {
            case 1:
              ((zt = 0), (we = null), sn(t, e, u, 1));
              break;
            case 2:
            case 9:
              if (lr(u)) {
                ((zt = 0), (we = null), lm(e));
                break;
              }
              ((e = function () {
                ((zt !== 2 && zt !== 9) || Dt !== t || (zt = 7), rl(t));
              }),
                u.then(e, e));
              break t;
            case 3:
              zt = 7;
              break t;
            case 4:
              zt = 5;
              break t;
            case 7:
              lr(u)
                ? ((zt = 0), (we = null), lm(e))
                : ((zt = 0), (we = null), sn(t, e, u, 7));
              break;
            case 5:
              var i = null;
              switch (ht.tag) {
                case 26:
                  i = ht.memoizedState;
                case 5:
                case 27:
                  var c = ht;
                  if (i ? Jm(i) : c.stateNode.complete) {
                    ((zt = 0), (we = null));
                    var r = c.sibling;
                    if (r !== null) ht = r;
                    else {
                      var y = c.return;
                      y !== null ? ((ht = y), Ci(y)) : (ht = null);
                    }
                    break e;
                  }
              }
              ((zt = 0), (we = null), sn(t, e, u, 5));
              break;
            case 6:
              ((zt = 0), (we = null), sn(t, e, u, 6));
              break;
            case 8:
              (Xs(), (Xt = 6));
              break t;
            default:
              throw Error(d(462));
          }
        }
        x0();
        break;
      } catch (x) {
        Pd(t, x);
      }
    while (!0);
    return (
      (bl = da = null),
      (B.H = a),
      (B.A = n),
      (Tt = l),
      ht !== null ? 0 : ((Dt = null), (gt = 0), Uu(), Xt)
    );
  }
  function x0() {
    for (; ht !== null && !Lh();) em(ht);
  }
  function em(t) {
    var e = yd(t.alternate, t, zl);
    ((t.memoizedProps = t.pendingProps), e === null ? Ci(t) : (ht = e));
  }
  function lm(t) {
    var e = t,
      l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = od(l, e, e.pendingProps, e.type, void 0, gt);
        break;
      case 11:
        e = od(l, e, e.pendingProps, e.type.render, e.ref, gt);
        break;
      case 5:
        Pc(e);
        var a = e;
        a === ue &&
          (ft
            ? (Bu(a), a.tag === 5 && a.stateNode != null && (Rt = a.stateNode))
            : (Bu(a), (ft = !0)));
      default:
        (Sd(l, e), (e = ht = Zo(e, zl)), (e = yd(l, e, zl)));
    }
    ((t.memoizedProps = t.pendingProps), e === null ? Ci(t) : (ht = e));
  }
  function sn(t, e, l, a) {
    ((bl = da = null), Pc(e), (Ka = null), (qn = 0));
    var n = e.return;
    try {
      if (s0(t, n, e, l, gt)) {
        ((Xt = 1), ui(t, Ge(l, t.current)), (ht = null));
        return;
      }
    } catch (u) {
      if (n !== null) throw ((ht = n), u);
      ((Xt = 1), ui(t, Ge(l, t.current)), (ht = null));
      return;
    }
    e.flags & 32768
      ? (ft || a === 1
          ? (t = !0)
          : tn || (gt & 536870912) !== 0
            ? (t = !1)
            : ((Jl = t = !0),
              (a === 2 || a === 9 || a === 3 || a === 6) &&
                ((a = de.current),
                a !== null && a.tag === 13 && (a.flags |= 16384))),
        am(e, t))
      : Ci(e);
  }
  function Ci(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        am(e, Jl);
        return;
      }
      t = e.return;
      var l = d0(e.alternate, e, zl);
      if (l !== null) {
        ht = l;
        return;
      }
      if (((e = e.sibling), e !== null)) {
        ht = e;
        return;
      }
      ht = e = t;
    } while (e !== null);
    Xt === 0 && (Xt = 5);
  }
  function am(t, e) {
    do {
      var l = m0(t.alternate, t);
      if (l !== null) {
        ((l.flags &= 32767), (ht = l));
        return;
      }
      if (
        ((l = t.return),
        l !== null &&
          ((l.flags |= 32768), (l.subtreeFlags = 0), (l.deletions = null)),
        !e && ((t = t.sibling), t !== null))
      ) {
        ht = t;
        return;
      }
      ht = t = l;
    } while (t !== null);
    ((Xt = 6), (ht = null));
  }
  function nm(t, e, l, a, n, u, i, c, r, y, x, E) {
    t.cancelPendingCommit = null;
    do _i();
    while (Yt !== 0);
    if ((Tt & 6) !== 0) throw Error(d(327));
    if (e !== null) {
      if (e === t.current) throw Error(d(177));
      (t === Dt && ((ht = Dt = null), (gt = 0)),
        (Aa = e),
        (We = t),
        (ol = l),
        (Gs = n),
        (Jd = a),
        T0(t, e, l, i, c, r, E));
    }
  }
  function T0(t, e, l, a, n, u, i) {
    var c = e.lanes | e.childLanes;
    if (
      ((Qs = c),
      (c |= Ac),
      kh(t, l, c, a, n, u),
      (an = null),
      (l & 335544064) === l
        ? ((nn = $v(t)), (a = 10262))
        : ((nn = null), (a = 10256)),
      (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0
        ? ((t.callbackNode = null),
          (t.callbackPriority = 0),
          _0(gu, function () {
            return (ks(), null);
          }))
        : ((t.callbackNode = null), (t.callbackPriority = 0)),
      (mi = !1),
      (a = (e.flags & 13878) !== 0),
      (e.subtreeFlags & 13878) !== 0 || a)
    ) {
      ((a = B.T), (B.T = null), (n = P.p), (P.p = 2), (u = Tt), (Tt |= 4));
      try {
        h0(t, e, l);
      } finally {
        ((Tt = u), (P.p = n), (B.T = a));
      }
    }
    ((Yt = 1),
      mi
        ? (ln = k0(i, t.containerInfo, nn, Zs, Ks, N0, Js, ks, E0))
        : (Zs(), Ks(), Js()));
  }
  function E0(t) {
    if (Yt !== 0) {
      var e = We.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function N0() {
    Yt === 3 && ((Yt = 0), Yd(Aa, We), (Yt = 4));
  }
  function Zs() {
    if (Yt === 1) {
      Yt = 0;
      var t = We,
        e = Aa,
        l = ol,
        a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        ((a = B.T), (B.T = null));
        var n = P.p;
        P.p = 2;
        var u = Tt;
        Tt |= 4;
        try {
          ((Fn = gi = !1), Ld(e, t, l), (l = cf));
          var i = Ho(t.containerInfo),
            c = l.focusedElem,
            r = l.selectionRange;
          if (
            i !== c &&
            c &&
            c.ownerDocument &&
            Ro(c.ownerDocument.documentElement, c)
          ) {
            if (r !== null && bc(c)) {
              var y = r.start,
                x = r.end;
              if ((x === void 0 && (x = y), "selectionStart" in c))
                ((c.selectionStart = y),
                  (c.selectionEnd = Math.min(x, c.value.length)));
              else {
                var E = c.ownerDocument || document,
                  v = (E && E.defaultView) || window;
                if (v.getSelection) {
                  var S = v.getSelection(),
                    D = c.textContent.length,
                    Q = Math.min(r.start, D),
                    it = r.end === void 0 ? Q : Math.min(r.end, D);
                  !S.extend && Q > it && ((i = it), (it = Q), (Q = i));
                  var g = Uo(c, Q),
                    m = Uo(c, it);
                  if (
                    g &&
                    m &&
                    (S.rangeCount !== 1 ||
                      S.anchorNode !== g.node ||
                      S.anchorOffset !== g.offset ||
                      S.focusNode !== m.node ||
                      S.focusOffset !== m.offset)
                  ) {
                    var p = E.createRange();
                    (p.setStart(g.node, g.offset),
                      S.removeAllRanges(),
                      Q > it
                        ? (S.addRange(p), S.extend(m.node, m.offset))
                        : (p.setEnd(m.node, m.offset), S.addRange(p)));
                  }
                }
              }
            }
            for (E = [], S = c; (S = S.parentNode);)
              S.nodeType === 1 &&
                E.push({ element: S, left: S.scrollLeft, top: S.scrollTop });
            for (
              typeof c.focus == "function" && c.focus(), c = 0;
              c < E.length;
              c++
            ) {
              var T = E[c];
              ((T.element.scrollLeft = T.left), (T.element.scrollTop = T.top));
            }
          }
          ((gn = !!uf), (cf = uf = null));
        } finally {
          ((Tt = u), (P.p = n), (B.T = a));
        }
      }
      ((t.current = e), (Yt = 2));
    }
  }
  function Ks() {
    if (Yt === 2) {
      Yt = 0;
      var t = We,
        e = Aa,
        l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        ((l = B.T), (B.T = null));
        var a = P.p;
        P.p = 2;
        var n = Tt;
        Tt |= 4;
        try {
          Dd(t, e.alternate, e);
        } finally {
          ((Tt = n), (P.p = a), (B.T = l));
        }
      }
      Yt = 3;
    }
  }
  function Js() {
    if (Yt === 4 || Yt === 3) {
      Yt = 0;
      var t = ln;
      ((ln = null), Bh());
      var e = We,
        l = Aa,
        a = ol,
        n = Jd,
        u = (a & 335544064) === a ? 10262 : 10256;
      if (
        ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0
          ? (Yt = 5)
          : ((Yt = 0), (Aa = We = null), um(e, e.pendingLanes)),
        (u = e.pendingLanes),
        u === 0 && (Fl = null),
        lc(a),
        (l = l.stateNode),
        Oe && typeof Oe.onCommitFiberRoot == "function")
      )
        try {
          Oe.onCommitFiberRoot(pn, l, void 0, (l.current.flags & 128) === 128);
        } catch {}
      if (n !== null) {
        ((l = B.T), (u = P.p), (P.p = 2), (B.T = null));
        try {
          for (var i = e.onRecoverableError, c = 0; c < n.length; c++) {
            var r = n[c];
            i(r.value, { componentStack: r.stack });
          }
        } finally {
          ((B.T = l), (P.p = u));
        }
      }
      if (
        ((n = an),
        (i = nn),
        (nn = null),
        n !== null && ((an = null), i === null && (i = []), t !== null))
      )
        for (r = 0; r < n.length; r++)
          ((l = (0, n[r])(i)), l !== void 0 && t.finished.finally(l));
      ((ol & 3) !== 0 && _i(),
        rl(e),
        (u = e.pendingLanes),
        (a & 261930) !== 0 && (u & 42) !== 0
          ? e === Ni
            ? Wn++
            : ((Wn = 0), (Ni = e))
          : ((Wn = 0), (Ni = null)),
        tu(0));
    }
  }
  function um(t, e) {
    (t.pooledCacheLanes &= e) === 0 &&
      ((e = t.pooledCache), e != null && ((t.pooledCache = null), Rn(e)));
  }
  function _i() {
    return (
      ln !== null && (ln.skipTransition(), (ln = null)),
      Zs(),
      Ks(),
      Js(),
      ks()
    );
  }
  function ks() {
    if (Yt !== 5) return !1;
    var t = We,
      e = Qs;
    Qs = 0;
    var l = lc(ol),
      a = B.T,
      n = P.p;
    try {
      ((P.p = 32 > l ? 32 : l), (B.T = null), (l = Gs), (Gs = null));
      var u = We,
        i = ol;
      if (((Yt = 0), (Aa = We = null), (ol = 0), (Tt & 6) !== 0))
        throw Error(d(331));
      var c = Tt;
      if (
        ((Tt |= 4),
        Vd(u.current),
        Qd(u, u.current, i, l),
        (Tt = c),
        tu(0, !1),
        Oe && typeof Oe.onPostCommitFiberRoot == "function")
      )
        try {
          Oe.onPostCommitFiberRoot(pn, u);
        } catch {}
      return !0;
    } finally {
      ((P.p = n), (B.T = a), um(t, e));
    }
  }
  function im(t, e, l) {
    ((e = Ge(l, e)),
      (e = rs(t.stateNode, e, 2)),
      (t = Ql(t, e, 2)),
      t !== null && (bn(t, 2), rl(t)));
  }
  function Ct(t, e, l) {
    if (t.tag === 3) im(t, t, l);
    else
      for (; e !== null;) {
        if (e.tag === 3) {
          im(e, t, l);
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (
            typeof e.type.getDerivedStateFromError == "function" ||
            (typeof a.componentDidCatch == "function" &&
              (Fl === null || !Fl.has(a)))
          ) {
            ((t = Ge(l, t)),
              (l = ld(2)),
              (a = Ql(e, l, 2)),
              a !== null && (ad(l, a, e, t), bn(a, 2), rl(a)));
            break;
          }
        }
        e = e.return;
      }
  }
  function Fs(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new y0();
      var n = new Set();
      a.set(e, n);
    } else ((n = a.get(e)), n === void 0 && ((n = new Set()), a.set(e, n)));
    n.has(l) ||
      ((Bs = !0), n.add(l), (t = A0.bind(null, t, e, l)), e.then(t, t));
  }
  function A0(t, e, l) {
    var a = t.pingCache;
    (a !== null && a.delete(e),
      (t.pingedLanes |= t.suspendedLanes & l),
      (t.warmLanes &= ~l),
      Dt === t &&
        (gt & l) === l &&
        ((Xt === 4 ||
          (Xt === 3 && (gt & 62914560) === gt && 300 > je() - xi)) &&
        (Tt & 2) === 0
          ? cn(t, 0)
          : (bi |= l),
        en === gt && (en = 0)),
      rl(t));
  }
  function cm(t, e) {
    (e === 0 && (e = Zf()), (t = fa(t, e)), t !== null && (bn(t, e), rl(t)));
  }
  function z0(t) {
    var e = t.memoizedState,
      l = 0;
    (e !== null && (l = e.retryLane), cm(t, l));
  }
  function C0(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode,
          n = t.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(d(314));
    }
    (a !== null && a.delete(e), cm(t, l));
  }
  function _0(t, e) {
    return Ii(t, e);
  }
  var fn = null,
    on = null,
    $s = !1,
    ji = !1,
    Ps = !1,
    Pl = 0;
  function rl(t) {
    (t !== on &&
      t.next === null &&
      (on === null ? (fn = on = t) : (on = on.next = t)),
      (ji = !0),
      $s || (($s = !0), O0()));
  }
  function tu(t, e) {
    if (!Ps && ji) {
      Ps = !0;
      do
        for (var l = !1, a = fn; a !== null;) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes,
                c = a.pingedLanes;
              ((u = (1 << (31 - Me(42 | t) + 1)) - 1),
                (u &= n & ~(i & ~c)),
                (u = u & 201326741 ? (u & 201326741) | 1 : u ? u | 2 : 0));
            }
            u !== 0 && ((l = !0), rm(a, u));
          } else
            ((u = gt),
              (u = bu(
                a,
                a === Dt ? u : 0,
                a.cancelPendingCommit !== null || a.timeoutHandle !== -1,
              )),
              (u & 3) === 0 || Sn(a, u) || ((l = !0), rm(a, u)));
          a = a.next;
        }
      while (l);
      Ps = !1;
    }
  }
  function j0() {
    sm();
  }
  function sm() {
    ji = $s = !1;
    var t = 0;
    Pl !== 0 && Q0() && (t = Pl);
    for (var e = je(), l = null, a = fn; a !== null;) {
      var n = a.next,
        u = fm(a, e);
      (u === 0
        ? ((a.next = null),
          l === null ? (fn = n) : (l.next = n),
          n === null && (on = l))
        : ((l = a), (t !== 0 || (u & 3) !== 0) && (ji = !0)),
        (a = n));
    }
    ((Yt !== 0 && Yt !== 5) || tu(t), Pl !== 0 && (Pl = 0));
  }
  function fm(t, e) {
    for (
      var l = t.suspendedLanes,
        a = t.pingedLanes,
        n = t.expirationTimes,
        u = t.pendingLanes & -62914561;
      0 < u;
    ) {
      var i = 31 - Me(u),
        c = 1 << i,
        r = n[i];
      (r === -1
        ? ((c & l) === 0 || (c & a) !== 0) && (n[i] = Jh(c, e))
        : r <= e && (t.expiredLanes |= c),
        (u &= ~c));
    }
    if (
      ((e = Dt),
      (l = gt),
      (l = bu(
        t,
        t === e ? l : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      (a = t.callbackNode),
      l === 0 ||
        (t === e && (zt === 2 || zt === 9)) ||
        t.cancelPendingCommit !== null)
    )
      return (
        a !== null && a !== null && Wi(a),
        (t.callbackNode = null),
        (t.callbackPriority = 0)
      );
    if ((l & 3) === 0 || Sn(t, l)) {
      if (((e = l & -l), e === t.callbackPriority)) return e;
      switch ((a !== null && Wi(a), lc(l))) {
        case 2:
        case 8:
          l = Gf;
          break;
        case 32:
          l = gu;
          break;
        case 268435456:
          l = Xf;
          break;
        default:
          l = gu;
      }
      return (
        (a = om.bind(null, t)),
        (l = Ii(l, a)),
        (t.callbackPriority = e),
        (t.callbackNode = l),
        e
      );
    }
    return (
      a !== null && a !== null && Wi(a),
      (t.callbackPriority = 2),
      (t.callbackNode = null),
      2
    );
  }
  function om(t, e) {
    if (Yt !== 0 && Yt !== 5)
      return ((t.callbackNode = null), (t.callbackPriority = 0), null);
    var l = t.callbackNode;
    if (_i() && t.callbackNode !== l) return null;
    var a = gt;
    return (
      (a = bu(
        t,
        t === Dt ? a : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      a === 0
        ? null
        : (Fd(t, a, e),
          fm(t, je()),
          t.callbackNode != null && t.callbackNode === l
            ? om.bind(null, t)
            : null)
    );
  }
  function rm(t, e) {
    if (_i()) return null;
    Fd(t, e, !0);
  }
  function O0() {
    X0(function () {
      (Tt & 6) !== 0 ? Ii(Qf, j0) : sm();
    });
  }
  function Is() {
    if (Pl === 0) {
      var t = va;
      (t === 0 && ((t = yu), (yu <<= 1), (yu & 261888) === 0 && (yu = 256)),
        (Pl = t));
    }
    return Pl;
  }
  function dm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
        ? t
        : Au(t);
  }
  function M0(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = dm((n[Ee] || null).action),
        i = a.submitter;
      i &&
        ((e = (e = i[Ee] || null)
          ? dm(e.formAction)
          : i.getAttribute("formAction")),
        e !== null && ((u = e), (i = null)));
      var c = new ju("action", "action", null, a, n);
      t.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (a.defaultPrevented) {
                if (Pl !== 0) {
                  var r = new FormData(n, i);
                  is(
                    l,
                    { pending: !0, data: r, method: n.method, action: u },
                    null,
                    r,
                  );
                }
              } else
                typeof u == "function" &&
                  (c.preventDefault(),
                  (r = new FormData(n, i)),
                  is(
                    l,
                    { pending: !0, data: r, method: n.method, action: u },
                    u,
                    r,
                  ));
            },
            currentTarget: n,
          },
        ],
      });
    }
  }
  for (var Ws = 0; Ws < Nc.length; Ws++) {
    var tf = Nc[Ws],
      D0 = tf.toLowerCase(),
      U0 = tf[0].toUpperCase() + tf.slice(1);
    Fe(D0, "on" + U0);
  }
  (Fe(Lo, "onAnimationEnd"),
    Fe(Bo, "onAnimationIteration"),
    Fe(Yo, "onAnimationStart"),
    Fe("dblclick", "onDoubleClick"),
    Fe("focusin", "onFocus"),
    Fe("focusout", "onBlur"),
    Fe(Gv, "onTransitionRun"),
    Fe(Xv, "onTransitionStart"),
    Fe(Vv, "onTransitionCancel"),
    Fe(Qo, "onTransitionEnd"),
    Ma("onMouseEnter", ["mouseout", "mouseover"]),
    Ma("onMouseLeave", ["mouseout", "mouseover"]),
    Ma("onPointerEnter", ["pointerout", "pointerover"]),
    Ma("onPointerLeave", ["pointerout", "pointerover"]),
    ia(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    ia(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    ia("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    ia(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    ia(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    ia(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var eu =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    R0 = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(eu),
    );
  function mm(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l],
        n = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var i = a.length - 1; 0 <= i; i--) {
            var c = a[i],
              r = c.instance,
              y = c.currentTarget;
            if (((c = c.listener), r !== u && n.isPropagationStopped()))
              break t;
            ((u = c), (n.currentTarget = y));
            try {
              u(n);
            } catch (x) {
              Du(x);
            }
            ((n.currentTarget = null), (u = r));
          }
        else
          for (i = 0; i < a.length; i++) {
            if (
              ((c = a[i]),
              (r = c.instance),
              (y = c.currentTarget),
              (c = c.listener),
              r !== u && n.isPropagationStopped())
            )
              break t;
            ((u = c), (n.currentTarget = y));
            try {
              u(n);
            } catch (x) {
              Du(x);
            }
            ((n.currentTarget = null), (u = r));
          }
      }
    }
  }
  function vt(t, e) {
    var l = e[Pf];
    l === void 0 && (l = e[Pf] = new Set());
    var a = t + "__bubble";
    l.has(a) || (hm(e, t, 2, !1), l.add(a));
  }
  function ef(t, e, l) {
    var a = 0;
    (e && (a |= 4), hm(l, t, a, e));
  }
  var Oi = "_reactListening" + Math.random().toString(36).slice(2);
  function lf(t) {
    if (!t[Oi]) {
      ((t[Oi] = !0),
        to.forEach(function (l) {
          l !== "selectionchange" && (R0.has(l) || ef(l, !1, t), ef(l, !0, t));
        }));
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Oi] || ((e[Oi] = !0), ef("selectionchange", !1, e));
    }
  }
  function hm(t, e, l, a) {
    switch (ah(e)) {
      case 2:
        var n = zg;
        break;
      case 8:
        n = Cg;
        break;
      default:
        n = Ef;
    }
    ((l = n.bind(null, e, l, t)),
      (n = void 0),
      !oc ||
        (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
        (n = !0),
      a
        ? n !== void 0
          ? t.addEventListener(e, l, { capture: !0, passive: n })
          : t.addEventListener(e, l, !0)
        : n !== void 0
          ? t.addEventListener(e, l, { passive: n })
          : t.addEventListener(e, l, !1));
  }
  function af(t, e, l, a, n) {
    var u = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (;;) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var c = a.stateNode.containerInfo;
          if (c === n) break;
          if (i === 4)
            for (i = a.return; i !== null;) {
              var r = i.tag;
              if ((r === 3 || r === 4) && i.stateNode.containerInfo === n)
                return;
              i = i.return;
            }
          for (; c !== null;) {
            if (((i = ua(c)), i === null)) return;
            if (((r = i.tag), r === 5 || r === 6 || r === 26 || r === 27)) {
              a = u = i;
              continue t;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    ho(function () {
      var y = u,
        x = sc(l),
        E = [];
      t: {
        var v = Go.get(t);
        if (v !== void 0) {
          var S = ju,
            D = t;
          switch (t) {
            case "keypress":
              if (Cu(l) === 0) break t;
            case "keydown":
            case "keyup":
              S = pv;
              break;
            case "focusin":
              ((D = "focus"), (S = hc));
              break;
            case "focusout":
              ((D = "blur"), (S = hc));
              break;
            case "beforeblur":
            case "afterblur":
              S = hc;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              S = yo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              S = iv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              S = Ev;
              break;
            case Lo:
            case Bo:
            case Yo:
              S = fv;
              break;
            case Qo:
              S = Av;
              break;
            case "scroll":
            case "scrollend":
              S = nv;
              break;
            case "wheel":
              S = Cv;
              break;
            case "copy":
            case "cut":
            case "paste":
              S = rv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              S = So;
              break;
            case "submit":
              S = xv;
              break;
            case "toggle":
            case "beforetoggle":
              S = jv;
          }
          var Q = (e & 4) !== 0,
            it = !Q && (t === "scroll" || t === "scrollend"),
            g = Q ? (v !== null ? v + "Capture" : null) : v;
          Q = [];
          for (var m = y, p; m !== null;) {
            var T = m;
            if (
              ((p = T.stateNode),
              (T = T.tag),
              (T !== 5 && T !== 26 && T !== 27) ||
                p === null ||
                g === null ||
                ((T = En(m, g)), T != null && Q.push(lu(m, T, p))),
              it)
            )
              break;
            m = m.return;
          }
          0 < Q.length &&
            ((v = new S(v, D, null, l, x)), E.push({ event: v, listeners: Q }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (
            ((S = t === "mouseover" || t === "pointerover"),
            (v = t === "mouseout" || t === "pointerout"),
            S &&
              l !== cc &&
              (D = l.relatedTarget || l.fromElement) &&
              (ua(D) || D[_a]))
          )
            break t;
          (v || S) &&
            ((D =
              x.window === x
                ? x
                : (S = x.ownerDocument)
                  ? S.defaultView || S.parentWindow
                  : window),
            v
              ? ((S = l.relatedTarget || l.toElement),
                (v = y),
                (S = S ? ua(S) : null),
                S !== null &&
                  ((it = j(S)),
                  (Q = S.tag),
                  S !== it || (Q !== 5 && Q !== 27 && Q !== 6)) &&
                  (S = null))
              : ((v = null), (S = y)),
            v !== S &&
              ((Q = yo),
              (T = "onMouseLeave"),
              (g = "onMouseEnter"),
              (m = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((Q = So),
                (T = "onPointerLeave"),
                (g = "onPointerEnter"),
                (m = "pointer")),
              (it = v == null ? D : Tn(v)),
              (p = S == null ? D : Tn(S)),
              (D = new Q(T, m + "leave", v, l, x)),
              (D.target = it),
              (D.relatedTarget = p),
              (T = null),
              ua(x) === y &&
                ((Q = new Q(g, m + "enter", S, l, x)),
                (Q.target = p),
                (Q.relatedTarget = it),
                (T = Q)),
              (it = T),
              (Q = v && S ? Ut(v, S, H0) : null),
              v !== null && vm(E, D, v, Q, !1),
              S !== null && it !== null && vm(E, it, S, Q, !0)));
        }
        t: {
          if (
            ((v = y ? Tn(y) : window),
            (S = v.nodeName && v.nodeName.toLowerCase()),
            S === "select" || (S === "input" && v.type === "file"))
          )
            var L = Co;
          else if (Ao(v))
            if (_o) L = Bv;
            else {
              L = qv;
              var yt = wv;
            }
          else
            ((S = v.nodeName),
              !S ||
              S.toLowerCase() !== "input" ||
              (v.type !== "checkbox" && v.type !== "radio")
                ? y && ic(y.elementType) && (L = Co)
                : (L = Lv));
          if (L && (L = L(t, y))) {
            zo(E, L, l, x);
            break t;
          }
          yt && yt(t, v, y);
        }
        switch (((yt = y ? Tn(y) : window), t)) {
          case "focusin":
            (Ao(yt) || yt.contentEditable === "true") &&
              ((qa = yt), (xc = y), (Mn = null));
            break;
          case "focusout":
            Mn = xc = qa = null;
            break;
          case "mousedown":
            Tc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((Tc = !1), wo(E, l, x));
            break;
          case "selectionchange":
            if (Qv) break;
          case "keydown":
          case "keyup":
            wo(E, l, x);
        }
        var K;
        if (gc)
          t: {
            switch (t) {
              case "compositionstart":
                var W = "onCompositionStart";
                break t;
              case "compositionend":
                W = "onCompositionEnd";
                break t;
              case "compositionupdate":
                W = "onCompositionUpdate";
                break t;
            }
            W = void 0;
          }
        else
          wa
            ? Eo(t, l) && (W = "onCompositionEnd")
            : t === "keydown" &&
              l.keyCode === 229 &&
              (W = "onCompositionStart");
        (W &&
          (bo &&
            l.locale !== "ko" &&
            (wa || W !== "onCompositionStart"
              ? W === "onCompositionEnd" && wa && (K = vo())
              : ((Dl = x),
                (rc = "value" in Dl ? Dl.value : Dl.textContent),
                (wa = !0))),
          (yt = Mi(y, W)),
          0 < yt.length &&
            ((W = new po(W, t, null, l, x)),
            E.push({ event: W, listeners: yt }),
            K ? (W.data = K) : ((K = No(l)), K !== null && (W.data = K)))),
          (K = Mv ? Dv(t, l) : Uv(t, l)) &&
            ((W = Mi(y, "onBeforeInput")),
            0 < W.length &&
              ((yt = new po("onBeforeInput", "beforeinput", null, l, x)),
              E.push({ event: yt, listeners: W }),
              (yt.data = K))),
          M0(E, t, y, l, x));
      }
      mm(E, e);
    });
  }
  function lu(t, e, l) {
    return { instance: t, listener: e, currentTarget: l };
  }
  function Mi(t, e) {
    for (var l = e + "Capture", a = []; t !== null;) {
      var n = t,
        u = n.stateNode;
      if (
        ((n = n.tag),
        (n !== 5 && n !== 26 && n !== 27) ||
          u === null ||
          ((n = En(t, l)),
          n != null && a.unshift(lu(t, n, u)),
          (n = En(t, e)),
          n != null && a.push(lu(t, n, u))),
        t.tag === 3)
      )
        return a;
      t = t.return;
    }
    return [];
  }
  function H0(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function vm(t, e, l, a, n) {
    for (var u = e._reactName, i = []; l !== null && l !== a;) {
      var c = l,
        r = c.alternate,
        y = c.stateNode;
      if (((c = c.tag), r !== null && r === a)) break;
      ((c !== 5 && c !== 26 && c !== 27) ||
        y === null ||
        ((r = y),
        n
          ? ((y = En(l, u)), y != null && i.unshift(lu(l, y, r)))
          : n || ((y = En(l, u)), y != null && i.push(lu(l, y, r)))),
        (l = l.return));
    }
    i.length !== 0 && t.push({ event: e, listeners: i });
  }
  var w0 = /\r\n?/g,
    q0 = /\u0000|\uFFFD/g;
  function gm(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        w0,
        `
`,
      )
      .replace(q0, "");
  }
  function ym(t, e) {
    return ((e = gm(e)), gm(t) === e);
  }
  function _t(t, e, l, a, n, u) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          e === "body" || (e === "textarea" && a === "") || Ua(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && Ua(t, "" + a);
        else return;
        break;
      case "className":
        Nu(t, "class", a);
        break;
      case "tabIndex":
        Nu(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Nu(t, l, a);
        break;
      case "style":
        ro(t, a, u);
        return;
      case "data":
        if (e !== "object") {
          Nu(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "symbol" ||
          typeof a == "boolean"
        ) {
          t.removeAttribute(l);
          break;
        }
        ((a = Au(a)), t.setAttribute(l, a));
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof u == "function" &&
            (l === "formAction"
              ? (e !== "input" && _t(t, e, "name", n.name, n, null),
                _t(t, e, "formEncType", n.formEncType, n, null),
                _t(t, e, "formMethod", n.formMethod, n, null),
                _t(t, e, "formTarget", n.formTarget, n, null))
              : (_t(t, e, "encType", n.encType, n, null),
                _t(t, e, "method", n.method, n, null),
                _t(t, e, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        ((a = Au(a)), t.setAttribute(l, a));
        break;
      case "onClick":
        a != null && (t.onclick = el);
        return;
      case "onScroll":
        a != null && vt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && vt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(d(61));
          if (((l = a.__html), l != null)) {
            if (n.children != null) throw Error(d(60));
            u?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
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
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "boolean" ||
          typeof a == "symbol"
        ) {
          t.removeAttribute("xlink:href");
          break;
        }
        ((l = Au(a)),
          t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol"
          ? t.setAttribute(l, a)
          : t.removeAttribute(l);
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
        a && typeof a != "function" && typeof a != "symbol"
          ? t.setAttribute(l, "")
          : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0
          ? t.setAttribute(l, "")
          : a !== !1 &&
              a != null &&
              typeof a != "function" &&
              typeof a != "symbol"
            ? t.setAttribute(l, a)
            : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null &&
        typeof a != "function" &&
        typeof a != "symbol" &&
        !isNaN(a) &&
        1 <= a
          ? t.setAttribute(l, a)
          : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a)
          ? t.removeAttribute(l)
          : t.setAttribute(l, a);
        break;
      case "popover":
        (vt("beforetoggle", t), vt("toggle", t), Eu(t, "popover", a));
        break;
      case "xlinkActuate":
        hl(t, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
        break;
      case "xlinkArcrole":
        hl(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
        break;
      case "xlinkRole":
        hl(t, "http://www.w3.org/1999/xlink", "xlink:role", a);
        break;
      case "xlinkShow":
        hl(t, "http://www.w3.org/1999/xlink", "xlink:show", a);
        break;
      case "xlinkTitle":
        hl(t, "http://www.w3.org/1999/xlink", "xlink:title", a);
        break;
      case "xlinkType":
        hl(t, "http://www.w3.org/1999/xlink", "xlink:type", a);
        break;
      case "xmlBase":
        hl(t, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
        break;
      case "xmlLang":
        hl(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
        break;
      case "xmlSpace":
        hl(t, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
        break;
      case "is":
        Eu(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (
          !(2 < l.length) ||
          (l[0] !== "o" && l[0] !== "O") ||
          (l[1] !== "n" && l[1] !== "N")
        )
          ((l = lv.get(l) || l), Eu(t, l, a));
        else return;
    }
    xt = !0;
  }
  function nf(t, e, l, a, n, u) {
    switch (l) {
      case "style":
        ro(t, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(d(61));
          if (((l = a.__html), l != null)) {
            if (n.children != null) throw Error(d(60));
            u?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Ua(t, a);
        else if (typeof a == "number" || typeof a == "bigint") Ua(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && vt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && vt("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = el);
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
        if (!eo.hasOwnProperty(l))
          t: {
            if (
              l[0] === "o" &&
              l[1] === "n" &&
              ((n = l.endsWith("Capture")),
              (u = l.slice(2, n ? l.length - 7 : void 0)),
              (e = t[Ee] || null),
              (e = e != null ? e[l] : null),
              typeof e == "function" && t.removeEventListener(u, e, n),
              typeof a == "function")
            ) {
              (typeof e != "function" &&
                e !== null &&
                (l in t
                  ? (t[l] = null)
                  : t.hasAttribute(l) && t.removeAttribute(l)),
                t.addEventListener(u, a, n));
              break t;
            }
            ((xt = !0),
              l in t
                ? (t[l] = a)
                : a === !0
                  ? t.setAttribute(l, "")
                  : Eu(t, l, a));
          }
        return;
    }
    xt = !0;
  }
  function ve(t, e, l) {
    switch (e) {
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
        (vt("error", t), vt("load", t));
        var a = !1,
          n = !1,
          u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var i = l[u];
            if (i != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(d(137, e));
                default:
                  _t(t, e, u, i, l, null);
              }
          }
        (n && _t(t, e, "srcSet", l.srcSet, l, null),
          a && _t(t, e, "src", l.src, l, null));
        return;
      case "input":
        vt("invalid", t);
        var c = (u = i = n = null),
          r = null,
          y = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var x = l[a];
            if (x != null)
              switch (a) {
                case "name":
                  n = x;
                  break;
                case "type":
                  i = x;
                  break;
                case "checked":
                  r = x;
                  break;
                case "defaultChecked":
                  y = x;
                  break;
                case "value":
                  u = x;
                  break;
                case "defaultValue":
                  c = x;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (x != null) throw Error(d(137, e));
                  break;
                default:
                  _t(t, e, a, x, l, null);
              }
          }
        co(t, u, c, r, y, i, n, !1);
        return;
      case "select":
        (vt("invalid", t), (a = i = u = null));
        for (n in l)
          if (l.hasOwnProperty(n) && ((c = l[n]), c != null))
            switch (n) {
              case "value":
                u = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                a = c;
              default:
                _t(t, e, n, c, l, null);
            }
        ((e = u),
          (l = i),
          (t.multiple = !!a),
          e != null ? Da(t, !!a, e, !1) : l != null && Da(t, !!a, l, !0));
        return;
      case "textarea":
        (vt("invalid", t), (u = n = a = null));
        for (i in l)
          if (l.hasOwnProperty(i) && ((c = l[i]), c != null))
            switch (i) {
              case "value":
                a = c;
                break;
              case "defaultValue":
                n = c;
                break;
              case "children":
                u = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(d(91));
                break;
              default:
                _t(t, e, i, c, l, null);
            }
        fo(t, a, n, u);
        return;
      case "option":
        for (r in l)
          l.hasOwnProperty(r) &&
            ((a = l[r]), a != null) &&
            (r === "selected"
              ? (t.selected =
                  a && typeof a != "function" && typeof a != "symbol")
              : _t(t, e, r, a, l, null));
        return;
      case "dialog":
        (vt("beforetoggle", t),
          vt("toggle", t),
          vt("cancel", t),
          vt("close", t));
        break;
      case "iframe":
      case "object":
        vt("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < eu.length; a++) vt(eu[a], t);
        break;
      case "image":
        (vt("error", t), vt("load", t));
        break;
      case "details":
        vt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        (vt("error", t), vt("load", t));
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
        for (y in l)
          if (l.hasOwnProperty(y) && ((a = l[y]), a != null))
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(d(137, e));
              default:
                _t(t, e, y, a, l, null);
            }
        return;
      default:
        if (ic(e)) {
          for (x in l)
            l.hasOwnProperty(x) &&
              ((a = l[x]), a !== void 0 && nf(t, e, x, a, l, void 0));
          return;
        }
    }
    for (c in l)
      l.hasOwnProperty(c) && ((a = l[c]), a != null && _t(t, e, c, a, l, null));
  }
  var L0 = {};
  function B0(t, e, l, a) {
    switch (e) {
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
          u = null,
          i = null,
          c = null,
          r = null,
          y = null,
          x = null;
        for (S in l) {
          var E = l[S];
          if (l.hasOwnProperty(S) && E != null)
            switch (S) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                r = E;
              default:
                a.hasOwnProperty(S) || _t(t, e, S, null, a, E);
            }
        }
        for (var v in a) {
          var S = a[v];
          if (((E = l[v]), a.hasOwnProperty(v) && (S != null || E != null)))
            switch (v) {
              case "type":
                (S !== E && (xt = !0), (u = S));
                break;
              case "name":
                (S !== E && (xt = !0), (n = S));
                break;
              case "checked":
                (S !== E && (xt = !0), (y = S));
                break;
              case "defaultChecked":
                (S !== E && (xt = !0), (x = S));
                break;
              case "value":
                (S !== E && (xt = !0), (i = S));
                break;
              case "defaultValue":
                (S !== E && (xt = !0), (c = S));
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (S != null) throw Error(d(137, e));
                break;
              default:
                S !== E && _t(t, e, v, S, a, E);
            }
        }
        nc(t, i, c, r, y, x, u, n);
        return;
      case "select":
        S = i = c = v = null;
        for (u in l)
          if (((r = l[u]), l.hasOwnProperty(u) && r != null))
            switch (u) {
              case "value":
                break;
              case "multiple":
                S = r;
              default:
                a.hasOwnProperty(u) || _t(t, e, u, null, a, r);
            }
        for (n in a)
          if (
            ((u = a[n]),
            (r = l[n]),
            a.hasOwnProperty(n) && (u != null || r != null))
          )
            switch (n) {
              case "value":
                (u !== r && (xt = !0), (v = u));
                break;
              case "defaultValue":
                (u !== r && (xt = !0), (c = u));
                break;
              case "multiple":
                (u !== r && (xt = !0), (i = u));
              default:
                u !== r && _t(t, e, n, u, a, r);
            }
        ((e = c),
          (l = i),
          (a = S),
          v != null
            ? Da(t, !!l, v, !1)
            : !!a != !!l &&
              (e != null ? Da(t, !!l, e, !0) : Da(t, !!l, l ? [] : "", !1)));
        return;
      case "textarea":
        S = v = null;
        for (c in l)
          if (
            ((n = l[c]),
            l.hasOwnProperty(c) && n != null && !a.hasOwnProperty(c))
          )
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                _t(t, e, c, null, a, n);
            }
        for (i in a)
          if (
            ((n = a[i]),
            (u = l[i]),
            a.hasOwnProperty(i) && (n != null || u != null))
          )
            switch (i) {
              case "value":
                (n !== u && (xt = !0), (v = n));
                break;
              case "defaultValue":
                (n !== u && (xt = !0), (S = n));
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(d(91));
                break;
              default:
                n !== u && _t(t, e, i, n, a, u);
            }
        so(t, v, S);
        return;
      case "option":
        for (var D in l)
          ((v = l[D]),
            l.hasOwnProperty(D) &&
              v != null &&
              !a.hasOwnProperty(D) &&
              (D === "selected" ? (t.selected = !1) : _t(t, e, D, null, a, v)));
        for (r in a)
          ((v = a[r]),
            (S = l[r]),
            a.hasOwnProperty(r) &&
              v !== S &&
              (v != null || S != null) &&
              (r === "selected"
                ? (v !== S && (xt = !0),
                  (t.selected =
                    v && typeof v != "function" && typeof v != "symbol"))
                : _t(t, e, r, v, a, S)));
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
        for (var Q in l)
          ((v = l[Q]),
            l.hasOwnProperty(Q) &&
              v != null &&
              !a.hasOwnProperty(Q) &&
              _t(t, e, Q, null, a, v));
        for (y in a)
          if (
            ((v = a[y]),
            (S = l[y]),
            a.hasOwnProperty(y) && v !== S && (v != null || S != null))
          )
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (v != null) throw Error(d(137, e));
                break;
              default:
                _t(t, e, y, v, a, S);
            }
        return;
      default:
        if (ic(e)) {
          for (var it in l)
            ((v = l[it]),
              l.hasOwnProperty(it) &&
                v !== void 0 &&
                !a.hasOwnProperty(it) &&
                nf(t, e, it, void 0, a, v));
          for (x in a)
            ((v = a[x]),
              (S = l[x]),
              !a.hasOwnProperty(x) ||
                v === S ||
                (v === void 0 && S === void 0) ||
                nf(t, e, x, v, a, S));
          return;
        }
    }
    for (var g in l)
      ((v = l[g]),
        l.hasOwnProperty(g) &&
          v != null &&
          !a.hasOwnProperty(g) &&
          _t(t, e, g, null, a, v));
    for (E in a)
      ((v = a[E]),
        (S = l[E]),
        !a.hasOwnProperty(E) ||
          v === S ||
          (v == null && S == null) ||
          _t(t, e, E, v, a, S));
  }
  function pm(t) {
    switch (t) {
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
      for (
        var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0;
        a < l.length;
        a++
      ) {
        var n = l[a],
          u = n.transferSize,
          i = n.initiatorType,
          c = n.duration;
        if (u && c && pm(i)) {
          for (i = 0, c = n.responseEnd, a += 1; a < l.length; a++) {
            var r = l[a],
              y = r.startTime;
            if (y > c) break;
            var x = r.transferSize,
              E = r.initiatorType;
            x &&
              pm(E) &&
              ((r = r.responseEnd), (i += x * (r < c ? 1 : (c - y) / (r - y))));
          }
          if ((--a, (e += (8 * (u + i)) / (n.duration / 1e3)), t++, 10 < t))
            break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection &&
      ((t = navigator.connection.downlink), typeof t == "number")
      ? t
      : 5;
  }
  var uf = null,
    cf = null;
  function au(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Sm(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function bm(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function xm(t, e, l, a) {
    return (
      (l = au(l).createElement(t)),
      (l[oe] = a),
      (l[Ee] = e),
      ve(l, t, e),
      ne(l),
      l
    );
  }
  function sf(t, e) {
    return (
      t === "textarea" ||
      t === "noscript" ||
      typeof e.children == "string" ||
      typeof e.children == "number" ||
      typeof e.children == "bigint" ||
      (typeof e.dangerouslySetInnerHTML == "object" &&
        e.dangerouslySetInnerHTML !== null &&
        e.dangerouslySetInnerHTML.__html != null)
    );
  }
  var ff = null;
  function Q0() {
    var t = window.event;
    return t && t.type === "popstate"
      ? t === ff
        ? !1
        : ((ff = t), !0)
      : ((ff = null), !1);
  }
  var of = typeof setTimeout == "function" ? setTimeout : void 0,
    G0 = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Tm = typeof Promise == "function" ? Promise : void 0,
    Em =
      typeof requestAnimationFrame == "function" ? requestAnimationFrame : of,
    X0 =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Tm < "u"
          ? function (t) {
              return Tm.resolve(null).then(t).catch(V0);
            }
          : of;
  function V0(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function Il(t) {
    return t === "head";
  }
  function Nm(t, e) {
    var l = e,
      a = 0;
    do {
      var n = l.nextSibling;
      if ((t.removeChild(l), n && n.nodeType === 8))
        if (((l = n.data), l === "/$" || l === "/&")) {
          if (a === 0) {
            (t.removeChild(n), yn(e));
            return;
          }
          a--;
        } else if (
          l === "$" ||
          l === "$?" ||
          l === "$~" ||
          l === "$!" ||
          l === "&"
        )
          a++;
        else if (l === "html") pf(t.ownerDocument.documentElement);
        else if (l === "head") {
          ((l = t.ownerDocument.head), pf(l));
          for (var u = l.firstChild; u;) {
            var i = u.nextSibling,
              c = u.nodeName;
            (u[xn] ||
              c === "SCRIPT" ||
              c === "STYLE" ||
              (c === "LINK" && u.rel.toLowerCase() === "stylesheet") ||
              l.removeChild(u),
              (u = i));
          }
        } else l === "body" && pf(t.ownerDocument.body);
      l = n;
    } while (l);
    yn(e);
  }
  function Am(t, e) {
    var l = t;
    t = 0;
    do {
      var a = l.nextSibling;
      if (
        (l.nodeType === 1
          ? e
            ? ((l._stashedDisplay = l.style.display),
              (l.style.display = "none"))
            : ((l.style.display = l._stashedDisplay || ""),
              l.getAttribute("style") === "" && l.removeAttribute("style"))
          : l.nodeType === 3 &&
            (e
              ? ((l._stashedText = l.nodeValue), (l.nodeValue = ""))
              : (l.nodeValue = l._stashedText || "")),
        a && a.nodeType === 8)
      )
        if (((l = a.data), l === "/$")) {
          if (t === 0) break;
          t--;
        } else (l !== "$" && l !== "$?" && l !== "$~" && l !== "$!") || t++;
      l = a;
    } while (l);
  }
  function zm(t, e, l) {
    if (
      ((e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e),
      (t.style.viewTransitionName = e),
      l != null && (t.style.viewTransitionClass = l),
      (l = getComputedStyle(t)),
      l.display === "inline")
    ) {
      if (((e = t.getClientRects()), e.length === 1)) var a = 1;
      else
        for (var n = (a = 0); n < e.length; n++) {
          var u = e[n];
          0 < u.width && 0 < u.height && a++;
        }
      a === 1 &&
        ((t = t.style),
        (t.display = e.length === 1 ? "inline-block" : "block"),
        (t.marginTop = "-" + l.paddingTop),
        (t.marginBottom = "-" + l.paddingBottom));
    }
  }
  function Cm(t, e) {
    ((t = t.style), (e = e.style));
    var l =
      e != null
        ? e.hasOwnProperty("viewTransitionName")
          ? e.viewTransitionName
          : e.hasOwnProperty("view-transition-name")
            ? e["view-transition-name"]
            : null
        : null;
    ((t.viewTransitionName =
      l == null || typeof l == "boolean" ? "" : ("" + l).trim()),
      (l =
        e != null
          ? e.hasOwnProperty("viewTransitionClass")
            ? e.viewTransitionClass
            : e.hasOwnProperty("view-transition-class")
              ? e["view-transition-class"]
              : null
          : null),
      (t.viewTransitionClass =
        l == null || typeof l == "boolean" ? "" : ("" + l).trim()),
      t.display === "inline-block" &&
        (e == null
          ? (t.display = t.margin = "")
          : ((l = e.display),
            (t.display = l == null || typeof l == "boolean" ? "" : l),
            (l = e.margin),
            l != null
              ? (t.margin = l)
              : ((l = e.hasOwnProperty("marginTop")
                  ? e.marginTop
                  : e["margin-top"]),
                (t.marginTop = l == null || typeof l == "boolean" ? "" : l),
                (e = e.hasOwnProperty("marginBottom")
                  ? e.marginBottom
                  : e["margin-bottom"]),
                (t.marginBottom =
                  e == null || typeof e == "boolean" ? "" : e)))));
  }
  function Z0(t, e, l) {
    return (
      (l = l.ownerDocument.defaultView),
      {
        rect: t,
        abs: e.position === "absolute" || e.position === "fixed",
        clip:
          e.clipPath !== "none" ||
          e.overflow !== "visible" ||
          e.filter !== "none" ||
          e.mask !== "none" ||
          e.mask !== "none" ||
          e.borderRadius !== "0px",
        view:
          0 <= t.bottom &&
          0 <= t.right &&
          t.top <= l.innerHeight &&
          t.left <= l.innerWidth,
      }
    );
  }
  function rf(t) {
    var e = t.getBoundingClientRect(),
      l = getComputedStyle(t);
    return Z0(e, l, t);
  }
  function K0(t) {
    return t.documentElement.clientHeight;
  }
  function J0(t) {
    (this.addEventListener("load", t), this.addEventListener("error", t));
  }
  function k0(t, e, l, a, n, u, i, c, r) {
    var y = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var x = y.startViewTransition({
        update: function () {
          var v = y.defaultView,
            S = v.navigation && v.navigation.transition,
            D = y.fonts.status;
          a();
          var Q = [];
          if (
            (D === "loaded" &&
              (K0(y), y.fonts.status === "loading" && Q.push(y.fonts.ready)),
            (D = Q.length),
            t !== null)
          )
            for (var it = t.suspenseyImages, g = 0, m = 0; m < it.length; m++) {
              var p = it[m];
              if (!p.complete) {
                var T = p.getBoundingClientRect();
                if (
                  0 < T.bottom &&
                  0 < T.right &&
                  T.top < v.innerHeight &&
                  T.left < v.innerWidth
                ) {
                  if (((g += km(p)), g > Ri)) {
                    Q.length = D;
                    break;
                  }
                  ((p = new Promise(J0.bind(p))), Q.push(p));
                }
              }
            }
          if (0 < Q.length)
            return (
              (v = Promise.race([
                Promise.all(Q),
                new Promise(function (L) {
                  return setTimeout(L, 500);
                }),
              ]).then(n, n)),
              (S ? Promise.allSettled([S.finished, v]) : v).then(u, u)
            );
          if ((n(), S)) return S.finished.then(u, u);
          u();
        },
        types: l,
      });
      y.__reactViewTransition = x;
      var E = [];
      return (
        x.ready.then(
          function () {
            for (
              var v = y.documentElement.getAnimations({ subtree: !0 }), S = 0;
              S < v.length;
              S++
            ) {
              var D = v[S],
                Q = D.effect,
                it = Q.pseudoElement;
              if (it != null && it.startsWith("::view-transition")) {
                (E.push(D), (D = Q.getKeyframes()));
                for (var g = (it = void 0), m = !0, p = 0; p < D.length; p++) {
                  var T = D[p],
                    L = T.width;
                  if (it === void 0) it = L;
                  else if (it !== L) {
                    m = !1;
                    break;
                  }
                  if (((L = T.height), g === void 0)) g = L;
                  else if (g !== L) {
                    m = !1;
                    break;
                  }
                  (delete T.width,
                    delete T.height,
                    T.transform === "none" && delete T.transform);
                }
                m &&
                  it !== void 0 &&
                  g !== void 0 &&
                  (Q.setKeyframes(D),
                  (m = getComputedStyle(Q.target, Q.pseudoElement)),
                  m.width !== it || m.height !== g) &&
                  ((m = D[0]),
                  (m.width = it),
                  (m.height = g),
                  (m = D[D.length - 1]),
                  (m.width = it),
                  (m.height = g),
                  Q.setKeyframes(D));
              }
            }
            i();
          },
          function (v) {
            y.__reactViewTransition === x && (y.__reactViewTransition = null);
            try {
              (typeof v == "object" &&
                v !== null &&
                v.name === "InvalidStateError" &&
                (v.message ===
                  "View transition was skipped because document visibility state is hidden." ||
                  v.message ===
                    "Skipping view transition because document visibility state has become hidden." ||
                  v.message ===
                    "Skipping view transition because viewport size changed." ||
                  v.message ===
                    "Transition was aborted because of invalid state") &&
                (v = null),
                v !== null && r(v));
            } finally {
              (a(), n(), i());
            }
          },
        ),
        x.finished.finally(function () {
          for (var v = 0; v < E.length; v++) E[v].cancel();
          (y.__reactViewTransition === x && (y.__reactViewTransition = null),
            c());
        }),
        x
      );
    } catch {
      return (a(), n(), i(), null);
    }
  }
  function za(t, e) {
    ((this._scope = document.documentElement),
      (this._selector = "::view-transition-" + t + "(" + e + ")"));
  }
  ((za.prototype.animate = function (t, e) {
    return (
      (e = typeof e == "number" ? { duration: e } : et({}, e)),
      (e.pseudoElement = this._selector),
      this._scope.animate(t, e)
    );
  }),
    (za.prototype.getAnimations = function () {
      for (
        var t = this._scope,
          e = this._selector,
          l = t.getAnimations({ subtree: !0 }),
          a = [],
          n = 0;
        n < l.length;
        n++
      ) {
        var u = l[n].effect;
        u !== null && u.target === t && u.pseudoElement === e && a.push(l[n]);
      }
      return a;
    }),
    (za.prototype.getComputedStyle = function () {
      return getComputedStyle(this._scope, this._selector);
    }));
  function _m(t) {
    return {
      name: t,
      group: new za("group", t),
      imagePair: new za("image-pair", t),
      old: new za("old", t),
      new: new za("new", t),
    };
  }
  function Be(t) {
    ((this._fragmentFiber = t),
      (this._observers = this._eventListeners = null));
  }
  Be.prototype.addEventListener = function (t, e, l) {
    var a = null,
      n = null;
    if (!(
      l != null &&
      typeof l != "boolean" &&
      ((a = l.signal || null), a !== null && a.aborted)
    )) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (Om(u, t, e, l) === -1) {
        var i = this,
          c = e;
        (l != null &&
          typeof l != "boolean" &&
          l.once === !0 &&
          (c = function (r) {
            (i.removeEventListener(t, e, l),
              typeof e == "function" ? e.call(this, r) : e.handleEvent(r));
          }),
          a !== null &&
            ((n = i.removeEventListener.bind(i, t, e, l)),
            a.addEventListener("abort", n, { once: !0 }),
            (n = a.removeEventListener.bind(a, "abort", n))),
          (a = rn(l)),
          u.push({
            type: t,
            listener: e,
            optionsOrUseCapture: l,
            attachedListener: c,
            cleanup: n,
          }),
          b(this._fragmentFiber.child, !1, F0, t, c, a));
      }
      this._eventListeners = u;
    }
  };
  function F0(t, e, l, a) {
    return (st(t).addEventListener(e, l, a), !1);
  }
  Be.prototype.removeEventListener = function (t, e, l) {
    var a = this._eventListeners;
    if (a !== null && ((e = Om(a, t, e, l)), e !== -1)) {
      var n = a[e];
      l = n.attachedListener;
      var u = n.cleanup;
      ((n = rn(n.optionsOrUseCapture)),
        b(this._fragmentFiber.child, !1, $0, t, l, n),
        a.splice(e, 1),
        u !== null && u());
    }
  };
  function $0(t, e, l, a) {
    return (st(t).removeEventListener(e, l, a), !1);
  }
  function rn(t) {
    return t != null &&
      typeof t != "boolean" &&
      (t.once === !0 || t.signal instanceof AbortSignal)
      ? { capture: t.capture, passive: t.passive }
      : t;
  }
  function jm(t) {
    return t == null
      ? "c=0"
      : typeof t == "boolean"
        ? "c=" + (t ? "1" : "0")
        : "c=" + (t.capture ? "1" : "0");
  }
  function Om(t, e, l, a) {
    if (t.length === 0) return -1;
    a = jm(a);
    for (var n = 0; n < t.length; n++) {
      var u = t[n];
      if (u.type === e && u.listener === l && jm(u.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  ((Be.prototype.dispatchEvent = function (t) {
    var e = w(this._fragmentFiber);
    if (e === null) return !0;
    e = st(e);
    var l = this._eventListeners;
    if ((l !== null && 0 < l.length) || !t.bubbles) {
      var a =
        e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.addEventListener(
            u.type,
            u.attachedListener,
            rn(u.optionsOrUseCapture),
          );
        }
      if ((e.appendChild(a), (t = a.dispatchEvent(t)), l))
        for (n = 0; n < l.length; n++)
          ((u = l[n]),
            a.removeEventListener(
              u.type,
              u.attachedListener,
              rn(u.optionsOrUseCapture),
            ));
      return (e.removeChild(a), t);
    }
    return e.dispatchEvent(t);
  }),
    (Be.prototype.focus = function (t) {
      b(this._fragmentFiber.child, !0, Mm, t, void 0, void 0);
    }));
  function Mm(t, e) {
    return t.tag === 6 ? !1 : ((t = st(t)), sg(t, e));
  }
  Be.prototype.focusLast = function (t) {
    var e = [];
    b(this._fragmentFiber.child, !0, df, e, void 0, void 0);
    for (var l = e.length - 1; 0 <= l && !Mm(e[l], t); l--);
  };
  function df(t, e) {
    return (e.push(t), !1);
  }
  Be.prototype.blur = function () {
    var t = w(this._fragmentFiber);
    t !== null &&
      ((t = st(t)),
      (t = au(t).activeElement),
      t !== null && b(this._fragmentFiber.child, !1, P0, t, void 0, void 0));
  };
  function P0(t, e) {
    return t.tag === 6
      ? !1
      : ((t = st(t)), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Be.prototype.observeUsing = function (t) {
    (this._observers === null && (this._observers = new Set()),
      this._observers.add(t),
      b(this._fragmentFiber.child, !1, I0, t, void 0, void 0));
  };
  function I0(t, e) {
    return (t.tag === 6 || ((t = st(t)), e.observe(t)), !1);
  }
  Be.prototype.unobserveUsing = function (t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      (e.delete(t), b(this._fragmentFiber.child, !1, W0, t, void 0, void 0));
      for (var l = (e = 0); l < tl.length; l++) {
        var a = tl[l];
        a.fragmentInstance === this && a.observer === t
          ? t.unobserve(a.instance)
          : (tl[e++] = a);
      }
      tl.length = e;
    }
  };
  function W0(t, e) {
    return (t.tag === 6 || ((t = st(t)), e.unobserve(t)), !1);
  }
  var tl = [],
    mf = !1;
  function tg(t, e, l) {
    (tl.push({ fragmentInstance: t, observer: e, instance: l }),
      mf ||
        ((mf = !0),
        fg(function () {
          mf = !1;
          var a = tl;
          tl = [];
          for (var n = 0; n < a.length; n++) {
            var u = a[n];
            u.observer.unobserve(u.instance);
          }
        })));
  }
  Be.prototype.getClientRects = function () {
    var t = [];
    return (b(this._fragmentFiber.child, !1, eg, t, void 0, void 0), t);
  };
  function eg(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      (l.selectNodeContents(t), e.push.apply(e, l.getClientRects()));
    } else ((t = st(t)), e.push.apply(e, t.getClientRects()));
    return !1;
  }
  ((Be.prototype.getRootNode = function (t) {
    var e = w(this._fragmentFiber);
    return e === null ? this : st(e).getRootNode(t);
  }),
    (Be.prototype.compareDocumentPosition = function (t) {
      var e = w(this._fragmentFiber);
      if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      var l = [];
      b(this._fragmentFiber.child, !1, df, l, void 0, void 0);
      var a = st(e);
      if (l.length === 0) {
        if (((l = a), ct(this._fragmentFiber))) {
          t: {
            for (e = this._fragmentFiber.return; e !== null;) {
              if (e.tag === 4) {
                e = e.stateNode.containerInfo;
                break t;
              }
              if (e.tag === 3 || e.tag === 5 || e.tag === 27) break;
              e = e.return;
            }
            e = null;
          }
          e != null && (l = e);
        }
        e = this._fragmentFiber;
        var n = (a = l.compareDocumentPosition(t));
        return (
          l === t
            ? (n = Node.DOCUMENT_POSITION_CONTAINS)
            : a & Node.DOCUMENT_POSITION_CONTAINED_BY &&
              ((l = R(e)[1]),
              l === null
                ? (n = Node.DOCUMENT_POSITION_PRECEDING)
                : ((t = st(l).compareDocumentPosition(t)),
                  (n =
                    t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING
                      ? Node.DOCUMENT_POSITION_FOLLOWING
                      : Node.DOCUMENT_POSITION_PRECEDING))),
          (n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
        );
      }
      ((e = st(l[0])), (n = st(l[l.length - 1])));
      var u = ct(this._fragmentFiber) ? e.parentElement : a;
      if (u == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      ((a = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY),
        (u =
          u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY));
      var i = e.compareDocumentPosition(t),
        c = n.compareDocumentPosition(t),
        r =
          i & Node.DOCUMENT_POSITION_CONTAINED_BY ||
          c & Node.DOCUMENT_POSITION_CONTAINED_BY;
      return (
        (c =
          a &&
          u &&
          i & Node.DOCUMENT_POSITION_FOLLOWING &&
          c & Node.DOCUMENT_POSITION_PRECEDING),
        (e =
          (a && e === t) || (u && n === t) || r || c
            ? Node.DOCUMENT_POSITION_CONTAINED_BY
            : (!a && e === t) || (!u && n === t)
              ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
              : i),
        e & Node.DOCUMENT_POSITION_DISCONNECTED ||
        e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
        lg(e, this._fragmentFiber, l[0], l[l.length - 1], t)
          ? e
          : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
      );
    }));
  function lg(t, e, l, a, n) {
    var u = ua(n);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if ((l = !!u))
        t: {
          for (; u !== null;) {
            if (u.tag === 7 && (u === e || u.alternate === e)) {
              l = !0;
              break t;
            }
            u = u.return;
          }
          l = !1;
        }
      return l;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return (
          (u = n.ownerDocument),
          n === u || n === u.documentElement || n === u.body
        );
      t: {
        for (u = e, e = w(e); u !== null;) {
          if (!(
            (u.tag !== 5 && u.tag !== 3 && u.tag !== 27) ||
            (u !== e && u.alternate !== e)
          )) {
            u = !0;
            break t;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING
      ? ((e = !!u) &&
          !(e = u === l) &&
          ((e = Ut(l, u, ee)),
          e === null
            ? (e = !1)
            : (b(e, !0, te, u, l), (u = Qt), (Qt = null), (e = u !== null))),
        e)
      : t & Node.DOCUMENT_POSITION_FOLLOWING
        ? ((e = !!u) &&
            !(e = u === a) &&
            ((e = Ut(a, u, ee)),
            e === null
              ? (e = !1)
              : (b(e, !0, Kt, u, a),
                (u = Qt),
                (Bt = Qt = null),
                (e = u !== null))),
          e)
        : !1;
  }
  function Dm(t, e) {
    var l = t.ownerDocument.createRange();
    (l.selectNodeContents(t),
      (t = l.getBoundingClientRect()),
      window.scrollTo(
        window.scrollX + t.left,
        e
          ? window.scrollY + t.top
          : window.scrollY + t.bottom - window.innerHeight,
      ));
  }
  Be.prototype.scrollIntoView = function (t) {
    if (typeof t == "object") throw Error(d(566));
    var e = [];
    b(this._fragmentFiber.child, !1, df, e, void 0, void 0);
    var l = t !== !1;
    if (e.length === 0) {
      var a = R(this._fragmentFiber);
      if (
        ((a = l ? a[1] || a[0] || w(this._fragmentFiber) : a[0] || a[1]),
        a === null)
      )
        return;
      if (a.tag === 6) {
        ((t = st(a)), Dm(t, l));
        return;
      }
      if (((a = st(a)), a.nodeType !== 9)) {
        if (a.nodeType === 11) {
          ((l = "host" in a ? a.host : null),
            l !== null && l.scrollIntoView(t));
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = l ? e.length - 1 : 0; a !== (l ? -1 : e.length);) {
      var n = e[a];
      (n.tag === 6 ? ((n = st(n)), Dm(n, l)) : st(n).scrollIntoView(t),
        (a += l ? -1 : 1));
    }
  };
  function ag(t, e) {
    return ((t = st(t)), Um(t, e), !1);
  }
  function Um(t, e) {
    (t.reactFragments == null && (t.reactFragments = new Set()),
      t.reactFragments.add(e));
  }
  function Rm(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.addEventListener(
          n.type,
          n.attachedListener,
          rn(n.optionsOrUseCapture),
        );
      }
    t.nodeType !== 3 &&
      ((l = e._observers),
      l !== null &&
        l.forEach(function (u) {
          for (var i = 0, c = 0; c < tl.length; c++) {
            var r = tl[c];
            (r.fragmentInstance !== e ||
              r.observer !== u ||
              r.instance !== t) &&
              (tl[i++] = r);
          }
          ((tl.length = i), u.observe(t));
        }),
      Um(t, e));
  }
  function ng(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          rn(n.optionsOrUseCapture),
        );
      }
    t.nodeType !== 3 &&
      ((l = e._observers),
      l !== null &&
        l.forEach(function (u) {
          typeof u.rootMargin == "string" ? tg(e, u, t) : u.unobserve(t);
        }),
      t.reactFragments != null && t.reactFragments.delete(e));
  }
  function hf(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e;) {
      var l = e;
      switch (((e = e.nextSibling), l.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (hf(l), Tu(l));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function ug(t, e, l, a) {
    for (; t.nodeType === 1;) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
      } else if (a) {
        if (!t[xn])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (
                ((u = t.getAttribute("rel")),
                u === "stylesheet" && t.hasAttribute("data-precedence"))
              )
                break;
              if (
                u !== n.rel ||
                t.getAttribute("href") !==
                  (n.href == null || n.href === "" ? null : n.href) ||
                t.getAttribute("crossorigin") !==
                  (n.crossOrigin == null ? null : n.crossOrigin) ||
                t.getAttribute("title") !== (n.title == null ? null : n.title)
              )
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (
                ((u = t.getAttribute("src")),
                (u !== (n.src == null ? null : n.src) ||
                  t.getAttribute("type") !== (n.type == null ? null : n.type) ||
                  t.getAttribute("crossorigin") !==
                    (n.crossOrigin == null ? null : n.crossOrigin)) &&
                  u &&
                  t.hasAttribute("async") &&
                  !t.hasAttribute("itemprop"))
              )
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === u) return t;
      } else return t;
      if (((t = Je(t.nextSibling)), t === null)) break;
    }
    return null;
  }
  function ig(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !l) ||
        ((t = Je(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function Hm(t, e) {
    for (; t.nodeType !== 8;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !e) ||
        ((t = Je(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function vf(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function gf(t) {
    return (
      t.data === "$!" ||
      (t.data === "$?" && t.ownerDocument.readyState !== "loading")
    );
  }
  function cg(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading") e();
    else {
      var a = function () {
        (e(), l.removeEventListener("DOMContentLoaded", a));
      };
      (l.addEventListener("DOMContentLoaded", a), (t._reactRetry = a));
    }
  }
  function Je(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (
          ((e = t.data),
          e === "$" ||
            e === "$!" ||
            e === "$?" ||
            e === "$~" ||
            e === "&" ||
            e === "F!" ||
            e === "F")
        )
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var yf = null;
  function wm(t) {
    t = t.nextSibling;
    for (var e = 0; t;) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0) return Je(t.nextSibling);
          e--;
        } else
          (l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&") ||
            e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function qm(t) {
    t = t.previousSibling;
    for (var e = 0; t;) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (e === 0) return t;
          e--;
        } else (l !== "/$" && l !== "/&") || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function sg(t, e) {
    function l() {
      a = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var a = !1;
    try {
      (t.ownerDocument.addEventListener("focus", l, !0),
        (t.focus || HTMLElement.prototype.focus).call(t, e));
    } finally {
      t.ownerDocument.removeEventListener("focus", l, !0);
    }
    return a;
  }
  function fg(t) {
    Em(function () {
      Em(function (e) {
        return t(e);
      });
    });
  }
  function Lm(t, e, l) {
    switch (((e = au(l)), t)) {
      case "html":
        if (((t = e.documentElement), !t)) throw Error(d(452));
        return t;
      case "head":
        if (((t = e.head), !t)) throw Error(d(453));
        return t;
      case "body":
        if (((t = e.body), !t)) throw Error(d(454));
        return t;
      default:
        throw Error(d(451));
    }
  }
  function Bm(t, e, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && _t(t, e, a, null, L0, n);
    }
    (l.dangerouslySetInnerHTML != null && (t.textContent = ""),
      t.onclick === el && (t.onclick = null),
      Tu(t));
  }
  function pf(t) {
    for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
    Tu(t);
  }
  var ke = new Map(),
    Ym = new Set();
  function nu(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Cl = P.d;
  P.d = { f: og, r: rg, D: dg, C: mg, L: hg, m: vg, X: yg, S: gg, M: pg };
  function og() {
    var t = Cl.f(),
      e = Ai();
    return t || e;
  }
  function rg(t) {
    var e = ja(t);
    e !== null && e.tag === 5 && e.type === "form" ? Gr(e) : Cl.r(t);
  }
  var dn = typeof document > "u" ? null : document;
  function Qm(t, e, l) {
    var a = dn;
    if (a && typeof e == "string" && e) {
      var n = Ye(e);
      ((n = 'link[rel="' + t + '"][href="' + n + '"]'),
        typeof l == "string" && (n += '[crossorigin="' + l + '"]'),
        Ym.has(n) ||
          (Ym.add(n),
          (t = { rel: t, crossOrigin: l, href: e }),
          a.querySelector(n) === null &&
            ((e = a.createElement("link")),
            ve(e, "link", t),
            ne(e),
            a.head.appendChild(e))));
    }
  }
  function dg(t) {
    (Cl.D(t), Qm("dns-prefetch", t, null));
  }
  function mg(t, e) {
    (Cl.C(t, e), Qm("preconnect", t, e));
  }
  function hg(t, e, l) {
    Cl.L(t, e, l);
    var a = dn;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + Ye(e) + '"]';
      e === "image" && l && l.imageSrcSet
        ? ((n += '[imagesrcset="' + Ye(l.imageSrcSet) + '"]'),
          typeof l.imageSizes == "string" &&
            (n += '[imagesizes="' + Ye(l.imageSizes) + '"]'))
        : (n += '[href="' + Ye(t) + '"]');
      var u = n;
      switch (e) {
        case "style":
          u = mn(t);
          break;
        case "script":
          u = hn(t);
      }
      if (!(
        ke.has(u) ||
        ((t = et(
          {
            rel: "preload",
            href: e === "image" && l && l.imageSrcSet ? void 0 : t,
            as: e,
          },
          l,
        )),
        ke.set(u, t),
        a.querySelector(n) !== null ||
          (e === "style" && a.querySelector(uu(u))) ||
          (e === "script" && a.querySelector(iu(u))))
      )) {
        var i = a.createElement("link");
        (ve(i, "link", t),
          e === "style" &&
            ((i[xu] = !0),
            (i.onload = i.onerror =
              function () {
                Wf(i);
              })),
          ne(i),
          a.head.appendChild(i));
      }
    }
  }
  function vg(t, e) {
    Cl.m(t, e);
    var l = dn;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script",
        n =
          'link[rel="modulepreload"][as="' + Ye(a) + '"][href="' + Ye(t) + '"]',
        u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = hn(t);
      }
      if (
        !ke.has(u) &&
        ((t = et({ rel: "modulepreload", href: t }, e)),
        ke.set(u, t),
        l.querySelector(n) === null)
      ) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(iu(u))) return;
        }
        ((a = l.createElement("link")),
          ve(a, "link", t),
          ne(a),
          l.head.appendChild(a));
      }
    }
  }
  function gg(t, e, l) {
    Cl.S(t, e, l);
    var a = dn;
    if (a && t) {
      var n = Oa(a).hoistableStyles,
        u = mn(t);
      e = e || "default";
      var i = n.get(u);
      if (!i) {
        var c = { loading: 0, preload: null };
        if ((i = a.querySelector(uu(u)))) c.loading = 5;
        else {
          ((t = et({ rel: "stylesheet", href: t, "data-precedence": e }, l)),
            (l = ke.get(u)) && Sf(t, l));
          var r = (i = a.createElement("link"));
          (ne(r),
            ve(r, "link", t),
            (r._p = new Promise(function (y, x) {
              ((r.onload = y), (r.onerror = x));
            })),
            r.addEventListener("load", function () {
              c.loading |= 1;
            }),
            r.addEventListener("error", function () {
              c.loading |= 2;
            }),
            (c.loading |= 4),
            Di(i, e, a));
        }
        ((i = { type: "stylesheet", instance: i, count: 1, state: c }),
          n.set(u, i));
      }
    }
  }
  function yg(t, e) {
    Cl.X(t, e);
    var l = dn;
    if (l && t) {
      var a = Oa(l).hoistableScripts,
        n = hn(t),
        u = a.get(n);
      u ||
        ((u = l.querySelector(iu(n))),
        u ||
          ((t = et({ src: t, async: !0 }, e)),
          (e = ke.get(n)) && bf(t, e),
          (u = l.createElement("script")),
          ne(u),
          ve(u, "link", t),
          l.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        a.set(n, u));
    }
  }
  function pg(t, e) {
    Cl.M(t, e);
    var l = dn;
    if (l && t) {
      var a = Oa(l).hoistableScripts,
        n = hn(t),
        u = a.get(n);
      u ||
        ((u = l.querySelector(iu(n))),
        u ||
          ((t = et({ src: t, async: !0, type: "module" }, e)),
          (e = ke.get(n)) && bf(t, e),
          (u = l.createElement("script")),
          ne(u),
          ve(u, "link", t),
          l.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        a.set(n, u));
    }
  }
  function Gm(t, e, l, a) {
    var n = (n = q.current) ? nu(n) : null;
    if (!n) throw Error(d(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string"
          ? ((l = mn(l.href)),
            (e = Oa(n).hoistableStyles),
            (a = e.get(l)),
            a ||
              ((a = { type: "style", instance: null, count: 0, state: null }),
              e.set(l, a)),
            a)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          l.rel === "stylesheet" &&
          typeof l.href == "string" &&
          typeof l.precedence == "string"
        ) {
          t = mn(l.href);
          var u = Oa(n).hoistableStyles,
            i = u.get(t);
          if (
            (i ||
              ((n = n.ownerDocument || n),
              (i = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              u.set(t, i),
              (u = n.querySelector(uu(t)))
                ? u._p || ((i.instance = u), (i.state.loading = 5))
                : ((u = ke.get(t)),
                  u ||
                    ((u = {
                      rel: "preload",
                      as: "style",
                      href: l.href,
                      crossOrigin: l.crossOrigin,
                      integrity: l.integrity,
                      media: l.media,
                      hrefLang: l.hrefLang,
                      referrerPolicy: l.referrerPolicy,
                    }),
                    ke.set(t, u)),
                  Sg(n, t, u, i.state))),
            e && a === null)
          )
            throw Error(d(528, ""));
          return i;
        }
        if (e && a !== null) throw Error(d(529, ""));
        return null;
      case "script":
        return (
          (e = l.async),
          (l = l.src),
          typeof l == "string" &&
          e &&
          typeof e != "function" &&
          typeof e != "symbol"
            ? ((l = hn(l)),
              (e = Oa(n).hoistableScripts),
              (a = e.get(l)),
              a ||
                ((a = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                e.set(l, a)),
              a)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(d(444, t));
    }
  }
  function mn(t) {
    return 'href="' + Ye(t) + '"';
  }
  function uu(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Xm(t) {
    return et({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function Sg(t, e, l, a) {
    if ((e = t.querySelector('link[rel="preload"][as="style"][' + e + "]"))) {
      if (e[xu] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      ((e = t.createElement("link")),
        (e[xu] = !0),
        (e.onload = e.onerror = Wf.bind(null, e)),
        ve(e, "link", l),
        ne(e),
        t.head.appendChild(e));
    ((a.preload = e),
      e.addEventListener("load", function () {
        return (a.loading |= 1);
      }),
      e.addEventListener("error", function () {
        return (a.loading |= 2);
      }));
  }
  function hn(t) {
    return '[src="' + Ye(t) + '"]';
  }
  function iu(t) {
    return "script[async]" + t;
  }
  function Vm(t, e, l) {
    if ((e.count++, e.instance === null))
      switch (e.type) {
        case "style":
          var a = t.querySelector('style[data-href~="' + Ye(l.href) + '"]');
          if (a) return ((e.instance = a), ne(a), a);
          var n = et({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null,
          });
          return (
            (a = (t.ownerDocument || t).createElement("style")),
            ne(a),
            ve(a, "style", n),
            Di(a, l.precedence, t),
            (e.instance = a)
          );
        case "stylesheet":
          n = mn(l.href);
          var u = t.querySelector(uu(n));
          if (u) return ((e.state.loading |= 4), (e.instance = u), ne(u), u);
          ((a = Xm(l)),
            (n = ke.get(n)) && Sf(a, n),
            (u = (t.ownerDocument || t).createElement("link")),
            ne(u));
          var i = u;
          return (
            (i._p = new Promise(function (c, r) {
              ((i.onload = c), (i.onerror = r));
            })),
            ve(u, "link", a),
            (e.state.loading |= 4),
            Di(u, l.precedence, t),
            (e.instance = u)
          );
        case "script":
          return (
            (u = hn(l.src)),
            (n = t.querySelector(iu(u)))
              ? ((e.instance = n), ne(n), n)
              : ((a = l),
                (n = ke.get(u)) && ((a = et({}, l)), bf(a, n)),
                (t = t.ownerDocument || t),
                (n = t.createElement("script")),
                ne(n),
                ve(n, "link", a),
                t.head.appendChild(n),
                (e.instance = n))
          );
        case "void":
          return null;
        default:
          throw Error(d(443, e.type));
      }
    else
      e.type === "stylesheet" &&
        (e.state.loading & 4) === 0 &&
        ((a = e.instance), (e.state.loading |= 4), Di(a, l.precedence, t));
    return e.instance;
  }
  function Di(t, e, l) {
    for (
      var a = l.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        n = a.length ? a[a.length - 1] : null,
        u = n,
        i = 0;
      i < a.length;
      i++
    ) {
      var c = a[i];
      if (c.dataset.precedence === e) u = c;
      else if (u !== n) break;
    }
    u
      ? u.parentNode.insertBefore(t, u.nextSibling)
      : ((e = l.nodeType === 9 ? l.head : l), e.insertBefore(t, e.firstChild));
  }
  function Sf(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.title == null && (t.title = e.title));
  }
  function bf(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.integrity == null && (t.integrity = e.integrity));
  }
  var Ui = null;
  function Zm(t, e, l) {
    if (Ui === null) {
      var a = new Map(),
        n = (Ui = new Map());
      n.set(l, a);
    } else ((n = Ui), (a = n.get(l)), a || ((a = new Map()), n.set(l, a)));
    if (a.has(t)) return a;
    for (
      a.set(t, null), l = l.getElementsByTagName(t), n = 0;
      n < l.length;
      n++
    ) {
      var u = l[n];
      if (
        !(
          u[xn] ||
          u[oe] ||
          (t === "link" && u.getAttribute("rel") === "stylesheet")
        ) &&
        u.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var i = u.getAttribute(e) || "";
        i = t + i;
        var c = a.get(i);
        c ? c.push(u) : a.set(i, [u]);
      }
    }
    return a;
  }
  function xf(t, e, l) {
    ((t = t.ownerDocument || t),
      t.head.insertBefore(
        l,
        e === "title" ? t.querySelector("head > title") : null,
      ));
  }
  function bg(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof e.precedence != "string" ||
          typeof e.href != "string" ||
          e.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof e.rel != "string" ||
          typeof e.href != "string" ||
          e.href === "" ||
          e.onLoad ||
          e.onError
        )
          break;
        return e.rel === "stylesheet"
          ? ((t = e.disabled), typeof e.precedence == "string" && t == null)
          : !0;
      case "script":
        if (
          e.async &&
          typeof e.async != "function" &&
          typeof e.async != "symbol" &&
          !e.onLoad &&
          !e.onError &&
          e.src &&
          typeof e.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function Km(t, e) {
    return (
      t === "img" &&
      e.src != null &&
      e.src !== "" &&
      e.onLoad == null &&
      e.loading !== "lazy"
    );
  }
  function Jm(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function km(t) {
    return (
      (t.width || 100) *
      (t.height || 100) *
      (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) *
      0.25
    );
  }
  function Fm(t, e) {
    typeof e.decode == "function" &&
      (t.imgCount++,
      e.complete || ((t.imgBytes += km(e)), t.suspenseyImages.push(e)),
      (t = Eg.bind(t)),
      e.decode().then(t, t));
  }
  function xg(t, e, l, a) {
    if (
      l.type === "stylesheet" &&
      (typeof a.media != "string" || matchMedia(a.media).matches !== !1) &&
      (l.state.loading & 4) === 0
    ) {
      if (l.instance === null) {
        var n = mn(a.href),
          u = e.querySelector(uu(n));
        if (u) {
          ((e = u._p),
            e !== null &&
              typeof e == "object" &&
              typeof e.then == "function" &&
              (t.count++, (t = cu.bind(t)), e.then(t, t)),
            (l.state.loading |= 4),
            (l.instance = u),
            ne(u));
          return;
        }
        ((u = e.ownerDocument || e),
          (a = Xm(a)),
          (n = ke.get(n)) && Sf(a, n),
          (u = u.createElement("link")),
          ne(u));
        var i = u;
        ((i._p = new Promise(function (c, r) {
          ((i.onload = c), (i.onerror = r));
        })),
          ve(u, "link", a),
          (l.instance = u));
      }
      (t.stylesheets === null && (t.stylesheets = new Map()),
        t.stylesheets.set(l, e),
        (e = l.state.preload) &&
          (l.state.loading & 3) === 0 &&
          (t.count++,
          (l = cu.bind(t)),
          e.addEventListener("load", l),
          e.addEventListener("error", l)));
    }
  }
  var Ri = 0;
  function Tg(t, e) {
    return (
      t.stylesheets && t.count === 0 && wi(t, t.stylesheets),
      0 < t.count || 0 < t.imgCount
        ? function (l) {
            var a = setTimeout(function () {
              if ((t.stylesheets && wi(t, t.stylesheets), t.unsuspend)) {
                var u = t.unsuspend;
                ((t.unsuspend = null), u());
              }
            }, 6e4 + e);
            0 < t.imgBytes && Ri === 0 && (Ri = 62500 * Y0());
            var n = setTimeout(
              function () {
                if (
                  ((t.waitingForImages = !1),
                  t.count === 0 &&
                    (t.stylesheets && wi(t, t.stylesheets), t.unsuspend))
                ) {
                  var u = t.unsuspend;
                  ((t.unsuspend = null), u());
                }
              },
              (t.imgBytes > Ri ? 50 : 800) + e,
            );
            return (
              (t.unsuspend = l),
              function () {
                ((t.unsuspend = null), clearTimeout(a), clearTimeout(n));
              }
            );
          }
        : null
    );
  }
  function $m(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) wi(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        ((t.unsuspend = null), e());
      }
    }
  }
  function cu() {
    (this.count--, $m(this));
  }
  function Eg() {
    (this.imgCount--, $m(this));
  }
  var Hi = null;
  function wi(t, e) {
    ((t.stylesheets = null),
      t.unsuspend !== null &&
        (t.count++,
        (Hi = new Map()),
        e.forEach(Ng, t),
        (Hi = null),
        cu.call(t)));
  }
  function Ng(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Hi.get(t);
      if (l) var a = l.get(null);
      else {
        ((l = new Map()), Hi.set(t, l));
        for (
          var n = t.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            u = 0;
          u < n.length;
          u++
        ) {
          var i = n[u];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") &&
            (l.set(i.dataset.precedence, i), (a = i));
        }
        a && l.set(null, a);
      }
      ((n = e.instance),
        (i = n.getAttribute("data-precedence")),
        (u = l.get(i) || a),
        u === a && l.set(null, n),
        l.set(i, n),
        this.count++,
        (a = cu.bind(this)),
        n.addEventListener("load", a),
        n.addEventListener("error", a),
        u
          ? u.parentNode.insertBefore(n, u.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t),
            t.insertBefore(n, t.firstChild)),
        (e.state.loading |= 4));
    }
  }
  var vn = {
    $$typeof: rt,
    Provider: null,
    Consumer: null,
    _currentValue: ae,
    _currentValue2: ae,
    _threadCount: 0,
  };
  function Ag(t, e, l, a, n, u, i, c, r) {
    ((this.tag = 1),
      (this.containerInfo = t),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = tc(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = tc(0)),
      (this.hiddenUpdates = tc(null)),
      (this.identifierPrefix = a),
      (this.onUncaughtError = n),
      (this.onCaughtError = u),
      (this.onRecoverableError = i),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = r),
      (this.transitionTypes = null),
      (this.incompleteTransitions = new Map()));
  }
  function Pm(t, e, l, a, n, u, i, c, r, y, x, E) {
    return (
      (t = new Ag(t, e, l, i, r, y, x, E, c)),
      (e = 1),
      u === !0 && (e |= 24),
      (u = Ne(3, null, null, e)),
      (t.current = u),
      (u.stateNode = t),
      (e = Hc()),
      e.refCount++,
      (t.pooledCache = e),
      e.refCount++,
      (u.memoizedState = { element: a, isDehydrated: l, cache: e }),
      Bc(u),
      t
    );
  }
  function Im(t) {
    return t ? ((t = Ya), t) : Ya;
  }
  function Wm(t, e, l, a, n, u) {
    ((n = Im(n)),
      a.context === null ? (a.context = n) : (a.pendingContext = n),
      (a = Yl(e)),
      (a.payload = { element: l }),
      (u = u === void 0 ? null : u),
      u !== null && (a.callback = u),
      (l = Ql(t, a, e)),
      l !== null && (_e(l, t, e), Ln(l, t, e)));
  }
  function th(t, e) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Tf(t, e) {
    (th(t, e), (t = t.alternate) && th(t, e));
  }
  function eh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = fa(t, 67108864);
      (e !== null && _e(e, t, 67108864), Tf(t, 67108864));
    }
  }
  function lh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Le();
      e = ec(e);
      var l = fa(t, e);
      (l !== null && _e(l, t, e), Tf(t, e));
    }
  }
  var gn = !0;
  function zg(t, e, l, a) {
    var n = B.T;
    B.T = null;
    var u = P.p;
    try {
      ((P.p = 2), Ef(t, e, l, a));
    } finally {
      ((P.p = u), (B.T = n));
    }
  }
  function Cg(t, e, l, a) {
    var n = B.T;
    B.T = null;
    var u = P.p;
    try {
      ((P.p = 8), Ef(t, e, l, a));
    } finally {
      ((P.p = u), (B.T = n));
    }
  }
  function Ef(t, e, l, a) {
    if (gn) {
      var n = Nf(a);
      if (n === null) (af(t, e, a, qi, l), nh(t, a));
      else if (jg(n, t, e, l, a)) a.stopPropagation();
      else if ((nh(t, a), e & 4 && -1 < _g.indexOf(t))) {
        for (; n !== null;) {
          var u = ja(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (((u = u.stateNode), u.current.memoizedState.isDehydrated)) {
                  var i = na(u.pendingLanes);
                  if (i !== 0) {
                    var c = u;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i;) {
                      var r = 1 << (31 - Me(i));
                      ((c.entanglements[1] |= r), (i &= ~r));
                    }
                    (rl(u), (Tt & 6) === 0 && ((Ti = je() + 500), tu(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((c = fa(u, 2)), c !== null && _e(c, u, 2), Ai(), Tf(u, 2));
            }
          if (((u = Nf(a)), u === null && af(t, e, a, qi, l), u === n)) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else af(t, e, a, null, l);
    }
  }
  function Nf(t) {
    return ((t = sc(t)), Af(t));
  }
  var qi = null;
  function Af(t) {
    if (((qi = null), (t = ua(t)), t !== null)) {
      var e = j(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (((t = $(e)), t !== null)) return t;
          t = null;
        } else if (l === 31) {
          if (((t = tt(e)), t !== null)) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return ((qi = t), null);
  }
  function ah(t) {
    switch (t) {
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
        switch (Yh()) {
          case Qf:
            return 2;
          case Gf:
            return 8;
          case gu:
          case Qh:
            return 32;
          case Xf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var zf = !1,
    Wl = null,
    ta = null,
    ea = null,
    su = new Map(),
    fu = new Map(),
    la = [],
    _g =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function nh(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Wl = null;
        break;
      case "dragenter":
      case "dragleave":
        ta = null;
        break;
      case "mouseover":
      case "mouseout":
        ea = null;
        break;
      case "pointerover":
      case "pointerout":
        su.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        fu.delete(e.pointerId);
    }
  }
  function ou(t, e, l, a, n, u) {
    return t === null || t.nativeEvent !== u
      ? ((t = {
          blockedOn: e,
          domEventName: l,
          eventSystemFlags: a,
          nativeEvent: u,
          targetContainers: [n],
        }),
        e !== null && ((e = ja(e)), e !== null && eh(e)),
        t)
      : ((t.eventSystemFlags |= a),
        (e = t.targetContainers),
        n !== null && e.indexOf(n) === -1 && e.push(n),
        t);
  }
  function jg(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return ((Wl = ou(Wl, t, e, l, a, n)), !0);
      case "dragenter":
        return ((ta = ou(ta, t, e, l, a, n)), !0);
      case "mouseover":
        return ((ea = ou(ea, t, e, l, a, n)), !0);
      case "pointerover":
        var u = n.pointerId;
        return (su.set(u, ou(su.get(u) || null, t, e, l, a, n)), !0);
      case "gotpointercapture":
        return (
          (u = n.pointerId),
          fu.set(u, ou(fu.get(u) || null, t, e, l, a, n)),
          !0
        );
    }
    return !1;
  }
  function uh(t) {
    var e = ua(t.target);
    if (e !== null) {
      var l = j(e);
      if (l !== null) {
        if (((e = l.tag), e === 13)) {
          if (((e = $(l)), e !== null)) {
            ((t.blockedOn = e),
              $f(t.priority, function () {
                lh(l);
              }));
            return;
          }
        } else if (e === 31) {
          if (((e = tt(l)), e !== null)) {
            ((t.blockedOn = e),
              $f(t.priority, function () {
                lh(l);
              }));
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Li(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length;) {
      var l = Nf(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(l.type, l);
        ((cc = a), l.target.dispatchEvent(a), (cc = null));
      } else return ((e = ja(l)), e !== null && eh(e), (t.blockedOn = l), !1);
      e.shift();
    }
    return !0;
  }
  function ih(t, e, l) {
    Li(t) && l.delete(e);
  }
  function Og() {
    ((zf = !1),
      Wl !== null && Li(Wl) && (Wl = null),
      ta !== null && Li(ta) && (ta = null),
      ea !== null && Li(ea) && (ea = null),
      su.forEach(ih),
      fu.forEach(ih));
  }
  function Bi(t, e) {
    t.blockedOn === e &&
      ((t.blockedOn = null),
      zf ||
        ((zf = !0),
        s.unstable_scheduleCallback(s.unstable_NormalPriority, Og)));
  }
  var Yi = null;
  function ch(t) {
    Yi !== t &&
      ((Yi = t),
      s.unstable_scheduleCallback(s.unstable_NormalPriority, function () {
        Yi === t && (Yi = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e],
            a = t[e + 1],
            n = t[e + 2];
          if (typeof a != "function") {
            if (Af(a || l) === null) continue;
            break;
          }
          var u = ja(l);
          u !== null &&
            (t.splice(e, 3),
            (e -= 3),
            is(u, { pending: !0, data: n, method: l.method, action: a }, a, n));
        }
      }));
  }
  function yn(t) {
    function e(r) {
      return Bi(r, t);
    }
    (Wl !== null && Bi(Wl, t),
      ta !== null && Bi(ta, t),
      ea !== null && Bi(ea, t),
      su.forEach(e),
      fu.forEach(e));
    for (var l = 0; l < la.length; l++) {
      var a = la[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < la.length && ((l = la[0]), l.blockedOn === null);)
      (uh(l), l.blockedOn === null && la.shift());
    if (((l = (t.ownerDocument || t).$$reactFormReplay), l != null))
      for (a = 0; a < l.length; a += 3) {
        var n = l[a],
          u = l[a + 1],
          i = n[Ee] || null;
        if (typeof u == "function") i || ch(l);
        else if (i) {
          var c = null;
          if (u && u.hasAttribute("formAction")) {
            if (((n = u), (i = u[Ee] || null))) c = i.formAction;
            else if (Af(n) !== null) continue;
          } else c = i.action;
          (typeof c == "function" ? (l[a + 1] = c) : (l.splice(a, 3), (a -= 3)),
            ch(l));
        }
      }
  }
  function sh() {
    function t(u) {
      u.canIntercept &&
        u.info === "react-transition" &&
        u.intercept({
          handler: function () {
            return new Promise(function (i) {
              return (n = i);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function e() {
      (n !== null && (n(), (n = null)), a || setTimeout(l, 20));
    }
    function l() {
      if (!a && !navigation.transition) {
        var u = navigation.currentEntry;
        u &&
          u.url != null &&
          navigation.navigate(u.url, {
            state: u.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var a = !1,
        n = null;
      return (
        navigation.addEventListener("navigate", t),
        navigation.addEventListener("navigatesuccess", e),
        navigation.addEventListener("navigateerror", e),
        setTimeout(l, 100),
        function () {
          ((a = !0),
            navigation.removeEventListener("navigate", t),
            navigation.removeEventListener("navigatesuccess", e),
            navigation.removeEventListener("navigateerror", e),
            n !== null && (n(), (n = null)));
        }
      );
    }
  }
  function Cf(t) {
    this._internalRoot = t;
  }
  ((Qi.prototype.render = Cf.prototype.render =
    function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(d(409));
      var l = e.current,
        a = Le();
      Wm(l, a, t, e, null, null);
    }),
    (Qi.prototype.unmount = Cf.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var e = t.containerInfo;
          (Wm(t.current, 2, null, t, null, null), Ai(), (e[_a] = null));
        }
      }));
  function Qi(t) {
    this._internalRoot = t;
  }
  Qi.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var e = Ff();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < la.length && e !== 0 && e < la[l].priority; l++);
      (la.splice(l, 0, t), l === 0 && uh(t));
    }
  };
  var fh = o.version;
  if (fh !== "19.3.1") throw Error(d(527, fh, "19.3.1"));
  P.findDOMNode = function (t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function"
        ? Error(d(188))
        : ((t = Object.keys(t).join(",")), Error(d(268, t)));
    return (
      (t = H(e)),
      (t = t !== null ? U(t) : null),
      (t = t === null ? null : t.stateNode),
      t
    );
  };
  var Mg = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: B,
    reconcilerVersion: "19.3.1",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Gi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Gi.isDisabled && Gi.supportsFiber)
      try {
        ((pn = Gi.inject(Mg)), (Oe = Gi));
      } catch {}
  }
  return (
    (du.createRoot = function (t, e) {
      if (!C(t)) throw Error(d(299));
      var l = !1,
        a = "",
        n = Ir,
        u = Wr,
        i = td;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (l = !0),
          e.identifierPrefix !== void 0 && (a = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (n = e.onUncaughtError),
          e.onCaughtError !== void 0 && (u = e.onCaughtError),
          e.onRecoverableError !== void 0 && (i = e.onRecoverableError)),
        (e = Pm(t, 1, !1, null, null, l, a, null, n, u, i, sh)),
        (t[_a] = e.current),
        lf(t),
        new Cf(e)
      );
    }),
    (du.hydrateRoot = function (t, e, l) {
      if (!C(t)) throw Error(d(299));
      var a = !1,
        n = "",
        u = Ir,
        i = Wr,
        c = td,
        r = null;
      return (
        l != null &&
          (l.unstable_strictMode === !0 && (a = !0),
          l.identifierPrefix !== void 0 && (n = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (u = l.onUncaughtError),
          l.onCaughtError !== void 0 && (i = l.onCaughtError),
          l.onRecoverableError !== void 0 && (c = l.onRecoverableError),
          l.formState !== void 0 && (r = l.formState)),
        (e = Pm(t, 1, !0, e, l ?? null, a, n, r, u, i, c, sh)),
        (e.context = Im(null)),
        (l = e.current),
        (a = Le()),
        (a = ec(a)),
        (n = Yl(a)),
        (n.callback = null),
        Ql(l, n, a),
        (l = a),
        (e.current.lanes = l),
        bn(e, l),
        rl(e),
        (t[_a] = e.current),
        lf(t),
        new Qi(e)
      );
    }),
    (du.version = "19.3.1"),
    du
  );
}
var Sh;
function Gg() {
  if (Sh) return Of.exports;
  Sh = 1;
  function s() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (o) {
        console.error(o);
      }
  }
  return (s(), (Of.exports = Qg()), Of.exports);
}
var Xg = Gg();
const _h = "codex-manager:pseudo-locale";
function Vg(s) {
  if (!s.trim()) return s;
  const o = Math.ceil(s.length / 2);
  return `[${s}${s.slice(0, o)}]`;
}
function Zg(s) {
  const o = {};
  for (const [z, d] of Object.entries(s)) {
    const C = {};
    for (const [j, $] of Object.entries(d)) C[j] = Vg($);
    o[z] = C;
  }
  return o;
}
function bh() {
  return (
    globalThis.window !== void 0 &&
    globalThis.window.localStorage.getItem(_h) === "1"
  );
}
function jl(s, o) {
  return Object.entries(o).reduce(
    (z, [d, C]) => z.replaceAll(`{${d}}`, String(C)),
    s,
  );
}
function Xi(s) {
  const o = {
    startup: {
      loading: "Loading Shiftfold...",
      retry:
        "Try restarting the app. If this keeps happening, share this message.",
      bridgeMissing:
        "Renderer bridge is not available. Preload may not have loaded.",
    },
    sidebar: {
      accounts: "Accounts",
      settings: "Settings",
    },
    actions: {
      add: "Add",
      addAccount: "Add account",
      addAnother: "Add Another",
      sync: "Sync",
      export: "Export",
      import: "Import",
      selectAll: "Select all",
      clear: "Clear",
      clearSelection: "Clear Selection",
      delete: "Delete",
      autoSwitch: "Auto-switch",
      grid: "Grid",
      list: "List",
      compact: "Compact",
      use: "Switch", signIn: "Sign in",
      refresh: "Refresh",
      rename: "Rename",
      backup: "Backup Config",
      openFolder: "Open Data Folder",
      save: "Save",
      stop: "Stop",
      start: "Start",
      cancel: "Cancel",
      browse: "Browse...",
      yes: "Yes",
      no: "No",
      unlock: "Unlock",
      closeMessage: "Close message",
    },
    accounts: {
      title: "Accounts",
      description: "Seamlessly switch ChatGPT accounts and track live usage.",
      empty: "No saved Codex accounts yet.",
      emptyHint:
        "Add your first Codex account to start switching between profiles.",
      profileUpdated: "Profile updated",
      activeSession: "Current account",
      deleteConfirm: "Remove account?",
      deleteOneConfirm: "Remove this account from Shiftfold? A local recovery copy will be kept.",
      deleteManyConfirm: "Remove {count} accounts from Shiftfold? Local recovery copies will be kept.",
      otherLimits: "+{count} other limits",
      refreshAllQuotas: "Refresh all quotas",
    },
    stats: {
      total: "Accounts",
      active: "Active",
      ready: "Ready",
      rateLimited: "Rate limited",
      unavailable: "Unavailable",
      globalQuota: "Average remaining",
      activeQuota: "Active quota",
      none: "None",
    },
    quota: {
      unavailable: "Quota unavailable",
      credits: "Credits",
      monthly: "Usage Remaining",
      usageRemaining: "Usage Remaining",
      monthlyRemaining: "Monthly Remaining",
    },
    status: {
      active: "Active",
      ready: "Ready",
      limited: "Rate limited",
      idle: "Idle",
      expired: "Token expired",
      unknown: "Unknown",
    },
    login: {
      title: "Add Codex account",
      description:
        "Sign in to Codex in your browser, then return here to name and save your account.",
      profileName: "Display name",
      profileNameHelper: "How this account appears in your list",
      open: "Open browser",
      save: "Save Account",
      done: "Done",
      accountAdded: "Account added!",
      addAnotherHint: "Add another account, or click Done to finish.",
      authenticatedAs: "Authenticated as {email}",
      yourAccount: "your account",
      readyOpenLogin: "Ready - click Open Login Page to continue.",
      waitingSignIn: "Waiting for you to finish signing in...",
      signInComplete:
        "Sign-in complete. Choose a display name to save this account.",
      sessionExpired: "That login session expired. Please try again.",
      dialogLabel: "Add account login flow",
    },
    importPreview: {
      dialogLabel: "Import preview",
      title: "Import {count} profile?",
      titlePlural: "Import {count} profiles?",
      subtitle:
        "Found in the export file. All profiles will be set to READY — click USE on any profile to activate it.",
      confirm: "Import {count} profile",
      confirmPlural: "Import {count} profiles",
    },
    prompts: {
      passphraseTitle: "Session Passphrase Required",
      passphraseDescription:
        "No system keychain was found. Set a session passphrase to encrypt your accounts (you'll re-enter it each launch):",
      passphraseLabel: "Session Passphrase",
      passphrasePlaceholder: "Enter passphrase",
      nameImportedTitle: "Name Imported Session",
      nameImportedDescription: "Name this imported Codex app session",
      profileNameLabel: "Profile Name",
      exportTitle: "Export Codex account pool",
      exportDescription:
        "Exports contain account tokens and must be encrypted. Choose a passphrase you will need to import this file later:",
      exportPassphraseLabel: "Passphrase (required)",
      exportPassphrasePlaceholder: "Enter a strong passphrase",
      importEncryptedTitle: "Import Encrypted Profiles",
      importEncryptedDescription:
        "This export is encrypted. Enter its passphrase to import:",
      importPassphraseLabel: "Passphrase",
      importPassphrasePlaceholder: "Enter export passphrase",
    },
    messages: {
      focusedFromNotification: "Focused Codex profile from notification.",
      actionFinished: "{label} finished.",
      exported: "Exported {count} profile.",
      exportedPlural: "Exported {count} profiles.",
      imported:
        "Imported {count} profile. Click USE on any profile to activate it.",
      importedPlural:
        "Imported {count} profiles. Click USE on any profile to activate it.",
      importFailed: "Import failed.",
      settingsSaved: "Settings saved",
      loadingProfiles: "Loading profiles",
      preparingLogin: "Preparing secure login",
      savingAccount: "Saving account",
      previewImport: "Preview import",
      saveSettings: "Save settings",
      syncFromApp: "Sync from app",
      switchProfile: "Switch profile",
      refreshUsage: "Refresh usage",
      backupProfile: "Backup profile",
      renameProfile: "Rename profile",
      deleteProfile: "Delete profile",
      deleteSelected: "Delete selected profiles",
      exportProfiles: "Export profiles",
      importProfiles: "Import profiles",
      defaultProfileName: "Codex profile",
      defaultSyncName: "Codex current",
      exportPassphraseRequired:
        "A passphrase is required. Exports are always encrypted.",
    },
    settings: {
      title: "Settings",
      description: "Configure behavior, switching, and service preferences.",
      general: "General",
      autoSwitch: "Auto-Switch",
      proxy: "Proxy",
      appearance: "Appearance",
      darkMode: "Dark mode",
      followSystem: "Follow system default",
      language: "Language",
      accountSettings: "Account Settings",
      autoRefreshQuota: "Auto Refresh Quota",
      autoSyncCurrentAccount: "Auto Sync Current Account",
      syncInterval: "Sync Interval",
      codex: "Codex / ChatGPT",
      executable: "Executable",
      startup: "Startup",
      startWithSystem: "Start with system",
      notifications: "Notifications",
      lowQuotaAlerts: "Low Quota Alerts",
      notifyWhenAvailable: "Notify When Available",
      alertThreshold: "Alert Threshold",
      privacy: "Privacy",
      hideEmails: "Hide email addresses",
      showEmails: "Show email addresses",
      hideEmailsHint:
        "Mask email addresses in accounts, dialogs, the tray menu, and notifications.",
      about: "About",
      version: "Version",
      platform: "Platform",
      license: "License",
      openLogDirectory: "Open Log Directory",
      security: "Security",
      securityEncrypted:
        "Auth files are encrypted with OS keychain (DPAPI / Keychain / libsecret).",
      securityPlaintext:
        "OS keychain is unavailable. Set a session passphrase to encrypt auth files.",
      quotaTrigger: "When quota runs out",
      enableAutoSwitch: "Switch when quota runs out",
      switchHelp: "When the active account reaches its limit, Shiftfold switches to another account with quota. This can restart Codex. If no automatic switch is available, you’ll get a warning.",
      backgroundRefresh: "Refresh all accounts in the background",
      quotaReached: "Quota reached",
      quotaAdvice: "Switch to a free account or wait for your quota to reset.",
      switchFree: "Switch to free",
      enableProxy: "Enable Upstream Proxy",
      proxyUrl: "Proxy URL",
    },
  };
  return {
    en: o,
    zh: {
      startup: {
        loading: "正在加载 Shiftfold...",
        retry: "请重启应用。如果问题持续，请分享此错误信息。",
        bridgeMissing: "渲染进程桥接不可用。预加载脚本可能未加载。",
      },
      sidebar: {
        accounts: "账户",
        settings: "设置",
      },
      actions: {
        add: "添加",
        addAccount: "添加账户",
        addAnother: "再添加一个",
        sync: "同步",
        export: "导出",
        import: "导入",
        selectAll: "全选",
        clear: "清除",
        clearSelection: "清除选择",
        delete: "删除",
        autoSwitch: "自动切换",
        grid: "网格",
        list: "列表",
        compact: "紧凑",
        use: "使用", signIn: "登录",
        refresh: "刷新",
        rename: "重命名",
        backup: "备份配置",
        openFolder: "打开数据文件夹",
        save: "保存",
        stop: "停止",
        start: "启动",
        cancel: "取消",
        browse: "浏览...",
        yes: "是",
        no: "否",
        unlock: "解锁",
        closeMessage: "关闭消息",
      },
      accounts: {
        title: "账户",
        description: "管理 Codex 会话（ChatGPT 桌面端）、配额和账户切换。",
        empty: "还没有保存的 Codex 账户。",
        emptyHint: "添加第一个 Codex 账户，开始在配置之间切换。",
        profileUpdated: "资料已更新",
        activeSession: "当前会话",
        deleteConfirm: "确定删除？",
        deleteOneConfirm: "删除 1 个账户？此操作无法撤销。",
        deleteManyConfirm: "删除 {count} 个账户？此操作无法撤销。",
        otherLimits: "+{count} 个其他限额",
        refreshAllQuotas: "刷新全部配额",
      },
      stats: {
        total: "账户总数",
        active: "使用中",
        rateLimited: "配额已用尽",
        unavailable: "不可用",
        globalQuota: "总体配额",
        activeQuota: "当前配额",
        none: "无",
      },
      quota: { unavailable: "配额不可用", credits: "积分", monthly: "每月" },
      status: {
        active: "使用中",
        ready: "就绪",
        limited: "配额已用尽",
        expired: "令牌已过期",
        unknown: "未知",
      },
      login: {
        title: "添加 Codex 账户",
        description: "将打开浏览器窗口供你登录 Codex 账户。完成后请返回这里。",
        profileName: "显示名称",
        profileNameHelper: "此账户在列表中的显示方式",
        open: "打开登录页面",
        save: "保存账户",
        done: "完成",
        accountAdded: "账户已添加！",
        addAnotherHint: "可以再添加一个账户，或点击“完成”结束。",
        authenticatedAs: "已认证为 {email}",
        yourAccount: "你的账户",
        readyOpenLogin: "已就绪 — 点击“打开登录页面”继续。",
        waitingSignIn: "正在等待你完成登录…",
        signInComplete: "登录完成。请选择显示名称以保存此账户。",
        sessionExpired: "该登录会话已过期，请重试。",
        dialogLabel: "添加账户登录流程",
      },
      importPreview: {
        dialogLabel: "导入预览",
        title: "导入 {count} 个配置？",
        titlePlural: "导入 {count} 个配置？",
        subtitle:
          "在导出文件中找到。所有配置将设为“就绪”——点击任意配置上的“使用”即可激活。",
        confirm: "导入 {count} 个配置",
        confirmPlural: "导入 {count} 个配置",
      },
      prompts: {
        passphraseTitle: "需要会话密码",
        passphraseDescription:
          "未找到系统密钥链。请设置会话密码以加密账户（每次启动需重新输入）：",
        passphraseLabel: "会话密码",
        passphrasePlaceholder: "输入密码",
        nameImportedTitle: "命名导入的会话",
        nameImportedDescription: "为此导入的 Codex 应用会话命名",
        profileNameLabel: "配置名称",
        exportTitle: "导出 Codex 账户池",
        exportDescription:
          "导出包含账户令牌，必须加密。请设置导入时需要的密码：",
        exportPassphraseLabel: "密码（必填）",
        exportPassphrasePlaceholder: "输入强密码",
        importEncryptedTitle: "导入加密配置",
        importEncryptedDescription: "此导出已加密。请输入密码以导入：",
        importPassphraseLabel: "密码",
        importPassphrasePlaceholder: "输入导出密码",
      },
      messages: {
        focusedFromNotification: "已从通知聚焦 Codex 配置。",
        actionFinished: "{label} 已完成。",
        exported: "已导出 {count} 个配置。",
        exportedPlural: "已导出 {count} 个配置。",
        imported: "已导入 {count} 个配置。点击任意配置上的“使用”以激活。",
        importedPlural: "已导入 {count} 个配置。点击任意配置上的“使用”以激活。",
        importFailed: "导入失败。",
        settingsSaved: "设置已保存",
        loadingProfiles: "正在加载配置",
        preparingLogin: "正在准备安全登录",
        savingAccount: "正在保存账户",
        previewImport: "预览导入",
        saveSettings: "保存设置",
        syncFromApp: "从应用同步",
        switchProfile: "切换配置",
        refreshUsage: "刷新用量",
        backupProfile: "备份配置",
        renameProfile: "重命名配置",
        deleteProfile: "删除配置",
        deleteSelected: "删除所选配置",
        exportProfiles: "导出配置",
        importProfiles: "导入配置",
        defaultProfileName: "Codex 配置",
        defaultSyncName: "Codex 当前",
        exportPassphraseRequired: "必须设置密码。导出始终加密。",
      },
      settings: {
        title: "设置",
        description: "配置行为、切换和服务偏好。",
        general: "通用",
        autoSwitch: "自动切换",
        proxy: "代理",
        appearance: "外观",
        darkMode: "深色模式",
        followSystem: "跟随系统默认",
        language: "语言",
        accountSettings: "账户设置",
        autoRefreshQuota: "自动刷新配额",
        autoSyncCurrentAccount: "自动同步当前账户",
        syncInterval: "同步间隔",
        codex: "Codex / ChatGPT",
        executable: "可执行文件",
        startup: "启动",
        startWithSystem: "随系统启动",
        notifications: "通知",
        lowQuotaAlerts: "低配额提醒",
        notifyWhenAvailable: "可用时通知",
        alertThreshold: "提醒阈值",
        privacy: "隐私",
        hideEmails: "隐藏电子邮件地址",
        showEmails: "显示电子邮件地址",
        hideEmailsHint: "在账户、对话框、托盘菜单和通知中隐藏电子邮件地址。",
        about: "关于",
        version: "版本",
        platform: "平台",
        license: "许可证",
        openLogDirectory: "打开日志目录",
        security: "安全",
        securityEncrypted:
          "认证文件已使用系统密钥链加密（DPAPI / Keychain / libsecret）。",
        securityPlaintext: "系统密钥链不可用。请设置会话密码以加密认证文件。",
        quotaTrigger: "配额用尽时",
        enableAutoSwitch: "配额用尽时自动切换",
        switchHelp: "当前账户配额用尽时，Shiftfold 会切换至有可用配额的账户。这可能会重启 Codex。无法自动切换时会发出提醒。",
        backgroundRefresh: "在后台刷新所有账户",
        quotaReached: "配额已用尽",
        quotaAdvice: "请切换到免费账户或等待配额重置。",
        switchFree: "切换到免费账户",
        enableProxy: "启用上游代理",
        proxyUrl: "代理 URL",
      },
    },
    ja: {
      startup: {
        loading: "Shiftfold を読み込み中...",
        retry:
          "アプリを再起動してください。問題が続く場合は、このメッセージを共有してください。",
        bridgeMissing:
          "レンダラー橋渡しが利用できません。プリロードが読み込まれていない可能性があります。",
      },
      sidebar: {
        accounts: "アカウント",
        settings: "設定",
      },
      actions: {
        add: "追加",
        addAccount: "アカウントを追加",
        addAnother: "別のアカウントを追加",
        sync: "同期",
        export: "エクスポート",
        import: "インポート",
        selectAll: "すべて選択",
        clear: "クリア",
        clearSelection: "選択解除",
        delete: "削除",
        autoSwitch: "自動切替",
        grid: "グリッド",
        list: "リスト",
        compact: "コンパクト",
        use: "使用", signIn: "ログイン",
        refresh: "再読み込み",
        rename: "名前変更",
        backup: "設定をバックアップ",
        openFolder: "データフォルダを開く",
        save: "保存",
        stop: "停止",
        start: "開始",
        cancel: "キャンセル",
        browse: "参照...",
        yes: "はい",
        no: "いいえ",
        unlock: "ロック解除",
        closeMessage: "メッセージを閉じる",
      },
      accounts: {
        title: "アカウント",
        description:
          "Codex セッション（ChatGPT デスクトップ）、クォータ、切り替えを管理します。",
        empty: "保存済みの Codex アカウントはありません。",
        emptyHint:
          "最初の Codex アカウントを追加して、プロファイルの切り替えを始めましょう。",
        profileUpdated: "プロファイルを更新しました",
        activeSession: "アクティブなセッション",
        deleteConfirm: "本当に削除しますか？",
        deleteOneConfirm:
          "アカウントを 1 件削除しますか？この操作は元に戻せません。",
        deleteManyConfirm:
          "アカウントを {count} 件削除しますか？この操作は元に戻せません。",
        otherLimits: "+{count} 件の他の上限",
        refreshAllQuotas: "すべてのクォータを更新",
      },
      stats: {
        total: "合計アカウント",
        active: "使用中",
        rateLimited: "制限中",
        unavailable: "利用不可",
        globalQuota: "全体クォータ",
        activeQuota: "アクティブなクォータ",
        none: "なし",
      },
      quota: {
        unavailable: "クォータ利用不可",
        credits: "クレジット",
        monthly: "月間",
      },
      status: {
        active: "使用中",
        ready: "準備完了",
        limited: "制限中",
        expired: "トークン期限切れ",
        unknown: "不明",
      },
      login: {
        title: "Codex アカウントを追加",
        description:
          "ブラウザが開き、Codex アカウントにサインインできます。完了したらここに戻ってください。",
        profileName: "表示名",
        profileNameHelper: "リストでの表示名",
        open: "ログインページを開く",
        save: "アカウントを保存",
        done: "完了",
        accountAdded: "アカウントを追加しました！",
        addAnotherHint:
          "別のアカウントを追加するか、「完了」をクリックして終了します。",
        authenticatedAs: "{email} として認証済み",
        yourAccount: "あなたのアカウント",
        readyOpenLogin:
          "準備完了 — 「ログインページを開く」をクリックして続行。",
        waitingSignIn: "サインインの完了を待っています…",
        signInComplete:
          "サインイン完了。表示名を選んでこのアカウントを保存してください。",
        sessionExpired:
          "ログインセッションの有効期限が切れました。もう一度お試しください。",
        dialogLabel: "アカウント追加ログイン",
      },
      importPreview: {
        dialogLabel: "インポートプレビュー",
        title: "{count} 件のプロファイルをインポートしますか？",
        titlePlural: "{count} 件のプロファイルをインポートしますか？",
        subtitle:
          "エクスポートファイル内で見つかりました。すべて「準備完了」になります — いずれかで「使用」をクリックして有効化してください。",
        confirm: "{count} 件をインポート",
        confirmPlural: "{count} 件をインポート",
      },
      prompts: {
        passphraseTitle: "セッションパスフレーズが必要です",
        passphraseDescription:
          "システムキーチェーンが見つかりません。アカウントを暗号化するためのセッションパスフレーズを設定してください（起動のたびに再入力します）：",
        passphraseLabel: "セッションパスフレーズ",
        passphrasePlaceholder: "パスフレーズを入力",
        nameImportedTitle: "インポートしたセッションに名前を付ける",
        nameImportedDescription:
          "このインポートした Codex アプリセッションの名前",
        profileNameLabel: "プロファイル名",
        exportTitle: "Codex アカウントプールをエクスポート",
        exportDescription:
          "エクスポートにはアカウントのトークンが含まれ、必ず暗号化されます。インポート時に使うパスフレーズを設定してください：",
        exportPassphraseLabel: "パスフレーズ（必須）",
        exportPassphrasePlaceholder: "強力なパスフレーズを入力",
        importEncryptedTitle: "暗号化されたプロファイルをインポート",
        importEncryptedDescription:
          "このエクスポートは暗号化されています。パスフレーズを入力してください：",
        importPassphraseLabel: "パスフレーズ",
        importPassphrasePlaceholder: "エクスポートのパスフレーズを入力",
      },
      messages: {
        focusedFromNotification:
          "通知から Codex プロファイルにフォーカスしました。",
        actionFinished: "{label} が完了しました。",
        exported: "{count} 件のプロファイルをエクスポートしました。",
        exportedPlural: "{count} 件のプロファイルをエクスポートしました。",
        imported:
          "{count} 件をインポートしました。「使用」をクリックして有効化してください。",
        importedPlural:
          "{count} 件をインポートしました。「使用」をクリックして有効化してください。",
        importFailed: "インポートに失敗しました。",
        settingsSaved: "設定を保存しました",
        loadingProfiles: "プロファイルを読み込み中",
        preparingLogin: "安全なログインを準備中",
        savingAccount: "アカウントを保存中",
        previewImport: "インポートをプレビュー",
        saveSettings: "設定を保存",
        syncFromApp: "アプリから同期",
        switchProfile: "プロファイルを切り替え",
        refreshUsage: "使用量を更新",
        backupProfile: "プロファイルをバックアップ",
        renameProfile: "プロファイル名を変更",
        deleteProfile: "プロファイルを削除",
        deleteSelected: "選択したプロファイルを削除",
        exportProfiles: "プロファイルをエクスポート",
        importProfiles: "プロファイルをインポート",
        defaultProfileName: "Codex プロファイル",
        defaultSyncName: "Codex 現在",
        exportPassphraseRequired:
          "パスフレーズが必要です。エクスポートは常に暗号化されます。",
      },
      settings: {
        title: "設定",
        description: "動作、切り替え、サービス設定を構成します。",
        general: "一般",
        autoSwitch: "自動切替",
        proxy: "プロキシ",
        appearance: "外観",
        darkMode: "ダークモード",
        followSystem: "システム設定に従う",
        language: "言語",
        accountSettings: "アカウント設定",
        autoRefreshQuota: "クォータを自動更新",
        autoSyncCurrentAccount: "現在のアカウントを自動同期",
        syncInterval: "同期間隔",
        codex: "Codex / ChatGPT",
        executable: "実行ファイル",
        startup: "起動",
        startWithSystem: "システム起動時に開始",
        notifications: "通知",
        lowQuotaAlerts: "低クォータ通知",
        notifyWhenAvailable: "利用可能時に通知",
        alertThreshold: "通知しきい値",
        privacy: "プライバシー",
        hideEmails: "メールアドレスを隠す",
        showEmails: "メールアドレスを表示",
        hideEmailsHint:
          "アカウント、ダイアログ、トレイメニュー、通知のメールアドレスを隠します。",
        about: "このアプリについて",
        version: "バージョン",
        platform: "プラットフォーム",
        license: "ライセンス",
        openLogDirectory: "ログディレクトリを開く",
        security: "セキュリティ",
        securityEncrypted:
          "認証ファイルは OS キーチェーン（DPAPI / Keychain / libsecret）で暗号化されています。",
        securityPlaintext:
          "OS キーチェーンを利用できません。認証ファイルを暗号化するにはセッションパスフレーズを設定してください。",
        quotaTrigger: "利用上限に達したとき",
        enableAutoSwitch: "利用上限に達したら自動切替",
        switchHelp: "利用上限に達すると、別の利用可能なアカウントに切り替えます。Codex が再起動することがあります。自動で切り替えられない場合は通知します。",
        backgroundRefresh: "バックグラウンドで全アカウントを更新",
        quotaReached: "利用上限に達しました",
        quotaAdvice: "無料アカウントに切り替えるか、リセットをお待ちください。",
        switchFree: "無料アカウントに切替",
        enableProxy: "上流プロキシを有効化",
        proxyUrl: "プロキシ URL",
      },
    },
    ko: {
      startup: {
        loading: "Shiftfold 로딩 중...",
        retry: "앱을 다시 시작하세요. 문제가 계속되면 이 메시지를 공유하세요.",
        bridgeMissing:
          "렌더러 브리지를 사용할 수 없습니다. 프리로드가 로드되지 않았을 수 있습니다.",
      },
      sidebar: {
        accounts: "계정",
        settings: "설정",
      },
      actions: {
        add: "추가",
        addAccount: "계정 추가",
        addAnother: "다른 계정 추가",
        sync: "동기화",
        export: "내보내기",
        import: "가져오기",
        selectAll: "전체 선택",
        clear: "지우기",
        clearSelection: "선택 해제",
        delete: "삭제",
        autoSwitch: "자동 전환",
        grid: "그리드",
        list: "목록",
        compact: "컴팩트",
        use: "사용", signIn: "로그인",
        refresh: "새로고침",
        rename: "이름 변경",
        backup: "설정 백업",
        openFolder: "데이터 폴더 열기",
        save: "저장",
        stop: "중지",
        start: "시작",
        cancel: "취소",
        browse: "찾아보기...",
        yes: "예",
        no: "아니요",
        unlock: "잠금 해제",
        closeMessage: "메시지 닫기",
      },
      accounts: {
        title: "계정",
        description:
          "Codex 세션(ChatGPT 데스크톱), 할당량, 계정 전환을 관리합니다.",
        empty: "저장된 Codex 계정이 없습니다.",
        emptyHint: "첫 Codex 계정을 추가해 프로필 전환을 시작하세요.",
        profileUpdated: "프로필이 업데이트됨",
        activeSession: "활성 세션",
        deleteConfirm: "정말 삭제할까요?",
        deleteOneConfirm:
          "계정 1개를 삭제할까요? 이 작업은 되돌릴 수 없습니다.",
        deleteManyConfirm:
          "계정 {count}개를 삭제할까요? 이 작업은 되돌릴 수 없습니다.",
        otherLimits: "+{count}개 다른 한도",
        refreshAllQuotas: "모든 할당량 새로고침",
      },
      stats: {
        total: "전체 계정",
        active: "사용 중",
        rateLimited: "제한됨",
        unavailable: "사용 불가",
        globalQuota: "전체 할당량",
        activeQuota: "활성 할당량",
        none: "없음",
      },
      quota: {
        unavailable: "할당량 사용 불가",
        credits: "크레딧",
        monthly: "월간",
      },
      status: {
        active: "사용 중",
        ready: "준비됨",
        limited: "제한됨",
        expired: "토큰 만료",
        unknown: "알 수 없음",
      },
      login: {
        title: "Codex 계정 추가",
        description:
          "브라우저 창이 열리면 Codex 계정으로 로그인하세요. 완료되면 여기로 돌아오세요.",
        profileName: "표시 이름",
        profileNameHelper: "목록에 표시되는 이름",
        open: "로그인 페이지 열기",
        save: "계정 저장",
        done: "완료",
        accountAdded: "계정이 추가되었습니다!",
        addAnotherHint: "다른 계정을 추가하거나 완료를 클릭하세요.",
        authenticatedAs: "{email}(으)로 인증됨",
        yourAccount: "내 계정",
        readyOpenLogin: "준비됨 — 로그인 페이지 열기를 클릭하여 계속하세요.",
        waitingSignIn: "로그인 완료를 기다리는 중…",
        signInComplete: "로그인 완료. 표시 이름을 선택해 이 계정을 저장하세요.",
        sessionExpired: "로그인 세션이 만료되었습니다. 다시 시도하세요.",
        dialogLabel: "계정 추가 로그인",
      },
      importPreview: {
        dialogLabel: "가져오기 미리보기",
        title: "프로필 {count}개를 가져올까요?",
        titlePlural: "프로필 {count}개를 가져올까요?",
        subtitle:
          "내보내기 파일에서 찾았습니다. 모두 준비됨 상태가 됩니다 — 사용을 클릭해 활성화하세요.",
        confirm: "프로필 {count}개 가져오기",
        confirmPlural: "프로필 {count}개 가져오기",
      },
      prompts: {
        passphraseTitle: "세션 암호 필요",
        passphraseDescription:
          "시스템 키체인을 찾을 수 없습니다. 계정을 암호화할 세션 암호를 설정하세요(실행마다 다시 입력):",
        passphraseLabel: "세션 암호",
        passphrasePlaceholder: "암호 입력",
        nameImportedTitle: "가져온 세션 이름 지정",
        nameImportedDescription: "이 가져온 Codex 앱 세션의 이름",
        profileNameLabel: "프로필 이름",
        exportTitle: "Codex 계정 풀 내보내기",
        exportDescription:
          "내보내기에는 계정 토큰이 포함되며 반드시 암호화됩니다. 나중에 가져올 때 쓸 암호를 설정하세요:",
        exportPassphraseLabel: "암호(필수)",
        exportPassphrasePlaceholder: "강력한 암호 입력",
        importEncryptedTitle: "암호화된 프로필 가져오기",
        importEncryptedDescription:
          "이 내보내기는 암호화되어 있습니다. 암호를 입력하세요:",
        importPassphraseLabel: "암호",
        importPassphrasePlaceholder: "내보내기 암호 입력",
      },
      messages: {
        focusedFromNotification: "알림에서 Codex 프로필로 이동했습니다.",
        actionFinished: "{label} 완료.",
        exported: "프로필 {count}개를 내보냈습니다.",
        exportedPlural: "프로필 {count}개를 내보냈습니다.",
        imported:
          "프로필 {count}개를 가져왔습니다. 사용을 클릭해 활성화하세요.",
        importedPlural:
          "프로필 {count}개를 가져왔습니다. 사용을 클릭해 활성화하세요.",
        importFailed: "가져오기에 실패했습니다.",
        settingsSaved: "설정이 저장됨",
        loadingProfiles: "프로필 로딩 중",
        preparingLogin: "보안 로그인 준비 중",
        savingAccount: "계정 저장 중",
        previewImport: "가져오기 미리보기",
        saveSettings: "설정 저장",
        syncFromApp: "앱에서 동기화",
        switchProfile: "프로필 전환",
        refreshUsage: "사용량 새로고침",
        backupProfile: "프로필 백업",
        renameProfile: "프로필 이름 변경",
        deleteProfile: "프로필 삭제",
        deleteSelected: "선택한 프로필 삭제",
        exportProfiles: "프로필 내보내기",
        importProfiles: "프로필 가져오기",
        defaultProfileName: "Codex 프로필",
        defaultSyncName: "Codex 현재",
        exportPassphraseRequired:
          "암호가 필요합니다. 내보내기는 항상 암호화됩니다.",
      },
      settings: {
        title: "설정",
        description: "동작, 전환, 서비스 환경설정을 구성합니다.",
        general: "일반",
        autoSwitch: "자동 전환",
        proxy: "프록시",
        appearance: "모양",
        darkMode: "다크 모드",
        followSystem: "시스템 기본값 따르기",
        language: "언어",
        accountSettings: "계정 설정",
        autoRefreshQuota: "할당량 자동 새로고침",
        autoSyncCurrentAccount: "현재 계정 자동 동기화",
        syncInterval: "동기화 간격",
        codex: "Codex / ChatGPT",
        executable: "실행 파일",
        startup: "시작",
        startWithSystem: "시스템 시작 시 실행",
        notifications: "알림",
        lowQuotaAlerts: "낮은 할당량 알림",
        notifyWhenAvailable: "사용 가능 시 알림",
        alertThreshold: "알림 임계값",
        privacy: "개인정보 보호",
        hideEmails: "이메일 주소 숨기기",
        showEmails: "이메일 주소 표시",
        hideEmailsHint:
          "계정, 대화 상자, 트레이 메뉴 및 알림에서 이메일 주소를 숨깁니다.",
        about: "정보",
        version: "버전",
        platform: "플랫폼",
        license: "라이선스",
        openLogDirectory: "로그 디렉터리 열기",
        security: "보안",
        securityEncrypted:
          "인증 파일은 OS 키체인(DPAPI / Keychain / libsecret)으로 암호화되어 있습니다.",
        securityPlaintext:
          "OS 키체인을 사용할 수 없습니다. 인증 파일을 암호화하려면 세션 암호를 설정하세요.",
        quotaTrigger: "할당량 소진 시",
        enableAutoSwitch: "할당량 소진 시 자동 전환",
        switchHelp: "할당량이 소진되면 잔여 할당량이 있는 계정으로 전환합니다. Codex가 다시 시작될 수 있습니다. 자동 전환이 불가능하면 알림을 보냅니다.",
        backgroundRefresh: "백그라운드에서 모든 계정 새로 고침",
        quotaReached: "할당량 소진",
        quotaAdvice: "무료 계정으로 전환하거나 할당량이 초기화될 때까지 기다리세요.",
        switchFree: "무료 계정으로 전환",
        enableProxy: "업스트림 프록시 사용",
        proxyUrl: "프록시 URL",
      },
    },
    pseudo: Zg(o),
  }[s === "zh" || s === "ja" || s === "ko" || s === "pseudo" ? s : "en"];
}
function Kg(s) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}
function wf(s) {
  const o = Jg(s);
  if (!(!o || o.remaining === void 0 || o.limit === void 0 || o.limit <= 0))
    return Math.max(0, Math.min(100, (o.remaining / o.limit) * 100));
}
function Jg(s) {
  if (!s || s.status !== "available") return;
  const o = s.pools?.find((j) => j.id.includes("five")),
    z = s.pools?.find((j) => j.id.includes("weekly")),
    d = s.pools?.find((j) => j.id.includes("monthly")),
    C = s.pools?.find((j) => j.id.includes("credits"));
  if (o) return { remaining: o.remaining, limit: o.limit };
  if (z) return { remaining: z.remaining, limit: z.limit };
  if (d) return { remaining: d.remaining, limit: d.limit };
  if (C) return { remaining: C.remaining, limit: C.limit };
  if (s.fiveHour)
    return { remaining: s.fiveHour.remaining, limit: s.fiveHour.limit };
  if (s.weekly) return { remaining: s.weekly.remaining, limit: s.weekly.limit };
  if (s.monthly)
    return { remaining: s.monthly.remaining, limit: s.monthly.limit };
  if (s.credits)
    return { remaining: s.credits.remaining, limit: s.credits.limit };
}
function Vi(s) {
  const o = s.name.trim();
  return s.email
    ? !o || kg(o) || o.toLowerCase() === s.email.toLowerCase()
      ? s.email
      : o
    : o || "Codex profile";
}
function kg(s) {
  return Kg(s);
}
function qf(s) {
  return s.isActive
    ? "active"
    : s.usage?.message === "Token expired"
      ? "expired"
      : s.usage?.status !== "available" || !jh(s.usage).length
        ? "unknown"
        : jh(s.usage).some(
              (z) =>
                z.status === "exhausted" ||
                (Number.isFinite(z.remaining) && (z.remaining ?? 0) <= 0),
            )
          ? "limited"
          : "ready";
}
function jh(s) {
  if (!s) return [];
  if (s.pools?.length) return s.pools;
  const o = [];
  return (
    s.fiveHour &&
      o.push({
        id: "codex-five-hour",
        label: "5-hour",
        status:
          s.fiveHour.remaining !== void 0 && s.fiveHour.remaining <= 0
            ? "exhausted"
            : "available",
        used: s.fiveHour.used,
        limit: s.fiveHour.limit,
        remaining: s.fiveHour.remaining,
        resetAt: s.fiveHour.resetAt,
      }),
    s.weekly &&
      o.push({
        id: "codex-weekly",
        label: "Weekly",
        status:
          s.weekly.remaining !== void 0 && s.weekly.remaining <= 0
            ? "exhausted"
            : "available",
        used: s.weekly.used,
        limit: s.weekly.limit,
        remaining: s.weekly.remaining,
        resetAt: s.weekly.resetAt,
      }),
    s.monthly &&
      o.push({
        id: "codex-monthly",
        label: "Monthly",
        status:
          s.monthly.remaining !== void 0 && s.monthly.remaining <= 0
            ? "exhausted"
            : "available",
        used: s.monthly.used,
        limit: s.monthly.limit,
        remaining: s.monthly.remaining,
        resetAt: s.monthly.resetAt,
      }),
    s.credits &&
      o.push({
        id: "codex-credits",
        label: "Credits",
        status:
          s.credits.remaining !== void 0 && s.credits.remaining <= 0
            ? "exhausted"
            : "available",
        used: s.credits.used,
        limit: s.credits.limit,
        remaining: s.credits.remaining,
      }),
    o
  );
}
function Fg(s) {
  if (!s)
    return { total: 0, active: 0, ready: 0, rateLimited: 0, unavailable: 0 };
  const o = s.profiles.map((j) => qf(j)),
    z = s.profiles.map((j) => wf(j.usage)).filter((j) => Number.isFinite(j)),
    d = s.profiles.filter((j) =>
      j.usage?.status === "unavailable" ? !0 : qf(j) === "unknown",
    ).length,
    C = z.length ? Math.min(...z) : void 0;
  return {
    total: s.profiles.length,
    active: o.filter((j) => j === "active").length,
    ready: o.filter((j) => j === "ready").length,
    rateLimited: o.filter((j) => j === "limited").length,
    unavailable: d,
    globalQuotaPercent: z.length
      ? z.reduce((j, $) => j + $, 0) / z.length
      : void 0,
    lowestRemainingPercent: C,
  };
}
function xh(s) {
  if (!s) return "never";
  const o = new Date(s).getTime();
  if (Number.isNaN(o)) return "never";
  const z = Date.now() - o;
  if (z < 6e4) return "Just now";
  const d = Math.floor(z / 6e4);
  if (d < 60) return `${d}m ago`;
  const C = Math.floor(d / 60);
  if (C < 24) return `${C}h ago`;
  const j = Math.floor(C / 24);
  return j < 30 ? `${j}d ago` : Pg(s);
}
function Oh(s, o) {
  return o || s <= 20 ? "#f59e0b" : "#e06020";
}
function mu() {
  return globalThis.window?.profileSwitcher;
}
function Pt(s) {
  const o = mu();
  return (
    o || s("Renderer bridge is not available. Preload may not have loaded."),
    o
  );
}
function Zi(s) {
  return !Number.isFinite(s) || s <= 0
    ? 0
    : Math.max(0, Math.min(100, Math.round(s)));
}
function Rf(s, o, z) {
  return Number.isFinite(s) ? Math.max(o, Math.min(z, Math.round(s))) : o;
}
function $g(s) {
  return s === "dark" || s === "light" ? s : Mh() ? "dark" : "light";
}
function Mh() {
  return !globalThis.window || !globalThis.window.matchMedia
    ? !1
    : globalThis.window.matchMedia("(prefers-color-scheme: dark)").matches;
}
function Hf(s) {
  const o = s.profiles[0];
  return o ? { profileId: o.id } : void 0;
}
function Th(s) {
  const o = [...s.profiles].sort(
    (z, d) => new Date(d.createdAt).getTime() - new Date(z.createdAt).getTime(),
  )[0];
  return o ? { profileId: o.id } : void 0;
}
function Eh(s) {
  return Object.prototype.toString.call(s) === "[object String]";
}
function _l(s) {
  return s
    ? Eh(s)
      ? s
      : s instanceof Error || (s.message && Eh(s.message))
        ? (s.message || "Something went wrong.")
            .replace(/^Error invoking remote method '[^']+':\s*/i, "")
            .replace(/^Error:\s*/i, "")
        : "Something went wrong."
    : "Something went wrong.";
}
function Pg(s) {
  return s
    ? new Intl.DateTimeFormat(void 0, {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date(s))
    : "never";
}
function Ig(s) {
  const o = new Date(s).getTime() - Date.now();
  if (o <= 0) return "Refreshing...";
  const z = Math.floor(o / 6e4),
    d = Math.floor(z / 60),
    C = Math.floor(d / 24);
  return d >= 24
    ? `Resets in ${C}d ${d % 24}h`
    : z >= 60
      ? `Resets in ${d}h ${z % 60}m`
      : z >= 5
        ? `Resets in ${z}m`
        : "Resetting soon";
}
function Ki(s) {
  const o = s.planType || s.usage?.planType;
  if (!o) return "Free";
  const z = o.trim();
  if (!z) return "Free";
  const d = z.toLowerCase();
  return d.includes("plus")
    ? "Plus"
    : d.includes("team")
      ? "Team"
      : d.includes("pro")
        ? "Pro"
        : d.includes("enterprise")
          ? "Enterprise"
          : d.includes("free")
            ? "Free"
            : z.charAt(0).toUpperCase() + z.slice(1);
}
function Wg(s) {
  const o = new Set();
  for (const z of s) o.add(Ki(z));
  return Array.from(o).sort();
}
const ty = "" + new URL("wordmark-light.svg", import.meta.url).href;
// Local Figma exports use a mask to inherit the foreground color in both themes.
function shiftfoldIcon(name, size = 17, className = "") {
  return f.jsx("i", {
    "aria-hidden": true,
    className: ("shiftfold-icon " + className).trim(),
    style: {
      width: size,
      height: size,
      maskImage: 'url("./assets/linear/' + name + '.svg")',
    },
  });
}
import {assignIcons, saveIcons, pickIcon, iconCopy} from "./avatars.js";
function shiftfoldMenuListeners(close, trigger, outside) {
  const escape = (e) => {
    if (e.key === "Escape") {
      close(false);
      trigger.current?.focus();
    }
  };
  const dismiss = (e) => {
    if (!e.target.closest?.(".card-menu")) close(false);
  };
  document.addEventListener("keydown", escape);
  document.addEventListener("scroll", dismiss, true);
  window.addEventListener("resize", dismiss);
  return () => {
    document.removeEventListener("mousedown", outside);
    document.removeEventListener("keydown", escape);
    document.removeEventListener("scroll", dismiss, true);
    window.removeEventListener("resize", dismiss);
  };
}
function ShiftfoldSummary({ stats, copy }) {
  const pct = stats.globalQuotaPercent;
  const ticks = Array.from({ length: 41 }, (_, i) =>
    f.jsx(
      "path",
      {
        d: "M10 79h10",
        stroke:
          pct != null && i < Math.round(pct * 0.41)
            ? "hsl(" + (350 + i * 1.65) + " 100% " + (62 + i * 0.14) + "%)"
            : "var(--track)",
        strokeWidth: 3.2,
        transform: "rotate(" + i * 4.5 + " 80 79)",
      },
      i,
    ),
  );
  return f.jsxs("section", {
    className: "summary",
    children: [
      f.jsxs("div", {
        className: "gauge",
        title:
          "Average across accounts with quota data. Uses the 5-hour limit when available, otherwise the weekly, monthly or credit limit.",
        children: [
          f.jsxs("svg", {
            viewBox: "0 0 160 84",
            "aria-hidden": true,
            children: ticks,
          }),
          f.jsx("strong", {
            children: pct == null ? "—" : Math.round(pct) + "%",
          }),
        ],
      }),
      f.jsx("div", {
        className: "gauge-label",
        children: copy.stats.globalQuota,
      }),
      f.jsx("dl", {
        className: "account-statuses",
        children: [
          ["ready", "M5 8l2 2 4-4"],
          ["rateLimited", "M8 4.5V8l2.5 1.5"],
          ["unavailable", "M5.5 8h5"],
        ].filter(([key]) => key !== "unavailable" || stats[key])
          .map(([key, path]) => f.jsxs("div", {
            className: key,
            children: [
              f.jsxs("dt", {
                children: [
                  f.jsxs("svg", {
                    viewBox: "0 0 16 16", width: 16, height: 16,
                    "aria-hidden": true, fill: "none", stroke: "currentColor",
                    strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round",
                    children: [
                      f.jsx("circle", { cx: 8, cy: 8, r: 6.5 }),
                      f.jsx("path", { d: path }),
                    ],
                  }),
                  copy.stats[key],
                ],
              }),
              f.jsx("dd", { children: stats[key] }),
            ],
          }, key)),
      }),
    ],
  });
}
const cardStrings = {
  en: ["Current", "left", "Last used", "Synced", "Current card"],
  zh: ["当前", "剩余", "上次使用", "已同步", "当前卡片"],
  ja: ["使用中", "残り", "最終使用", "同期", "カード"],
  ko: ["사용 중", "남음", "최근 사용", "동기화", "현재 카드"],
};
const paneKey = "shiftfold.current-pane.v1";
const panes = ["Violet", "Iris", "Orchid"];
function initialPane() {
  try {
    const value = localStorage.getItem(paneKey);
    if (panes.includes(value)) return value;
  } catch {}
  return panes[0];
}
function cardPane(id, plan) {
  if (plan === "Free") return 3;
  let hash = 0;
  for (const c of id) hash = (hash * 31 + c.charCodeAt(0)) >>> 0;
  return 4 + hash % 3;
}
function ShiftfoldLimit({ pool, labels }) {
  const pct =
    Number.isFinite(pool.remaining) && pool.limit > 0
      ? Zi((pool.remaining * 100) / pool.limit)
      : null;
  const low = pct !== null && pct <= 15;
  return f.jsxs("div", {
    className: "limit" + (low ? " low" : pct === 100 ? " full" : "") + (pct === 0 ? " depleted" : ""),
    children: [
      f.jsx("span", { title: pool.label, children: pool.label }),
      f.jsx("div", {
        className: "track",
        role: "meter",
        "aria-label": pool.label + " remaining",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": pct ?? undefined,
        children: f.jsx("i", {
          style: { transform: "scaleX(" + (pct ?? 0) / 100 + ")" },
        }),
      }),
      f.jsxs("strong", {
        children: pct === null ? ["—"] : [
          low && shiftfoldIcon("danger", 13),
          f.jsx("b", {children: pct + "%"}), " ", labels[1],
        ],
      }),
      f.jsx("span", {
        className: "reset",
        title: Pg(pool.resetAt),
        children: pool.resetAt ? Ig(pool.resetAt) : "",
      }),
    ],
  });
}

function QuotaWarning({state, copy, onSwitch, busy}) {
  const target = state.profiles.find(p => p.id === state.quotaWarning.freeProfileId);
  return f.jsxs("div", {
    className: "quota-warning",
    role: "alert",
    children: [
      shiftfoldIcon("warning-2", 19),
      f.jsxs("div", { children: [
        f.jsx("strong", { children: copy.settings.quotaReached }),
        f.jsx("div", { children: copy.settings.quotaAdvice }),
      ] }),
      target && f.jsx("button", {
        disabled: busy,
        onClick: () => onSwitch(target),
        children: copy.settings.switchFree,
      }),
    ],
  });
}

function ey({
  onCreateProfile,
  stats,
  state: s,
  copy: o,
  view: z,
  setView: d,
  autoSwitchSessionCount: C,
  onUpdateSettings: j,
}) {
  const tt = `${C} auto-switch${C === 1 ? "" : "es"} performed this session`;
  const [collapsed, setCollapsed] = Z.useState(false);
  const toggleLabel = collapsed ? "Expand sidebar" : "Collapse sidebar";
  return f.jsxs("aside", {
    className: collapsed ? "sidebar collapsed" : "sidebar",
    children: [
      f.jsx("div", {
        className: "brand",
        children: f.jsxs("div", {
          className: "brand-title",
          children: [
            f.jsx("h1", { children: f.jsx("img", { className: "brand-wordmark", alt: "Shiftfold", src: ty }) }),
          ],
        }),
      }),
      f.jsx("button", {
        className: "sidebar-toggle",
        title: toggleLabel,
        "aria-label": toggleLabel,
        "aria-expanded": !collapsed,
        onClick: () => setCollapsed(!collapsed),
      }),
      f.jsxs("button", {
        className: "sidebar-add",
        title: o.actions.addAccount,
        "aria-label": o.actions.addAccount,
        onClick: () => onCreateProfile(),
        children: [
          f.jsx("span", {className:"add-disc", children:shiftfoldIcon("add", 18)}),
          f.jsx("span", { className: "rail-label", children: o.actions.addAccount }),
        ],
      }),
      f.jsxs("nav", {
        className: "sidebar-nav",
        "aria-label": "Main navigation",
        children: [
          f.jsx("button", {
            title: o.sidebar.accounts, "aria-label": o.sidebar.accounts,
            className: z === "accounts" ? "active" : "",
            onClick: () => d("accounts"),
            "aria-current": z === "accounts" ? "page" : undefined,
            children: [
              shiftfoldIcon("profile-2user"),
              f.jsx("span", { className: "rail-label", children: o.sidebar.accounts }),
              f.jsx("small", { children: stats.total }),
            ],
          }),
          f.jsx("button", {
            title: o.sidebar.settings, "aria-label": o.sidebar.settings,
            className: z === "settings" ? "active" : "",
            onClick: () => d("settings"),
            "aria-current": z === "settings" ? "page" : undefined,
            children: [shiftfoldIcon("setting-2"), f.jsx("span", { className: "rail-label", children: o.sidebar.settings })],
          }),
        ],
      }),
      f.jsx(ShiftfoldSummary, { stats, copy: o }),
      f.jsxs("div", {
        className: "service-card",
        children: [
          f.jsxs("label", {
            className: "toggle service-toggle",
            title: o.settings.enableAutoSwitch,
            children: [
              f.jsx("input", {
                type: "checkbox",
                checked: !!s.settings.autoSwitchEnabled,
                "aria-label": o.settings.enableAutoSwitch,
                onChange: event => j({ autoSwitchEnabled: event.target.checked }),
              }),
              f.jsxs("span", {
                className: "service-copy",
                children: [
                  f.jsxs("strong", { children: [
                    o.actions.autoSwitch,
                    C > 0 && f.jsx("span", {
                      className: "service-auto-switch-badge",
                      title: tt, "aria-label": tt, children: C,
                    }),
                  ] }),
                  f.jsx("small", { children: o.settings.quotaTrigger }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
var Zy = Ch();
function Hh(s) {
  return s.replace(
    /[^\s<>()[\],;:"@]+@([^\s<>()[\],;:"@]+\.[^\s<>()[\],;:"@.]+)/gu,
    "••••••@$1",
  );
}
const wh = Z.createContext(!1);
function hu() {
  const s = Z.useContext(wh);
  return { hideEmails: s, privateText: (o) => (s ? Hh(o) : o) };
}
const Ky = Z.memo(function ({
  avatar, avatarCopy, setAvatar, labels, pane,
  profile: o,
  selected: z,
  bulkSelected: d,
  copy: C,
  menuOpen: j,
  onMenuOpenChange: $,
  onToggleSelected: tt,
  onSelect: at,
  onSwitch: H,
  onRefresh: U,
  onRename: b,
  onDelete: w,
  onBackup: ct,
  onOpenFolder: R,
}) {
  const { hideEmails: V, privateText: st } = hu(),
    [Qt, Bt] = Z.useState(!1),
    [te, Kt] = Z.useState(o.name),
    [ee, Ut] = Z.useState(!1),
    [et, ot] = Z.useState(null),
    le = Z.useRef(null),
    Nt = Z.useRef(null);
  Z.useEffect(() => {
    if (!j) {
      Ut(!1);
      return;
    }
    function Y(nt) {
      if (!(nt.target instanceof Node)) return;
      const B = nt.target;
      le.current &&
        !le.current.contains(B) &&
        Nt.current &&
        !Nt.current.contains(B) &&
        $(!1);
    }
    return (
      document.addEventListener("mousedown", Y),
      shiftfoldMenuListeners($, Nt, Y)
    );
  }, [j, $]);
  const F = qf(o),
    pools = jh(o.usage),
    plan = Ki(o),
    expired = o.usage?.message === "Token expired",
    checked = o.usage?.status === "available" && o.usage.checkedAt,
    timestamp = o.isActive ? checked : o.lastUsedAt,
    timeLabel = timestamp && Number.isFinite(Date.parse(timestamp))
      ? (o.isActive ? labels[3] : labels[2]) + " " + xh(timestamp).replace(/^Just now$/, "just now")
      : "";
  function At(Y) {
    (Y.stopPropagation(), H());
  }
  function pe() {
    at();
  }
  function h(Y) {
    if ((Y.stopPropagation(), !j && Nt.current)) {
      const nt = Nt.current.getBoundingClientRect(),
        B = 180,
        P = 274,
        ae = 4,
        se =
          window.innerHeight - nt.bottom < P + ae
            ? Math.max(ae, nt.top - P - ae)
            : nt.bottom + ae,
        Vt =
          nt.left + B + ae > window.innerWidth
            ? Math.max(ae, nt.right - B)
            : nt.left;
      ot({
        top: se,
        left: Vt,
        above: se < nt.top,
        bottom: window.innerHeight - nt.top + ae,
      });
    } else ot(null);
    $(!j);
  }
  function A(Y) {
    (Y.stopPropagation(), Qt ? Bt(!1) : (Kt(o.name), Bt(!0), $(!1)));
  }
  function G(Y) {
    (Y.stopPropagation(),
      te.trim() && te.trim() !== o.name && b(te.trim()),
      Bt(!1));
  }
  function X(Y) {
    (Y.stopPropagation(), Bt(!1));
  }
  const mt =
    j && et && globalThis.document !== void 0
      ? f.jsxs("div", {
            ref: le,
            className: "card-menu",
            style: {
              position: "fixed",
              top: et.above ? undefined : et.top,
              bottom: et.above ? et.bottom : undefined,
              transformOrigin: et.above ? "bottom right" : "top right",
              left: `${et.left}px`,
              zIndex: 9999,
            },
            onClick: (Y) => Y.stopPropagation(),
            children: [
              f.jsxs("button", {
                onClick: () => {
                  $(!1);
                  pickIcon(avatar, avatarCopy, Nt.current, setAvatar);
                },
                children: [shiftfoldIcon("user", 16), " ", avatarCopy[0]],
              }),
              f.jsxs("button", {
                onClick: () => { $(!1); U(); },
                children: [shiftfoldIcon("refresh-2", 16), " ", C.actions.refresh],
              }),
              f.jsxs("button", {
                onClick: A,
                children: [shiftfoldIcon("edit-2", 16), " ", C.actions.rename],
              }),
              f.jsxs("button", {
                onClick: () => {
                  ($(!1), ct());
                },
                children: [shiftfoldIcon("archive", 16), " ", C.actions.backup],
              }),
              f.jsxs("button", {
                onClick: () => {
                  ($(!1), R());
                },
                children: [shiftfoldIcon("folder-open", 16), " ", C.actions.openFolder],
              }),
              ee
                ? f.jsxs("div", {
                    className: "card-menu-delete-confirm",
                    children: [
                      f.jsx("span", { children: C.accounts.deleteConfirm }),
                      f.jsxs("div", {
                        className: "card-menu-delete-confirm-actions",
                        children: [
                          f.jsx("button", {
                            className: "danger",
                            onClick: () => {
                              ($(!1), w());
                            },
                            children: C.actions.yes,
                          }),
                          f.jsx("button", {
                            onClick: () => Ut(!1),
                            children: C.actions.no,
                          }),
                        ],
                      }),
                    ],
                  })
                : f.jsxs("button", {
                    className: "danger menu-delete-row",
                    onClick: () => Ut(!0),
                    children: [shiftfoldIcon("trash", 16), " ", C.actions.delete],
                  }),
            ],
          })
      : null;
  return f.jsxs("div", {
    className: `card account-card ${o.isActive ? "is-active-account" : ""} ${z ? "selected-profile" : ""} ${d ? "bulk-selected" : ""}`,
    "data-plan": plan,
    style: {"--pane-y": ((o.isActive ? panes.indexOf(pane) : cardPane(o.id, plan)) * 100 / 6) + "%"},
    onClick: pe,
    children: [
      f.jsxs("div", {
        className: "card-header",
        children: [
          f.jsx("div", {
            className: "card-selection",
            children: [
              f.jsx("button", {
                className: "avatar" + (avatar.name.startsWith("art-") ? " artwork" : ""),
                type: "button",
                title: avatarCopy[0],
                "aria-label": avatarCopy[0] + " · " + st(Vi(o)),
                onClick: event => {
                  event.stopPropagation();
                  pickIcon(avatar, avatarCopy, event.currentTarget, setAvatar);
                },
                style: avatar.style,
                children: f.jsx("img", {src: avatar.src, alt: "", draggable: false}),
              }),
              f.jsx("input", {
                type: "checkbox",
                checked: d,
                onChange: tt,
                onClick: (Y) => Y.stopPropagation(),
                "aria-label": `Select ${st(o.name)}`,
                title:
                  C.actions.selectAll.replace(/ all$/i, "") +
                  " · " +
                  st(o.name),
              }),
            ],
          }),
          f.jsxs("div", {
            className: "card-identity",
            children: [
              Qt
                ? f.jsxs("div", {
                    className: "card-rename-field",
                    onClick: (Y) => Y.stopPropagation(),
                    children: [
                      f.jsx("label", {
                        htmlFor: `rename-input-${o.id}`,
                        style: { display: "none" },
                        children: C.login.profileName,
                      }),
                      f.jsx("input", {
                        id: `rename-input-${o.id}`,
                        type: V && te.includes("@") ? "password" : "text",
                        autoComplete: "off",
                        value: te,
                        onChange: (Y) => Kt(Y.target.value),
                        autoFocus: !0,
                        onKeyDown: (Y) => {
                          (Y.key === "Enter" && G(Y),
                            Y.key === "Escape" && X(Y));
                        },
                      }),
                      f.jsx("button", {
                        className: "confirm",
                        onClick: G,
                        "aria-label": C.actions.save,
                        children: shiftfoldIcon("tick-circle", 16),
                      }),
                      f.jsx("button", {
                        className: "cancel",
                        onClick: X,
                        "aria-label": C.actions.cancel,
                        children: shiftfoldIcon("close-circle", 16),
                      }),
                    ],
                  })
                : f.jsxs("div", {
                    className: "identity-line",
                    children: [
                      f.jsx("h4", {className:"profile-display-name", title:st(Vi(o)), children:st(Vi(o))}),
                      f.jsx("span", {className:"plan-badge", title:plan, children:plan}),
                    ],
                  }),
              o.email && Vi(o) !== o.email && f.jsx("span", {
                className: "profile-email", title:st(o.email), children:st(o.email),
              }),
            ],
          }),
          !Qt && o.isActive && f.jsxs("span", {
            className: "current-pill",
            children: [shiftfoldIcon("tick-circle", 18), labels[0]],
          }),
          !Qt && !o.isActive && (F === "limited" || expired) &&
            f.jsx("span", {className:"card-alert", children:C.status[F]}),
        ],
      }),
      f.jsx("div", {
        className: "card-body",
        children:
          o.usage?.status === "available" && pools.length
            ? pools.map((pool) => f.jsx(ShiftfoldLimit, { pool, labels }, pool.id))
            : f.jsx("span", {
                className: "no-quota",
                children:
                  expired
                    ? C.status.expired
                    : C.quota.unavailable,
              }),
      }),
      f.jsxs("div", {
        className: "card-footer-row",
        children: [
          f.jsxs("span", {
            className: "last-used",
            title: timeLabel ? timeLabel + " · " + Pg(timestamp) : undefined,
            children: [
              timeLabel && o.isActive && shiftfoldIcon("refresh-2", 13),
              f.jsx("span", {children:timeLabel}),
            ],
          }),
          (!o.isActive || expired) && f.jsxs("button", {
            className: "card-use-button primary-use-btn",
            onClick: At,
            "aria-label": (expired ? C.actions.signIn : C.actions.use) + " " + st(Vi(o)),
            children: [shiftfoldIcon(expired ? "login" : "arrow-2", 16), expired ? C.actions.signIn : C.actions.use],
          }),
          f.jsxs("div", {
            className: "card-icon-actions",
            children: [
              f.jsxs("div", {
                className: "card-actions-menu",
                children: [
                  f.jsx("button", {
                    ref: Nt,
                    className: "icon-action-btn",
                    onClick: h,
                    "aria-label": `More actions for ${st(Vi(o))}`,
                    children: shiftfoldIcon("more", 18),
                  }),
                  Zy.createPortal(f.jsx(PopupPresence, { children: mt }), document.body),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
});
function Jy({
  state: s,
  copy: o,
  selectedProfile: z,
  stats: d,
  onUpdateSettings: C,
  onCreateProfile: j,
  onSyncFromApp: $,
  onExportProfiles: tt,
  onImportProfiles: at,
  onRefreshAll: H,
  refreshingAll: U,
  selectedAccountIds: b,
  onToggleAccountSelection: w,
  onToggleAllAccounts: ct,
  onDeleteSelectedProfiles: R,
  onSelectProfile: V,
  onSwitchProfile: st,
  onRefreshUsage: Qt,
  onRenameProfile: Bt,
  onDeleteProfile: te,
  onBackupProfile: Kt,
  onOpenProfileFolder: ee,
}) {
  const [chosen, setChosen] = Z.useState(new Map());
  const [pane] = Z.useState(initialPane);
  const labels = cardStrings[s.settings.language] || cardStrings.en;
  // Keep relative times fresh without polling the service or touching credentials.
  const [minute, setMinute] = Z.useState(0);
  Z.useEffect(() => {
    const timer = setInterval(() => setMinute(n => n + 1), 60000);
    return () => clearInterval(timer);
  }, []);
  const assigned = Z.useMemo(() => {
    const all = assignIcons(s.profiles);
    for (const [id, icon] of chosen) if (all.has(id)) all.set(id,icon);
    return all;
  }, [s.profiles, chosen]);
  Z.useEffect(() => saveIcons(assigned), [assigned]);
  const [ot, le] = Z.useState(null),
    [Nt, qt] = Z.useState(window.shiftfoldView.search||""),
    [Mt, St] = Z.useState(window.shiftfoldView.sort||"current"),
    [M, rt] = Z.useState("all"),
    [O, J] = Z.useState(window.shiftfoldView.plan||"all"),
    k = Z.useMemo(() => Wg(s.profiles), [s.profiles]); Object.assign(window.shiftfoldView, {search:Nt,sort:Mt,plan:O});
  const [pendingRemoval, setPendingRemoval] = Z.useState(null);
  function bt() {
    if (Ut) setPendingRemoval(ids.filter(id => b.has(id)));
  }
  const dt = Z.useMemo(
    () =>
      s.profiles
        .filter((F) => {
          if (
            (M === "ready" && !F.isActive && F.usage?.status !== "available") ||
            (M === "limited" && F.usage?.status !== "unavailable") ||
            (M === "active" && !F.isActive)
          )
            return !1;
          if (O !== "all") {
            const At = Ki(F);
            if (!At || At.toLowerCase() !== O.toLowerCase()) return !1;
          }
          if (Nt.trim()) {
            const At = Nt.trim().toLowerCase(),
              pe = (s.settings.hideEmails ? Hh(F.name) : F.name)
                .toLowerCase()
                .includes(At),
              h = (s.settings.hideEmails ? Hh(F.email || "") : F.email)
                ?.toLowerCase()
                .includes(At);
            if (!pe && !h) return !1;
          }
          return !0;
        })
        .sort((F, At) => {
          if (Mt === "current" && !!F.isActive !== !!At.isActive)
            return F.isActive ? -1 : 1;
          if (Mt === "name") return F.name.localeCompare(At.name);
          if (Mt === "readyFirst") {
            const A = qf(F) === "ready" ? 1 : 0;
            return (qf(At) === "ready" ? 1 : 0) - A;
          }
          if (Mt === "lastUsed") {
            const A = F.lastUsedAt ? new Date(F.lastUsedAt).getTime() : 0;
            return (At.lastUsedAt ? new Date(At.lastUsedAt).getTime() : 0) - A;
          }
          const pe = wf(F.usage) ?? -1;
          return (wf(At.usage) ?? -1) - pe;
        }),
    [s.profiles, M, O, Nt, Mt, s.settings.hideEmails],
  );
  const ids = dt.map((p) => p.id),
    Ut = ids.filter((id) => b.has(id)).length,
    et = ids.length > 0 && Ut === ids.length;
  return f.jsxs("section", {
    className: "panel accounts-panel",
    children: [
      Zy.createPortal(f.jsx(PopupPresence, {
        children: pendingRemoval && f.jsx(RemovalDialog, {
          copy: o, count: pendingRemoval.length,
          cancel: () => setPendingRemoval(null),
          confirm: () => { setPendingRemoval(null); R(pendingRemoval); },
        }),
      }), document.body),
      f.jsxs("header", {
        className: "page-header",
        children: [
          f.jsxs("div", {
            className: "page-header-title",
            children: [
              f.jsxs("div", {
                className: "page-title-row",
                children: [
                  f.jsx("h2", {children:o.accounts.title}),
                ],
              }),
            ],
          }),
        ],
      }),
      f.jsxs("div", {
        className: "toolbar",
        children: [
          f.jsxs("div", {
            className: "toolbar-left-actions",
            lang: s.settings.language,
            children: [
              f.jsxs("button", {
                "aria-label": o.messages.syncFromApp,
                title: o.messages.syncFromApp,
                onClick: () => {
                  $();
                },
                children: [shiftfoldIcon("repeat", 16), " ", o.actions.sync],
              }),
              f.jsxs("button", {
                "aria-label": o.messages.exportProfiles,
                title: o.messages.exportProfiles,
                onClick: () => {
                  tt();
                },
                children: [shiftfoldIcon("export-2", 16), " ", o.actions.export],
              }),
              f.jsxs("button", {
                "aria-label": o.messages.importProfiles,
                title: o.messages.importProfiles,
                onClick: () => {
                  at();
                },
                children: [shiftfoldIcon("import-1", 16), " ", o.actions.import],
              }),
              f.jsxs("button", {
                "aria-label": o.accounts.refreshAllQuotas,
                title: o.accounts.refreshAllQuotas,
                onClick: () => {
                  H();
                },
                disabled: U,
                children: [
                  shiftfoldIcon("refresh-2", 16, U ? "spin-icon" : ""),
                  " ",
                  o.actions.refresh,
                ],
              }),
            ],
          }),
          f.jsxs("div", {
            className: "account-controls",
            children: [
              f.jsxs("div", {
                className: "toolbar-filters",
                children: [
                  f.jsxs("label", {
                    className: "search",
                    children: [
                      shiftfoldIcon("search-normal-1", 16),
                      f.jsx("input", {
                        type: "search",
                        placeholder: "Search accounts",
                        "aria-label": "Search accounts",
                        value: Nt,
                        onChange: (e) => {
                          qt(e.target.value);
                          ct([]);
                        },
                        onKeyDown: (e) => {
                          if (e.key === "Escape") qt("");
                        },
                      }),
                    ],
                  }),
                  k.length > 1 &&
                    f.jsx("div", {
                      className: "plan-dropdown-container",
                      children: f.jsxs("select", {
                        value: O,
                        onChange: (F) => {
                          J(F.target.value);
                          ct([]);
                        },
                        className: "sort-select plan-select",
                        "aria-label": "Filter accounts by plan",
                        children: [
                          f.jsx("option", {
                            value: "all",
                            children: "All plans",
                          }),
                          k.map((F) =>
                            f.jsxs(
                              "option",
                              { value: F.toLowerCase(), children: F },
                              F,
                            ),
                          ),
                        ],
                      }),
                    }),
                  f.jsx("div", {
                    className: "sort-dropdown-container",
                    children: f.jsxs("select", {
                      value: Mt,
                      onChange: (F) => {
                        St(F.target.value);
                      },
                      className: "sort-select",
                      "aria-label": "Sort accounts",
                      children: [
                        f.jsx("option", {
                          value: "current",
                          children: "Active first",
                        }),
                        f.jsx("option", {
                          value: "remaining",
                          children: "Most remaining",
                        }),
                        f.jsx("option", { value: "name", children: "Name" }),
                        f.jsx("option", {
                          value: "readyFirst",
                          children: "Ready first",
                        }),
                        f.jsx("option", {
                          value: "lastUsed",
                          children: "Last used",
                        }),
                      ],
                    }),
                  }),
                ],
              }),
              f.jsxs("div", {
                className: "toolbar-right-actions",
                children: [
                  f.jsxs("button", {
                    "aria-label": s.settings.hideEmails
                      ? o.settings.showEmails
                      : o.settings.hideEmails,
                    title: s.settings.hideEmails
                      ? o.settings.showEmails
                      : o.settings.hideEmails,
                    "aria-pressed": s.settings.hideEmails === !0,
                    onClick: () => {
                      qt("");
                      ct([]);
                      C({ hideEmails: !s.settings.hideEmails });
                    },
                    children: [
                      s.settings.hideEmails
                        ? shiftfoldIcon("eye-slash", 16)
                        : shiftfoldIcon("eye", 16),
                    ],
                  }),
                  Ut > 0 &&
                    f.jsxs("button", {
                      className: "bulk-delete-button danger-action",
                      "aria-label": o.messages.deleteSelected,
                      onClick: bt,
                      children: [
                        shiftfoldIcon("trash", 16),
                        " ",
                        o.actions.delete,
                        " (",
                        Ut,
                        ")",
                      ],
                    }),
                  ids.length > 0 &&
                    f.jsx("button", {
                      className: "select-all-btn",
                      "aria-label": et
                        ? o.actions.clearSelection
                        : o.actions.selectAll,
                      onClick: () => ct(et ? [] : ids),
                      children: [
                        shiftfoldIcon(et ? "close-circle" : "tick-circle", 16),
                        et ? o.actions.clear : o.actions.selectAll,
                      ],
                    }),
                ],
              }),
            ],
          }),
        ],
      }),
      dt.length === 0
        ? f.jsxs("div", {
            className: "empty-state",
            children: [
              f.jsxs("svg", {
                className: "empty-state-icon",
                xmlns: "http://www.w3.org/2000/svg",
                width: "48",
                height: "48",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.5",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "aria-hidden": "true",
                children: [
                  f.jsx("path", { d: "m8 3 4 8 5-5 5 15H2L8 3z" }),
                  f.jsx("path", {
                    d: "M4.14 15.08c2.62-1.57 5.24-1.57 7.86 0 2.62 1.57 5.24 1.57 7.86 0",
                  }),
                ],
              }),
              f.jsx("p", {
                className: "empty-state-title",
                children:
                  Nt || M !== "all" || O !== "all"
                    ? "No matching accounts"
                    : o.accounts.empty,
              }),
              f.jsx("p", {
                className: "empty-state-description",
                children:
                  Nt || M !== "all" || O !== "all"
                    ? "Try a different name or plan."
                    : o.accounts.emptyHint,
              }),
              f.jsxs("button", {
                className: "empty-state-cta",
                onClick: () => {
                  Nt || M !== "all" || O !== "all"
                    ? (qt(""), rt("all"), J("all"))
                    : j();
                },
                children: [
                  shiftfoldIcon("add", 16),
                  " ",
                  Nt || M !== "all" || O !== "all"
                    ? "Clear filters"
                    : o.actions.addAccount,
                ],
              }),
            ],
          })
        : f.jsx("div", {
            className: "account-grid",
            children: dt.map((F) =>
              f.jsx(
                Ky,
                {
                  profile: F,
                  labels, pane, minute,
                  avatar: assigned.get(F.id),
                  avatarCopy: iconCopy(s.settings.language),
                  setAvatar: icon => setChosen(prev => new Map(prev).set(F.id,icon)),
                  selected: z?.id === F.id,
                  bulkSelected: b.has(F.id),
                  copy: o,
                  isCompact: !1,
                  menuOpen: ot === F.id,
                  onMenuOpenChange: (At) => le(At ? F.id : null),
                  onToggleSelected: () => w(F.id),
                  onSelect: () => V(F.id),
                  onSwitch: () => {
                    if (F.usage?.message === "Token expired") j(); else st(F);
                  },
                  onRefresh: () => {
                    Qt(F);
                  },
                  onRename: (At) => {
                    Bt(F, At);
                  },
                  onDelete: () => {
                    te(F);
                  },
                  onBackup: () => {
                    Kt(F);
                  },
                  onOpenFolder: () => ee(F),
                },
                F.id,
              ),
            ),
          }),
    ],
  });
}
function ky({
  state: s,
  copy: o,
  pseudoLocaleEnabled: z,
  onSave: d,
  onOpenLogDirectory: C,
}) {
  const [j, $] = Z.useState(window.shiftfoldView.section||"general"),
    [tt, at] = Z.useState(!1),
    [H, U] = Z.useState({
      executablePath: s.settings.executablePath ?? s.defaultExecutablePath,
      language: s.settings.language,
      lowQuotaThresholdPercent: s.settings.lowQuotaThresholdPercent,
      syncIntervalMinutes: s.settings.syncIntervalMinutes,
      proxyUrl: s.settings.proxyUrl ?? "",
    });
  Z.useEffect(() => {
    U({
      executablePath: s.settings.executablePath ?? s.defaultExecutablePath,
      language: s.settings.language,
      lowQuotaThresholdPercent: s.settings.lowQuotaThresholdPercent,
      syncIntervalMinutes: s.settings.syncIntervalMinutes,
      proxyUrl: s.settings.proxyUrl ?? "",
    });
  }, [s.settings]);
  const tabsRef = Z.useRef(null);
  Z.useLayoutEffect(() => {
    const tabs = tabsRef.current;
    const place = button => {
      tabs.style.setProperty("--tab-x", button.offsetLeft + "px");
      tabs.style.setProperty("--tab-width", button.offsetWidth + "px");
    };
    const restore = () => place(tabs.querySelector(".active"));
    const preview = event => {
      const button = event.target.closest("button");
      if (button && event.pointerType === "mouse") place(button);
    };
    restore();
    const observer = new ResizeObserver(restore);
    for (const button of tabs.children) observer.observe(button);
    tabs.addEventListener("pointerover", preview);
    tabs.addEventListener("pointerleave", restore);
    return () => {
      observer.disconnect();
      tabs.removeEventListener("pointerover", preview);
      tabs.removeEventListener("pointerleave", restore);
    };
  }, [j]);
  window.shiftfoldView.section=j;const b = Z.useRef(null),
    w = Z.useRef({}),
    ct = Z.useCallback(
      (R) => {
        ((w.current = { ...w.current, ...R }),
          b.current && clearTimeout(b.current),
          (b.current = setTimeout(() => {
            const V = w.current;
            ((w.current = {}), d(V));
          }, 600)));
      },
      [d],
    );
  return (
    Z.useEffect(
      () => () => {
        b.current && clearTimeout(b.current);
      },
      [],
    ),
    f.jsxs("section", {
      className: "panel settings-panel-wrap",
      children: [
        f.jsx("header", {
          className: "page-header",
          children: f.jsxs("div", {
            children: [
              f.jsx("h2", { children: o.settings.title }),
              f.jsx("p", { children: o.settings.description }),
            ],
          }),
        }),
        f.jsxs("nav", {
          ref: tabsRef,
          className: "settings-tabs",
          "aria-label": "Settings sections",
          children: [
            f.jsx("button", {
              className: j === "general" ? "active" : "",
              onClick: () => $("general"),
              "aria-pressed": j === "general",
              children: [shiftfoldIcon("setting-2", 16), o.settings.general],
            }),
            f.jsx("button", {
              className: j === "auto-switch" ? "active" : "",
              onClick: () => $("auto-switch"),
              "aria-pressed": j === "auto-switch",
              children: [shiftfoldIcon("repeat", 16), o.settings.autoSwitch],
            }),
            f.jsx("button", {
              className: j === "proxy" ? "active" : "",
              onClick: () => $("proxy"),
              "aria-pressed": j === "proxy",
              children: [shiftfoldIcon("arrow-2", 16), o.settings.proxy],
            }),
          ],
        }),
        j === "general" &&
          f.jsxs("div", {
            className: "settings-grid general-settings",
            children: [
              f.jsxs("section", {
                className: "settings-panel",
                children: [
                  f.jsxs("h3", { children: [shiftfoldIcon("sun-1", 18), o.settings.appearance] }),
                  f.jsxs("label", {
                    className: "toggle wide",
                    children: [
                      f.jsx("input", {
                        type: "checkbox",
                        checked:
                          s.settings.theme === "dark" ||
                          (s.settings.theme === "system" && Mh()),
                        onChange: (R) => {
                          d({ theme: R.target.checked ? "dark" : "light" });
                        },
                      }),
                      f.jsxs("span", {
                        children: [
                          s.settings.theme === "dark"
                            ? shiftfoldIcon("moon", 16)
                            : shiftfoldIcon("sun-1", 16),
                          " ",
                          o.settings.darkMode,
                        ],
                      }),
                    ],
                  }),
                  f.jsx("button", {
                    className: "follow-system-link",
                    "aria-pressed": s.settings.theme === "system",
                    onClick: () => {
                      d({ theme: "system" });
                    },
                    children: o.settings.followSystem,
                  }),
                  f.jsxs("label", {
                    className: "path-field",
                    children: [
                      f.jsx("span", { children: o.settings.language }),
                      f.jsxs("select", {
                        value: H.language,
                        onChange: (R) => {
                          const V = R.target.value;
                          (U((st) => ({ ...st, language: V })),
                            d({ language: V }));
                        },
                        children: [
                          f.jsx("option", { value: "en", children: "English" }),
                          f.jsx("option", { value: "zh", children: "Chinese" }),
                          f.jsx("option", {
                            value: "ja",
                            children: "Japanese",
                          }),
                          f.jsx("option", { value: "ko", children: "Korean" }),
                          (z || H.language === "pseudo") &&
                            f.jsx("option", {
                              value: "pseudo",
                              children: "Pseudo-locale",
                            }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              f.jsxs("section", {
                className: "settings-panel",
                children: [
                  f.jsxs("h3", { children: [shiftfoldIcon("profile-2user", 18), o.settings.accountSettings] }),
                  f.jsxs("label", {
                    className: "toggle wide",
                    children: [
                      f.jsx("input", {
                        type: "checkbox",
                        checked: s.settings.autoRefreshQuota,
                        onChange: (R) => {
                          d({ autoRefreshQuota: R.target.checked });
                        },
                      }),
                      f.jsx("span", { children: o.settings.autoRefreshQuota }),
                    ],
                  }),
                  f.jsxs("label", {
                    className: "toggle wide",
                    children: [
                      f.jsx("input", {
                        type: "checkbox",
                        checked: !!s.settings.serviceRunning,
                        onChange: event => d({ serviceRunning: event.target.checked }),
                      }),
                      f.jsx("span", { children: o.settings.backgroundRefresh }),
                    ],
                  }),
                  f.jsxs("label", {
                    className: "toggle wide",
                    children: [
                      f.jsx("input", {
                        type: "checkbox",
                        checked: s.settings.autoSyncCurrentAccount,
                        onChange: (R) => {
                          d({ autoSyncCurrentAccount: R.target.checked });
                        },
                      }),
                      f.jsx("span", {
                        children: o.settings.autoSyncCurrentAccount,
                      }),
                    ],
                  }),
                  f.jsxs("div", {
                    className: "path-field threshold-field",
                    children: [
                      f.jsx("span", { children: o.settings.syncInterval }),
                      f.jsxs("div", {
                        className: "number-stepper",
                        children: [
                          f.jsx("button", {
                            type: "button",
                            "aria-label": "Decrease sync interval",
                            onClick: () => {
                              const R = Rf(H.syncIntervalMinutes - 1, 1, 30);
                              (U((V) => ({ ...V, syncIntervalMinutes: R })),
                                ct({ syncIntervalMinutes: R }));
                            },
                            children: shiftfoldIcon("minus", 16),
                          }),
                          f.jsx("input", {
                            type: "text",
                            inputMode: "numeric",
                            "aria-label": "Sync interval in minutes",
                            value: H.syncIntervalMinutes,
                            onChange: (R) =>
                              U((V) => ({
                                ...V,
                                syncIntervalMinutes: Rf(
                                  Number(R.target.value),
                                  1,
                                  30,
                                ),
                              })),
                            onBlur: () => {
                              d({ syncIntervalMinutes: H.syncIntervalMinutes });
                            },
                          }),
                          f.jsx("small", {
                            className: "number-stepper-unit",
                            children: "min",
                          }),
                          f.jsx("button", {
                            type: "button",
                            "aria-label": "Increase sync interval",
                            onClick: () => {
                              const R = Rf(H.syncIntervalMinutes + 1, 1, 30);
                              (U((V) => ({ ...V, syncIntervalMinutes: R })),
                                ct({ syncIntervalMinutes: R }));
                            },
                            children: shiftfoldIcon("add", 16),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              f.jsxs("section", {
                className: "settings-panel",
                children: [
                  f.jsxs("h3", { children: [shiftfoldIcon("folder-open", 18), o.settings.codex] }),
                  f.jsxs("label", {
                    className: "path-field",
                    children: [
                      f.jsx("span", { children: o.settings.executable }),
                      f.jsx("input", {
                        value: H.executablePath,
                        onChange: (R) =>
                          U((V) => ({ ...V, executablePath: R.target.value })),
                        onBlur: () => {
                          d({ executablePath: H.executablePath });
                        },
                      }),
                      f.jsx("div", {
                        className: "path-field-actions",
                        children: f.jsx("button", {
                          type: "button",
                          className: "browse-button",
                          onClick: async () => {
                            const R = await mu()?.browseExecutable();
                            R &&
                              (U((V) => ({ ...V, executablePath: R })),
                              d({ executablePath: R }));
                          },
                          children: o.actions.browse,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
              f.jsxs("section", {
                className: "settings-panel",
                children: [
                  f.jsxs("h3", { children: [shiftfoldIcon("login", 18), o.settings.startup] }),
                  f.jsxs("label", {
                    className: "toggle wide",
                    children: [
                      f.jsx("input", {
                        type: "checkbox",
                        checked: s.settings.startWithSystem,
                        onChange: (R) => {
                          d({ startWithSystem: R.target.checked });
                        },
                      }),
                      f.jsx("span", { children: o.settings.startWithSystem }),
                    ],
                  }),
                ],
              }),
              f.jsxs("section", {
                className: "settings-panel",
                children: [
                  f.jsxs("h3", { children: [shiftfoldIcon("warning-2", 18), o.settings.notifications] }),
                  f.jsxs("label", {
                    className: "toggle wide",
                    children: [
                      f.jsx("input", {
                        type: "checkbox",
                        checked: s.settings.lowQuotaAlerts,
                        onChange: (R) => {
                          d({ lowQuotaAlerts: R.target.checked });
                        },
                      }),
                      f.jsx("span", { children: o.settings.lowQuotaAlerts }),
                    ],
                  }),
                  f.jsxs("label", {
                    className: "toggle wide",
                    children: [
                      f.jsx("input", {
                        type: "checkbox",
                        checked: s.settings.notifyWhenAvailable,
                        onChange: (R) => {
                          d({ notifyWhenAvailable: R.target.checked });
                        },
                      }),
                      f.jsx("span", {
                        children: o.settings.notifyWhenAvailable,
                      }),
                    ],
                  }),
                  f.jsxs("div", {
                    className: "path-field threshold-field",
                    children: [
                      f.jsx("span", { children: o.settings.alertThreshold }),
                      f.jsxs("div", {
                        className: "number-stepper",
                        children: [
                          f.jsx("button", {
                            type: "button",
                            "aria-label": "Decrease alert threshold",
                            onClick: () => {
                              const R = Zi(H.lowQuotaThresholdPercent - 1);
                              (U((V) => ({
                                ...V,
                                lowQuotaThresholdPercent: R,
                              })),
                                ct({ lowQuotaThresholdPercent: R }));
                            },
                            children: shiftfoldIcon("minus", 16),
                          }),
                          f.jsx("input", {
                            type: "text",
                            inputMode: "numeric",
                            "aria-label": "Alert threshold in percent",
                            value: H.lowQuotaThresholdPercent,
                            onChange: (R) =>
                              U((V) => ({
                                ...V,
                                lowQuotaThresholdPercent: Zi(
                                  Number(R.target.value),
                                ),
                              })),
                            onBlur: () => {
                              d({
                                lowQuotaThresholdPercent:
                                  H.lowQuotaThresholdPercent,
                              });
                            },
                          }),
                          f.jsx("small", {
                            className: "number-stepper-unit",
                            children: "%",
                          }),
                          f.jsx("button", {
                            type: "button",
                            "aria-label": "Increase alert threshold",
                            onClick: () => {
                              const R = Zi(H.lowQuotaThresholdPercent + 1);
                              (U((V) => ({
                                ...V,
                                lowQuotaThresholdPercent: R,
                              })),
                                ct({ lowQuotaThresholdPercent: R }));
                            },
                            children: shiftfoldIcon("add", 16),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              f.jsxs("section", {
                className: "settings-panel",
                children: [
                  f.jsxs("h3", { children: [shiftfoldIcon("eye-slash", 18), o.settings.privacy] }),
                  f.jsxs("label", {
                    className: "toggle wide",
                    children: [
                      f.jsx("input", {
                        type: "checkbox",
                        checked: s.settings.hideEmails === !0,
                        onChange: (R) => {
                          d({ hideEmails: R.target.checked });
                        },
                      }),
                      f.jsx("span", { children: o.settings.hideEmails }),
                    ],
                  }),
                  f.jsx("p", { children: o.settings.hideEmailsHint }),
                ],
              }),
              f.jsxs("section", {
                className: "settings-panel",
                children: [
                  f.jsxs("h3", { children: [shiftfoldIcon("tick-circle", 18), o.settings.security] }),
                  s.appInfo.storageEncrypted
                    ? f.jsxs("p", {
                        className: "security-status encrypted",
                        children: [
                          f.jsx("span", {
                            className: "security-dot",
                            "aria-hidden": "true",
                          }),
                          o.settings.securityEncrypted,
                        ],
                      })
                    : f.jsxs("p", {
                        className: "security-status plaintext",
                        children: [
                          f.jsx("span", {
                            className: "security-dot",
                            "aria-hidden": "true",
                          }),
                          o.settings.securityPlaintext,
                        ],
                      }),
                ],
              }),
              f.jsxs("section", {
                className: "settings-panel settings-about-panel",
                children: [
                  f.jsxs("h3", { children: [shiftfoldIcon("info-circle", 18), o.settings.about] }),
                  f.jsxs("p", {
                    children: [o.settings.version, ": ", s.appInfo.version],
                  }),
                  f.jsxs("p", {
                    children: [o.settings.platform, ": ", s.appInfo.platform],
                  }),
                  f.jsxs("p", {
                    children: [o.settings.license, ": ", s.appInfo.license],
                  }),
                  f.jsxs("div", {
                    style: { display: "flex", gap: "8px", marginTop: "12px" },
                    children: [
                      f.jsx("button", {
                        onClick: () => {
                          C();
                        },
                        children: o.settings.openLogDirectory,
                      }),
                      f.jsx("button", {
                        disabled: tt,
                        onClick: async () => {
                          const R = mu();
                          if (R) {
                            at(!0);
                            try {
                              await R.checkForUpdates();
                            } finally {
                              at(!1);
                            }
                          }
                        },
                        children: tt ? "Checking..." : "Check for Updates",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        j === "auto-switch" &&
          f.jsxs("div", {
            className: "settings-grid",
            children: [
              f.jsxs("div", {
                className: "settings-description-card",
                children: o.settings.switchHelp,
              }),
              f.jsxs("section", {
                className: "settings-panel",
                children: [
                  f.jsxs("h3", { children: [shiftfoldIcon("repeat", 18), o.settings.autoSwitch] }),
                  f.jsxs("label", {
                    className: "toggle wide",
                    children: [
                      f.jsx("input", {
                        type: "checkbox",
                        checked: s.settings.autoSwitchEnabled,
                        onChange: (R) => {
                          d({ autoSwitchEnabled: R.target.checked });
                        },
                      }),
                      f.jsx("span", { children: o.settings.enableAutoSwitch }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        j === "proxy" &&
          f.jsxs("div", {
            className: "settings-grid",
            children: [
              f.jsx("div", {
                className: "settings-description-card",
                children:
                  "Upstream Proxy routes Shiftfold network requests through your proxy server. Use this when your network requires a proxy for outbound access, or when you want traffic to follow an existing proxy policy.",
              }),
              f.jsxs("section", {
                className: "settings-panel",
                children: [
                  f.jsxs("h3", { children: [shiftfoldIcon("arrow-2", 18), o.settings.proxy] }),
                  f.jsxs("label", {
                    className: "toggle wide",
                    children: [
                      f.jsx("input", {
                        type: "checkbox",
                        checked: s.settings.proxyEnabled,
                        onChange: (R) => {
                          d({ proxyEnabled: R.target.checked });
                        },
                      }),
                      f.jsx("span", { children: o.settings.enableProxy }),
                    ],
                  }),
                  f.jsxs("label", {
                    className: "path-field",
                    children: [
                      f.jsx("span", { children: o.settings.proxyUrl }),
                      f.jsx("input", {
                        value: H.proxyUrl,
                        onChange: (R) =>
                          U((V) => ({ ...V, proxyUrl: R.target.value })),
                        onBlur: () => {
                          d({ proxyUrl: H.proxyUrl });
                        },
                        placeholder: "http://127.0.0.1:7890",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
      ],
    })
  );
}
// Keep only the last rendered popup for the short, non-interactive exit.
function PopupPresence({ children }) {
  const previous = Z.useRef(null);
  const [, finish] = Z.useReducer(n => n + 1, 0);
  const leaving = !children && previous.current;
  Z.useLayoutEffect(() => {
    if (children) {
      previous.current = children;
      return;
    }
    if (!previous.current) return;
    const clear = () => { previous.current = null; finish(); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return clear();
    const timer = setTimeout(clear, 125);
    return () => clearTimeout(timer);
  }, [children]);
  if (!children && !leaving) return null;
  return f.jsx("div", {
    className: leaving ? "popup-host popup-exit" : "popup-host",
    inert: !!leaving,
    children: children || previous.current,
  });
}

function RemovalDialog({ copy, count, cancel, confirm }) {
  const ref = Z.useRef(null);
  Z.useLayoutEffect(() => {
    const el = ref.current;
    el.showModal();
    return () => el.close();
  }, []);
  return f.jsxs("dialog", {
    ref, className:"modal-card removal-dialog",
    "aria-labelledby":"removal-title",
    onCancel: event => { event.preventDefault(); cancel(); },
    children:[
      f.jsx("h3", { id:"removal-title", children:copy.messages.deleteSelected }),
      f.jsx("p", { children:count === 1 ? copy.accounts.deleteOneConfirm :
        jl(copy.accounts.deleteManyConfirm, {count}) }),
      f.jsxs("div", {className:"modal-actions", children:[
        f.jsx("button", {className:"danger", onClick:cancel, children:copy.actions.cancel}),
        f.jsx("button", {className:"remove-confirm", onClick:confirm, children:copy.actions.delete}),
      ]}),
    ],
  });
}

function Fy({ message: s, onClose: o, closeLabel: z = "Close message" }) {
  const { privateText: d } = hu(),
    C = {
      success: shiftfoldIcon("tick-circle", 16, "toast-icon success-icon" ),
      error: shiftfoldIcon("warning-2", 16, "toast-icon error-icon" ),
      warning: shiftfoldIcon("danger", 16, "toast-icon warning-icon" ),
      info: shiftfoldIcon("info-circle", 16, "toast-icon info-icon" ),
    };
  return f.jsxs("div", {
    className: `toast-message toast-floating ${s.kind}`,
    role: "status",
    children: [
      f.jsxs("div", {
        className: "toast-content",
        children: [C[s.kind] || C.info, f.jsx("span", { children: d(s.text) })],
      }),
      f.jsx("button", {
        className: "toast-close",
        onClick: o,
        "aria-label": z,
        children: shiftfoldIcon("close-circle", 16),
      }),
    ],
  });
}
function $y({ preview: s, copy: o, onConfirm: z, onCancel: d }) {
  const { privateText: C } = hu(),
    j = s.profiles.length,
    $ = j === 1 ? o.importPreview.title : o.importPreview.titlePlural,
    tt = j === 1 ? o.importPreview.confirm : o.importPreview.confirmPlural;
  return f.jsx("div", {
    className: "modal-overlay",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": o.importPreview.dialogLabel,
    children: f.jsxs("div", {
      className: "modal-card import-preview-modal",
      children: [
        f.jsx("h3", { children: jl($, { count: j }) }),
        f.jsx("p", {
          className: "import-preview-subtitle",
          children: o.importPreview.subtitle,
        }),
        f.jsx("ul", {
          className: "import-preview-list",
          children: s.profiles.map((at, H) =>
            f.jsxs(
              "li",
              {
                className: "import-preview-entry",
                children: [
                  f.jsx("span", {
                    className: "import-preview-name",
                    children: C(at.name),
                  }),
                  at.email &&
                    f.jsx("span", {
                      className: "import-preview-email",
                      children: C(at.email),
                    }),
                ],
              },
              H,
            ),
          ),
        }),
        f.jsxs("div", {
          className: "modal-actions",
          children: [
            f.jsx("button", { onClick: z, children: jl(tt, { count: j }) }),
            f.jsx("button", {
              onClick: d,
              className: "danger",
              children: o.actions.cancel,
            }),
          ],
        }),
      ],
    }),
  });
}
function Py({
  loginModal: s,
  copy: o,
  onAddAnother: z,
  onDone: d,
  onOpenLoginPage: C,
  onSave: j,
  onCancel: $,
  onChangeProfileName: tt,
}) {
  const { hideEmails: at, privateText: H } = hu();
  return f.jsx("div", {
    className: "modal-overlay",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": o.login.dialogLabel,
    children: f.jsxs("div", {
      className: "modal-card account-login",
      children: [
        f.jsxs("div", {
          className: "modal-steps",
          "aria-hidden": "true",
          children: [
            f.jsx("span", { className: "modal-step-dot active" }),
            f.jsx("span", {
              className: `modal-step-dot ${s.capture || s.status === "saved" ? "active" : ""}`,
            }),
          ],
        }),
        s.status === "saved"
          ? f.jsxs(f.Fragment, {
              children: [
                f.jsx("div", {
                  className: "login-saved-icon",
                  "aria-hidden": "true",
                  children: shiftfoldIcon("tick-circle", 28),
                }),
                f.jsx("h3", { children: o.login.accountAdded }),
                f.jsx("p", {
                  className: "login-saved-name",
                  children: H(s.message ?? ""),
                }),
                f.jsx("p", {
                  className: "modal-status ready",
                  children: o.login.addAnotherHint,
                }),
                f.jsxs("div", {
                  className: "modal-actions login-saved-actions",
                  children: [
                    f.jsx("button", {
                      onClick: z,
                      children: o.actions.addAnother,
                    }),
                    f.jsx("button", { onClick: d, children: o.login.done }),
                  ],
                }),
              ],
            })
          : f.jsxs(f.Fragment, {
              children: [
                f.jsx("h3", { children: o.login.title }),
                s.capture &&
                  f.jsxs(f.Fragment, {
                    children: [
                      f.jsx("p", {
                        className: "modal-authenticated-email",
                        children: jl(o.login.authenticatedAs, {
                          email: H(
                            s.capture.accountEmail ?? o.login.yourAccount,
                          ),
                        }),
                      }),
                      f.jsxs("label", {
                        className: "modal-field",
                        children: [
                          f.jsx("span", { children: o.login.profileName }),
                          f.jsx("input", {
                            type:
                              at && s.profileName?.includes("@")
                                ? "password"
                                : "text",
                            autoComplete: "off",
                            value: s.profileName ?? "",
                            onChange: (U) => tt(U.target.value),
                            autoFocus: !0,
                          }),
                          f.jsx("small", {
                            className: "modal-field-helper",
                            children: o.login.profileNameHelper,
                          }),
                        ],
                      }),
                    ],
                  }),
                !s.capture &&
                  f.jsxs(f.Fragment, {
                    children: [
                      f.jsx("p", { children: o.login.description }),
                      !(s.status === "ready" && s.authorizationUrl) &&
                        f.jsx("p", {
                          className: `modal-status ${s.status}`, role:"status",
                          children: H(s.message ?? ""),
                        }),
                      s.authorizationUrl &&
                        f.jsx("p", {
                          className: "modal-url",
                          children: o.login.readyOpenLogin,
                        }),
                    ],
                  }),
                f.jsxs("div", {
                  className: "modal-actions",
                  children: [
                    s.capture
                      ? f.jsx("button", { onClick: j, children: o.login.save })
                      : f.jsx("button", {
                          onClick: C,
                          disabled: s.status === "waiting",
                          className: "open-browser",
                          children: o.login.open,
                        }),
                    f.jsx("button", {
                      onClick: $,
                      className: "danger",
                      children: o.actions.cancel,
                    }),
                  ],
                }),
              ],
            }),
      ],
    }),
  });
}
function Iy({ config: s, copy: o }) {
  const { hideEmails: z, privateText: d } = hu(),
    [C, j] = Z.useState("");
  if (
    (Z.useEffect(() => {
      s?.open && j(s.defaultValue ?? "");
    }, [s?.open, s?.defaultValue]),
    !s || !s.open)
  )
    return null;
  function $(tt) {
    (tt.preventDefault(), s && s.onSubmit(C));
  }
  return f.jsx("div", {
    className: "modal-overlay",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": d(s.title),
    children: f.jsxs("div", {
      className: "modal-card " + (s.title === o.prompts.exportTitle ? "export-dialog" :
        s.title === o.prompts.nameImportedTitle ? "sync-dialog" : "unlock-dialog"),
      children: [
        f.jsx("h3", { children: d(s.title) }),
        s.description && f.jsx("p", { children: d(s.description ?? "") }),
        f.jsxs("form", {
          onSubmit: $,
          style: {
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            margin: 0,
          },
          children: [
            f.jsxs("label", {
              className: "modal-field",
              children: [
                s.inputLabel && f.jsx("span", { children: s.inputLabel }),
                f.jsx("input", {
                  type:
                    s.inputType === "password" || (z && C.includes("@"))
                      ? "password"
                      : "text",
                  value: C,
                  onChange: (tt) => j(tt.target.value),
                  placeholder: d(s.placeholder ?? ""),
                  autoFocus: !0,
                }),
                s.helperText &&
                  f.jsx("small", {
                    className: "modal-field-helper",
                    children: d(s.helperText ?? ""),
                  }),
              ],
            }),
            f.jsxs("div", {
              className: "modal-actions",
              children: [
                f.jsx("button", {
                  type: "submit",
                  children: s.confirmText ?? o.actions.confirm,
                }),
                f.jsx("button", {
                  type: "button",
                  onClick: s.onCancel,
                  className: "danger",
                  children: s.cancelText ?? o.actions.cancel,
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function switchDashboardPage(next, current, setPage) {
  if (next === current) return;
  const panel = document.querySelector(".main-panel");
  const swap = () => {
    ge.flushSync(() => setPage(next));
    panel.scrollTop = 0;
  };
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    swap();
    return;
  }
  document.startViewTransition(swap);
}
function Wy() {
  const [s, o] = Z.useState(),
    [z, d] = Z.useState(),
    [C, j] = Z.useState(window.shiftfoldView.tab||"accounts"),
    [$, tt] = Z.useState(),
    [at, H] = Z.useState(),
    [U, b] = Z.useState(),
    [w, ct] = Z.useState({ open: !1, status: "idle" }),
    [R, V] = Z.useState(null),
    [st, Qt] = Z.useState(() => new Set()),
    [Bt, te] = Z.useState(!1),
    [Kt, ee] = Z.useState(null),
    [Ut, et] = Z.useState(window.shiftfoldView.switches||0),
    [ot, le] = Z.useState(() => bh()),
    Nt = Z.useRef(void 0),
    qt = Z.useRef(!1),
    Mt = Z.useMemo(() => {
      if (!(!s || !z)) return s.profiles.find((N) => N.id === z.profileId);
    }, [z, s]),
    St = Z.useMemo(() => Fg(s), [s]),
    M = Z.useMemo(() => Xi(s?.settings.language), [s?.settings.language]);
  Z.useEffect(() => {
    document.title = C === "settings" ? "Settings" : "Accounts";
    window.profileSwitcher?.setPage?.(C === "settings");
  }, [C]);
  Object.assign(window.shiftfoldView,{tab:C,switches:Ut});
  (Z.useEffect(() => {
    const N = mu();
    if (!N) {
      b(Xi().startup.bridgeMissing);
      return;
    }
    (async () => {
      const I = Xi();
      try {
        if (await N.needsPassphrase()) {
          V({
            open: !0,
            title: I.prompts.passphraseTitle,
            description: I.prompts.passphraseDescription,
            inputLabel: I.prompts.passphraseLabel,
            placeholder: I.prompts.passphrasePlaceholder,
            inputType: "password",
            confirmText: I.actions.unlock,
            onSubmit: async (wt) => {
              (V(null), wt && (await N.unlock({ passphrase: wt })), await rt());
            },
            onCancel: () => {
              (V(null), rt());
            },
          });
          return;
        }
      } catch {}
      await rt();
    })();
    const _ = N.focusProfile((I) => {
        (rt(!1, !1).then(() => d(I)),
          H({ kind: "info", text: Xi().messages.focusedFromNotification }));
      }),
      q = N.stateChanged(() => {
        rt(!1, !1);
      });
    return () => {
      (_(), q());
    };
  }, []),
    Z.useEffect(() => {
      if (!s) return;
      const N = $g(s.settings.theme);
      ((document.documentElement.dataset.theme = N),
        window.profileSwitcher?.setTheme?.(N));
    }, [s?.settings.theme]),
    Z.useEffect(() => {
      if (!globalThis.window) return;
      function N(_) {
        if (!_.ctrlKey || !_.altKey || _.key.toLowerCase() !== "p") return;
        _.preventDefault();
        const q = !bh();
        (window.localStorage.setItem(_h, q ? "1" : "0"),
          le(q),
          se({ language: q ? "pseudo" : "en" }));
      }
      return (
        window.addEventListener("keydown", N),
        () => window.removeEventListener("keydown", N)
      );
    }, []),
    Z.useEffect(() => {
      s &&
        Qt((N) => {
          const _ = new Set(s.profiles.map((I) => I.id)),
            q = new Set([...N].filter((I) => _.has(I)));
          return q.size === N.size ? N : q;
        });
    }, [s?.profiles]),
    Z.useEffect(() => {
      if (!s) return;
      const N = s.settings.activeProfileId,
        _ = Nt.current;
      (_ &&
        N &&
        _ !== N &&
        (qt.current
          ? (qt.current = !1)
          : s.settings.autoSwitchEnabled && et((q) => q + 1)),
        (Nt.current = N));
    }, [s?.settings.activeProfileId, s?.settings.autoSwitchEnabled]),
    Z.useEffect(() => {
      if (!at) return;
      const N = window.setTimeout(
        () => H(void 0),
        at.kind === "error" ? 7e3 : 3500,
      );
      return () => window.clearTimeout(N);
    }, [at]));
  async function rt(N = !0, _ = !0) {
    const q = mu();
    if (!q) {
      b(M.startup.bridgeMissing);
      return;
    }
    _ && tt(M.messages.loadingProfiles);
    try {
      let I = await q.getState();
      (o(I),
        d((fe) => fe ?? Hf(I)));
    } catch (I) {
      H({ kind: "error", text: _l(I) });
    } finally {
      _ && tt(void 0);
    }
  }
  async function O(N, _, q) {
    (tt(N), H(void 0));
    try {
      const I = await _();
      if (I && Number.isFinite(I.count) && I.count === 0) return;
      (await q?.(I)) !== !0 &&
        H({
          kind: "success",
          text: jl(M.messages.actionFinished, { label: N }),
        });
    } catch (I) {
      H({ kind: "error", text: _l(I) });
    } finally {
      tt(void 0);
    }
  }
  async function J() {
    const N = Pt(b);
    if (N) {
      tt(M.messages.preparingLogin);
      try {
        const _ = await N.startLoginCapture();
        ct({
          open: !0,
          captureId: _.captureId,
          authorizationUrl: _.authorizationUrl,
          status: "ready",
          message: M.login.readyOpenLogin,
        });
      } catch (_) {
        H({ kind: "error", text: _l(_) });
      } finally {
        tt(void 0);
      }
    }
  }
  async function k() {
    const N = Pt(b);
    if (!(!N || !w.captureId)) {
      ct((_) => ({ ..._, status: "waiting", message: M.login.waitingSignIn }));
      try {
        await N.openLoginCapture({ captureId: w.captureId });
        const _ = await N.waitLoginCapture({ captureId: w.captureId });
        ct((q) => ({
          ...q,
          status: "ready",
          message: M.login.signInComplete,
          capture: _,
          profileName:
            _.suggestedName ?? _.accountEmail ?? M.messages.defaultProfileName,
        }));
      } catch (_) {
        const q = _l(_);
        if (
          q.toLowerCase().includes("state mismatch") ||
          q.toLowerCase().includes("timed out")
        )
          try {
            const wt = await N.startLoginCapture();
            ct((fe) => ({
              ...fe,
              captureId: wt.captureId,
              authorizationUrl: wt.authorizationUrl,
              status: "ready",
              message: M.login.sessionExpired,
              capture: void 0,
            }));
          } catch (wt) {
            ct((fe) => ({ ...fe, status: "error", message: _l(wt) }));
          }
        else ct((wt) => ({ ...wt, status: "error", message: q }));
      }
    }
  }
  async function bt() {
    const N = Pt(b);
    if (!(!N || !w.capture)) {
      tt(M.messages.savingAccount);
      try {
        const _ =
            w.profileName?.trim() ||
            w.capture.suggestedName ||
            w.capture.accountEmail ||
            M.messages.defaultProfileName,
          q = await N.createProfile({
            captureId: w.capture.captureId,
            name: _,
          });
        (o(q), d(Th(q)), ct({ open: !0, status: "saved", message: _ }));
      } catch (_) {
        ct((q) => ({ ...q, status: "error", message: _l(_) }));
      } finally {
        tt(void 0);
      }
    }
  }
  async function dt() {
    const N = Pt(b);
    if (N) {
      tt(M.messages.preparingLogin);
      try {
        const _ = await N.startLoginCapture();
        ct({
          open: !0,
          captureId: _.captureId,
          authorizationUrl: _.authorizationUrl,
          status: "ready",
          message: M.login.readyOpenLogin,
        });
      } catch (_) {
        ct((q) => ({ ...q, status: "error", message: _l(_) }));
      } finally {
        tt(void 0);
      }
    }
  }
  async function F() {
    const N = Pt(b);
    if (!N) return;
    const _ = w.captureId;
    if ((ct({ open: !1, status: "idle" }), !!_))
      try {
        await N.cancelLoginCapture({ captureId: _ });
      } catch {}
  }
  async function At() {
    const N = Pt(b);
    N &&
      V({
        open: !0,
        title: M.prompts.nameImportedTitle,
        description: M.prompts.nameImportedDescription,
        inputLabel: M.prompts.profileNameLabel,
        defaultValue: M.messages.defaultSyncName,
        placeholder: M.messages.defaultSyncName,
        inputType: "text",
        confirmText: M.actions.sync,
        onSubmit: async (_) => {
          (V(null),
            await O(
              M.messages.syncFromApp,
              () =>
                N.syncCurrentProfile({
                  name: _.trim() || M.messages.defaultSyncName,
                }),
              (q) => (o(q), d(Th(q)), !1),
            ));
        },
        onCancel: () => V(null),
      });
  }
  async function pe(N) {
    const _ = Pt(b);
    if (_) {
      qt.current = !0;
      try {
        await O(
          M.messages.switchProfile,
          () => _.switchProfile({ profileId: N.id }),
          async () => {
            (await rt(!1), d({ profileId: N.id }));
          },
        );
      } finally {
        qt.current = !1;
      }
    }
  }
  async function h(N) {
    const _ = Pt(b);
    _ &&
      (await O(
        M.messages.refreshUsage,
        () => _.refreshUsage({ profileId: N.id }),
        () => {
          rt(!1);
        },
      ));
  }
  async function A() {
    if (!s || Bt) return;
    const N = Pt(b);
    if (N) {
      (te(!0), H(void 0));
      try {
        const _ = await N.refreshAllQuotas();
        o(_);
      } catch (_) {
        H({ kind: "error", text: _l(_) });
      } finally {
        te(!1);
      }
    }
  }
  async function G(N) {
    const _ = Pt(b);
    _ &&
      (await O(
        M.messages.backupProfile,
        () => _.backupProfile({ profileId: N.id }),
        o,
      ));
  }
  async function X(N, _) {
    const q = Pt(b);
    q &&
      (await O(
        M.messages.renameProfile,
        () => q.renameProfile({ profileId: N.id, name: _ }),
        o,
      ));
  }
  async function mt(N) {
    const _ = Pt(b);
    _ &&
      (await O(
        M.messages.deleteProfile,
        () => _.deleteProfile({ profileId: N.id }),
        (q) => {
          (o(q), d(Hf(q)));
        },
      ));
  }
  async function Y(visibleIds) {
    if (!s || st.size === 0) return;
    const N = Pt(b);
    if (!N) return;
    const _ = s.profiles.filter(
      (I) => st.has(I.id) && visibleIds.includes(I.id),
    );
    _.length !== 0 &&
      (await O(
        M.messages.deleteSelected,
        async () => {
          let I = s;
          for (const wt of _) I = await N.deleteProfile({ profileId: wt.id });
          return I;
        },
        (I) => {
          (o(I), Qt(new Set()), d(Hf(I)));
        },
      ));
  }
  function nt(N) {
    Qt((_) => {
      const q = new Set(_);
      return (q.has(N) ? q.delete(N) : q.add(N), q);
    });
  }
  function B(ids) {
    Qt(new Set(ids));
  }
  async function P(N) {
    const _ = Pt(b);
    _ && (await _.openProfileFolder(N));
  }
  async function ae() {
    const N = Pt(b);
    N &&
      V({
        open: !0,
        title: M.prompts.exportTitle,
        description: M.prompts.exportDescription,
        inputLabel: M.prompts.exportPassphraseLabel,
        placeholder: M.prompts.exportPassphrasePlaceholder,
        inputType: "password",
        confirmText: M.actions.export,
        onSubmit: async (_) => {
          if (!_.trim()) {
            H({ kind: "error", text: M.messages.exportPassphraseRequired });
            return;
          }
          (V(null),
            await O(
              M.messages.exportProfiles,
              () => N.exportProfiles({ passphrase: _.trim() }),
              (q) => {
                if (q && Number.isFinite(q.count) && q.count > 0) {
                  const I = q.count,
                    wt =
                      I === 1 ? M.messages.exported : M.messages.exportedPlural;
                  return (
                    H({ kind: "success", text: jl(wt, { count: I }) }),
                    !0
                  );
                }
                return !1;
              },
            ));
        },
        onCancel: () => V(null),
      });
  }
  async function Ca() {
    const N = Pt(b);
    if (N) {
      tt(M.messages.previewImport);
      try {
        const _ = await N.previewImport();
        if (!_) return;
        if (_.encrypted && _.profiles.length === 0) {
          const { path: q } = _;
          V({
            open: !0,
            title: M.prompts.importEncryptedTitle,
            description: M.prompts.importEncryptedDescription,
            inputLabel: M.prompts.importPassphraseLabel,
            placeholder: M.prompts.importPassphrasePlaceholder,
            inputType: "password",
            confirmText: M.actions.import,
            onSubmit: async (I) => {
              (V(null),
                I &&
                  (await O(
                    M.messages.importProfiles,
                    () => N.confirmImport({ path: q, passphrase: I }),
                    async (wt) => {
                      await rt(!1);
                      const fe =
                        wt.count === 1
                          ? M.messages.imported
                          : M.messages.importedPlural;
                      return (
                        H({
                          kind: "success",
                          text: jl(fe, { count: wt.count }),
                        }),
                        A(),
                        !0
                      );
                    },
                  )));
            },
            onCancel: () => V(null),
          });
          return;
        }
        ee(_);
      } catch (_) {
        H({
          kind: "error",
          text: _ instanceof Error ? _.message : M.messages.importFailed,
        });
      } finally {
        tt(void 0);
      }
    }
  }
  async function dl() {
    const N = Pt(b);
    if (!N || !Kt) return;
    const { path: _ } = Kt;
    (ee(null),
      await O(
        M.messages.importProfiles,
        () => N.confirmImport({ path: _ }),
        async (q) => {
          await rt(!1);
          const I =
            q.count === 1 ? M.messages.imported : M.messages.importedPlural;
          (H({ kind: "success", text: jl(I, { count: q.count }) }), A());
        },
      ));
  }
  async function se(N) {
    const _ = Pt(b);
    if (_) {
      (tt(M.messages.saveSettings), H(void 0));
      try {
        const q = await _.updateSettings(N);
        (o(q),
          H({ kind: "success", text: M.messages.settingsSaved }),
          window.setTimeout(() => {
            H((I) => (I?.text === M.messages.settingsSaved ? void 0 : I));
          }, 2e3));
      } catch (q) {
        H({ kind: "error", text: _l(q) });
      } finally {
        tt(void 0);
      }
    }
  }
  async function jt() {
    const N = Pt(b);
    N && (await N.openLogDirectory());
  }
  return U
    ? f.jsx("main", {
        className: "loading",
        children: f.jsxs("div", {
          children: [
            f.jsx("h2", { children: "Startup Error" }),
            f.jsx("p", { children: U }),
            f.jsx("p", { children: M.startup.retry }),
          ],
        }),
      })
    : s
      ? f.jsx(wh.Provider, {
          value: s.settings.hideEmails === !0,
          children: f.jsx("div", {
            className: "app-container",
            children: f.jsxs("main", {
              className: "workspace",
              children: [
                f.jsx(ey, {
                  onCreateProfile: J,
                  stats: St,
                  state: s,
                  copy: M,
                  view: C,
                  setView: next => switchDashboardPage(next, C, j),
                  autoSwitchSessionCount: Ut,
                  onUpdateSettings: se,
                }),
                f.jsxs("section", {
                  className: "main-panel",
                  children: [
                    $ &&
                      f.jsxs("div", {
                        className: "busy",
                        children: [s.settings.hideEmails ? Hh($) : $, "..."],
                      }),
                    s.quotaWarning && f.jsx(QuotaWarning, {
                      state: s, copy: M, onSwitch: pe, busy: !!$,
                    }),
                    C === "accounts"
                      ? f.jsx(Jy, {
                          state: s,
                          copy: M,
                          selectedProfile: Mt,
                          stats: St,
                          onUpdateSettings: se,
                          onCreateProfile: J,
                          onSyncFromApp: At,
                          onExportProfiles: ae,
                          onImportProfiles: Ca,
                          onRefreshAll: A,
                          refreshingAll: Bt,
                          selectedAccountIds: st,
                          onToggleAccountSelection: nt,
                          onToggleAllAccounts: B,
                          onDeleteSelectedProfiles: Y,
                          onSelectProfile: (N) => d({ profileId: N }),
                          onSwitchProfile: pe,
                          onRefreshUsage: h,
                          onRenameProfile: X,
                          onDeleteProfile: mt,
                          onBackupProfile: G,
                          onOpenProfileFolder: (N) => {
                            P({ profileId: N.id });
                          },
                        })
                      : f.jsx(ky, {
                          state: s,
                          copy: M,
                          pseudoLocaleEnabled: ot,
                          onSave: se,
                          onOpenLogDirectory: jt,
                        }),
                  ],
                }),
                f.jsx(PopupPresence, { children: at &&
                  f.jsx(Fy, {
                    message: at,
                    onClose: () => H(void 0),
                    closeLabel: M.actions.closeMessage,
                  }) }),
                f.jsx(PopupPresence, { children: w.open &&
                  f.jsx(Py, {
                    loginModal: w,
                    copy: M,
                    onAddAnother: dt,
                    onDone: () => ct({ open: !1, status: "idle" }),
                    onOpenLoginPage: k,
                    onSave: bt,
                    onCancel: F,
                    onChangeProfileName: (N) =>
                      ct((_) => ({ ..._, profileName: N })),
                  }) }),
                f.jsx(PopupPresence, { children: Kt &&
                  f.jsx($y, {
                    preview: Kt,
                    copy: M,
                    onConfirm: dl,
                    onCancel: () => ee(null),
                  }) }),
                f.jsx(PopupPresence, { children: R?.open && f.jsx(Iy, {config:R, copy:M}) }),
              ],
            }),
          }),
        })
      : f.jsx("main", { className: "loading", children: M.startup.loading });
}
const zh = document.getElementById("root");
zh &&
  Xg.createRoot(zh).render(f.jsx(qg.StrictMode, { children: f.jsx(Wy, {}) }));
