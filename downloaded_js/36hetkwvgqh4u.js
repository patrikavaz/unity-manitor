;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "4acc6a9e-fa9c-613f-de4d-7ac8e44cd13e")
    } catch (e) {}
}();
(() => {
    "use strict";
    (globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 913624, a => {
        var b = a.i(620047),
            c = a.i(278582),
            d = a.i(81052),
            e = c["use".trim()],
            f = a.i(813061);

        function g(a) {
            let b;
            return ("object" == typeof a ? null == a.host && null == a.hostname : !/^[a-z]+:/i.test(a)) && (null == (b = "object" == typeof a ? a.pathname : a) || !!b.startsWith("/"))
        }

        function h(a, b) {
            return a.replace(RegExp(`^${b}`), "") || "/"
        }

        function i(a, b) {
            return b === a || b.startsWith(`${a}/`)
        }

        function j(a, b, c) {
            return "string" == typeof a ? a : a[b] || c
        }

        function k(a) {
            let b = function() {
                    try {
                        return "true" === f.default.env._next_intl_trailing_slash
                    } catch {
                        return !1
                    }
                }(),
                [c, ...d] = a.split("#"),
                e = d.join("#"),
                g = c;
            if ("/" !== g) {
                let a = g.endsWith("/");
                b && !a ? g += "/" : !b && a && (g = g.slice(0, -1))
            }
            return e && (g += "#" + e), g
        }

        function l(a, b) {
            let c, d = k(a),
                e = k(b);
            return (c = d.replace(/\/\[\[(\.\.\.[^\]]+)\]\]/g, "(?:/(.*))?").replace(/\[\[(\.\.\.[^\]]+)\]\]/g, "(?:/(.*))?").replace(/\[(\.\.\.[^\]]+)\]/g, "(.+)").replace(/\[([^\]]+)\]/g, "([^/]+)"), RegExp(`^${c}$`)).test(e)
        }

        function m(a, b) {
            return "never" !== b.mode && b.prefixes?.[a] || "/" + a
        }

        function n(a) {
            return a.includes("[[...")
        }

        function o(a) {
            return a.includes("[...")
        }

        function p(a) {
            return a.includes("[")
        }

        function q(a, b) {
            let c = a.split("/"),
                d = b.split("/"),
                e = Math.max(c.length, d.length);
            for (let a = 0; a < e; a++) {
                let b = c[a],
                    e = d[a];
                if (!b && e) return -1;
                if (b && !e) return 1;
                if (b || e) {
                    if (!p(b) && p(e)) return -1;
                    if (p(b) && !p(e)) return 1;
                    if (!o(b) && o(e)) return -1;
                    if (o(b) && !o(e)) return 1;
                    if (!n(b) && n(e)) return -1;
                    if (n(b) && !n(e)) return 1
                }
            }
            return 0
        }
        var r = a.i(53432);

        function s(a) {
            let b = new URLSearchParams;
            for (let [c, d] of Object.entries(a)) Array.isArray(d) ? d.forEach(a => {
                b.append(c, String(a))
            }) : b.set(c, String(d));
            return "?" + b.toString()
        }

        function t(a, b, c, d) {
            if (!a || d === c || null == d || !b) return;
            let e = function(a, b = window.location.pathname) {
                    return "/" === a ? b : b.replace(a, "")
                }(b),
                {
                    name: f,
                    ...g
                } = a;
            g.path || (g.path = "" !== e ? e : "/");
            let h = `${f}=${d};`;
            for (let [a, b] of Object.entries(g)) h += `${"maxAge"===a?"max-age":a}`, "boolean" != typeof b && (h += "=" + b), h += ";";
            document.cookie = h
        }
        var u = a.i(303998),
            v = (0, c.forwardRef)(function({
                href: a,
                locale: c,
                localeCookie: e,
                onClick: f,
                prefetch: g,
                ...h
            }, i) {
                let j = (0, d.X)(),
                    k = null != c && c !== j,
                    l = (0, b.usePathname)();
                return k && (g = !1), (0, u.jsx)(r.default, {
                    ref: i,
                    href: a,
                    hrefLang: k ? c : void 0,
                    onClick: function(a) {
                        t(e, l, j, c), f && f(a)
                    },
                    prefetch: g,
                    ...h
                })
            });
        a.s(["f", 0, function(a) {
            let {
                Link: f,
                config: n,
                getPathname: o,
                ...p
            } = function(a, d) {
                var f, h, i;
                let l = {
                        ...f = d || {},
                        localePrefix: "object" == typeof(i = f.localePrefix) ? i : {
                            mode: i || "always"
                        },
                        localeCookie: !!((h = f.localeCookie) ?? 1) && {
                            name: "NEXT_LOCALE",
                            sameSite: "lax",
                            ..."object" == typeof h && h
                        },
                        localeDetection: f.localeDetection ?? !0,
                        alternateLinks: f.alternateLinks ?? !0
                    },
                    n = l.pathnames,
                    o = (0, c.forwardRef)(function({
                        href: b,
                        locale: c,
                        ...d
                    }, f) {
                        let h, i;
                        "object" == typeof b ? (h = b.pathname, i = b.params) : h = b;
                        let j = g(b),
                            k = a(),
                            m = "function" == typeof k.then ? e(k) : k,
                            o = j ? p({
                                locale: c || m,
                                href: null == n ? h : {
                                    pathname: h,
                                    params: i
                                },
                                forcePrefix: null != c || void 0
                            }) : h;
                        return (0, u.jsx)(v, {
                            ref: f,
                            href: "object" == typeof b ? {
                                ...b,
                                pathname: o
                            } : o,
                            locale: c,
                            localeCookie: l.localeCookie,
                            ...d
                        })
                    });

                function p(a) {
                    let b, {
                        forcePrefix: c,
                        href: d,
                        locale: e
                    } = a;
                    return null == n ? "object" == typeof d ? (b = d.pathname, d.query && (b += s(d.query))) : b = d : b = function({
                            pathname: a,
                            locale: b,
                            params: c,
                            pathnames: d,
                            query: e
                        }) {
                            function f(a) {
                                let f, g = d[a];
                                return g ? (f = j(g, b, a), c && Object.entries(c).forEach(([a, b]) => {
                                    let c, d;
                                    Array.isArray(b) ? (c = `(\\[)?\\[...${a}\\](\\])?`, d = b.map(a => String(a)).join("/")) : (c = `\\[${a}\\]`, d = String(b)), f = f.replace(RegExp(c, "g"), d)
                                }), f = new URL(f = f.replace(/\[\[\.\.\..+\]\]/g, ""), "http://l").pathname) : f = a, f = k(f), e && (f += s(e)), f
                            }
                            if ("string" == typeof a) return f(a);
                            {
                                let {
                                    pathname: b,
                                    ...c
                                } = a;
                                return {
                                    ...c,
                                    pathname: f(b)
                                }
                            }
                        }({
                            locale: e,
                            ..."string" == typeof d ? {
                                pathname: d
                            } : d,
                            pathnames: l.pathnames
                        }),
                        function(a, b, c, d) {
                            var e, f;
                            let h, i, {
                                mode: j
                            } = c.localePrefix;
                            if (void 0 !== d) h = d;
                            else if (g(a)) {
                                let a = c.domains?.find(a => a.locales.includes(b)),
                                    d = a?.localePrefix || j;
                                "always" === d ? h = !0 : "as-needed" === d && (h = a ? b !== a.defaultLocale : b !== c.defaultLocale)
                            }
                            return h ? (e = m(b, c.localePrefix), f = a, i = e, /^\/(\?.*)?$/.test(f) && (f = f.slice(1)), i += f) : a
                        }(b, e, l, c)
                }

                function q(a) {
                    return function(b, ...c) {
                        return a(p(b), ...c)
                    }
                }
                return {
                    config: l,
                    Link: o,
                    redirect: q(b.redirect),
                    permanentRedirect: q(b.permanentRedirect),
                    getPathname: p
                }
            }(d.X, a);
            return {
                ...p,
                Link: f,
                usePathname: function() {
                    let a, e, f = (a = (0, b.usePathname)(), e = (0, d.X)(), (0, c.useMemo)(() => {
                            if (!a) return a;
                            let b = a,
                                c = m(e, n.localePrefix);
                            if (i(c, a)) b = h(a, c);
                            else if ("never" !== n.localePrefix.mode && n.localePrefix.prefixes) {
                                let c = "/" + e;
                                i(c, a) && (b = h(a, c))
                            }
                            return b
                        }, [n.localePrefix, e, a])),
                        g = (0, d.X)();
                    return (0, c.useMemo)(() => f && n.pathnames ? function(a, b, c) {
                        let d = Object.keys(c).sort(q),
                            e = decodeURI(b);
                        for (let b of d) {
                            let d = c[b];
                            if ("string" == typeof d) {
                                if (l(d, e)) return b
                            } else if (l(j(d, a, b), e)) return b
                        }
                        return b
                    }(g, f, n.pathnames) : f, [g, f])
                },
                useRouter: function() {
                    let a = (0, b.useRouter)(),
                        e = (0, d.X)(),
                        f = (0, b.usePathname)();
                    return (0, c.useMemo)(() => {
                        function b(a) {
                            return function(b, c) {
                                let {
                                    locale: d,
                                    ...g
                                } = c || {}, h = [o({
                                    href: b,
                                    locale: d || e,
                                    forcePrefix: null != d || void 0
                                })];
                                Object.keys(g).length > 0 && h.push(g), t(n.localeCookie, f, e, d), a(...h)
                            }
                        }
                        return {
                            ...a,
                            push: b(a.push),
                            replace: b(a.replace),
                            prefetch: b(a.prefetch)
                        }
                    }, [e, f, a])
                },
                getPathname: o
            }
        }], 913624)
    }, 53432, (a, b, c) => {
        Object.defineProperty(c, "__esModule", {
            value: !0
        });
        var d = {
            default: function() {
                return r
            },
            useLinkStatus: function() {
                return t
            }
        };
        for (var e in d) Object.defineProperty(c, e, {
            enumerable: !0,
            get: d[e]
        });
        let f = a.r(887165),
            g = a.r(303998),
            h = f._(a.r(278582)),
            i = a.r(58253),
            j = a.r(478806),
            k = a.r(954645),
            l = a.r(489420),
            m = a.r(668130),
            n = a.r(723839),
            o = a.r(239833),
            p = a.r(654140),
            q = a.r(531944);

        function r(b) {
            var c;
            let d, e, f, r, [t, u] = (0, h.useOptimistic)(o.IDLE_LINK_STATUS),
                v = (0, h.useRef)(null),
                {
                    href: w,
                    as: x,
                    children: y,
                    prefetch: z = null,
                    passHref: A,
                    replace: B,
                    shallow: C,
                    scroll: D,
                    onClick: E,
                    onMouseEnter: F,
                    onTouchStart: G,
                    legacyBehavior: H = !1,
                    onNavigate: I,
                    transitionTypes: J,
                    ref: K,
                    unstable_dynamicOnHover: L,
                    ...M
                } = b;
            d = y, H && ("string" == typeof d || "number" == typeof d) && (d = (0, g.jsx)("a", {
                children: d
            }));
            let N = h.default.useContext(j.AppRouterContext),
                O = !1 !== z;
            switch (z) {
                case !0:
                case "prefetch":
                    e = q.AppStage.Prefetch;
                    break;
                case "navigation":
                    e = q.AppStage.Navigation;
                    break;
                default:
                    e = q.AppStage.Shell
            }
            let P = "string" == typeof(c = x || w) ? c : (0, i.formatUrl)(c);
            if (H) {
                if (d?.$$typeof === Symbol.for("react.lazy")) throw Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag.");
                f = h.default.Children.only(d)
            }
            let Q = H ? f && "object" == typeof f && f.ref : K,
                R, S = h.default.useCallback(a => (null !== N && (v.current = (0, o.mountLinkInstance)(a, P, N, e, O, u, R)), () => {
                    v.current && ((0, o.unmountLinkForCurrentNavigation)(v.current), v.current = null), (0, o.unmountPrefetchableInstance)(a)
                }), [O, P, N, e, u, R]),
                T = {
                    ref: (0, k.useMergedRef)(S, Q),
                    onClick(b) {
                        H || "function" != typeof E || E(b), H && f.props && "function" == typeof f.props.onClick && f.props.onClick(b), !N || b.defaultPrevented || function(b, c, d, e, f, g, h, i = "none") {
                            if ("u" > typeof window) {
                                let j, {
                                    nodeName: k
                                } = b.currentTarget;
                                if ("A" === k.toUpperCase() && ((j = b.currentTarget.getAttribute("target")) && "_self" !== j || b.metaKey || b.ctrlKey || b.shiftKey || b.altKey || b.nativeEvent && 2 === b.nativeEvent.which) || b.currentTarget.hasAttribute("download")) return;
                                if (!(0, p.isLocalURL)(c)) {
                                    e && (b.preventDefault(), location.replace(c));
                                    return
                                }
                                if (b.preventDefault(), g) {
                                    let a = !1;
                                    if (g({
                                            preventDefault: () => {
                                                a = !0
                                            }
                                        }), a) return
                                }
                                let {
                                    navigate: l
                                } = a.r(575626);
                                l(c, e ? "replace" : "push", !1 === f ? n.ScrollBehavior.NoScroll : n.ScrollBehavior.Default, d.current, h, i)
                            }
                        }(b, P, v, B, D, I, J, !1 === z ? "none" : !0 === z || "prefetch" === z || "navigation" === z ? "full" : "auto")
                    },
                    onMouseEnter(a) {
                        H || "function" != typeof F || F(a), H && f.props && "function" == typeof f.props.onMouseEnter && f.props.onMouseEnter(a), N && O && (0, o.onNavigationIntent)(a.currentTarget, !0 === L)
                    },
                    onTouchStart: function(a) {
                        H || "function" != typeof G || G(a), H && f.props && "function" == typeof f.props.onTouchStart && f.props.onTouchStart(a), N && O && (0, o.onNavigationIntent)(a.currentTarget, !0 === L)
                    }
                };
            return (0, l.isAbsoluteUrl)(P) ? T.href = P : H && !A && ("a" !== f.type || "href" in f.props) || (T.href = (0, m.addBasePath)(P)), r = H ? h.default.cloneElement(f, T) : (0, g.jsx)("a", {
                ...M,
                ...T,
                children: d
            }), (0, g.jsx)(s.Provider, {
                value: t,
                children: r
            })
        }
        let s = (0, h.createContext)(o.IDLE_LINK_STATUS),
            t = () => (0, h.useContext)(s);
        ("function" == typeof c.default || "object" == typeof c.default && null !== c.default) && void 0 === c.default.__esModule && (Object.defineProperty(c.default, "__esModule", {
            value: !0
        }), Object.assign(c.default, c), b.exports = c.default)
    }, 58253, (a, b, c) => {
        Object.defineProperty(c, "__esModule", {
            value: !0
        });
        var d = {
            formatUrl: function() {
                return h
            },
            formatWithValidation: function() {
                return j
            },
            urlObjectKeys: function() {
                return i
            }
        };
        for (var e in d) Object.defineProperty(c, e, {
            enumerable: !0,
            get: d[e]
        });
        let f = a.r(887165)._(a.r(460362)),
            g = /https?|ftp|gopher|file/;

        function h(a) {
            let {
                auth: b,
                hostname: c
            } = a, d = a.protocol || "", e = a.pathname || "", h = a.hash || "", i = a.query || "", j = !1;
            b = b ? encodeURIComponent(b).replace(/%3A/i, ":") + "@" : "", a.host ? j = b + a.host : c && (j = b + (~c.indexOf(":") ? `[${c}]` : c), a.port && (j += ":" + a.port)), i && "object" == typeof i && (i = String(f.urlQueryToSearchParams(i)));
            let k = a.search || i && `?${i}` || "";
            return d && !d.endsWith(":") && (d += ":"), a.slashes || (!d || g.test(d)) && !1 !== j ? (j = "//" + (j || ""), e && "/" !== e[0] && (e = "/" + e)) : j || (j = ""), h && "#" !== h[0] && (h = "#" + h), k && "?" !== k[0] && (k = "?" + k), e = e.replace(/[?#]/g, encodeURIComponent), k = k.replace("#", "%23"), `${d}${j}${e}${k}${h}`
        }
        let i = ["auth", "hash", "host", "hostname", "href", "path", "pathname", "port", "protocol", "query", "search", "slashes"];

        function j(a) {
            return h(a)
        }
    }, 654140, (a, b, c) => {
        Object.defineProperty(c, "__esModule", {
            value: !0
        }), Object.defineProperty(c, "isLocalURL", {
            enumerable: !0,
            get: function() {
                return f
            }
        });
        let d = a.r(489420),
            e = a.r(595913);

        function f(a) {
            if (!(0, d.isAbsoluteUrl)(a)) return !0;
            try {
                let b = (0, d.getLocationOrigin)(),
                    c = new URL(a, b);
                return c.origin === b && (0, e.hasBasePath)(c.pathname)
            } catch (a) {
                return !1
            }
        }
    }, 489420, (a, b, c) => {
        Object.defineProperty(c, "__esModule", {
            value: !0
        });
        var d = {
            DecodeError: function() {
                return q
            },
            MiddlewareNotFoundError: function() {
                return u
            },
            MissingStaticPage: function() {
                return t
            },
            NormalizeError: function() {
                return r
            },
            PageNotFoundError: function() {
                return s
            },
            SP: function() {
                return o
            },
            ST: function() {
                return p
            },
            WEB_VITALS: function() {
                return f
            },
            execOnce: function() {
                return g
            },
            getDisplayName: function() {
                return l
            },
            getLocationOrigin: function() {
                return j
            },
            getURL: function() {
                return k
            },
            isAbsoluteUrl: function() {
                return i
            },
            isResSent: function() {
                return m
            },
            loadGetInitialProps: function() {
                return async function a(b, c) {
                    let d = c.res || c.ctx && c.ctx.res;
                    if (!b.getInitialProps) return c.ctx && c.Component ? {
                        pageProps: await a(c.Component, c.ctx)
                    } : {};
                    let e = await b.getInitialProps(c);
                    if (d && m(d)) return e;
                    if (!e) throw Error(`"${l(b)}.getInitialProps()" should resolve to an object. But found "${e}" instead.`);
                    return e
                }
            },
            normalizeRepeatedSlashes: function() {
                return n
            },
            stringifyError: function() {
                return v
            }
        };
        for (var e in d) Object.defineProperty(c, e, {
            enumerable: !0,
            get: d[e]
        });
        let f = ["CLS", "FCP", "INP", "LCP", "TTFB"];

        function g(a) {
            let b, c = !1;
            return (...d) => (c || (c = !0, b = a(...d)), b)
        }
        let h = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
            i = a => {
                let b = a.charCodeAt(0);
                return !!(b >= 65 && b <= 90 || b >= 97 && b <= 122) && h.test(a)
            };

        function j() {
            let {
                protocol: a,
                hostname: b,
                port: c
            } = window.location;
            return `${a}//${b}${c?":"+c:""}`
        }

        function k() {
            let {
                href: a
            } = window.location, b = j();
            return a.substring(b.length)
        }

        function l(a) {
            return "string" == typeof a ? a : a.displayName || a.name || "Unknown"
        }

        function m(a) {
            return a.finished || a.headersSent
        }

        function n(a) {
            let b = a.split("?");
            return b[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") + (b[1] ? `?${b.slice(1).join("?")}` : "")
        }
        let o = "u" > typeof performance,
            p = o && ["mark", "measure", "getEntriesByName"].every(a => "function" == typeof performance[a]);
        class q extends Error {}
        class r extends Error {}
        class s extends Error {
            constructor(a) {
                super(), this.code = "ENOENT", this.name = "PageNotFoundError", this.message = `Cannot find module for page: ${a}`
            }
        }
        class t extends Error {
            constructor(a, b) {
                super(), this.message = `Failed to load static file for page: ${a} ${b}`
            }
        }
        class u extends Error {
            constructor() {
                super(), this.code = "ENOENT", this.message = "Cannot find the middleware module"
            }
        }

        function v(a) {
            return JSON.stringify({
                message: a.message,
                stack: a.stack
            })
        }
    }, 81052, a => {
        var b, c, d = a.i(278582);

        function e(a, b) {
            let c = b && b.cache ? b.cache : j,
                d = b && b.serializer ? b.serializer : h;
            return (b && b.strategy ? b.strategy : function(a, b) {
                var c, d;
                let e = 1 === a.length ? f : g;
                return c = b.cache.create(), d = b.serializer, e.bind(this, a, c, d)
            })(a, {
                cache: c,
                serializer: d
            })
        }

        function f(a, b, c, d) {
            let e = null == d || "number" == typeof d || "boolean" == typeof d ? d : c(d),
                f = b.get(e);
            return void 0 === f && (f = a.call(this, d), b.set(e, f)), f
        }

        function g(a, b, c) {
            let d = Array.prototype.slice.call(arguments, 3),
                e = c(d),
                f = b.get(e);
            return void 0 === f && (f = a.apply(this, d), b.set(e, f)), f
        }
        let h = function() {
            return JSON.stringify(arguments)
        };
        var i = class {
            constructor() {
                this.cache = Object.create(null)
            }
            get(a) {
                return this.cache[a]
            }
            set(a, b) {
                this.cache[a] = b
            }
        };
        let j = {
                create: function() {
                    return new i
                }
            },
            k = {
                variadic: function(a, b) {
                    var c, d;
                    return c = b.cache.create(), d = b.serializer, g.bind(this, a, c, d)
                },
                monadic: function(a, b) {
                    var c, d;
                    return c = b.cache.create(), d = b.serializer, f.bind(this, a, c, d)
                }
            };
        var l = ((b = l || {}).MISSING_MESSAGE = "MISSING_MESSAGE", b.MISSING_FORMAT = "MISSING_FORMAT", b.ENVIRONMENT_FALLBACK = "ENVIRONMENT_FALLBACK", b.INSUFFICIENT_PATH = "INSUFFICIENT_PATH", b.INVALID_MESSAGE = "INVALID_MESSAGE", b.INVALID_KEY = "INVALID_KEY", b.FORMATTING_ERROR = "FORMATTING_ERROR", b);

        function m(a, b) {
            var c, d;
            return c = (...b) => new a(...b), d = b, e(c, {
                cache: {
                    create: () => ({
                        get: a => d[a],
                        set(a, b) {
                            d[a] = b
                        }
                    })
                },
                strategy: k.variadic
            })
        }
        let n = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g,
            o = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i,
            p = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g,
            q = /^(@+)?(\+|#+)?[rs]?$/g,
            r = /(\*)(0+)|(#+)(0+)|(0+)/g,
            s = /^(0+)$/;

        function t(a) {
            let b = {};
            return "r" === a[a.length - 1] ? b.roundingPriority = "morePrecision" : "s" === a[a.length - 1] && (b.roundingPriority = "lessPrecision"), a.replace(q, function(a, c, d) {
                return "string" != typeof d ? (b.minimumSignificantDigits = c.length, b.maximumSignificantDigits = c.length) : "+" === d ? b.minimumSignificantDigits = c.length : "#" === c[0] ? b.maximumSignificantDigits = c.length : (b.minimumSignificantDigits = c.length, b.maximumSignificantDigits = c.length + ("string" == typeof d ? d.length : 0)), ""
            }), b
        }

        function u(a) {
            switch (a) {
                case "sign-auto":
                    return {
                        signDisplay: "auto"
                    };
                case "sign-accounting":
                case "()":
                    return {
                        currencySign: "accounting"
                    };
                case "sign-always":
                case "+!":
                    return {
                        signDisplay: "always"
                    };
                case "sign-accounting-always":
                case "()!":
                    return {
                        signDisplay: "always", currencySign: "accounting"
                    };
                case "sign-except-zero":
                case "+?":
                    return {
                        signDisplay: "exceptZero"
                    };
                case "sign-accounting-except-zero":
                case "()?":
                    return {
                        signDisplay: "exceptZero", currencySign: "accounting"
                    };
                case "sign-never":
                case "+_":
                    return {
                        signDisplay: "never"
                    }
            }
        }

        function v(a) {
            let b = u(a);
            return b || {}
        }
        let w = ((c = {})[c.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", c[c.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", c[c.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", c[c.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", c[c.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", c[c.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", c[c.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", c[c.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", c[c.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", c[c.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", c[c.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", c[c.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", c[c.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", c[c.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", c[c.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", c[c.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", c[c.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", c[c.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", c[c.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", c[c.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", c[c.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", c[c.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", c[c.INVALID_TAG = 23] = "INVALID_TAG", c[c.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", c[c.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", c[c.UNCLOSED_TAG = 27] = "UNCLOSED_TAG", c);

        function x(a) {
            return !!(a && "object" == typeof a && 0 === a.type)
        }

        function y(a) {
            return !!(a && "object" == typeof a && 1 === a.type)
        }
        let z = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/,
            A = {
                "001": ["H", "h"],
                419: ["h", "H", "hB", "hb"],
                AC: ["H", "h", "hb", "hB"],
                AD: ["H", "hB"],
                AE: ["h", "hB", "hb", "H"],
                AF: ["H", "hb", "hB", "h"],
                AG: ["h", "hb", "H", "hB"],
                AI: ["H", "h", "hb", "hB"],
                AL: ["h", "H", "hB"],
                AM: ["H", "hB"],
                AO: ["H", "hB"],
                AR: ["h", "H", "hB", "hb"],
                AS: ["h", "H"],
                AT: ["H", "hB"],
                AU: ["h", "hb", "H", "hB"],
                AW: ["H", "hB"],
                AX: ["H"],
                AZ: ["H", "hB", "h"],
                BA: ["H", "hB", "h"],
                BB: ["h", "hb", "H", "hB"],
                BD: ["h", "hB", "H"],
                BE: ["H", "hB"],
                BF: ["H", "hB"],
                BG: ["H", "hB", "h"],
                BH: ["h", "hB", "hb", "H"],
                BI: ["H", "h"],
                BJ: ["H", "hB"],
                BL: ["H", "hB"],
                BM: ["h", "hb", "H", "hB"],
                BN: ["hb", "hB", "h", "H"],
                BO: ["h", "H", "hB", "hb"],
                BQ: ["H"],
                BR: ["H", "hB"],
                BS: ["h", "hb", "H", "hB"],
                BT: ["h", "H"],
                BW: ["H", "h", "hb", "hB"],
                BY: ["H", "h"],
                BZ: ["H", "h", "hb", "hB"],
                CA: ["h", "hb", "H", "hB"],
                CC: ["H", "h", "hb", "hB"],
                CD: ["hB", "H"],
                CF: ["H", "h", "hB"],
                CG: ["H", "hB"],
                CH: ["H", "hB", "h"],
                CI: ["H", "hB"],
                CK: ["H", "h", "hb", "hB"],
                CL: ["h", "H", "hB", "hb"],
                CM: ["H", "h", "hB"],
                CN: ["H", "hB", "hb", "h"],
                CO: ["h", "H", "hB", "hb"],
                CP: ["H"],
                CR: ["h", "H", "hB", "hb"],
                CU: ["h", "H", "hB", "hb"],
                CV: ["H", "hB"],
                CW: ["H", "hB"],
                CX: ["H", "h", "hb", "hB"],
                CY: ["h", "H", "hb", "hB"],
                CZ: ["H"],
                DE: ["H", "hB"],
                DG: ["H", "h", "hb", "hB"],
                DJ: ["h", "H"],
                DK: ["H"],
                DM: ["h", "hb", "H", "hB"],
                DO: ["h", "H", "hB", "hb"],
                DZ: ["h", "hB", "hb", "H"],
                EA: ["H", "h", "hB", "hb"],
                EC: ["h", "H", "hB", "hb"],
                EE: ["H", "hB"],
                EG: ["h", "hB", "hb", "H"],
                EH: ["h", "hB", "hb", "H"],
                ER: ["h", "H"],
                ES: ["H", "hB", "h", "hb"],
                ET: ["hB", "hb", "h", "H"],
                FI: ["H"],
                FJ: ["h", "hb", "H", "hB"],
                FK: ["H", "h", "hb", "hB"],
                FM: ["h", "hb", "H", "hB"],
                FO: ["H", "h"],
                FR: ["H", "hB"],
                GA: ["H", "hB"],
                GB: ["H", "h", "hb", "hB"],
                GD: ["h", "hb", "H", "hB"],
                GE: ["H", "hB", "h"],
                GF: ["H", "hB"],
                GG: ["H", "h", "hb", "hB"],
                GH: ["h", "H"],
                GI: ["H", "h", "hb", "hB"],
                GL: ["H", "h"],
                GM: ["h", "hb", "H", "hB"],
                GN: ["H", "hB"],
                GP: ["H", "hB"],
                GQ: ["H", "hB", "h", "hb"],
                GR: ["h", "H", "hb", "hB"],
                GS: ["H", "h", "hb", "hB"],
                GT: ["h", "H", "hB", "hb"],
                GU: ["h", "hb", "H", "hB"],
                GW: ["H", "hB"],
                GY: ["h", "hb", "H", "hB"],
                HK: ["h", "hB", "hb", "H"],
                HN: ["h", "H", "hB", "hb"],
                HR: ["H", "hB"],
                HU: ["H", "h"],
                IC: ["H", "h", "hB", "hb"],
                ID: ["H"],
                IE: ["H", "h", "hb", "hB"],
                IL: ["H", "hB"],
                IM: ["H", "h", "hb", "hB"],
                IN: ["h", "H"],
                IO: ["H", "h", "hb", "hB"],
                IQ: ["h", "hB", "hb", "H"],
                IR: ["hB", "H"],
                IS: ["H"],
                IT: ["H", "hB"],
                JE: ["H", "h", "hb", "hB"],
                JM: ["h", "hb", "H", "hB"],
                JO: ["h", "hB", "hb", "H"],
                JP: ["H", "K", "h"],
                KE: ["hB", "hb", "H", "h"],
                KG: ["H", "h", "hB", "hb"],
                KH: ["hB", "h", "H", "hb"],
                KI: ["h", "hb", "H", "hB"],
                KM: ["H", "h", "hB", "hb"],
                KN: ["h", "hb", "H", "hB"],
                KP: ["h", "H", "hB", "hb"],
                KR: ["h", "H", "hB", "hb"],
                KW: ["h", "hB", "hb", "H"],
                KY: ["h", "hb", "H", "hB"],
                KZ: ["H", "hB"],
                LA: ["H", "hb", "hB", "h"],
                LB: ["h", "hB", "hb", "H"],
                LC: ["h", "hb", "H", "hB"],
                LI: ["H", "hB", "h"],
                LK: ["H", "h", "hB", "hb"],
                LR: ["h", "hb", "H", "hB"],
                LS: ["h", "H"],
                LT: ["H", "h", "hb", "hB"],
                LU: ["H", "h", "hB"],
                LV: ["H", "hB", "hb", "h"],
                LY: ["h", "hB", "hb", "H"],
                MA: ["H", "h", "hB", "hb"],
                MC: ["H", "hB"],
                MD: ["H", "hB"],
                ME: ["H", "hB", "h"],
                MF: ["H", "hB"],
                MG: ["H", "h"],
                MH: ["h", "hb", "H", "hB"],
                MK: ["H", "h", "hb", "hB"],
                ML: ["H"],
                MM: ["hB", "hb", "H", "h"],
                MN: ["H", "h", "hb", "hB"],
                MO: ["h", "hB", "hb", "H"],
                MP: ["h", "hb", "H", "hB"],
                MQ: ["H", "hB"],
                MR: ["h", "hB", "hb", "H"],
                MS: ["H", "h", "hb", "hB"],
                MT: ["H", "h"],
                MU: ["H", "h"],
                MV: ["H", "h"],
                MW: ["h", "hb", "H", "hB"],
                MX: ["h", "H", "hB", "hb"],
                MY: ["hb", "hB", "h", "H"],
                MZ: ["H", "hB"],
                NA: ["h", "H", "hB", "hb"],
                NC: ["H", "hB"],
                NE: ["H"],
                NF: ["H", "h", "hb", "hB"],
                NG: ["H", "h", "hb", "hB"],
                NI: ["h", "H", "hB", "hb"],
                NL: ["H", "hB"],
                NO: ["H", "h"],
                NP: ["H", "h", "hB"],
                NR: ["H", "h", "hb", "hB"],
                NU: ["H", "h", "hb", "hB"],
                NZ: ["h", "hb", "H", "hB"],
                OM: ["h", "hB", "hb", "H"],
                PA: ["h", "H", "hB", "hb"],
                PE: ["h", "H", "hB", "hb"],
                PF: ["H", "h", "hB"],
                PG: ["h", "H"],
                PH: ["h", "hB", "hb", "H"],
                PK: ["h", "hB", "H"],
                PL: ["H", "h"],
                PM: ["H", "hB"],
                PN: ["H", "h", "hb", "hB"],
                PR: ["h", "H", "hB", "hb"],
                PS: ["h", "hB", "hb", "H"],
                PT: ["H", "hB"],
                PW: ["h", "H"],
                PY: ["h", "H", "hB", "hb"],
                QA: ["h", "hB", "hb", "H"],
                RE: ["H", "hB"],
                RO: ["H", "hB"],
                RS: ["H", "hB", "h"],
                RU: ["H"],
                RW: ["H", "h"],
                SA: ["h", "hB", "hb", "H"],
                SB: ["h", "hb", "H", "hB"],
                SC: ["H", "h", "hB"],
                SD: ["h", "hB", "hb", "H"],
                SE: ["H"],
                SG: ["h", "hb", "H", "hB"],
                SH: ["H", "h", "hb", "hB"],
                SI: ["H", "hB"],
                SJ: ["H"],
                SK: ["H"],
                SL: ["h", "hb", "H", "hB"],
                SM: ["H", "h", "hB"],
                SN: ["H", "h", "hB"],
                SO: ["h", "H"],
                SR: ["H", "hB"],
                SS: ["h", "hb", "H", "hB"],
                ST: ["H", "hB"],
                SV: ["h", "H", "hB", "hb"],
                SX: ["H", "h", "hb", "hB"],
                SY: ["h", "hB", "hb", "H"],
                SZ: ["h", "hb", "H", "hB"],
                TA: ["H", "h", "hb", "hB"],
                TC: ["h", "hb", "H", "hB"],
                TD: ["h", "H", "hB"],
                TF: ["H", "h", "hB"],
                TG: ["H", "hB"],
                TH: ["H", "h"],
                TJ: ["H", "h"],
                TL: ["H", "hB", "hb", "h"],
                TM: ["H", "h"],
                TN: ["h", "hB", "hb", "H"],
                TO: ["h", "H"],
                TR: ["H", "hB"],
                TT: ["h", "hb", "H", "hB"],
                TW: ["hB", "hb", "h", "H"],
                TZ: ["hB", "hb", "H", "h"],
                UA: ["H", "hB", "h"],
                UG: ["hB", "hb", "H", "h"],
                UM: ["h", "hb", "H", "hB"],
                US: ["h", "hb", "H", "hB"],
                UY: ["h", "H", "hB", "hb"],
                UZ: ["H", "hB", "h"],
                VA: ["H", "h", "hB"],
                VC: ["h", "hb", "H", "hB"],
                VE: ["h", "H", "hB", "hb"],
                VG: ["h", "hb", "H", "hB"],
                VI: ["h", "hb", "H", "hB"],
                VN: ["H", "h"],
                VU: ["h", "H"],
                WF: ["H", "hB"],
                WS: ["h", "H"],
                XK: ["H", "hB", "h"],
                YE: ["h", "hB", "hb", "H"],
                YT: ["H", "hB"],
                ZA: ["H", "h", "hb", "hB"],
                ZM: ["h", "hb", "H", "hB"],
                ZW: ["H", "h"],
                "af-ZA": ["H", "h", "hB", "hb"],
                "ar-001": ["h", "hB", "hb", "H"],
                "ca-ES": ["H", "h", "hB"],
                "en-001": ["h", "hb", "H", "hB"],
                "en-HK": ["h", "hb", "H", "hB"],
                "en-IL": ["H", "h", "hb", "hB"],
                "en-MY": ["h", "hb", "H", "hB"],
                "es-BR": ["H", "h", "hB", "hb"],
                "es-ES": ["H", "h", "hB", "hb"],
                "es-GQ": ["H", "h", "hB", "hb"],
                "fr-CA": ["H", "h", "hB"],
                "gl-ES": ["H", "h", "hB"],
                "gu-IN": ["hB", "hb", "h", "H"],
                "hi-IN": ["hB", "h", "H"],
                "it-CH": ["H", "h", "hB"],
                "it-IT": ["H", "h", "hB"],
                "kn-IN": ["hB", "h", "H"],
                "ku-SY": ["H", "hB"],
                "ml-IN": ["hB", "h", "H"],
                "mr-IN": ["hB", "hb", "h", "H"],
                "pa-IN": ["hB", "hb", "h", "H"],
                "ta-IN": ["hB", "h", "hb", "H"],
                "te-IN": ["hB", "h", "H"],
                "zu-ZA": ["H", "hB", "hb", "h"]
            },
            B = RegExp(`^${z.source}*`),
            C = RegExp(`${z.source}*$`);

        function D(a, b) {
            return {
                start: a,
                end: b
            }
        }
        let E = !!Object.fromEntries,
            F = !!String.prototype.trimStart,
            G = !!String.prototype.trimEnd,
            H = E ? Object.fromEntries : function(a) {
                let b = {};
                for (let [c, d] of a) b[c] = d;
                return b
            },
            I = F ? function(a) {
                return a.trimStart()
            } : function(a) {
                return a.replace(B, "")
            },
            J = G ? function(a) {
                return a.trimEnd()
            } : function(a) {
                return a.replace(C, "")
            },
            K = RegExp("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
        var L = class {
            constructor(a, b = {}) {
                this.message = a, this.position = {
                    offset: 0,
                    line: 1,
                    column: 1
                }, this.ignoreTag = !!b.ignoreTag, this.locale = b.locale, this.requiresOtherClause = !!b.requiresOtherClause, this.shouldParseSkeletons = !!b.shouldParseSkeletons
            }
            parse() {
                if (0 !== this.offset()) throw Error("parser can only be used once");
                if (this.message.length > 0) {
                    let a = this.message.charCodeAt(0);
                    if (35 !== a && 39 !== a && 60 !== a && 123 !== a && 125 !== a) {
                        let a = function(a) {
                            if (0 === a.length) return null;
                            let b = 1,
                                c = 1;
                            for (let d = 0; d < a.length;) {
                                let e = a.charCodeAt(d);
                                switch (e) {
                                    case 35:
                                    case 39:
                                    case 60:
                                    case 123:
                                    case 125:
                                        return null
                                }
                                if (10 === e) b++, c = 1, d++;
                                else if (c++, e >= 55296 && e <= 56319 && d + 1 < a.length) {
                                    let b = a.charCodeAt(d + 1);
                                    d += b >= 56320 && b <= 57343 ? 2 : 1
                                } else d++
                            }
                            return {
                                offset: a.length,
                                line: b,
                                column: c
                            }
                        }(this.message);
                        if (a) {
                            let b = this.clonePosition();
                            return this.position = a, {
                                val: [{
                                    type: 0,
                                    value: this.message,
                                    location: D(b, this.clonePosition())
                                }],
                                err: null
                            }
                        }
                    }
                }
                return this.parseMessage(0, "", !1)
            }
            parseMessage(a, b, c) {
                let d = [];
                for (; !this.isEOF();) {
                    let e = this.char();
                    if (123 === e) {
                        let b = this.parseArgument(a, c);
                        if (b.err) return b;
                        d.push(b.val)
                    } else if (125 === e && a > 0) break;
                    else if (35 === e && ("plural" === b || "selectordinal" === b)) {
                        let a = this.clonePosition();
                        this.bump(), d.push({
                            type: 7,
                            location: D(a, this.clonePosition())
                        })
                    } else if (60 !== e || this.ignoreTag || 47 !== this.peek())
                        if (60 === e && !this.ignoreTag && M(this.peek() || 0)) {
                            let c = this.parseTag(a, b);
                            if (c.err) return c;
                            d.push(c.val)
                        } else {
                            let c = this.parseLiteral(a, b);
                            if (c.err) return c;
                            d.push(c.val)
                        }
                    else if (!c) return this.error(26, D(this.clonePosition(), this.clonePosition()));
                    else break
                }
                return {
                    val: d,
                    err: null
                }
            }
            parseTag(a, b) {
                let c = this.clonePosition();
                this.bump();
                let d = this.parseTagName();
                if (this.bumpSpace(), this.bumpIf("/>")) return {
                    val: {
                        type: 0,
                        value: `<${d}/>`,
                        location: D(c, this.clonePosition())
                    },
                    err: null
                };
                if (!this.bumpIf(">")) return this.error(23, D(c, this.clonePosition()));
                {
                    let e = this.parseMessage(a + 1, b, !0);
                    if (e.err) return e;
                    let f = e.val,
                        g = this.clonePosition();
                    if (!this.bumpIf("</")) return this.error(27, D(c, this.clonePosition()));
                    {
                        if (this.isEOF() || !M(this.char())) return this.error(23, D(g, this.clonePosition()));
                        let a = this.clonePosition();
                        return d !== this.parseTagName() ? this.error(26, D(a, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">")) ? {
                            val: {
                                type: 8,
                                value: d,
                                children: f,
                                location: D(c, this.clonePosition())
                            },
                            err: null
                        } : this.error(23, D(g, this.clonePosition()))
                    }
                }
            }
            parseTagName() {
                var a;
                let b = this.offset();
                for (this.bump(); !this.isEOF() && (45 === (a = this.char()) || 46 === a || a >= 48 && a <= 57 || 95 === a || a >= 97 && a <= 122 || a >= 65 && a <= 90 || 183 == a || a >= 192 && a <= 214 || a >= 216 && a <= 246 || a >= 248 && a <= 893 || a >= 895 && a <= 8191 || a >= 8204 && a <= 8205 || a >= 8255 && a <= 8256 || a >= 8304 && a <= 8591 || a >= 11264 && a <= 12271 || a >= 12289 && a <= 55295 || a >= 63744 && a <= 64975 || a >= 65008 && a <= 65533 || a >= 65536 && a <= 983039);) this.bump();
                return this.message.slice(b, this.offset())
            }
            parseLiteral(a, b) {
                let c = this.clonePosition(),
                    d = "";
                for (;;) {
                    let c = this.tryParseQuote(b);
                    if (c) {
                        d += c;
                        continue
                    }
                    let e = this.tryParseUnquoted(a, b);
                    if (e) {
                        d += e;
                        continue
                    }
                    let f = this.tryParseLeftAngleBracket();
                    if (f) {
                        d += f;
                        continue
                    }
                    break
                }
                return {
                    val: {
                        type: 0,
                        value: d,
                        location: D(c, this.clonePosition())
                    },
                    err: null
                }
            }
            tryParseLeftAngleBracket() {
                var a;
                return this.isEOF() || 60 !== this.char() || !this.ignoreTag && (M(a = this.peek() || 0) || 47 === a) ? null : (this.bump(), "<")
            }
            tryParseQuote(a) {
                if (this.isEOF() || 39 !== this.char()) return null;
                switch (this.peek()) {
                    case 39:
                        return this.bump(), this.bump(), "'";
                    case 123:
                    case 60:
                    case 62:
                    case 125:
                        break;
                    case 35:
                        if ("plural" === a || "selectordinal" === a) break;
                        return null;
                    default:
                        return null
                }
                this.bump();
                let b = [this.char()];
                for (this.bump(); !this.isEOF();) {
                    let a = this.char();
                    if (39 === a)
                        if (39 === this.peek()) b.push(39), this.bump();
                        else {
                            this.bump();
                            break
                        }
                    else b.push(a);
                    this.bump()
                }
                return String.fromCodePoint(...b)
            }
            tryParseUnquoted(a, b) {
                if (this.isEOF()) return null;
                let c = this.char();
                return 60 === c || 123 === c || 35 === c && ("plural" === b || "selectordinal" === b) || 125 === c && a > 0 ? null : (this.bump(), String.fromCodePoint(c))
            }
            parseArgument(a, b) {
                let c = this.clonePosition();
                if (this.bump(), this.bumpSpace(), this.isEOF()) return this.error(1, D(c, this.clonePosition()));
                if (125 === this.char()) return this.bump(), this.error(2, D(c, this.clonePosition()));
                let d = this.parseIdentifierIfPossible().value;
                if (!d) return this.error(3, D(c, this.clonePosition()));
                if (this.bumpSpace(), this.isEOF()) return this.error(1, D(c, this.clonePosition()));
                switch (this.char()) {
                    case 125:
                        return this.bump(), {
                            val: {
                                type: 1,
                                value: d,
                                location: D(c, this.clonePosition())
                            },
                            err: null
                        };
                    case 44:
                        if (this.bump(), this.bumpSpace(), this.isEOF()) return this.error(1, D(c, this.clonePosition()));
                        return this.parseArgumentOptions(a, b, d, c);
                    default:
                        return this.error(3, D(c, this.clonePosition()))
                }
            }
            parseIdentifierIfPossible() {
                var a;
                let b = this.clonePosition(),
                    c = this.offset(),
                    d = (a = this.message, K.lastIndex = c, K.exec(a)[1] ?? ""),
                    e = c + d.length;
                return this.bumpTo(e), {
                    value: d,
                    location: D(b, this.clonePosition())
                }
            }
            parseArgumentOptions(a, b, c, d) {
                let e = this.clonePosition(),
                    f = this.parseIdentifierIfPossible().value,
                    g = this.clonePosition();
                switch (f) {
                    case "":
                        return this.error(4, D(e, g));
                    case "number":
                    case "date":
                    case "time": {
                        this.bumpSpace();
                        let a = null;
                        if (this.bumpIf(",")) {
                            this.bumpSpace();
                            let b = this.clonePosition(),
                                c = this.parseSimpleArgStyleIfPossible();
                            if (c.err) return c;
                            let d = J(c.val);
                            if (0 === d.length) return this.error(6, D(this.clonePosition(), this.clonePosition()));
                            a = {
                                style: d,
                                styleLocation: D(b, this.clonePosition())
                            }
                        }
                        let b = this.tryParseArgumentClose(d);
                        if (b.err) return b;
                        let e = D(d, this.clonePosition());
                        if (a && a.style.startsWith("::")) {
                            let b = I(a.style.slice(2));
                            if ("number" === f) {
                                let d = this.parseNumberSkeletonFromString(b, a.styleLocation);
                                if (d.err) return d;
                                return {
                                    val: {
                                        type: 2,
                                        value: c,
                                        location: e,
                                        style: d.val
                                    },
                                    err: null
                                }
                            } {
                                let d;
                                if (0 === b.length) return this.error(10, e);
                                let g = b;
                                return this.locale && (g = function(a, b) {
                                    let c = "";
                                    for (let d = 0; d < a.length; d++) {
                                        let e = a.charAt(d);
                                        if ("j" === e) {
                                            let f = 0;
                                            for (; d + 1 < a.length && a.charAt(d + 1) === e;) f++, d++;
                                            let g = 1 + (1 & f),
                                                h = f < 2 ? 1 : 3 + (f >> 1),
                                                i = function(a) {
                                                    let b, c = a.hourCycle;
                                                    if (void 0 === c && a.hourCycles && a.hourCycles.length && (c = a.hourCycles[0]), c) switch (c) {
                                                        case "h24":
                                                            return "k";
                                                        case "h23":
                                                            return "H";
                                                        case "h12":
                                                            return "h";
                                                        case "h11":
                                                            return "K";
                                                        default:
                                                            throw Error("Invalid hourCycle")
                                                    }
                                                    let d = a.language;
                                                    return "root" !== d && (b = a.maximize().region), (A[b || ""] || A[d || ""] || A[`${d}-001`] || A["001"])[0]
                                                }(b);
                                            for (("H" == i || "k" == i) && (h = 0); h-- > 0;) c += "a";
                                            for (; g-- > 0;) c = i + c
                                        } else "J" === e ? c += "H" : c += e
                                    }
                                    return c
                                }(b, this.locale)), {
                                    val: {
                                        type: "date" === f ? 3 : 4,
                                        value: c,
                                        location: e,
                                        style: {
                                            type: 1,
                                            pattern: g,
                                            location: a.styleLocation,
                                            parsedOptions: this.shouldParseSkeletons ? (d = {}, g.replace(n, a => {
                                                let b = a.length;
                                                switch (a[0]) {
                                                    case "G":
                                                        d.era = 4 === b ? "long" : 5 === b ? "narrow" : "short";
                                                        break;
                                                    case "y":
                                                        d.year = 2 === b ? "2-digit" : "numeric";
                                                        break;
                                                    case "Y":
                                                    case "u":
                                                    case "U":
                                                    case "r":
                                                        throw RangeError("`Y/u/U/r` (year) patterns are not supported, use `y` instead");
                                                    case "q":
                                                    case "Q":
                                                        throw RangeError("`q/Q` (quarter) patterns are not supported");
                                                    case "M":
                                                    case "L":
                                                        d.month = ["numeric", "2-digit", "short", "long", "narrow"][b - 1];
                                                        break;
                                                    case "w":
                                                    case "W":
                                                        throw RangeError("`w/W` (week) patterns are not supported");
                                                    case "d":
                                                        d.day = ["numeric", "2-digit"][b - 1];
                                                        break;
                                                    case "D":
                                                    case "F":
                                                    case "g":
                                                        throw RangeError("`D/F/g` (day) patterns are not supported, use `d` instead");
                                                    case "E":
                                                        d.weekday = 4 === b ? "long" : 5 === b ? "narrow" : "short";
                                                        break;
                                                    case "e":
                                                        if (b < 4) throw RangeError("`e..eee` (weekday) patterns are not supported");
                                                        d.weekday = ["short", "long", "narrow", "short"][b - 3];
                                                        break;
                                                    case "c":
                                                        if (b < 4) throw RangeError("`c..ccc` (weekday) patterns are not supported");
                                                        d.weekday = ["short", "long", "narrow", "short"][b - 3];
                                                        break;
                                                    case "a":
                                                        d.hour12 = !0;
                                                        break;
                                                    case "b":
                                                    case "B":
                                                        throw RangeError("`b/B` (period) patterns are not supported, use `a` instead");
                                                    case "h":
                                                        d.hourCycle = "h12", d.hour = ["numeric", "2-digit"][b - 1];
                                                        break;
                                                    case "H":
                                                        d.hourCycle = "h23", d.hour = ["numeric", "2-digit"][b - 1];
                                                        break;
                                                    case "K":
                                                        d.hourCycle = "h11", d.hour = ["numeric", "2-digit"][b - 1];
                                                        break;
                                                    case "k":
                                                        d.hourCycle = "h24", d.hour = ["numeric", "2-digit"][b - 1];
                                                        break;
                                                    case "j":
                                                    case "J":
                                                    case "C":
                                                        throw RangeError("`j/J/C` (hour) patterns are not supported, use `h/H/K/k` instead");
                                                    case "m":
                                                        d.minute = ["numeric", "2-digit"][b - 1];
                                                        break;
                                                    case "s":
                                                        d.second = ["numeric", "2-digit"][b - 1];
                                                        break;
                                                    case "S":
                                                    case "A":
                                                        throw RangeError("`S/A` (second) patterns are not supported, use `s` instead");
                                                    case "z":
                                                        d.timeZoneName = b < 4 ? "short" : "long";
                                                        break;
                                                    case "Z":
                                                    case "O":
                                                    case "v":
                                                    case "V":
                                                    case "X":
                                                    case "x":
                                                        throw RangeError("`Z/O/v/V/X/x` (timeZone) patterns are not supported, use `z` instead")
                                                }
                                                return ""
                                            }), d) : {}
                                        }
                                    },
                                    err: null
                                }
                            }
                        }
                        return {
                            val: {
                                type: "number" === f ? 2 : "date" === f ? 3 : 4,
                                value: c,
                                location: e,
                                style: a?.style ?? null
                            },
                            err: null
                        }
                    }
                    case "plural":
                    case "selectordinal":
                    case "select": {
                        let e = this.clonePosition();
                        if (this.bumpSpace(), !this.bumpIf(",")) return this.error(12, D(e, {
                            ...e
                        }));
                        this.bumpSpace();
                        let g = this.parseIdentifierIfPossible(),
                            h = 0;
                        if ("select" !== f && "offset" === g.value) {
                            if (!this.bumpIf(":")) return this.error(13, D(this.clonePosition(), this.clonePosition()));
                            this.bumpSpace();
                            let a = this.tryParseDecimalInteger(13, 14);
                            if (a.err) return a;
                            this.bumpSpace(), g = this.parseIdentifierIfPossible(), h = a.val
                        }
                        let i = this.tryParsePluralOrSelectOptions(a, f, b, g);
                        if (i.err) return i;
                        let j = this.tryParseArgumentClose(d);
                        if (j.err) return j;
                        let k = D(d, this.clonePosition());
                        if ("select" === f) return {
                            val: {
                                type: 5,
                                value: c,
                                options: H(i.val),
                                location: k
                            },
                            err: null
                        };
                        return {
                            val: {
                                type: 6,
                                value: c,
                                options: H(i.val),
                                offset: h,
                                pluralType: "plural" === f ? "cardinal" : "ordinal",
                                location: k
                            },
                            err: null
                        }
                    }
                    default:
                        return this.error(5, D(e, g))
                }
            }
            tryParseArgumentClose(a) {
                return this.isEOF() || 125 !== this.char() ? this.error(1, D(a, this.clonePosition())) : (this.bump(), {
                    val: !0,
                    err: null
                })
            }
            parseSimpleArgStyleIfPossible() {
                let a = 0,
                    b = this.clonePosition();
                for (; !this.isEOF();) switch (this.char()) {
                    case 39: {
                        this.bump();
                        let a = this.clonePosition();
                        if (!this.bumpUntil("'")) return this.error(11, D(a, this.clonePosition()));
                        this.bump();
                        break
                    }
                    case 123:
                        a += 1, this.bump();
                        break;
                    case 125:
                        if (!(a > 0)) return {
                            val: this.message.slice(b.offset, this.offset()),
                            err: null
                        };
                        a -= 1;
                        break;
                    default:
                        this.bump()
                }
                return {
                    val: this.message.slice(b.offset, this.offset()),
                    err: null
                }
            }
            parseNumberSkeletonFromString(a, b) {
                let c = [];
                try {
                    c = function(a) {
                        if (0 === a.length) throw Error("Number skeleton cannot be empty");
                        let b = a.split(o).filter(a => a.length > 0),
                            c = [];
                        for (let a of b) {
                            let b = a.split("/");
                            if (0 === b.length) throw Error("Invalid number skeleton");
                            let [d, ...e] = b;
                            for (let a of e)
                                if (0 === a.length) throw Error("Invalid number skeleton");
                            c.push({
                                stem: d,
                                options: e
                            })
                        }
                        return c
                    }(a)
                } catch {
                    return this.error(7, b)
                }
                return {
                    val: {
                        type: 0,
                        tokens: c,
                        location: b,
                        parsedOptions: this.shouldParseSkeletons ? function(a) {
                            let b = {};
                            for (let c of a) {
                                switch (c.stem) {
                                    case "percent":
                                    case "%":
                                        b.style = "percent";
                                        continue;
                                    case "%x100":
                                        b.style = "percent", b.scale = 100;
                                        continue;
                                    case "currency":
                                        b.style = "currency", b.currency = c.options[0];
                                        continue;
                                    case "group-off":
                                    case ",_":
                                        b.useGrouping = !1;
                                        continue;
                                    case "precision-integer":
                                    case ".":
                                        b.maximumFractionDigits = 0;
                                        continue;
                                    case "measure-unit":
                                    case "unit":
                                        b.style = "unit", b.unit = c.options[0].replace(/^(.*?)-/, "");
                                        continue;
                                    case "compact-short":
                                    case "K":
                                        b.notation = "compact", b.compactDisplay = "short";
                                        continue;
                                    case "compact-long":
                                    case "KK":
                                        b.notation = "compact", b.compactDisplay = "long";
                                        continue;
                                    case "scientific":
                                        b = {
                                            ...b,
                                            notation: "scientific",
                                            ...c.options.reduce((a, b) => ({
                                                ...a,
                                                ...v(b)
                                            }), {})
                                        };
                                        continue;
                                    case "engineering":
                                        b = {
                                            ...b,
                                            notation: "engineering",
                                            ...c.options.reduce((a, b) => ({
                                                ...a,
                                                ...v(b)
                                            }), {})
                                        };
                                        continue;
                                    case "notation-simple":
                                        b.notation = "standard";
                                        continue;
                                    case "unit-width-narrow":
                                        b.currencyDisplay = "narrowSymbol", b.unitDisplay = "narrow";
                                        continue;
                                    case "unit-width-short":
                                        b.currencyDisplay = "code", b.unitDisplay = "short";
                                        continue;
                                    case "unit-width-full-name":
                                        b.currencyDisplay = "name", b.unitDisplay = "long";
                                        continue;
                                    case "unit-width-iso-code":
                                        b.currencyDisplay = "symbol";
                                        continue;
                                    case "scale":
                                        b.scale = parseFloat(c.options[0]);
                                        continue;
                                    case "rounding-mode-floor":
                                        b.roundingMode = "floor";
                                        continue;
                                    case "rounding-mode-ceiling":
                                        b.roundingMode = "ceil";
                                        continue;
                                    case "rounding-mode-down":
                                        b.roundingMode = "trunc";
                                        continue;
                                    case "rounding-mode-up":
                                        b.roundingMode = "expand";
                                        continue;
                                    case "rounding-mode-half-even":
                                        b.roundingMode = "halfEven";
                                        continue;
                                    case "rounding-mode-half-down":
                                        b.roundingMode = "halfTrunc";
                                        continue;
                                    case "rounding-mode-half-up":
                                        b.roundingMode = "halfExpand";
                                        continue;
                                    case "integer-width":
                                        if (c.options.length > 1) throw RangeError("integer-width stems only accept a single optional option");
                                        c.options[0].replace(r, function(a, c, d, e, f, g) {
                                            if (c) b.minimumIntegerDigits = d.length;
                                            else if (e && f) throw Error("We currently do not support maximum integer digits");
                                            else if (g) throw Error("We currently do not support exact integer digits");
                                            return ""
                                        });
                                        continue
                                }
                                if (s.test(c.stem)) {
                                    b.minimumIntegerDigits = c.stem.length;
                                    continue
                                }
                                if (p.test(c.stem)) {
                                    if (c.options.length > 1) throw RangeError("Fraction-precision stems only accept a single optional option");
                                    c.stem.replace(p, function(a, c, d, e, f, g) {
                                        return "*" === d ? b.minimumFractionDigits = c.length : e && "#" === e[0] ? b.maximumFractionDigits = e.length : f && g ? (b.minimumFractionDigits = f.length, b.maximumFractionDigits = f.length + g.length) : (b.minimumFractionDigits = c.length, b.maximumFractionDigits = c.length), ""
                                    });
                                    let a = c.options[0];
                                    "w" === a ? b = {
                                        ...b,
                                        trailingZeroDisplay: "stripIfInteger"
                                    } : a && (b = {
                                        ...b,
                                        ...t(a)
                                    });
                                    continue
                                }
                                if (q.test(c.stem)) {
                                    b = {
                                        ...b,
                                        ...t(c.stem)
                                    };
                                    continue
                                }
                                let a = u(c.stem);
                                a && (b = {
                                    ...b,
                                    ...a
                                });
                                let d = function(a) {
                                    let b;
                                    if ("E" === a[0] && "E" === a[1] ? (b = {
                                            notation: "engineering"
                                        }, a = a.slice(2)) : "E" === a[0] && (b = {
                                            notation: "scientific"
                                        }, a = a.slice(1)), b) {
                                        let c = a.slice(0, 2);
                                        if ("+!" === c ? (b.signDisplay = "always", a = a.slice(2)) : "+?" === c && (b.signDisplay = "exceptZero", a = a.slice(2)), !s.test(a)) throw Error("Malformed concise eng/scientific notation");
                                        b.minimumIntegerDigits = a.length
                                    }
                                    return b
                                }(c.stem);
                                d && (b = {
                                    ...b,
                                    ...d
                                })
                            }
                            return b
                        }(c) : {}
                    },
                    err: null
                }
            }
            tryParsePluralOrSelectOptions(a, b, c, d) {
                let e = !1,
                    f = [],
                    g = new Set,
                    {
                        value: h,
                        location: i
                    } = d;
                for (;;) {
                    if (0 === h.length) {
                        let a = this.clonePosition();
                        if ("select" !== b && this.bumpIf("=")) {
                            let b = this.tryParseDecimalInteger(16, 19);
                            if (b.err) return b;
                            i = D(a, this.clonePosition()), h = this.message.slice(a.offset, this.offset())
                        } else break
                    }
                    if (g.has(h)) return this.error("select" === b ? 21 : 20, i);
                    "other" === h && (e = !0), this.bumpSpace();
                    let d = this.clonePosition();
                    if (!this.bumpIf("{")) return this.error("select" === b ? 17 : 18, D(this.clonePosition(), this.clonePosition()));
                    let j = this.parseMessage(a + 1, b, c);
                    if (j.err) return j;
                    let k = this.tryParseArgumentClose(d);
                    if (k.err) return k;
                    f.push([h, {
                        value: j.val,
                        location: D(d, this.clonePosition())
                    }]), g.add(h), this.bumpSpace(), {
                        value: h,
                        location: i
                    } = this.parseIdentifierIfPossible()
                }
                return 0 === f.length ? this.error("select" === b ? 15 : 16, D(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !e ? this.error(22, D(this.clonePosition(), this.clonePosition())) : {
                    val: f,
                    err: null
                }
            }
            tryParseDecimalInteger(a, b) {
                let c = 1,
                    d = this.clonePosition();
                this.bumpIf("+") || this.bumpIf("-") && (c = -1);
                let e = !1,
                    f = 0;
                for (; !this.isEOF();) {
                    let a = this.char();
                    if (a >= 48 && a <= 57) e = !0, f = 10 * f + (a - 48), this.bump();
                    else break
                }
                let g = D(d, this.clonePosition());
                return e ? Number.isSafeInteger(f *= c) ? {
                    val: f,
                    err: null
                } : this.error(b, g) : this.error(a, g)
            }
            offset() {
                return this.position.offset
            }
            isEOF() {
                return this.offset() === this.message.length
            }
            clonePosition() {
                return {
                    offset: this.position.offset,
                    line: this.position.line,
                    column: this.position.column
                }
            }
            char() {
                let a = this.position.offset;
                if (a >= this.message.length) throw Error("out of bound");
                let b = this.message.codePointAt(a);
                if (void 0 === b) throw Error(`Offset ${a} is at invalid UTF-16 code unit boundary`);
                return b
            }
            error(a, b) {
                return {
                    val: null,
                    err: {
                        kind: a,
                        message: this.message,
                        location: b
                    }
                }
            }
            bump() {
                if (this.isEOF()) return;
                let a = this.char();
                10 === a ? (this.position.line += 1, this.position.column = 1, this.position.offset += 1) : (this.position.column += 1, this.position.offset += a < 65536 ? 1 : 2)
            }
            bumpIf(a) {
                if (this.message.startsWith(a, this.offset())) {
                    for (let b = 0; b < a.length; b++) this.bump();
                    return !0
                }
                return !1
            }
            bumpUntil(a) {
                let b = this.offset(),
                    c = this.message.indexOf(a, b);
                return c >= 0 ? (this.bumpTo(c), !0) : (this.bumpTo(this.message.length), !1)
            }
            bumpTo(a) {
                if (this.offset() > a) throw Error(`targetOffset ${a} must be greater than or equal to the current offset ${this.offset()}`);
                for (a = Math.min(a, this.message.length);;) {
                    let b = this.offset();
                    if (b === a) break;
                    if (b > a) throw Error(`targetOffset ${a} is at invalid UTF-16 code unit boundary`);
                    if (this.bump(), this.isEOF()) break
                }
            }
            bumpSpace() {
                for (var a; !this.isEOF() && ((a = this.char()) >= 9 && a <= 13 || 32 === a || 133 === a || a >= 8206 && a <= 8207 || 8232 === a || 8233 === a);) this.bump()
            }
            peek() {
                if (this.isEOF()) return null;
                let a = this.char(),
                    b = this.offset();
                return this.message.charCodeAt(b + (a >= 65536 ? 2 : 1)) ?? null
            }
        };

        function M(a) {
            return a >= 97 && a <= 122 || a >= 65 && a <= 90
        }

        function N(a, b = {}) {
            let c = new L(a, b = {
                shouldParseSkeletons: !0,
                requiresOtherClause: !0,
                ...b
            }).parse();
            if (c.err) {
                let a = SyntaxError(w[c.err.kind]);
                throw a.location = c.err.location, a.originalMessage = c.err.message, a
            }
            return b?.captureLocation || function a(b) {
                b.forEach(b => {
                    if (delete b.location, 5 === b.type || 6 === b.type)
                        for (let c in b.options) delete b.options[c].location, a(b.options[c].value);
                    else 2 === b.type && x(b.style) || (3 === b.type || 4 === b.type) && y(b.style) ? delete b.style.location : 8 === b.type && a(b.children)
                })
            }(c.val), c.val
        }
        var O = class extends Error {
                constructor(a, b, c) {
                    super(a), this.code = b, this.originalMessage = c
                }
                toString() {
                    return `[formatjs Error: ${this.code}] ${this.message}`
                }
            },
            P = class extends O {
                constructor(a, b, c, d) {
                    super(`Invalid values for "${a}": "${b}". Options are "${Object.keys(c).join('", "')}"`, "INVALID_VALUE", d)
                }
            },
            Q = class extends O {
                constructor(a, b, c) {
                    super(`Value for "${a}" must be of type ${b}`, "INVALID_VALUE", c)
                }
            },
            R = class extends O {
                constructor(a, b) {
                    super(`The intl string context variable "${a}" was not provided to the string "${b}"`, "MISSING_VALUE", b)
                }
            };

        function S(a) {
            return {
                create: () => ({
                    get: b => a[b],
                    set(b, c) {
                        a[b] = c
                    }
                })
            }
        }

        function T(a) {
            return function(...a) {
                return a.filter(Boolean).join(".")
            }(a.namespace, a.key)
        }

        function U(a) {
            console.error(a)
        }(class a {
            constructor(b, c = a.defaultLocale, d, f) {
                var g;
                if (this.formatterCache = {
                        number: {},
                        dateTime: {},
                        pluralRules: {}
                    }, this.format = a => {
                        let b = this.formatToParts(a);
                        if (1 === b.length) return b[0].value;
                        let c = b.reduce((a, b) => (a.length && 0 === b.type && "string" == typeof a[a.length - 1] ? a[a.length - 1] += b.value : a.push(b.value), a), []);
                        return c.length <= 1 ? c[0] || "" : c
                    }, this.formatToParts = a => (function a(b, c, d, e, f, g, h) {
                        if (1 === b.length && 0 === b[0].type) return [{
                            type: 0,
                            value: b[0].value
                        }];
                        let i = [];
                        for (let j of b) {
                            if (0 === j.type) {
                                i.push({
                                    type: 0,
                                    value: j.value
                                });
                                continue
                            }
                            if (7 === j.type) {
                                "number" == typeof g && i.push({
                                    type: 0,
                                    value: d.getNumberFormat(c).format(g)
                                });
                                continue
                            }
                            let {
                                value: b
                            } = j;
                            if (!(f && b in f)) throw new R(b, h);
                            let k = f[b];
                            if (1 === j.type) {
                                k && "string" != typeof k && "number" != typeof k && "bigint" != typeof k || (k = "string" == typeof k || "number" == typeof k || "bigint" == typeof k ? String(k) : ""), i.push({
                                    type: +("string" != typeof k),
                                    value: k
                                });
                                continue
                            }
                            if (3 === j.type) {
                                let a = "string" == typeof j.style ? e.date[j.style] : y(j.style) ? j.style.parsedOptions : void 0;
                                i.push({
                                    type: 0,
                                    value: d.getDateTimeFormat(c, a).format(k)
                                });
                                continue
                            }
                            if (4 === j.type) {
                                let a = "string" == typeof j.style ? e.time[j.style] : y(j.style) ? j.style.parsedOptions : e.time.medium;
                                i.push({
                                    type: 0,
                                    value: d.getDateTimeFormat(c, a).format(k)
                                });
                                continue
                            }
                            if (2 === j.type) {
                                let a = "string" == typeof j.style ? e.number[j.style] : x(j.style) ? j.style.parsedOptions : void 0;
                                if (a && a.scale) {
                                    let b = a.scale || 1;
                                    if ("bigint" == typeof k) {
                                        if (!Number.isInteger(b)) throw TypeError(`Cannot apply fractional scale ${b} to bigint value. Scale must be an integer when formatting bigint.`);
                                        k *= BigInt(b)
                                    } else k *= b
                                }
                                i.push({
                                    type: 0,
                                    value: d.getNumberFormat(c, a).format(k)
                                });
                                continue
                            }
                            if (8 === j.type) {
                                let {
                                    children: b,
                                    value: k
                                } = j, l = f[k];
                                if ("function" != typeof l) throw new Q(k, "function", h);
                                let m = l(a(b, c, d, e, f, g).map(a => a.value));
                                Array.isArray(m) || (m = [m]), i.push(...m.map(a => ({
                                    type: +("string" != typeof a),
                                    value: a
                                })))
                            }
                            if (5 === j.type) {
                                let b = k,
                                    g = (Object.prototype.hasOwnProperty.call(j.options, b) ? j.options[b] : void 0) || j.options.other;
                                if (!g) throw new P(j.value, k, Object.keys(j.options), h);
                                i.push(...a(g.value, c, d, e, f));
                                continue
                            }
                            if (6 === j.type) {
                                let b = `=${k}`,
                                    g = Object.prototype.hasOwnProperty.call(j.options, b) ? j.options[b] : void 0;
                                if (!g) {
                                    if (!Intl.PluralRules) throw new O(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, "MISSING_INTL_API", h);
                                    let a = "bigint" == typeof k ? Number(k) : k,
                                        b = d.getPluralRules(c, {
                                            type: j.pluralType
                                        }).select(a - (j.offset || 0));
                                    g = (Object.prototype.hasOwnProperty.call(j.options, b) ? j.options[b] : void 0) || j.options.other
                                }
                                if (!g) throw new P(j.value, k, Object.keys(j.options), h);
                                let l = "bigint" == typeof k ? Number(k) : k;
                                i.push(...a(g.value, c, d, e, f, l - (j.offset || 0)));
                                continue
                            }
                        }
                        return i.length < 2 ? i : i.reduce((a, b) => {
                            let c = a[a.length - 1];
                            return c && 0 === c.type && 0 === b.type ? c.value += b.value : a.push(b), a
                        }, [])
                    })(this.ast, this.locales, this.formatters, this.formats, a, void 0, this.message), this.resolvedOptions = () => ({
                        locale: this.resolvedLocale?.toString() || Intl.NumberFormat.supportedLocalesOf(this.locales)[0]
                    }), this.getAst = () => this.ast, this.locales = c, this.resolvedLocale = a.resolveLocale(c), "string" == typeof b) {
                    if (this.message = b, !a.__parse) throw TypeError("IntlMessageFormat.__parse must be set to process `message` of type `string`");
                    let {
                        ...c
                    } = f || {};
                    this.ast = a.__parse(b, {
                        ...c,
                        locale: this.resolvedLocale
                    })
                } else this.ast = b;
                if (!Array.isArray(this.ast)) throw TypeError("A message must be provided as a String or AST.");
                this.formats = (g = a.formats, d ? Object.keys(g).reduce((a, b) => {
                    var c, e;
                    return a[b] = (c = g[b], (e = d[b]) ? {
                        ...c,
                        ...e,
                        ...Object.keys(c).reduce((a, b) => (a[b] = {
                            ...c[b],
                            ...e[b]
                        }, a), {})
                    } : c), a
                }, {
                    ...g
                }) : g), this.formatters = f && f.formatters || function(a = {
                    number: {},
                    dateTime: {},
                    pluralRules: {}
                }) {
                    return {
                        getNumberFormat: e((...a) => new Intl.NumberFormat(...a), {
                            cache: S(a.number),
                            strategy: k.variadic
                        }),
                        getDateTimeFormat: e((...a) => new Intl.DateTimeFormat(...a), {
                            cache: S(a.dateTime),
                            strategy: k.variadic
                        }),
                        getPluralRules: e((...a) => new Intl.PluralRules(...a), {
                            cache: S(a.pluralRules),
                            strategy: k.variadic
                        })
                    }
                }(this.formatterCache)
            }
            static {
                this.memoizedDefaultLocale = null
            }
            static get defaultLocale() {
                return a.memoizedDefaultLocale || (a.memoizedDefaultLocale = new Intl.NumberFormat().resolvedOptions().locale), a.memoizedDefaultLocale
            }
            static {
                this.resolveLocale = a => {
                    if (void 0 === Intl.Locale) return;
                    let b = Intl.NumberFormat.supportedLocalesOf(a);
                    return new Intl.Locale(b.length > 0 ? b[0] : "string" == typeof a ? a : a[0])
                }
            }
            static {
                this.__parse = N
            }
            static {
                this.formats = {
                    number: {
                        integer: {
                            maximumFractionDigits: 0
                        },
                        currency: {
                            style: "currency"
                        },
                        percent: {
                            style: "percent"
                        }
                    },
                    date: {
                        short: {
                            month: "numeric",
                            day: "numeric",
                            year: "2-digit"
                        },
                        medium: {
                            month: "short",
                            day: "numeric",
                            year: "numeric"
                        },
                        long: {
                            month: "long",
                            day: "numeric",
                            year: "numeric"
                        },
                        full: {
                            weekday: "long",
                            month: "long",
                            day: "numeric",
                            year: "numeric"
                        }
                    },
                    time: {
                        short: {
                            hour: "numeric",
                            minute: "numeric"
                        },
                        medium: {
                            hour: "numeric",
                            minute: "numeric",
                            second: "numeric"
                        },
                        long: {
                            hour: "numeric",
                            minute: "numeric",
                            second: "numeric",
                            timeZoneName: "short"
                        },
                        full: {
                            hour: "numeric",
                            minute: "numeric",
                            second: "numeric",
                            timeZoneName: "short"
                        }
                    }
                }
            }
        });
        var V = a.i(303998);
        let W = (0, d.createContext)(void 0);
        a.s(["R", 0, function({
            children: a,
            formats: b,
            getMessageFallback: c,
            locale: e,
            messages: f,
            now: g,
            onError: h,
            timeZone: i
        }) {
            let j = (0, d.useContext)(W),
                k = (0, d.useMemo)(() => j?.cache || {
                    dateTime: {},
                    number: {},
                    message: {},
                    relativeTime: {},
                    pluralRules: {},
                    list: {},
                    displayNames: {}
                }, [e, j?.cache]),
                l = (0, d.useMemo)(() => j?.formatters || {
                    getDateTimeFormat: m(Intl.DateTimeFormat, k.dateTime),
                    getNumberFormat: m(Intl.NumberFormat, k.number),
                    getPluralRules: m(Intl.PluralRules, k.pluralRules),
                    getRelativeTimeFormat: m(Intl.RelativeTimeFormat, k.relativeTime),
                    getListFormat: m(Intl.ListFormat, k.list),
                    getDisplayNames: m(Intl.DisplayNames, k.displayNames)
                }, [k, j?.formatters]),
                n = (0, d.useMemo)(() => ({
                    ... function({
                        formats: a,
                        getMessageFallback: b,
                        messages: c,
                        onError: d,
                        ...e
                    }) {
                        return {
                            ...e,
                            formats: a || void 0,
                            messages: c || void 0,
                            onError: d || U,
                            getMessageFallback: b || T
                        }
                    }({
                        locale: e,
                        formats: void 0 === b ? j?.formats : b,
                        getMessageFallback: c || j?.getMessageFallback,
                        messages: void 0 === f ? j?.messages : f,
                        now: g || j?.now,
                        onError: h || j?.onError,
                        timeZone: i || j?.timeZone
                    }),
                    formatters: l,
                    cache: k
                }), [k, b, l, c, e, f, g, h, j, i]);
            return (0, V.jsx)(W.Provider, {
                value: n,
                children: a
            })
        }, "X", 0, function() {
            return function() {
                let a = (0, d.useContext)(W);
                if (!a) throw Error(void 0);
                return a
            }().locale
        }], 81052)
    }, 847764, a => {
        var b = a.i(53432),
            c = a.i(278582);
        a.s(["f", 0, function(a) {
            return function(d) {
                if ("string" == typeof d.href && d.href.startsWith("//")) {
                    let {
                        locale: a,
                        ...e
                    } = d;
                    return (0, c.createElement)(b.default, e)
                }
                return (0, c.createElement)(a, d)
            }
        }])
    }]);
})()

//# debugId=4acc6a9e-fa9c-613f-de4d-7ac8e44cd13e