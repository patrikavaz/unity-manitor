;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "1128ad1f-b3c0-3097-f34a-6c87fa327c9e")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, (() => {
    "use strict";
    return [688745, a => {
        var b = a.i(57271),
            c = a.i(399086);
        let d = /^00-([0-9a-f]{32})-([0-9a-f]{16})-([0-9a-f]{2})$/;
        a.s(["c", 0, "hexagon:hydrated", "n", 0, (a, e, f) => {
            let g, h, i, j, k, l, m = (a => {
                    let e = a.serverTiming?.find(a => "traceparent" === a.name)?.description,
                        f = e?.match(d);
                    if (!f) return;
                    let [, g, h, i] = f;
                    return c.f.setSpanContext(b.C, {
                        traceId: g,
                        spanId: h,
                        traceFlags: parseInt(i, 16),
                        isRemote: !0
                    })
                })(e) ?? b.C,
                n = Math.max(e.loadEventEnd, f ?? 0),
                o = a.startSpan("documentLoad", {
                    startTime: (g = e.startTime, performance.timeOrigin + g),
                    attributes: {
                        "url.full": e.name
                    }
                }, m),
                p = c.f.setSpan(m, o);
            if (a.startSpan("documentFetch", {
                    startTime: (h = e.fetchStart, performance.timeOrigin + h)
                }, p).end((i = e.responseEnd, performance.timeOrigin + i)), void 0 !== f && f >= e.responseEnd) {
                let b;
                a.startSpan("hydration", {
                    startTime: (b = e.responseEnd, performance.timeOrigin + b)
                }, p).end(performance.timeOrigin + f)
            } else void 0 !== f && o.addEvent("hydrated", performance.timeOrigin + f);
            o.addEvent("domInteractive", (j = e.domInteractive, performance.timeOrigin + j)), o.addEvent("domContentLoaded", (k = e.domContentLoadedEventEnd, performance.timeOrigin + k)), o.addEvent("load", (l = e.loadEventEnd, performance.timeOrigin + l)), o.end(performance.timeOrigin + n)
        }])
    }, 843152, 321611, 130252, 131007, 466540, 271784, a => {
        var b, c, d, e, f = a.i(27479),
            g = a.i(336092);
        class h {
            constructor(a) {
                this._namespace = a.namespace || "DiagComponentLogger"
            }
            debug(...a) {
                return i("debug", this._namespace, a)
            }
            error(...a) {
                return i("error", this._namespace, a)
            }
            info(...a) {
                return i("info", this._namespace, a)
            }
            warn(...a) {
                return i("warn", this._namespace, a)
            }
            verbose(...a) {
                return i("verbose", this._namespace, a)
            }
        }

        function i(a, b, c) {
            let d = (0, g.S)("diag");
            if (d) return d[a](b, ...c)
        }(b = d || (d = {}))[b.NONE = 0] = "NONE", b[b.ERROR = 30] = "ERROR", b[b.WARN = 50] = "WARN", b[b.INFO = 60] = "INFO", b[b.DEBUG = 70] = "DEBUG", b[b.VERBOSE = 80] = "VERBOSE", b[b.ALL = 9999] = "ALL", a.s(["f", 0, d], 321611);
        class j {
            static instance() {
                return this._instance || (this._instance = new j), this._instance
            }
            constructor() {
                function a(a) {
                    return function(...b) {
                        let c = (0, g.S)("diag");
                        if (c) return c[a](...b)
                    }
                }
                let b = this;
                b.setLogger = (a, c = {
                    logLevel: d.INFO
                }) => {
                    var e, f, h;
                    if (a === b) {
                        let a = Error("Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation");
                        return b.error(null != (e = a.stack) ? e : a.message), !1
                    }
                    "number" == typeof c && (c = {
                        logLevel: c
                    });
                    let i = (0, g.S)("diag"),
                        j = function(a, b) {
                            function c(c, d) {
                                let e = b[c];
                                return "function" == typeof e && a >= d ? e.bind(b) : function() {}
                            }
                            return a < d.NONE ? a = d.NONE : a > d.ALL && (a = d.ALL), b = b || {}, {
                                error: c("error", d.ERROR),
                                warn: c("warn", d.WARN),
                                info: c("info", d.INFO),
                                debug: c("debug", d.DEBUG),
                                verbose: c("verbose", d.VERBOSE)
                            }
                        }(null != (f = c.logLevel) ? f : d.INFO, a);
                    if (i && !c.suppressOverrideMessage) {
                        let a = null != (h = Error().stack) ? h : "<failed to generate stacktrace>";
                        i.warn(`Current logger will be overwritten from ${a}`), j.warn(`Current logger will overwrite one already registered from ${a}`)
                    }
                    return (0, g.P)("diag", j, b, !0)
                }, b.disable = () => {
                    (0, g.Y)("diag", b)
                }, b.createComponentLogger = a => new h(a), b.verbose = a("verbose"), b.debug = a("debug"), b.info = a("info"), b.warn = a("warn"), b.error = a("error")
            }
        }
        a.s(["f", 0, j], 130252);
        let k = "context",
            l = new f.f;
        a.s(["f", 0, class a {
            static getInstance() {
                return this._instance || (this._instance = new a), this._instance
            }
            setGlobalContextManager(a) {
                return (0, g.P)(k, a, j.instance())
            }
            active() {
                return this._getContextManager().active()
            }
            with(a, b, c, ...d) {
                return this._getContextManager().with(a, b, c, ...d)
            }
            bind(a, b) {
                return this._getContextManager().bind(a, b)
            }
            _getContextManager() {
                return (0, g.S)(k) || l
            }
            disable() {
                this._getContextManager().disable(), (0, g.Y)(k, j.instance())
            }
        }], 843152), (c = e || (e = {}))[c.NONE = 0] = "NONE", c[c.SAMPLED = 1] = "SAMPLED", a.s(["f", 0, e], 131007);
        let m = "0000000000000000",
            n = "00000000000000000000000000000000",
            o = {
                traceId: n,
                spanId: m,
                traceFlags: e.NONE
            };
        a.s(["P", 0, n, "c", 0, o, "g", 0, m], 466540), a.s(["f", 0, class {
            constructor(a = o) {
                this._spanContext = a
            }
            spanContext() {
                return this._spanContext
            }
            setAttribute(a, b) {
                return this
            }
            setAttributes(a) {
                return this
            }
            addEvent(a, b) {
                return this
            }
            addLink(a) {
                return this
            }
            addLinks(a) {
                return this
            }
            setStatus(a) {
                return this
            }
            updateName(a) {
                return this
            }
            end(a) {}
            isRecording() {
                return !1
            }
            recordException(a, b) {}
        }], 271784)
    }, 27479, a => {
        var b = a.i(57271);
        a.s(["f", 0, class {
            active() {
                return b.C
            }
            with(a, b, c, ...d) {
                return b.call(c, ...d)
            }
            bind(a, b) {
                return b
            }
            enable() {
                return this
            }
            disable() {
                return this
            }
        }])
    }, 57271, a => {
        let b = new class a {
            constructor(b) {
                let c = this;
                c._currentContext = b ? new Map(b) : new Map, c.getValue = a => c._currentContext.get(a), c.setValue = (b, d) => {
                    let e = new a(c._currentContext);
                    return e._currentContext.set(b, d), e
                }, c.deleteValue = b => {
                    let d = new a(c._currentContext);
                    return d._currentContext.delete(b), d
                }
            }
        };
        a.s(["C", 0, b, "z", 0, function(a) {
            return Symbol.for(a)
        }])
    }, 336092, a => {
        let b = "1.9.1",
            c = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/,
            d = function(a) {
                let b = new Set([a]),
                    d = new Set,
                    e = a.match(c);
                if (!e) return () => !1;
                let f = {
                    major: +e[1],
                    minor: +e[2],
                    patch: +e[3],
                    prerelease: e[4]
                };
                if (null != f.prerelease) return function(b) {
                    return b === a
                };

                function g(a) {
                    return d.add(a), !1
                }
                return function(a) {
                    if (b.has(a)) return !0;
                    if (d.has(a)) return !1;
                    let e = a.match(c);
                    if (!e) return g(a);
                    let h = {
                        major: +e[1],
                        minor: +e[2],
                        patch: +e[3],
                        prerelease: e[4]
                    };
                    if (null != h.prerelease || f.major !== h.major) return g(a);
                    if (0 === f.major) return f.minor === h.minor && f.patch <= h.patch ? (b.add(a), !0) : g(a);
                    return f.minor <= h.minor ? (b.add(a), !0) : g(a)
                }
            }(b),
            e = b.split(".")[0],
            f = Symbol.for(`opentelemetry.js.api.${e}`),
            g = "object" == typeof globalThis ? globalThis : "object" == typeof self ? self : "object" == typeof window ? window : a.g;
        a.s(["P", 0, function(a, c, d, e = !1) {
            var h;
            let i = g[f] = null != (h = g[f]) ? h : {
                version: b
            };
            if (!e && i[a]) {
                let b = Error(`@opentelemetry/api: Attempted duplicate registration of API: ${a}`);
                return d.error(b.stack || b.message), !1
            }
            if (i.version !== b) {
                let c = Error(`@opentelemetry/api: Registration of version v${i.version} for ${a} does not match previously registered API v${b}`);
                return d.error(c.stack || c.message), !1
            }
            return i[a] = c, d.debug(`@opentelemetry/api: Registered a global for ${a} v${b}.`), !0
        }, "S", 0, function(a) {
            var b, c;
            let e = null == (b = g[f]) ? void 0 : b.version;
            if (e && d(e)) return null == (c = g[f]) ? void 0 : c[a]
        }, "Y", 0, function(a, c) {
            c.debug(`@opentelemetry/api: Unregistering a global for ${a} v${b}.`);
            let d = g[f];
            d && delete d[a]
        }], 336092)
    }, 399086, a => {
        var b = a.i(336092),
            c = a.i(843152),
            d = a.i(814003),
            e = a.i(271784),
            f = a.i(708331);
        let g = c.f.getInstance();
        class h {
            startSpan(a, b, c = g.active()) {
                var h;
                if (null == b ? void 0 : b.root) return new e.f;
                let i = c && (0, d.A)(c);
                return null !== (h = i) && "object" == typeof h && "spanId" in h && "string" == typeof h.spanId && "traceId" in h && "string" == typeof h.traceId && "traceFlags" in h && "number" == typeof h.traceFlags && (0, f.e)(i) ? new e.f(i) : new e.f
            }
            startActiveSpan(a, b, c, e) {
                let f, h, i;
                if (arguments.length < 2) return;
                2 == arguments.length ? i = b : 3 == arguments.length ? (f = b, i = c) : (f = b, h = c, i = e);
                let j = null != h ? h : g.active(),
                    k = this.startSpan(a, f, j),
                    l = (0, d.k)(j, k);
                return g.with(l, i, void 0, k)
            }
        }
        let i = new h;
        class j {
            constructor(a, b, c, d) {
                this._provider = a, this.name = b, this.version = c, this.options = d
            }
            startSpan(a, b, c) {
                return this._getTracer().startSpan(a, b, c)
            }
            startActiveSpan(a, b, c, d) {
                let e = this._getTracer();
                return Reflect.apply(e.startActiveSpan, e, arguments)
            }
            _getTracer() {
                if (this._delegate) return this._delegate;
                let a = this._provider.getDelegateTracer(this.name, this.version, this.options);
                return a ? (this._delegate = a, this._delegate) : i
            }
        }
        let k = new class {
            getTracer(a, b, c) {
                return new h
            }
        };
        class l {
            getTracer(a, b, c) {
                var d;
                return null != (d = this.getDelegateTracer(a, b, c)) ? d : new j(this, a, b, c)
            }
            getDelegate() {
                var a;
                return null != (a = this._delegate) ? a : k
            }
            setDelegate(a) {
                this._delegate = a
            }
            getDelegateTracer(a, b, c) {
                var d;
                return null == (d = this._delegate) ? void 0 : d.getTracer(a, b, c)
            }
        }
        var m = a.i(130252);
        let n = "trace",
            o = (class a {
                constructor() {
                    this._proxyTracerProvider = new l, this.wrapSpanContext = f.o, this.isSpanContextValid = f.e, this.deleteSpan = d.K, this.getSpan = d.Z, this.getActiveSpan = d.i, this.getSpanContext = d.A, this.setSpan = d.k, this.setSpanContext = d.B
                }
                static getInstance() {
                    return this._instance || (this._instance = new a), this._instance
                }
                setGlobalTracerProvider(a) {
                    let c = (0, b.P)(n, this._proxyTracerProvider, m.f.instance());
                    return c && this._proxyTracerProvider.setDelegate(a), c
                }
                getTracerProvider() {
                    return (0, b.S)(n) || this._proxyTracerProvider
                }
                getTracer(a, b) {
                    return this.getTracerProvider().getTracer(a, b)
                }
                disable() {
                    (0, b.Y)(n, m.f.instance()), this._proxyTracerProvider = new l
                }
            }).getInstance();
        a.s(["f", 0, o], 399086)
    }, 814003, a => {
        var b = a.i(57271),
            c = a.i(271784),
            d = a.i(843152);
        let e = (0, b.z)("OpenTelemetry Context Key SPAN");

        function f(a) {
            return a.getValue(e) || void 0
        }

        function g(a, b) {
            return a.setValue(e, b)
        }
        a.s(["A", 0, function(a) {
            var b;
            return null == (b = f(a)) ? void 0 : b.spanContext()
        }, "B", 0, function(a, b) {
            return g(a, new c.f(b))
        }, "K", 0, function(a) {
            return a.deleteValue(e)
        }, "Z", 0, f, "i", 0, function() {
            return f(d.f.getInstance().active())
        }, "k", 0, g])
    }, 708331, a => {
        var b = a.i(466540),
            c = a.i(271784);
        let d = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1]);

        function e(a, b) {
            if ("string" != typeof a || a.length !== b) return !1;
            let c = 0;
            for (let b = 0; b < a.length; b += 4) c += (0 | d[a.charCodeAt(b)]) + (0 | d[a.charCodeAt(b + 1)]) + (0 | d[a.charCodeAt(b + 2)]) + (0 | d[a.charCodeAt(b + 3)]);
            return c === b
        }

        function f(a) {
            return e(a, 32) && a !== b.P
        }
        a.s(["e", 0, function(a) {
            var c;
            return f(a.traceId) && e(c = a.spanId, 16) && c !== b.g
        }, "k", 0, f, "o", 0, function(a) {
            return new c.f(a)
        }])
    }, 813061, (a, b, c) => {
        var d, e;
        b.exports = (null == (d = a.g.process) ? void 0 : d.env) && "object" == typeof(null == (e = a.g.process) ? void 0 : e.env) ? a.g.process : a.r(142857)
    }, 666849, (a, b, c) => {
        Object.defineProperty(c, "__esModule", {
            value: !0
        }), Object.defineProperty(c, "setAttributesFromProps", {
            enumerable: !0,
            get: function() {
                return g
            }
        });
        let d = {
                acceptCharset: "accept-charset",
                className: "class",
                htmlFor: "for",
                httpEquiv: "http-equiv",
                noModule: "noModule"
            },
            e = ["onLoad", "onReady", "dangerouslySetInnerHTML", "children", "onError", "strategy", "stylesheets"];

        function f(a) {
            return ["async", "defer", "noModule"].includes(a)
        }

        function g(a, b) {
            for (let [c, g] of Object.entries(b)) {
                if (!b.hasOwnProperty(c) || e.includes(c) || void 0 === g) continue;
                let h = d[c] || c.toLowerCase();
                "SCRIPT" === a.tagName && f(h) ? a[h] = !!g : a.setAttribute(h, String(g)), (!1 === g || "SCRIPT" === a.tagName && f(h) && (!g || "false" === g)) && (a.setAttribute(h, ""), a.removeAttribute(h))
            }
        }("function" == typeof c.default || "object" == typeof c.default && null !== c.default) && void 0 === c.default.__esModule && (Object.defineProperty(c.default, "__esModule", {
            value: !0
        }), Object.assign(c.default, c), b.exports = c.default)
    }, 131972, (a, b, c) => {
        var d = a.r(278582);

        function e(a) {
            var b = "https://react.dev/errors/" + a;
            if (1 < arguments.length) {
                b += "?args[]=" + encodeURIComponent(arguments[1]);
                for (var c = 2; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c])
            }
            return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
        }

        function f() {}
        var g = {
                d: {
                    f: f,
                    r: function() {
                        throw Error(e(522))
                    },
                    D: f,
                    C: f,
                    L: f,
                    m: f,
                    X: f,
                    S: f,
                    M: f
                },
                p: 0,
                findDOMNode: null
            },
            h = Symbol.for("react.portal"),
            i = Symbol.for("react.recoverable"),
            j = Symbol.for("react.optimistic_key"),
            k = d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;

        function l(a, b) {
            return "font" === a ? "" : "string" == typeof b ? "use-credentials" === b ? b : "" : void 0
        }
        c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = g, c.browser = function(a) {
            return {
                $$typeof: i,
                _reason: a
            }
        }, c.createPortal = function(a, b) {
            var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
            if (!b || 1 !== b.nodeType && 9 !== b.nodeType && 11 !== b.nodeType) throw Error(e(299));
            return function(a, b, c) {
                var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
                return {
                    $$typeof: h,
                    key: null == d ? null : d === j ? j : "" + d,
                    children: a,
                    containerInfo: b,
                    implementation: c
                }
            }(a, b, null, c)
        }, c.flushSync = function(a) {
            var b = k.T,
                c = g.p;
            try {
                if (k.T = null, g.p = 2, a) return a()
            } finally {
                k.T = b, g.p = c, g.d.f()
            }
        }, c.preconnect = function(a, b) {
            "string" == typeof a && (b = b ? "string" == typeof(b = b.crossOrigin) ? "use-credentials" === b ? b : "" : void 0 : null, g.d.C(a, b))
        }, c.prefetchDNS = function(a) {
            "string" == typeof a && g.d.D(a)
        }, c.preinit = function(a, b) {
            if ("string" == typeof a && b && "string" == typeof b.as) {
                var c = b.as,
                    d = l(c, b.crossOrigin),
                    e = "string" == typeof b.integrity ? b.integrity : void 0,
                    f = "string" == typeof b.fetchPriority ? b.fetchPriority : void 0;
                "style" === c ? g.d.S(a, "string" == typeof b.precedence ? b.precedence : void 0, {
                    crossOrigin: d,
                    integrity: e,
                    fetchPriority: f
                }) : "script" === c && g.d.X(a, {
                    crossOrigin: d,
                    integrity: e,
                    fetchPriority: f,
                    nonce: "string" == typeof b.nonce ? b.nonce : void 0
                })
            }
        }, c.preinitModule = function(a, b) {
            if ("string" == typeof a)
                if ("object" == typeof b && null !== b) {
                    if (null == b.as || "script" === b.as) {
                        var c = l(b.as, b.crossOrigin);
                        g.d.M(a, {
                            crossOrigin: c,
                            integrity: "string" == typeof b.integrity ? b.integrity : void 0,
                            nonce: "string" == typeof b.nonce ? b.nonce : void 0,
                            fetchPriority: "string" == typeof b.fetchPriority ? b.fetchPriority : void 0
                        })
                    }
                } else null == b && g.d.M(a)
        }, c.preload = function(a, b) {
            if ("string" == typeof a && "object" == typeof b && null !== b && "string" == typeof b.as) {
                var c = b.as,
                    d = l(c, b.crossOrigin);
                g.d.L(a, c, {
                    crossOrigin: d,
                    integrity: "string" == typeof b.integrity ? b.integrity : void 0,
                    nonce: "string" == typeof b.nonce ? b.nonce : void 0,
                    type: "string" == typeof b.type ? b.type : void 0,
                    fetchPriority: "string" == typeof b.fetchPriority ? b.fetchPriority : void 0,
                    referrerPolicy: "string" == typeof b.referrerPolicy ? b.referrerPolicy : void 0,
                    imageSrcSet: "string" == typeof b.imageSrcSet ? b.imageSrcSet : void 0,
                    imageSizes: "string" == typeof b.imageSizes ? b.imageSizes : void 0,
                    media: "string" == typeof b.media ? b.media : void 0
                })
            }
        }, c.preloadModule = function(a, b) {
            if ("string" == typeof a)
                if (b) {
                    var c = l(b.as, b.crossOrigin);
                    g.d.m(a, {
                        as: "string" == typeof b.as && "script" !== b.as ? b.as : void 0,
                        crossOrigin: c,
                        integrity: "string" == typeof b.integrity ? b.integrity : void 0,
                        nonce: "string" == typeof b.nonce ? b.nonce : void 0,
                        fetchPriority: "string" == typeof b.fetchPriority ? b.fetchPriority : void 0
                    })
                } else g.d.m(a)
        }, c.requestFormReset = function(a) {
            g.d.r(a)
        }, c.unstable_batchedUpdates = function(a, b) {
            return a(b)
        }, c.useFormState = function(a, b, c) {
            return k.H.useFormState(a, b, c)
        }, c.useFormStatus = function() {
            return k.H.useHostTransitionStatus()
        }, c.version = "19.3.0-canary-89d7b2b4-20261123"
    }, 309590, (a, b, c) => {
        ! function a() {
            if ("u" > typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" == typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE) try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)
            } catch (a) {
                console.error(a)
            }
        }(), b.exports = a.r(131972)
    }, 967366, (a, b, c) => {
        var d = Symbol.for("react.transitional.element");

        function e(a, b, c) {
            var e = null;
            if (void 0 !== c && (e = "" + c), void 0 !== b.key && (e = "" + b.key), "key" in b)
                for (var f in c = {}, b) "key" !== f && (c[f] = b[f]);
            else c = b;
            return {
                $$typeof: d,
                type: a,
                key: e,
                ref: void 0 !== (b = c.ref) ? b : null,
                props: c
            }
        }
        c.Fragment = Symbol.for("react.fragment"), c.jsx = e, c.jsxs = e
    }, 79253, (a, b, c) => {
        var d = a.i(813061),
            e = Symbol.for("react.transitional.element"),
            f = Symbol.for("react.portal"),
            g = Symbol.for("react.fragment"),
            h = Symbol.for("react.strict_mode"),
            i = Symbol.for("react.profiler"),
            j = Symbol.for("react.consumer"),
            k = Symbol.for("react.context"),
            l = Symbol.for("react.forward_ref"),
            m = Symbol.for("react.suspense"),
            n = Symbol.for("react.memo"),
            o = Symbol.for("react.lazy"),
            p = Symbol.for("react.activity"),
            q = Symbol.for("react.view_transition"),
            r = Symbol.iterator,
            s = {
                isMounted: function() {
                    return !1
                },
                enqueueForceUpdate: function() {},
                enqueueReplaceState: function() {},
                enqueueSetState: function() {}
            },
            t = Object.assign,
            u = {};

        function v(a, b, c) {
            this.props = a, this.context = b, this.refs = u, this.updater = c || s
        }

        function w() {}

        function x(a, b, c) {
            this.props = a, this.context = b, this.refs = u, this.updater = c || s
        }
        v.prototype.isReactComponent = {}, v.prototype.setState = function(a, b) {
            if ("object" != typeof a && "function" != typeof a && null != a) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
            this.updater.enqueueSetState(this, a, b, "setState")
        }, v.prototype.forceUpdate = function(a) {
            this.updater.enqueueForceUpdate(this, a, "forceUpdate")
        }, w.prototype = v.prototype;
        var y = x.prototype = new w;
        y.constructor = x, t(y, v.prototype), y.isPureReactComponent = !0;
        var z = Array.isArray;

        function A() {}
        var B = {
                H: null,
                A: null,
                T: null,
                S: null
            },
            C = Object.prototype.hasOwnProperty;

        function D(a, b, c) {
            var d = c.ref;
            return {
                $$typeof: e,
                type: a,
                key: b,
                ref: void 0 !== d ? d : null,
                props: c
            }
        }

        function E(a) {
            return "object" == typeof a && null !== a && a.$$typeof === e
        }
        var F = /\/+/g;

        function G(a, b) {
            var c, d;
            return "object" == typeof a && null !== a && null != a.key ? (c = "" + a.key, d = {
                "=": "=0",
                ":": "=2"
            }, "$" + c.replace(/[=:]/g, function(a) {
                return d[a]
            })) : b.toString(36)
        }

        function H(a, b, c) {
            if (null == a) return a;
            var d = [],
                g = 0;
            return ! function a(b, c, d, g, h) {
                var i, j, k, l = typeof b;
                ("undefined" === l || "boolean" === l) && (b = null);
                var m = !1;
                if (null === b) m = !0;
                else switch (l) {
                    case "bigint":
                    case "string":
                    case "number":
                        m = !0;
                        break;
                    case "object":
                        switch (b.$$typeof) {
                            case e:
                            case f:
                                m = !0;
                                break;
                            case o:
                                return a((m = b._init)(b._payload), c, d, g, h)
                        }
                }
                if (m) return h = h(b), m = "" === g ? "." + G(b, 0) : g, z(h) ? (d = "", null != m && (d = m.replace(F, "$&/") + "/"), a(h, c, d, "", function(a) {
                    return a
                })) : null != h && (E(h) && (i = h, j = d + (null == h.key || b && b.key === h.key ? "" : ("" + h.key).replace(F, "$&/") + "/") + m, h = D(i.type, j, i.props)), c.push(h)), 1;
                m = 0;
                var n = "" === g ? "." : g + ":";
                if (z(b))
                    for (var p = 0; p < b.length; p++) l = n + G(g = b[p], p), m += a(g, c, d, l, h);
                else if ("function" == typeof(p = null === (k = b) || "object" != typeof k ? null : "function" == typeof(k = r && k[r] || k["@@iterator"]) ? k : null))
                    for (b = p.call(b), p = 0; !(g = b.next()).done;) l = n + G(g = g.value, p++), m += a(g, c, d, l, h);
                else if ("object" === l) {
                    if ("function" == typeof b.then) return a(function(a) {
                        switch (a.status) {
                            case "fulfilled":
                                return a.value;
                            case "rejected":
                                throw a.reason;
                            default:
                                switch ("string" == typeof a.status ? a.then(A, A) : (a.status = "pending", a.then(function(b) {
                                        "pending" === a.status && (a.status = "fulfilled", a.value = b)
                                    }, function(b) {
                                        "pending" === a.status && (a.status = "rejected", a.reason = b)
                                    })), a.status) {
                                    case "fulfilled":
                                        return a.value;
                                    case "rejected":
                                        throw a.reason
                                }
                        }
                        throw a
                    }(b), c, d, g, h);
                    throw Error("Objects are not valid as a React child (found: " + ("[object Object]" === (c = String(b)) ? "object with keys {" + Object.keys(b).join(", ") + "}" : c) + "). If you meant to render a collection of children, use an array instead.")
                }
                return m
            }(a, d, "", "", function(a) {
                return b.call(c, a, g++)
            }), d
        }

        function I(a) {
            if (-1 === a._status) {
                var b = (0, a._result)();
                b.then(function(c) {
                    (0 === a._status || -1 === a._status) && (a._status = 1, a._result = c, void 0 === b.status && (b.status = "fulfilled", b.value = c))
                }, function(c) {
                    (0 === a._status || -1 === a._status) && (a._status = 2, a._result = c, void 0 === b.status && (b.status = "rejected", b.reason = c))
                }), -1 === a._status && (a._status = 0, a._result = b)
            }
            if (1 === a._status) return a._result.default;
            throw a._result
        }
        var J = "function" == typeof reportError ? reportError : function(a) {
            if ("object" == typeof window && "function" == typeof window.ErrorEvent) {
                var b = new window.ErrorEvent("error", {
                    bubbles: !0,
                    cancelable: !0,
                    message: "object" == typeof a && null !== a && "string" == typeof a.message ? String(a.message) : String(a),
                    error: a
                });
                if (!window.dispatchEvent(b)) return
            } else if ("object" == typeof d.default && "function" == typeof d.default.emit) return void d.default.emit("uncaughtException", a);
            console.error(a)
        };

        function K(a) {
            var b = B.T,
                c = {};
            c.types = null !== b ? b.types : null, B.T = c;
            try {
                var d = a(),
                    e = B.S;
                null !== e && e(c, d), "object" == typeof d && null !== d && "function" == typeof d.then && d.then(A, J)
            } catch (a) {
                J(a)
            } finally {
                null !== b && null !== c.types && (b.types = c.types), B.T = b
            }
        }

        function L(a) {
            var b = B.T;
            if (null !== b) {
                var c = b.types;
                null === c ? b.types = [a] : -1 === c.indexOf(a) && c.push(a)
            } else K(L.bind(null, a))
        }
        c.Activity = p, c.Children = {
            map: H,
            forEach: function(a, b, c) {
                H(a, function() {
                    b.apply(this, arguments)
                }, c)
            },
            count: function(a) {
                var b = 0;
                return H(a, function() {
                    b++
                }), b
            },
            toArray: function(a) {
                return H(a, function(a) {
                    return a
                }) || []
            },
            only: function(a) {
                if (!E(a)) throw Error("React.Children.only expected to receive a single React element child.");
                return a
            }
        }, c.Component = v, c.Fragment = g, c.Profiler = i, c.PureComponent = x, c.StrictMode = h, c.Suspense = m, c.ViewTransition = q, c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = B, c.__COMPILER_RUNTIME = {
            __proto__: null,
            c: function(a) {
                return B.H.useMemoCache(a)
            }
        }, c.addTransitionType = L, c.cache = function(a) {
            return function() {
                return a.apply(null, arguments)
            }
        }, c.cacheSignal = function() {
            return null
        }, c.cloneElement = function(a, b, c) {
            if (null == a) throw Error("The argument must be a React element, but you passed " + a + ".");
            var d = t({}, a.props),
                e = a.key;
            if (null != b)
                for (f in void 0 !== b.key && (e = "" + b.key), b) C.call(b, f) && "key" !== f && "__self" !== f && "__source" !== f && ("ref" !== f || void 0 !== b.ref) && (d[f] = b[f]);
            var f = arguments.length - 2;
            if (1 === f) d.children = c;
            else if (1 < f) {
                for (var g = Array(f), h = 0; h < f; h++) g[h] = arguments[h + 2];
                d.children = g
            }
            return D(a.type, e, d)
        }, c.createContext = function(a) {
            return (a = {
                $$typeof: k,
                _currentValue: a,
                _currentValue2: a,
                _threadCount: 0,
                Provider: null,
                Consumer: null
            }).Provider = a, a.Consumer = {
                $$typeof: j,
                _context: a
            }, a
        }, c.createElement = function(a, b, c) {
            var d, e = {},
                f = null;
            if (null != b)
                for (d in void 0 !== b.key && (f = "" + b.key), b) C.call(b, d) && "key" !== d && "__self" !== d && "__source" !== d && (e[d] = b[d]);
            var g = arguments.length - 2;
            if (1 === g) e.children = c;
            else if (1 < g) {
                for (var h = Array(g), i = 0; i < g; i++) h[i] = arguments[i + 2];
                e.children = h
            }
            if (a && a.defaultProps)
                for (d in g = a.defaultProps) void 0 === e[d] && (e[d] = g[d]);
            return D(a, f, e)
        }, c.createRef = function() {
            return {
                current: null
            }
        }, c.forwardRef = function(a) {
            return {
                $$typeof: l,
                render: a
            }
        }, c.isValidElement = E, c.lazy = function(a) {
            return {
                $$typeof: o,
                _payload: {
                    _status: -1,
                    _result: a
                },
                _init: I
            }
        }, c.memo = function(a, b) {
            return {
                $$typeof: n,
                type: a,
                compare: void 0 === b ? null : b
            }
        }, c.startTransition = K, c.unstable_useCacheRefresh = function() {
            return B.H.useCacheRefresh()
        }, c.use = function(a) {
            return B.H.use(a)
        }, c.useActionState = function(a, b, c) {
            return B.H.useActionState(a, b, c)
        }, c.useCallback = function(a, b) {
            return B.H.useCallback(a, b)
        }, c.useContext = function(a) {
            return B.H.useContext(a)
        }, c.useDebugValue = function() {}, c.useDeferredValue = function(a, b) {
            return B.H.useDeferredValue(a, b)
        }, c.useEffect = function(a, b) {
            return B.H.useEffect(a, b)
        }, c.useEffectEvent = function(a) {
            return B.H.useEffectEvent(a)
        }, c.useId = function() {
            return B.H.useId()
        }, c.useImperativeHandle = function(a, b, c) {
            return B.H.useImperativeHandle(a, b, c)
        }, c.useInsertionEffect = function(a, b) {
            return B.H.useInsertionEffect(a, b)
        }, c.useLayoutEffect = function(a, b) {
            return B.H.useLayoutEffect(a, b)
        }, c.useMemo = function(a, b) {
            return B.H.useMemo(a, b)
        }, c.useOptimistic = function(a, b) {
            return B.H.useOptimistic(a, b)
        }, c.useReducer = function(a, b, c) {
            return B.H.useReducer(a, b, c)
        }, c.useRef = function(a) {
            return B.H.useRef(a)
        }, c.useState = function(a) {
            return B.H.useState(a)
        }, c.useSyncExternalStore = function(a, b, c) {
            return B.H.useSyncExternalStore(a, b, c)
        }, c.useTransition = function() {
            return B.H.useTransition()
        }, c.version = "19.3.0-canary-89d7b2b4-20261123"
    }, 278582, (a, b, c) => {
        b.exports = a.r(79253)
    }, 303998, (a, b, c) => {
        b.exports = a.r(967366)
    }, 818100, (a, b, c) => {
        let d;
        Object.defineProperty(c, "__esModule", {
            value: !0
        });
        var e = {
            getAssetToken: function() {
                return i
            },
            getAssetTokenQuery: function() {
                return j
            },
            getDeploymentId: function() {
                return g
            },
            getDeploymentIdQuery: function() {
                return h
            }
        };
        for (var f in e) Object.defineProperty(c, f, {
            enumerable: !0,
            get: e[f]
        });

        function g() {
            return d
        }

        function h(a = !1) {
            let b = d;
            return b ? `${a?"&":"?"}dpl=${b}` : ""
        }

        function i() {
            return globalThis.NEXT_DEPLOYMENT_ID
        }

        function j(a = !1) {
            let b = i();
            return b ? `${a?"&":"?"}dpl=${b}` : ""
        }
        "u" > typeof window ? (d = document.documentElement.dataset.dplId, document.documentElement.removeAttribute("data-dpl-id")) : d = globalThis.NEXT_DEPLOYMENT_ID || void 0
    }, 334501, (a, b, c) => {
        Object.defineProperty(c, "__esModule", {
            value: !0
        }), Object.defineProperty(c, "HeadManagerContext", {
            enumerable: !0,
            get: function() {
                return d
            }
        });
        let d = (a.r(411752)._(a.r(278582))).default.createContext({})
    }]
})(), 142857, (a, b, c) => {
    var d = {
            156: function(a) {
                var b, c, d, e = a.exports = {};

                function f() {
                    throw Error("setTimeout has not been defined")
                }

                function g() {
                    throw Error("clearTimeout has not been defined")
                }
                try {
                    b = "function" == typeof setTimeout ? setTimeout : f
                } catch (a) {
                    b = f
                }
                try {
                    c = "function" == typeof clearTimeout ? clearTimeout : g
                } catch (a) {
                    c = g
                }

                function h(a) {
                    if (b === setTimeout) return setTimeout(a, 0);
                    if ((b === f || !b) && setTimeout) return b = setTimeout, setTimeout(a, 0);
                    try {
                        return b(a, 0)
                    } catch (c) {
                        try {
                            return b.call(null, a, 0)
                        } catch (c) {
                            return b.call(this, a, 0)
                        }
                    }
                }
                var i = [],
                    j = !1,
                    k = -1;

                function l() {
                    j && d && (j = !1, d.length ? i = d.concat(i) : k = -1, i.length && m())
                }

                function m() {
                    if (!j) {
                        var a = h(l);
                        j = !0;
                        for (var b = i.length; b;) {
                            for (d = i, i = []; ++k < b;) d && d[k].run();
                            k = -1, b = i.length
                        }
                        d = null, j = !1,
                            function(a) {
                                if (c === clearTimeout) return clearTimeout(a);
                                if ((c === g || !c) && clearTimeout) return c = clearTimeout, clearTimeout(a);
                                try {
                                    c(a)
                                } catch (b) {
                                    try {
                                        return c.call(null, a)
                                    } catch (b) {
                                        return c.call(this, a)
                                    }
                                }
                            }(a)
                    }
                }

                function n(a, b) {
                    this.fun = a, this.array = b
                }

                function o() {}
                e.nextTick = function(a) {
                    var b = Array(arguments.length - 1);
                    if (arguments.length > 1)
                        for (var c = 1; c < arguments.length; c++) b[c - 1] = arguments[c];
                    i.push(new n(a, b)), 1 !== i.length || j || h(m)
                }, n.prototype.run = function() {
                    this.fun.apply(null, this.array)
                }, e.title = "browser", e.browser = !0, e.env = {}, e.argv = [], e.version = "", e.versions = {}, e.on = o, e.addListener = o, e.once = o, e.off = o, e.removeListener = o, e.removeAllListeners = o, e.emit = o, e.prependListener = o, e.prependOnceListener = o, e.listeners = function(a) {
                    return []
                }, e.binding = function(a) {
                    throw Error("process.binding is not supported")
                }, e.cwd = function() {
                    return "/"
                }, e.chdir = function(a) {
                    throw Error("process.chdir is not supported")
                }, e.umask = function() {
                    return 0
                }
            }
        },
        e = {};

    function f(a) {
        var b = e[a];
        if (void 0 !== b) return b.exports;
        var c = e[a] = {
                exports: {}
            },
            g = !0;
        try {
            d[a](c, c.exports, f), g = !1
        } finally {
            g && delete e[a]
        }
        return c.exports
    }
    f.ab = "/ROOT/node_modules/.pnpm/next@16.5.1_@babel+core@7.29.7_@opentelemetry+api@1.9.1_@playwright+test@1.56.1_@types+_73fcda8c00b87ac4f7cf19b75235e89a/node_modules/next/dist/compiled/process/", b.exports = f(156)
}]);

//# debugId=1128ad1f-b3c0-3097-f34a-6c87fa327c9e