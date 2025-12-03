import re, { useRef as te, useCallback as ne, useState as W, useEffect as oe } from "react";
var A = { exports: {} }, y = {};
var q;
function ae() {
  if (q) return y;
  q = 1;
  var l = Symbol.for("react.transitional.element"), c = Symbol.for("react.fragment");
  function a(i, s, u) {
    var d = null;
    if (u !== void 0 && (d = "" + u), s.key !== void 0 && (d = "" + s.key), "key" in s) {
      u = {};
      for (var m in s)
        m !== "key" && (u[m] = s[m]);
    } else u = s;
    return s = u.ref, {
      $$typeof: l,
      type: i,
      key: d,
      ref: s !== void 0 ? s : null,
      props: u
    };
  }
  return y.Fragment = c, y.jsx = a, y.jsxs = a, y;
}
var w = {};
var M;
function se() {
  return M || (M = 1, process.env.NODE_ENV !== "production" && (function() {
    function l(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === Q ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case k:
          return "Fragment";
        case x:
          return "Profiler";
        case E:
          return "StrictMode";
        case B:
          return "Suspense";
        case X:
          return "SuspenseList";
        case Z:
          return "Activity";
      }
      if (typeof e == "object")
        switch (typeof e.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), e.$$typeof) {
          case P:
            return "Portal";
          case z:
            return e.displayName || "Context";
          case J:
            return (e._context.displayName || "Context") + ".Consumer";
          case G:
            var r = e.render;
            return e = e.displayName, e || (e = r.displayName || r.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
          case H:
            return r = e.displayName || null, r !== null ? r : l(e.type) || "Memo";
          case j:
            r = e._payload, e = e._init;
            try {
              return l(e(r));
            } catch {
            }
        }
      return null;
    }
    function c(e) {
      return "" + e;
    }
    function a(e) {
      try {
        c(e);
        var r = !1;
      } catch {
        r = !0;
      }
      if (r) {
        r = console;
        var t = r.error, n = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
        return t.call(
          r,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          n
        ), c(e);
      }
    }
    function i(e) {
      if (e === k) return "<>";
      if (typeof e == "object" && e !== null && e.$$typeof === j)
        return "<...>";
      try {
        var r = l(e);
        return r ? "<" + r + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function s() {
      var e = S.A;
      return e === null ? null : e.getOwner();
    }
    function u() {
      return Error("react-stack-top-frame");
    }
    function d(e) {
      if ($.call(e, "key")) {
        var r = Object.getOwnPropertyDescriptor(e, "key").get;
        if (r && r.isReactWarning) return !1;
      }
      return e.key !== void 0;
    }
    function m(e, r) {
      function t() {
        D || (D = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          r
        ));
      }
      t.isReactWarning = !0, Object.defineProperty(e, "key", {
        get: t,
        configurable: !0
      });
    }
    function O() {
      var e = l(this.type);
      return F[e] || (F[e] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), e = this.props.ref, e !== void 0 ? e : null;
    }
    function f(e, r, t, n, g, C) {
      var o = t.ref;
      return e = {
        $$typeof: h,
        type: e,
        key: r,
        props: t,
        _owner: n
      }, (o !== void 0 ? o : null) !== null ? Object.defineProperty(e, "ref", {
        enumerable: !1,
        get: O
      }) : Object.defineProperty(e, "ref", { enumerable: !1, value: null }), e._store = {}, Object.defineProperty(e._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(e, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(e, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: g
      }), Object.defineProperty(e, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: C
      }), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
    }
    function v(e, r, t, n, g, C) {
      var o = r.children;
      if (o !== void 0)
        if (n)
          if (K(o)) {
            for (n = 0; n < o.length; n++)
              b(o[n]);
            Object.freeze && Object.freeze(o);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else b(o);
      if ($.call(r, "key")) {
        o = l(e);
        var R = Object.keys(r).filter(function(ee) {
          return ee !== "key";
        });
        n = 0 < R.length ? "{key: someKey, " + R.join(": ..., ") + ": ...}" : "{key: someKey}", V[o + n] || (R = 0 < R.length ? "{" + R.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          n,
          o,
          R,
          o
        ), V[o + n] = !0);
      }
      if (o = null, t !== void 0 && (a(t), o = "" + t), d(r) && (a(r.key), o = "" + r.key), "key" in r) {
        t = {};
        for (var Y in r)
          Y !== "key" && (t[Y] = r[Y]);
      } else t = r;
      return o && m(
        t,
        typeof e == "function" ? e.displayName || e.name || "Unknown" : e
      ), f(
        e,
        o,
        t,
        s(),
        g,
        C
      );
    }
    function b(e) {
      T(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e !== null && e.$$typeof === j && (e._payload.status === "fulfilled" ? T(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
    }
    function T(e) {
      return typeof e == "object" && e !== null && e.$$typeof === h;
    }
    var p = re, h = Symbol.for("react.transitional.element"), P = Symbol.for("react.portal"), k = Symbol.for("react.fragment"), E = Symbol.for("react.strict_mode"), x = Symbol.for("react.profiler"), J = Symbol.for("react.consumer"), z = Symbol.for("react.context"), G = Symbol.for("react.forward_ref"), B = Symbol.for("react.suspense"), X = Symbol.for("react.suspense_list"), H = Symbol.for("react.memo"), j = Symbol.for("react.lazy"), Z = Symbol.for("react.activity"), Q = Symbol.for("react.client.reference"), S = p.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, $ = Object.prototype.hasOwnProperty, K = Array.isArray, N = console.createTask ? console.createTask : function() {
      return null;
    };
    p = {
      react_stack_bottom_frame: function(e) {
        return e();
      }
    };
    var D, F = {}, I = p.react_stack_bottom_frame.bind(
      p,
      u
    )(), L = N(i(u)), V = {};
    w.Fragment = k, w.jsx = function(e, r, t) {
      var n = 1e4 > S.recentlyCreatedOwnerStacks++;
      return v(
        e,
        r,
        t,
        !1,
        n ? Error("react-stack-top-frame") : I,
        n ? N(i(e)) : L
      );
    }, w.jsxs = function(e, r, t) {
      var n = 1e4 > S.recentlyCreatedOwnerStacks++;
      return v(
        e,
        r,
        t,
        !0,
        n ? Error("react-stack-top-frame") : I,
        n ? N(i(e)) : L
      );
    };
  })()), w;
}
var U;
function le() {
  return U || (U = 1, process.env.NODE_ENV === "production" ? A.exports = ae() : A.exports = se()), A.exports;
}
var _ = le();
function ue(l, c = 300) {
  const a = te(null);
  return ne((...i) => {
    a.current && window.clearTimeout(a.current), a.current = window.setTimeout(() => {
      l(...i);
    }, c);
  }, [l, c]);
}
const ce = {
  errorColor: "#e53935",
  successColor: "#2e7d32",
  inputBorderRadius: "6px",
  inputPadding: "8px 10px"
}, fe = ({
  label: l,
  name: c,
  value: a,
  onChange: i,
  rules: s,
  debounceMs: u = 300,
  showSuccess: d = !0,
  theme: m = {},
  placeholder: O = ""
}) => {
  const f = { ...ce, ...m }, [v, b] = W(""), [T, p] = W(!1), h = (E) => {
    for (const x of s)
      if (!x.test(E)) {
        b(x.message);
        return;
      }
    b("");
  }, P = ue((E) => {
    h(E);
  }, u);
  oe(() => {
    T && P(a);
  }, [a, u]);
  const k = (E) => {
    p(!0), i(E.target.value);
  };
  return /* @__PURE__ */ _.jsxs("div", { className: "rv-field", children: [
    l && /* @__PURE__ */ _.jsx("label", { className: "rv-label", children: l }),
    /* @__PURE__ */ _.jsx(
      "input",
      {
        name: c,
        className: "rv-input",
        placeholder: O,
        value: a,
        onChange: k,
        onBlur: () => {
          p(!0), h(a);
        },
        style: {
          borderColor: v ? f.errorColor : f.successColor,
          borderRadius: f.inputBorderRadius,
          padding: f.inputPadding
        }
      }
    ),
    /* @__PURE__ */ _.jsx("div", { className: "rv-msg-wrap", children: v ? /* @__PURE__ */ _.jsxs("div", { className: "rv-error", style: { color: f.errorColor }, children: [
      /* @__PURE__ */ _.jsx("span", { className: "rv-error-anim", children: "⚠" }),
      " ",
      v
    ] }) : d && T && a.length > 0 ? /* @__PURE__ */ _.jsx("div", { className: "rv-success", style: { color: f.successColor }, children: "✓ Looks good" }) : null })
  ] });
};
function de(l, c = 500) {
  let a = 0;
  return (...i) => {
    const s = Date.now();
    s - a >= c && (l(...i), a = s);
  };
}
function me() {
  Array.prototype.hasOwnProperty("unique") || (Array.prototype.unique = function() {
    return Array.from(new Set(this));
  });
}
export {
  fe as FormValidator,
  me as applyPolyfills,
  de as throttle,
  ue as useDebouncedCallback
};
