;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "f9cf577e-bb0a-d9d9-840d-8f663b1057dc")
    } catch (e) {}
}();
(() => {
    "use strict";
    (globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 746133, a => {
        var b = a.i(361610),
            c = a.i(996471),
            d = a.i(835349),
            e = a.i(837345);
        a.s(["f", 0, function(a, f) {
            let g, {
                elementType: h = "button",
                isDisabled: i,
                onPress: j,
                onPressStart: k,
                onPressEnd: l,
                onPressUp: m,
                onPressChange: n,
                preventFocusOnPress: o,
                allowFocusWhenDisabled: p,
                onClick: q,
                href: r,
                target: s,
                rel: t,
                type: u = "button"
            } = a;
            g = "button" === h ? {
                type: u,
                disabled: i,
                form: a.form,
                formAction: a.formAction,
                formEncType: a.formEncType,
                formMethod: a.formMethod,
                formNoValidate: a.formNoValidate,
                formTarget: a.formTarget,
                name: a.name,
                value: a.value
            } : {
                role: "button",
                href: "a" !== h || i ? void 0 : r,
                target: "a" === h ? s : void 0,
                type: "input" === h ? u : void 0,
                disabled: "input" === h ? i : void 0,
                "aria-disabled": i && "input" !== h ? i : void 0,
                rel: "a" === h ? t : void 0
            };
            let {
                pressProps: v,
                isPressed: w
            } = (0, e.f)({
                onPressStart: k,
                onPressEnd: l,
                onPressChange: n,
                onPress: j,
                onPressUp: m,
                onClick: q,
                isDisabled: i,
                preventFocusOnPress: o,
                ref: f
            }), {
                focusableProps: x
            } = (0, d.F)(a, f);
            p && (x.tabIndex = i ? -1 : x.tabIndex);
            let y = (0, c.f)(x, v, (0, b.f)(a, {
                labelable: !0
            }));
            return {
                isPressed: w,
                buttonProps: (0, c.f)(g, y, {
                    "aria-haspopup": a["aria-haspopup"],
                    "aria-expanded": a["aria-expanded"],
                    "aria-controls": a["aria-controls"],
                    "aria-pressed": a["aria-pressed"],
                    "aria-current": a["aria-current"],
                    "aria-disabled": a["aria-disabled"]
                })
            }
        }])
    }, 573350, a => {
        let b = a.i(278582).default.createContext({
            register: () => {}
        });
        b.displayName = "PressResponderContext", a.s(["f", 0, b])
    }, 908497, 528837, 821522, 368099, a => {
        let b;
        var c = a.i(617672),
            d = a.i(402390),
            e = a.i(653374),
            f = a.i(853225),
            g = a.i(902844),
            h = a.i(745638),
            i = a.i(372072),
            j = a.i(771518),
            k = a.i(278582);
        let l = null,
            m = "keyboard",
            n = new Set,
            o = new Map,
            p = !1,
            q = !1,
            r = {
                Tab: !0,
                Escape: !0
            };

        function s(a, b) {
            for (let c of n) c(a, b)
        }

        function t(a) {
            p = !0, i.v.isOpening || a.metaKey || !(0, g.F)() && a.altKey || a.ctrlKey || "Control" === a.key || "Shift" === a.key || "Meta" === a.key || (l = "keyboard", m = "keyboard", s("keyboard", a))
        }

        function u(a) {
            l = "pointer", m = "pointerType" in a ? a.pointerType : "mouse", ("mousedown" === a.type || "pointerdown" === a.type) && (p = !0, s("pointer", a))
        }

        function v(a) {
            !i.v.isOpening && (0, h.E)(a) && (p = !0, l = "virtual", m = "virtual")
        }

        function w(a) {
            let b = (0, e.d)((0, d.t)(a)),
                c = (0, e.o)((0, d.t)(a));
            (0, d.t)(a) !== b && (0, d.t)(a) !== c && !f.v && a.isTrusted && (p || q || (l = "virtual", m = "virtual", s("virtual", a)), p = !1, q = !1)
        }

        function x() {
            f.v || (p = !1, q = !0)
        }

        function y(a) {
            if ("u" < typeof window || "u" < typeof document) return;
            let b = (0, e.d)(a),
                c = (0, e.o)(a);
            if (o.get(b)) return;
            let d = b.HTMLElement.prototype.focus;
            Reflect.defineProperty(b.HTMLElement.prototype, "focus", {
                configurable: !0,
                writable: !0,
                value: function() {
                    p = !0, d.apply(this, arguments)
                }
            }), c.addEventListener("keydown", t, !0), c.addEventListener("keyup", t, !0), c.addEventListener("click", v, !0), b.addEventListener("focus", w, !0), b.addEventListener("blur", x, !1), "u" > typeof PointerEvent && (c.addEventListener("pointerdown", u, !0), c.addEventListener("pointermove", u, !0), c.addEventListener("pointerup", u, !0)), b.addEventListener("beforeunload", () => {
                z(a)
            }, {
                once: !0
            }), o.set(b, {
                focus: d
            })
        }
        let z = (a, b) => {
            let c = (0, e.d)(a),
                d = (0, e.o)(a);
            b && d.removeEventListener("DOMContentLoaded", b), o.has(c) && (Reflect.defineProperty(c.HTMLElement.prototype, "focus", {
                configurable: !0,
                writable: !0,
                value: o.get(c).focus
            }), d.removeEventListener("keydown", t, !0), d.removeEventListener("keyup", t, !0), d.removeEventListener("click", v, !0), c.removeEventListener("focus", w, !0), c.removeEventListener("blur", x, !1), "u" > typeof PointerEvent && (d.removeEventListener("pointerdown", u, !0), d.removeEventListener("pointermove", u, !0), d.removeEventListener("pointerup", u, !0)), o.delete(c))
        };

        function A() {
            return "pointer" !== l
        }

        function B() {
            return l
        }
        "u" > typeof document && ("loading" !== (b = (0, e.o)(void 0)).readyState ? y(void 0) : b.addEventListener("DOMContentLoaded", () => {
            y(void 0)
        }));
        let C = new Set(["checkbox", "radio", "range", "color", "file", "image", "button", "submit", "reset"]);
        a.s(["E", 0, B, "I", 0, function(a) {
            l = a, m = "pointer" === a ? "mouse" : a, s(a, null)
        }, "M", 0, function() {
            return m
        }, "Q", 0, function() {
            y();
            let [a, b] = (0, k.useState)(l);
            return (0, k.useEffect)(() => {
                let a = () => {
                    b(l)
                };
                return n.add(a), () => {
                    n.delete(a)
                }
            }, []), (0, j.t)() ? null : a
        }, "q", 0, function(a, b, c) {
            y(), (0, k.useEffect)(() => {
                if (c?.enabled === !1) return;
                let b = (b, f) => {
                    var g;
                    let h, i, j, k, l, m, n, o;
                    g = !!c?.isTextInput, h = f ? (0, d.t)(f) : void 0, i = (0, e.o)(h), k = void 0 !== (j = (0, e.d)(h)) ? j.HTMLInputElement : HTMLInputElement, l = void 0 !== j ? j.HTMLTextAreaElement : HTMLTextAreaElement, m = void 0 !== j ? j.HTMLElement : HTMLElement, n = void 0 !== j ? j.KeyboardEvent : KeyboardEvent, o = (0, d.z)(i), (g = g || o instanceof k && !C.has(o.type) || o instanceof l || o instanceof m && o.isContentEditable) && "keyboard" === b && f instanceof n && !r[f.key] || a(A())
                };
                return n.add(b), () => {
                    n.delete(b)
                }
            }, b)
        }, "v", 0, A], 528837);
        let D = new Map,
            E = new Set;

        function F() {
            if ("u" < typeof window) return;

            function a(a) {
                return "propertyName" in a
            }
            let b = c => {
                let e = (0, d.t)(c);
                if (!a(c) || !e) return;
                let f = D.get(e);
                if (f && (f.delete(c.propertyName), 0 === f.size && (e.removeEventListener("transitioncancel", b), D.delete(e)), 0 === D.size)) {
                    for (let a of E) a();
                    E.clear()
                }
            };
            document.body.addEventListener("transitionrun", c => {
                let e = (0, d.t)(c);
                if (!a(c) || !e) return;
                let f = D.get(e);
                f || (f = new Set, D.set(e, f), e.addEventListener("transitioncancel", b, {
                    once: !0
                })), f.add(c.propertyName)
            }), document.body.addEventListener("transitionend", b)
        }

        function G(a) {
            requestAnimationFrame(() => {
                for (let [a] of D) "isConnected" in a && !a.isConnected && D.delete(a);
                0 === D.size ? a() : E.add(a)
            })
        }
        "u" > typeof document && ("loading" !== document.readyState ? F() : document.addEventListener("DOMContentLoaded", F)), a.s(["f", 0, G], 821522), a.s(["f", 0, function(a) {
            if (!a.isConnected) return;
            let b = (0, e.o)(a);
            if ("virtual" === B()) {
                let e = (0, d.z)(b);
                G(() => {
                    let f = (0, d.z)(b);
                    (f === e || f === b.body) && a.isConnected && (0, c.f)(a)
                })
            } else(0, c.f)(a)
        }], 908497), a.s(["f", 0, function() {
            let a = (0, k.useRef)(new Map),
                b = (0, k.useCallback)((b, c, d, e) => {
                    let f = e?.once ? (...b) => {
                        a.current.delete(d), d(...b)
                    } : d;
                    a.current.set(d, {
                        type: c,
                        eventTarget: b,
                        fn: f,
                        options: e
                    }), b.addEventListener(c, f, e)
                }, []),
                c = (0, k.useCallback)((b, c, d, e) => {
                    let f = a.current.get(d)?.fn || d;
                    b.removeEventListener(c, f, e), a.current.delete(d)
                }, []),
                d = (0, k.useCallback)(() => {
                    a.current.forEach((a, b) => {
                        c(a.eventTarget, a.type, b, a.options)
                    })
                }, [c]);
            return (0, k.useEffect)(() => d, [d]), {
                addGlobalListener: b,
                removeGlobalListener: c,
                removeAllGlobalListeners: d
            }
        }], 368099)
    }, 596212, a => {
        var b = a.i(653374),
            c = a.i(902844),
            d = a.i(821522);
        let e = "default",
            f = "",
            g = new WeakMap;
        a.s(["d", 0, function(a) {
            if ((0, c.I)()) "disabled" === e && (e = "restoring", setTimeout(() => {
                (0, d.f)(() => {
                    if ("restoring" === e) {
                        let c = (0, b.o)(a);
                        "none" === c.documentElement.style.webkitUserSelect && (c.documentElement.style.webkitUserSelect = f || ""), f = "", e = "default"
                    }
                })
            }, 300));
            else if ((a instanceof HTMLElement || a instanceof SVGElement) && a && g.has(a)) {
                let b = g.get(a),
                    c = "userSelect" in a.style ? "userSelect" : "webkitUserSelect";
                "none" === a.style[c] && (a.style[c] = b), "" === a.getAttribute("style") && a.removeAttribute("style"), g.delete(a)
            }
        }, "z", 0, function(a) {
            if ((0, c.I)()) {
                if ("default" === e) {
                    let c = (0, b.o)(a);
                    f = c.documentElement.style.webkitUserSelect, c.documentElement.style.webkitUserSelect = "none"
                }
                e = "disabled"
            } else if (a instanceof HTMLElement || a instanceof SVGElement) {
                let b = "userSelect" in a.style ? "userSelect" : "webkitUserSelect";
                g.set(a, a.style[b]), a.style[b] = "none"
            }
        }])
    }, 622818, 527886, a => {
        var b = a.i(402390),
            c = a.i(653374),
            d = a.i(853225),
            e = a.i(278582);

        function f(a) {
            if (!a) return;
            let b = !0;
            return c => {
                a({
                    ...c,
                    preventDefault() {
                        c.preventDefault()
                    },
                    isDefaultPrevented: () => c.isDefaultPrevented(),
                    stopPropagation() {
                        b = !0
                    },
                    continuePropagation() {
                        b = !1, "function" == typeof c.continuePropagation && c.continuePropagation()
                    },
                    isPropagationStopped: () => b
                }), b && c.stopPropagation()
            }
        }
        a.s(["f", 0, function(a) {
            let {
                isDisabled: f,
                onFocus: g,
                onBlur: h,
                onFocusChange: i
            } = a, j = (0, e.useCallback)(a => {
                if ((0, b.t)(a) === a.currentTarget) return h && h(a), i && i(!1), !0
            }, [h, i]), k = (0, d.f)(j), l = (0, e.useCallback)(a => {
                let d = (0, b.t)(a),
                    e = (0, c.o)(d),
                    f = e ? (0, b.z)(e) : (0, b.z)();
                d === a.currentTarget && d === f && (g && g(a), i && i(!0), k(a))
            }, [i, g, k]);
            return {
                focusProps: {
                    onFocus: !f && (g || i || h) ? l : void 0,
                    onBlur: !f && (h || i) ? j : void 0
                }
            }
        }], 622818), a.s(["f", 0, function(a) {
            return {
                keyboardProps: a.isDisabled ? {} : {
                    onKeyDown: f(a.onKeyDown),
                    onKeyUp: f(a.onKeyUp)
                }
            }
        }], 527886)
    }, 439343, a => {
        var b = a.i(853225),
            c = a.i(402390),
            d = a.i(653374),
            e = a.i(368099),
            f = a.i(278582);
        a.s(["f", 0, function(a) {
            let {
                isDisabled: g,
                onBlurWithin: h,
                onFocusWithin: i,
                onFocusWithinChange: j
            } = a, k = (0, f.useRef)({
                isFocusWithin: !1
            }), {
                addGlobalListener: l,
                removeAllGlobalListeners: m
            } = (0, e.f)(), n = (0, f.useCallback)(a => {
                (0, c.C)(a.currentTarget, (0, c.t)(a)) && k.current.isFocusWithin && !(0, c.C)(a.currentTarget, a.relatedTarget) && (k.current.isFocusWithin = !1, m(), h && h(a), j && j(!1))
            }, [h, j, k, m]), o = (0, b.f)(n), p = (0, f.useCallback)(a => {
                if (!(0, c.C)(a.currentTarget, (0, c.t)(a))) return;
                let e = (0, c.t)(a),
                    f = (0, d.o)(e),
                    g = (0, c.z)(f);
                if (!k.current.isFocusWithin && g === e) {
                    i && i(a), j && j(!0), k.current.isFocusWithin = !0, o(a);
                    let d = a.currentTarget;
                    l(f, "focus", a => {
                        let e = (0, c.t)(a);
                        if (k.current.isFocusWithin && !(0, c.C)(d, e)) {
                            let a = new f.defaultView.FocusEvent("blur", {
                                relatedTarget: e
                            });
                            (0, b.n)(a, d), n((0, b.Q)(a))
                        }
                    }, {
                        capture: !0
                    })
                }
            }, [i, j, o, l, n]);
            return g ? {
                focusWithinProps: {
                    onFocus: void 0,
                    onBlur: void 0
                }
            } : {
                focusWithinProps: {
                    onFocus: p,
                    onBlur: n
                }
            }
        }])
    }, 835349, a => {
        var b = a.i(908497),
            c = a.i(996471),
            d = (a.i(238272), a.i(622818)),
            e = a.i(527886),
            f = a.i(199111),
            g = a.i(836447),
            h = a.i(278582);
        let i = h.default.createContext(null),
            j = h.default.forwardRef(function(a, b) {
                let {
                    children: c,
                    ...d
                } = a, e = (0, f.f)(b), g = {
                    ...d,
                    ref: e
                };
                return h.default.createElement(i.Provider, {
                    value: g
                }, c)
            });
        a.s(["F", 0, function(a, f) {
            let {
                focusProps: j
            } = (0, d.f)(a), {
                keyboardProps: k
            } = (0, e.f)(a), l = (0, c.f)(j, k), m = function(a) {
                let b = (0, h.useContext)(i) || {};
                (0, g.f)(b, a);
                let {
                    ref: c,
                    ...d
                } = b;
                return d
            }(f), n = a.isDisabled ? {} : m, o = (0, h.useRef)(a.autoFocus);
            (0, h.useEffect)(() => {
                o.current && f.current && (0, b.f)(f.current), o.current = !1
            }, [f]);
            let p = a.excludeFromTabOrder ? -1 : 0;
            return a.isDisabled && (p = void 0), {
                focusableProps: (0, c.f)({
                    ...l,
                    tabIndex: p
                }, n)
            }
        }, "g", 0, i, "x", 0, j])
    }, 107256, a => {
        var b = a.i(402390),
            c = a.i(653374),
            d = a.i(368099),
            e = a.i(278582);
        let f = !1,
            g = 0;

        function h(a) {
            "touch" === a.pointerType && (f = !0, setTimeout(() => {
                f = !1
            }, 500))
        }

        function i() {
            let a = (0, c.o)(null);
            if (void 0 !== a) return 0 === g && "u" > typeof PointerEvent && a.addEventListener("pointerup", h), g++, () => {
                !(--g > 0) && "u" > typeof PointerEvent && a.removeEventListener("pointerup", h)
            }
        }
        a.s(["f", 0, function(a) {
            let {
                onHoverStart: g,
                onHoverChange: h,
                onHoverEnd: j,
                isDisabled: k
            } = a, [l, m] = (0, e.useState)(!1), n = (0, e.useRef)({
                isHovered: !1,
                ignoreEmulatedMouseEvents: !1,
                pointerType: "",
                target: null
            }).current;
            (0, e.useEffect)(i, []);
            let {
                addGlobalListener: o,
                removeAllGlobalListeners: p
            } = (0, d.f)(), {
                hoverProps: q,
                triggerHoverEnd: r
            } = (0, e.useMemo)(() => {
                let a = (a, b) => {
                        let c = n.target;
                        n.pointerType = "", n.target = null, "touch" !== b && n.isHovered && c && (n.isHovered = !1, p(), j && j({
                            type: "hoverend",
                            target: c,
                            pointerType: b
                        }), h && h(!1), m(!1))
                    },
                    d = {};
                return "u" > typeof PointerEvent && (d.onPointerEnter = d => {
                    f && "mouse" === d.pointerType || ((d, e) => {
                        if (n.pointerType = e, k || "touch" === e || n.isHovered || !(0, b.C)(d.currentTarget, (0, b.t)(d))) return;
                        n.isHovered = !0;
                        let f = d.currentTarget;
                        n.target = f, o((0, c.o)((0, b.t)(d)), "pointerover", c => {
                            n.isHovered && n.target && !(0, b.C)(n.target, (0, b.t)(c)) && a(c, c.pointerType)
                        }, {
                            capture: !0
                        }), g && g({
                            type: "hoverstart",
                            target: f,
                            pointerType: e
                        }), h && h(!0), m(!0)
                    })(d, d.pointerType)
                }, d.onPointerLeave = c => {
                    !k && (0, b.C)(c.currentTarget, (0, b.t)(c)) && a(c, c.pointerType)
                }), {
                    hoverProps: d,
                    triggerHoverEnd: a
                }
            }, [g, h, j, k, n, o, p]);
            return (0, e.useEffect)(() => {
                k && r({
                    currentTarget: n.target
                }, n.pointerType)
            }, [k]), {
                hoverProps: q,
                isHovered: l
            }
        }])
    }, 837345, 813092, a => {
        var b = a.i(692936),
            c = a.i(853225),
            d = a.i(596212),
            e = a.i(617672),
            f = a.i(402390),
            g = a.i(872979),
            h = a.i(653374),
            i = a.i(902844),
            j = a.i(745638),
            k = a.i(996471),
            l = a.i(372072),
            m = a.i(573350),
            n = a.i(111659),
            o = a.i(368099),
            p = a.i(836447);
        a.i(309590);
        var q = a.i(278582);
        class r {
            #a;
            constructor(a, b, c, d) {
                this.#a = !0;
                let e = d?.target ?? c.currentTarget,
                    f = e?.getBoundingClientRect(),
                    g, h = 0,
                    i, j = null;
                null != c.clientX && null != c.clientY && (i = c.clientX, j = c.clientY), f && (null != i && null != j ? (g = i - f.left, h = j - f.top) : (g = f.width / 2, h = f.height / 2)), this.type = a, this.pointerType = b, this.target = c.currentTarget, this.shiftKey = c.shiftKey, this.metaKey = c.metaKey, this.ctrlKey = c.ctrlKey, this.altKey = c.altKey, this.x = g, this.y = h, this.key = c.key
            }
            continuePropagation() {
                this.#a = !1
            }
            get shouldStopPropagation() {
                return this.#a
            }
        }
        let s = Symbol("linkClicked"),
            t = "react-aria-pressable-style",
            u = "data-react-aria-pressable";

        function v(a) {
            return "A" === a.tagName && a.hasAttribute("href")
        }

        function w(a, b) {
            let {
                key: c,
                code: d
            } = a, e = b.getAttribute("role");
            return ("Enter" === c || " " === c || "Spacebar" === c || "Space" === d) && !(b instanceof(0, h.d)(b).HTMLInputElement && !A(b, c) || b instanceof(0, h.d)(b).HTMLTextAreaElement || b.isContentEditable) && !(("link" === e || !e && v(b)) && "Enter" !== c)
        }

        function x(a, b) {
            let c = b.clientX,
                d = b.clientY;
            return {
                currentTarget: a,
                shiftKey: b.shiftKey,
                ctrlKey: b.ctrlKey,
                metaKey: b.metaKey,
                altKey: b.altKey,
                clientX: c,
                clientY: d,
                key: b.key
            }
        }

        function y(a, b) {
            return a instanceof HTMLInputElement ? !A(a, b) : !(a instanceof HTMLInputElement) && (a instanceof HTMLButtonElement ? "submit" !== a.type && "reset" !== a.type : !v(a))
        }
        let z = new Set(["checkbox", "radio", "range", "color", "file", "image", "button", "submit", "reset"]);

        function A(a, b) {
            return "checkbox" === a.type || "radio" === a.type ? " " === b : z.has(a.type)
        }
        a.s(["f", 0, function(a) {
            let {
                onPress: z,
                onPressChange: A,
                onPressStart: B,
                onPressEnd: C,
                onPressUp: D,
                onClick: E,
                isDisabled: F,
                isPressed: G,
                preventFocusOnPress: H,
                shouldCancelOnPointerExit: I,
                allowTextSelectionOnPress: J,
                ref: K,
                ...L
            } = function(a) {
                let b = (0, q.useContext)(m.f);
                if (b) {
                    let {
                        register: c,
                        ref: d,
                        ...e
                    } = b;
                    a = (0, k.f)(e, a), c()
                }
                return (0, p.f)(b, a.ref), a
            }(a), [M, N] = (0, q.useState)(!1), O = (0, q.useRef)({
                isPressed: !1,
                ignoreEmulatedMouseEvents: !1,
                didFirePressStart: !1,
                isTriggeringEvent: !1,
                activePointerId: null,
                target: null,
                isOverTarget: !1,
                pointerType: null,
                disposables: []
            }), {
                addGlobalListener: P,
                removeAllGlobalListeners: Q
            } = (0, o.f)(), R = (0, q.useCallback)((a, b) => {
                let c = O.current;
                if (F || c.didFirePressStart) return !1;
                let d = !0;
                if (c.isTriggeringEvent = !0, B) {
                    let c = new r("pressstart", b, a);
                    B(c), d = c.shouldStopPropagation
                }
                return A && A(!0), c.isTriggeringEvent = !1, c.didFirePressStart = !0, N(!0), d
            }, [F, B, A]), S = (0, q.useCallback)((a, b, c = !0) => {
                let d = O.current;
                if (!d.didFirePressStart) return !1;
                d.didFirePressStart = !1, d.isTriggeringEvent = !0;
                let e = !0;
                if (C) {
                    let c = new r("pressend", b, a);
                    C(c), e = c.shouldStopPropagation
                }
                if (A && A(!1), N(!1), z && c && !F) {
                    let c = new r("press", b, a);
                    z(c), e &&= c.shouldStopPropagation
                }
                return d.isTriggeringEvent = !1, e
            }, [F, C, A, z]), T = (0, n.f)(S), U = (0, q.useCallback)((a, b) => {
                let c = O.current;
                if (F) return !1;
                if (D) {
                    c.isTriggeringEvent = !0;
                    let d = new r("pressup", b, a);
                    return D(d), c.isTriggeringEvent = !1, d.shouldStopPropagation
                }
                return !0
            }, [F, D]), V = (0, n.f)(U), W = (0, q.useCallback)(a => {
                let b = O.current;
                if (b.isPressed && b.target) {
                    for (let c of (b.didFirePressStart && null != b.pointerType && S(x(b.target, a), b.pointerType, !1), b.isPressed = !1, b.isOverTarget = !1, b.activePointerId = null, b.pointerType = null, Q(), J || (0, d.d)(b.target), b.disposables)) c();
                    b.disposables = []
                }
            }, [J, Q, S]), X = (0, n.f)(W);
            (0, q.useEffect)(() => {
                F && O.current.isPressed && X({
                    currentTarget: O.current.target,
                    shiftKey: !1,
                    ctrlKey: !1,
                    metaKey: !1,
                    altKey: !1
                })
            }, [F]);
            let Y = (0, q.useCallback)(a => {
                    I && W(a)
                }, [I, W]),
                Z = (0, q.useCallback)(a => {
                    F || E?.(a)
                }, [F, E]),
                $ = (0, q.useCallback)((a, b) => {
                    if (!F && E) {
                        let d = new MouseEvent("click", a);
                        (0, c.n)(d, b), E((0, c.Q)(d))
                    }
                }, [F, E]),
                _ = (0, q.useMemo)(() => {
                    let a = O.current,
                        g = {
                            onKeyDown(c) {
                                if (w(c.nativeEvent, c.currentTarget) && (0, f.C)(c.currentTarget, (0, f.t)(c))) {
                                    y((0, f.t)(c), c.key) && c.preventDefault();
                                    let d = !0;
                                    a.isPressed || c.repeat || (a.target = c.currentTarget, a.isPressed = !0, a.pointerType = "keyboard", d = R(c, "keyboard"));
                                    let e = c.currentTarget;
                                    P((0, h.o)(c.currentTarget), "keyup", (0, b.f)(b => {
                                        w(b, e) && !b.repeat && (0, f.C)(e, (0, f.t)(b)) && a.target && V(x(a.target, b), "keyboard")
                                    }, k), !0), d && c.stopPropagation(), c.metaKey && (0, i.F)() && a.metaKeyEvents?.set(c.key, c.nativeEvent)
                                } else "Meta" === c.key && (a.metaKeyEvents = new Map)
                            },
                            onClick(b) {
                                if ((!b || (0, f.C)(b.currentTarget, (0, f.t)(b))) && b && 0 === b.button && !a.isTriggeringEvent && !l.v.isOpening) {
                                    let c = !0;
                                    if (F && b.preventDefault(), !a.ignoreEmulatedMouseEvents && !a.isPressed && ("virtual" === a.pointerType || (0, j.E)(b.nativeEvent))) {
                                        let a = R(b, "virtual"),
                                            d = V(b, "virtual"),
                                            e = T(b, "virtual");
                                        Z(b), c = a && d && e
                                    } else if (a.isPressed && "keyboard" !== a.pointerType) {
                                        let d = a.pointerType || b.nativeEvent.pointerType || "virtual",
                                            e = V(x(b.currentTarget, b), d),
                                            f = T(x(b.currentTarget, b), d, !0);
                                        c = e && f, a.isOverTarget = !1, Z(b), X(b)
                                    }
                                    a.ignoreEmulatedMouseEvents = !1, c && b.stopPropagation()
                                }
                            }
                        },
                        k = b => {
                            if (a.isPressed && a.target && w(b, a.target)) {
                                y((0, f.t)(b), b.key) && b.preventDefault();
                                let c = (0, f.t)(b),
                                    d = (0, f.C)(a.target, c);
                                T(x(a.target, b), "keyboard", d), d && $(b, a.target), Q(), "Enter" !== b.key && v(a.target) && (0, f.C)(a.target, c) && !b[s] && (b[s] = !0, (0, l.v)(a.target, b, !1)), a.isPressed = !1, a.metaKeyEvents?.delete(b.key)
                            } else if ("Meta" === b.key && a.metaKeyEvents?.size) {
                                let b = a.metaKeyEvents;
                                for (let c of (a.metaKeyEvents = void 0, b.values())) a.target?.dispatchEvent(new KeyboardEvent("keyup", c))
                            }
                        };
                    if ("u" > typeof PointerEvent) {
                        g.onPointerDown = c => {
                            if (0 !== c.button || !(0, f.C)(c.currentTarget, (0, f.t)(c))) return;
                            if ((0, j.$)(c.nativeEvent)) {
                                a.pointerType = "virtual";
                                return
                            }
                            a.pointerType = c.pointerType;
                            let e = !0;
                            if (!a.isPressed) {
                                a.isPressed = !0, a.isOverTarget = !0, a.activePointerId = c.pointerId, a.target = c.currentTarget, J || (0, d.z)(a.target), e = R(c, a.pointerType);
                                let g = (0, f.t)(c);
                                "releasePointerCapture" in g && ("hasPointerCapture" in g ? g.hasPointerCapture(c.pointerId) && g.releasePointerCapture(c.pointerId) : g.releasePointerCapture(c.pointerId)), P((0, h.o)(c.currentTarget), "pointerup", b, !1), P((0, h.o)(c.currentTarget), "pointercancel", i, !1)
                            }
                            e && c.stopPropagation()
                        }, g.onMouseDown = b => {
                            if ((0, f.C)(b.currentTarget, (0, f.t)(b)) && 0 === b.button) {
                                if (H) {
                                    let d = (0, c.O)(b.target);
                                    d && a.disposables.push(d)
                                }
                                b.stopPropagation()
                            }
                        }, g.onPointerUp = b => {
                            (0, f.C)(b.currentTarget, (0, f.t)(b)) && "virtual" !== a.pointerType && (0 !== b.button || a.isPressed || V(b, a.pointerType || b.pointerType))
                        }, g.onPointerEnter = b => {
                            b.pointerId === a.activePointerId && a.target && !a.isOverTarget && null != a.pointerType && (a.isOverTarget = !0, R(x(a.target, b), a.pointerType))
                        }, g.onPointerLeave = b => {
                            b.pointerId === a.activePointerId && a.target && a.isOverTarget && null != a.pointerType && (a.isOverTarget = !1, T(x(a.target, b), a.pointerType, !1), Y(b))
                        };
                        let b = b => {
                                if (b.pointerId === a.activePointerId && a.isPressed && 0 === b.button && a.target) {
                                    if ((0, f.C)(a.target, (0, f.t)(b)) && null != a.pointerType) {
                                        let c = !1,
                                            d = setTimeout(() => {
                                                a.isPressed && a.target instanceof HTMLElement && (c ? X(b) : ((0, e.f)(a.target), a.target.click()))
                                            }, 80);
                                        P(b.currentTarget, "click", () => c = !0, !0), a.disposables.push(() => clearTimeout(d))
                                    } else X(b);
                                    a.isOverTarget = !1
                                }
                            },
                            i = a => {
                                X(a)
                            };
                        g.onDragStart = a => {
                            (0, f.C)(a.currentTarget, (0, f.t)(a)) && X(a)
                        }
                    }
                    return g
                }, [P, F, H, Q, J, Y, R, Z, $]);
            return (0, q.useEffect)(() => {
                if (!K) return;
                let a = (0, h.o)(K.current);
                if (!a || !a.head || a.getElementById(t)) return;
                let b = a.createElement("style");
                b.id = t;
                let c = (0, g.f)(a);
                c && (b.nonce = c), b.textContent = `
@layer {
  [${u}] {
    touch-action: pan-x pan-y pinch-zoom;
  }
}
    `.trim(), a.head.prepend(b)
            }, [K]), (0, q.useEffect)(() => {
                let a = O.current;
                return () => {
                    for (let b of (J || (0, d.d)(a.target ?? void 0), a.disposables)) b();
                    a.disposables = []
                }
            }, [J]), {
                isPressed: G || M,
                pressProps: (0, k.f)(L, _, {
                    [u]: !0
                })
            }
        }], 837345);
        var B = a.i(528837),
            C = a.i(622818),
            D = a.i(439343);
        a.s(["f", 0, function(a = {}) {
            let {
                autoFocus: b = !1,
                isTextInput: c,
                within: d
            } = a, e = (0, q.useRef)({
                isFocused: !1,
                isFocusVisible: b || (0, B.v)()
            }), [f, g] = (0, q.useState)(!1), [h, i] = (0, q.useState)(() => e.current.isFocused && e.current.isFocusVisible), j = (0, q.useCallback)(() => i(e.current.isFocused && e.current.isFocusVisible), []), k = (0, q.useCallback)(a => {
                e.current.isFocused = a, e.current.isFocusVisible = (0, B.v)(), g(a), j()
            }, [j]);
            (0, B.q)(a => {
                e.current.isFocusVisible = a, j()
            }, [c, f], {
                enabled: f,
                isTextInput: c
            });
            let {
                focusProps: l
            } = (0, C.f)({
                isDisabled: d,
                onFocusChange: k
            }), {
                focusWithinProps: m
            } = (0, D.f)({
                isDisabled: !d,
                onFocusWithinChange: k
            });
            return {
                isFocused: f,
                isFocusVisible: h,
                focusProps: d ? m : l
            }
        }], 813092)
    }, 853225, a => {
        var b = a.i(617672),
            c = a.i(402390),
            d = a.i(653374),
            e = a.i(846261),
            f = a.i(708705),
            g = a.i(278582);

        function h(a) {
            return a.nativeEvent = a, a.isDefaultPrevented = () => a.defaultPrevented, a.isPropagationStopped = () => a.cancelBubble, a.persist = () => {}, a
        }
        let i = !1;
        a.s(["O", 0, function(a) {
            for (; a && !(0, e.x)(a, {
                    skipVisibilityCheck: !0
                });) a = a.parentElement;
            let f = (0, d.d)(a),
                g = f.document.activeElement;
            if (!g || g === a) return;
            i = !0;
            let h = !1,
                j = a => {
                    ((0, c.t)(a) === g || h) && a.stopImmediatePropagation()
                },
                k = d => {
                    ((0, c.t)(d) === g || h) && (d.stopImmediatePropagation(), a || h || (h = !0, (0, b.f)(g), n()))
                },
                l = b => {
                    ((0, c.t)(b) === a || h) && b.stopImmediatePropagation()
                },
                m = d => {
                    ((0, c.t)(d) === a || h) && (d.stopImmediatePropagation(), h || (h = !0, (0, b.f)(g), n()))
                };
            f.addEventListener("blur", j, !0), f.addEventListener("focusout", k, !0), f.addEventListener("focusin", m, !0), f.addEventListener("focus", l, !0);
            let n = () => {
                    cancelAnimationFrame(o), f.removeEventListener("blur", j, !0), f.removeEventListener("focusout", k, !0), f.removeEventListener("focusin", m, !0), f.removeEventListener("focus", l, !0), i = !1, h = !1
                },
                o = requestAnimationFrame(n);
            return n
        }, "Q", 0, h, "f", 0, function(a) {
            let b = (0, g.useRef)({
                isFocused: !1,
                observer: null
            });
            return (0, f.f)(() => {
                let a = b.current;
                return () => {
                    a.observer && (a.observer.disconnect(), a.observer = null)
                }
            }, []), (0, g.useCallback)(d => {
                let e = (0, c.t)(d);
                (e instanceof HTMLButtonElement || e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLSelectElement) && (b.current.isFocused = !0, e.addEventListener("focusout", c => {
                    if (b.current.isFocused = !1, e.disabled) {
                        let b = h(c);
                        a?.(b)
                    }
                    b.current.observer && (b.current.observer.disconnect(), b.current.observer = null)
                }, {
                    once: !0
                }), b.current.observer = new MutationObserver(() => {
                    if (b.current.isFocused && e.disabled) {
                        b.current.observer?.disconnect();
                        let a = e === (0, c.z)() ? null : (0, c.z)();
                        e.dispatchEvent(new FocusEvent("blur", {
                            relatedTarget: a
                        })), e.dispatchEvent(new FocusEvent("focusout", {
                            bubbles: !0,
                            relatedTarget: a
                        }))
                    }
                }), b.current.observer.observe(e, {
                    attributes: !0,
                    attributeFilter: ["disabled"]
                }))
            }, [a])
        }, "n", 0, function(a, b) {
            Object.defineProperty(a, "target", {
                value: b
            }), Object.defineProperty(a, "currentTarget", {
                value: b
            })
        }, "v", () => i])
    }, 771518, a => {
        var b = a.i(278582);
        let c = {
                prefix: String(Math.round(1e10 * Math.random())),
                current: 0
            },
            d = b.default.createContext(c),
            e = b.default.createContext(!1);
        "u" > typeof window && window.document && window.document.createElement;
        let f = new WeakMap,
            g = "function" == typeof b.default.useId ? function(a) {
                let d = b.default.useId(),
                    [e] = (0, b.useState)(k()),
                    f = e ? "react-aria" : `react-aria${c.prefix}`;
                return a || `${f}-${d}`
            } : function(a) {
                let c = (0, b.useContext)(d),
                    e = function(a = !1) {
                        let c = (0, b.useContext)(d),
                            e = (0, b.useRef)(null);
                        if (null === e.current && !a) {
                            let a = b.default.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED?.ReactCurrentOwner?.current;
                            if (a) {
                                let b = f.get(a);
                                null == b ? f.set(a, {
                                    id: c.current,
                                    state: a.memoizedState
                                }) : a.memoizedState !== b.state && (c.current = b.id, f.delete(a))
                            }
                            e.current = ++c.current
                        }
                        return e.current
                    }(!!a),
                    g = `react-aria${c.prefix}`;
                return a || `${g}-${e}`
            };

        function h() {
            return !1
        }

        function i() {
            return !0
        }

        function j(a) {
            return () => {}
        }

        function k() {
            return "function" == typeof b.default.useSyncExternalStore ? b.default.useSyncExternalStore(j, h, i) : (0, b.useContext)(e)
        }
        a.s(["k", 0, g, "t", 0, k])
    }, 361610, a => {
        let b = new Set(["id"]),
            c = new Set(["aria-label", "aria-labelledby", "aria-describedby", "aria-details"]),
            d = new Set(["href", "hrefLang", "target", "rel", "download", "ping", "referrerPolicy"]),
            e = new Set(["dir", "lang", "hidden", "inert", "translate"]),
            f = new Set(["onClick", "onAuxClick", "onContextMenu", "onDoubleClick", "onMouseDown", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseOut", "onMouseOver", "onMouseUp", "onTouchCancel", "onTouchEnd", "onTouchMove", "onTouchStart", "onPointerDown", "onPointerMove", "onPointerUp", "onPointerCancel", "onPointerEnter", "onPointerLeave", "onPointerOver", "onPointerOut", "onGotPointerCapture", "onLostPointerCapture", "onScroll", "onWheel", "onAnimationStart", "onAnimationEnd", "onAnimationIteration", "onTransitionCancel", "onTransitionEnd", "onTransitionRun", "onTransitionStart"]),
            g = /^(data-.*)$/;
        a.s(["f", 0, function(a, h = {}) {
            let {
                labelable: i,
                isLink: j,
                global: k,
                events: l = k,
                propNames: m
            } = h, n = {};
            for (let h in a) Object.prototype.hasOwnProperty.call(a, h) && (b.has(h) || i && c.has(h) || j && d.has(h) || k && e.has(h) || l && (f.has(h) || h.endsWith("Capture") && f.has(h.slice(0, -7))) || m?.has(h) || g.test(h)) && (n[h] = a[h]);
            return n
        }])
    }, 617672, a => {
        let b = null;
        a.s(["f", 0, function(a) {
            if (function() {
                    if (null == b) {
                        b = !1;
                        try {
                            document.createElement("div").focus({
                                get preventScroll() {
                                    return b = !0, !0
                                }
                            })
                        } catch {}
                    }
                    return b
                }()) a.focus({
                preventScroll: !0
            });
            else {
                let b = function(a) {
                    let b = a.parentNode,
                        c = [],
                        d = document.scrollingElement || document.documentElement;
                    for (; b instanceof HTMLElement && b !== d;)(b.offsetHeight < b.scrollHeight || b.offsetWidth < b.scrollWidth) && c.push({
                        element: b,
                        scrollTop: b.scrollTop,
                        scrollLeft: b.scrollLeft
                    }), b = b.parentNode;
                    return d instanceof HTMLElement && c.push({
                        element: d,
                        scrollTop: d.scrollTop,
                        scrollLeft: d.scrollLeft
                    }), c
                }(a);
                a.focus(),
                    function(a) {
                        for (let {
                                element: b,
                                scrollTop: c,
                                scrollLeft: d
                            }
                            of a) b.scrollTop = c, b.scrollLeft = d
                    }(b)
            }
        }])
    }, 872979, a => {
        var b = a.i(653374);

        function c(a) {
            let b = a?.defaultView;
            return b?.__webpack_nonce__ || globalThis.__webpack_nonce__ || void 0
        }
        let d = new WeakMap;
        a.s(["f", 0, function(a) {
            let e = a ?? ("u" > typeof document ? document : void 0);
            if (!e) return c(e);
            if (d.has(e)) return d.get(e);
            let f = e.querySelector('meta[property="csp-nonce"]'),
                g = f && f instanceof(0, b.d)(f).HTMLMetaElement && (f.nonce || f.content) || c(e) || void 0;
            return void 0 !== g && d.set(e, g), g
        }])
    }, 846261, a => {
        var b = a.i(653374);
        let c = "u" > typeof Element && "checkVisibility" in Element.prototype;

        function d(a, e) {
            return c ? a.checkVisibility({
                visibilityProperty: !0
            }) && !a.closest("[data-react-aria-prevent-focus]") : "#comment" !== a.nodeName && function(a) {
                let c = (0, b.d)(a);
                if (!(a instanceof c.HTMLElement) && !(a instanceof c.SVGElement)) return !1;
                let {
                    display: d,
                    visibility: e
                } = a.style, f = "none" !== d && "hidden" !== e && "collapse" !== e;
                if (f) {
                    let {
                        getComputedStyle: c
                    } = (0, b.d)(a), {
                        display: d,
                        visibility: e
                    } = c(a);
                    f = "none" !== d && "hidden" !== e && "collapse" !== e
                }
                return f
            }(a) && !a.hasAttribute("hidden") && !a.hasAttribute("data-react-aria-prevent-focus") && ("DETAILS" !== a.nodeName || !e || "SUMMARY" === e.nodeName || a.hasAttribute("open")) && (!a.parentElement || d(a.parentElement, a))
        }
        let e = ["input:not([disabled]):not([type=hidden])", "select:not([disabled])", "textarea:not([disabled])", "button:not([disabled])", "a[href]", "area[href]", "summary", "iframe", "object", "embed", "audio[controls]", "video[controls]", '[contenteditable]:not([contenteditable^="false"])', "permission"],
            f = e.join(":not([hidden]),") + ",[tabindex]:not([disabled]):not([hidden])";
        e.push('[tabindex]:not([tabindex="-1"]):not([disabled])');
        let g = e.join(':not([hidden]):not([tabindex="-1"]),');

        function h(a) {
            let c = a;
            for (; null != c;) {
                if (c instanceof(0, b.d)(c).HTMLElement && c.inert) return !0;
                c = c.parentElement
            }
            return !1
        }
        a.s(["m", 0, function(a) {
            return a.matches(g) && d(a) && !h(a)
        }, "x", 0, function(a, b) {
            return a.matches(f) && !h(a) && (b?.skipVisibilityCheck || d(a))
        }], 846261)
    }, 745638, a => {
        var b = a.i(902844);
        a.s(["$", 0, function(a) {
            return !(0, b.B)() && 0 === a.width && 0 === a.height || 1 === a.width && 1 === a.height && 0 === a.pressure && 0 === a.detail && "mouse" === a.pointerType
        }, "E", 0, function(a) {
            return "" === a.pointerType && !!a.isTrusted || ((0, b.B)() && a.pointerType ? "click" === a.type && 1 === a.buttons : 0 === a.detail && !a.pointerType)
        }])
    }, 996471, 692936, 81407, 238272, a => {
        let b;

        function c(...a) {
            return (...b) => {
                for (let c of a) "function" == typeof c && c(...b)
            }
        }
        a.s(["f", 0, c], 692936);
        var d = a.i(708705),
            e = a.i(771518),
            f = a.i(278582);
        let g = !!("u" > typeof window && window.document && window.document.createElement),
            h = new Map;

        function i(a) {
            let [c, i] = (0, f.useState)(a), j = (0, f.useRef)(null), k = (0, e.k)(c), l = (0, f.useRef)(null);
            if (b && b.register(l, k), g) {
                let a = h.get(k);
                a && !a.includes(j) ? a.push(j) : h.set(k, [j])
            }
            return (0, d.f)(() => () => {
                b && b.unregister(l), h.delete(k)
            }, [k]), (0, f.useEffect)(() => {
                let a = j.current;
                return a && i(a), () => {
                    a && (j.current = null)
                }
            }), k
        }

        function j(a, b) {
            if (a === b) return a;
            let c = h.get(a);
            if (c) return c.forEach(a => a.current = b), b;
            let d = h.get(b);
            return d ? (d.forEach(b => b.current = a), a) : b
        }

        function k(...a) {
            return 1 === a.length && a[0] ? a[0] : b => {
                let c = !1,
                    d = a.map(a => {
                        let d = l(a, b);
                        return c ||= "function" == typeof d, d
                    });
                if (c) return () => {
                    d.forEach((b, c) => {
                        "function" == typeof b ? b() : l(a[c], null)
                    })
                }
            }
        }

        function l(a, b) {
            if ("function" == typeof a) return a(b);
            null != a && (a.current = b)
        }
        "u" > typeof FinalizationRegistry && (b = new FinalizationRegistry(a => {
            h.delete(a)
        })), a.s(["H", 0, i, "Y", 0, j, "i", 0, function(a = []) {
            let b = i(),
                [c, e] = function(a) {
                    let [b, c] = (0, f.useState)(a), e = (0, f.useRef)(b), g = (0, f.useRef)(null), h = (0, f.useRef)(() => {
                        if (!g.current) return;
                        let a = g.current.next();
                        if (a.done) {
                            g.current = null;
                            return
                        }
                        e.current === a.value ? h.current() : c(a.value)
                    });
                    return (0, d.f)(() => {
                        e.current = b, g.current && h.current()
                    }), [b, (0, f.useCallback)(a => {
                        g.current = a(e.current), h.current()
                    }, [h])]
                }(b),
                g = (0, f.useCallback)(() => {
                    e(function*() {
                        yield b, yield document.getElementById(b) ? b : void 0
                    })
                }, [b, e]);
            return (0, d.f)(g, [b, g, ...a]), c
        }], 81407), a.s(["f", 0, k], 238272);
        let m = function() {
            for (var a, b, c = 0, d = "", e = arguments.length; c < e; c++)(a = arguments[c]) && (b = function a(b) {
                var c, d, e = "";
                if ("string" == typeof b || "number" == typeof b) e += b;
                else if ("object" == typeof b)
                    if (Array.isArray(b)) {
                        var f = b.length;
                        for (c = 0; c < f; c++) b[c] && (d = a(b[c])) && (e && (e += " "), e += d)
                    } else
                        for (d in b) b[d] && (e && (e += " "), e += d);
                return e
            }(a)) && (d && (d += " "), d += b);
            return d
        };
        a.s(["f", 0, function(...a) {
            let b = {
                ...a[0]
            };
            for (let d = 1; d < a.length; d++) {
                let e = a[d];
                for (let a in e) {
                    let d = b[a],
                        f = e[a];
                    "function" == typeof d && "function" == typeof f && "o" === a[0] && "n" === a[1] && a.charCodeAt(2) >= 65 && 90 >= a.charCodeAt(2) ? b[a] = c(d, f) : ("className" === a || "UNSAFE_className" === a) && "string" == typeof d && "string" == typeof f ? b[a] = m(d, f) : "id" === a && d && f ? b.id = j(d, f) : "ref" === a && d && f ? b.ref = k(d, f) : b[a] = void 0 !== f ? f : d
                }
            }
            return b
        }], 996471)
    }, 372072, a => {
        var b = a.i(617672),
            c = a.i(902844),
            d = a.i(278582);
        let e = (0, d.createContext)({
            isNative: !0,
            open: function(a, b) {
                if (a instanceof HTMLAnchorElement) g(a, b);
                else if (a.hasAttribute("data-href")) {
                    let c = document.createElement("a");
                    c.href = a.getAttribute("data-href"), a.hasAttribute("data-target") && (c.target = a.getAttribute("data-target")), a.hasAttribute("data-rel") && (c.rel = a.getAttribute("data-rel")), a.hasAttribute("data-download") && (c.download = a.getAttribute("data-download")), a.hasAttribute("data-ping") && (c.ping = a.getAttribute("data-ping")), a.hasAttribute("data-referrer-policy") && (c.referrerPolicy = a.getAttribute("data-referrer-policy")), a.appendChild(c), g(c, b), a.removeChild(c)
                }
            },
            useHref: a => a
        });

        function f() {
            return (0, d.useContext)(e)
        }

        function g(a, d, e = !0) {
            let {
                metaKey: f,
                ctrlKey: h,
                altKey: i,
                shiftKey: j
            } = d;
            (0, c.C)() && window.event?.type?.startsWith("key") && "_blank" === a.target && ((0, c.F)() ? f = !0 : h = !0);
            let k = (0, c.i)() && (0, c.F)() && !(0, c.X)() && 1 ? new KeyboardEvent("keydown", {
                keyIdentifier: "Enter",
                metaKey: f,
                ctrlKey: h,
                altKey: i,
                shiftKey: j
            }) : new MouseEvent("click", {
                metaKey: f,
                ctrlKey: h,
                altKey: i,
                shiftKey: j,
                detail: 1,
                bubbles: !0,
                cancelable: !0
            });
            g.isOpening = e, (0, b.f)(a), a.dispatchEvent(k), g.isOpening = !1
        }
        g.isOpening = !1, a.s(["J", 0, function(a) {
            let b = f().useHref(a?.href ?? ""),
                c = {};
            if (a)
                for (let d of ["href", "target", "rel", "download", "ping", "referrerPolicy"]) d in a && (c[d] = "href" === d ? b : a[d]);
            return c
        }, "U", 0, f, "v", 0, g, "x", 0, function(a, b, c, d) {
            var e;
            let f;
            !(!b.isNative && a.currentTarget instanceof HTMLAnchorElement) || !a.currentTarget.href || a.isDefaultPrevented() || (e = a.currentTarget, (f = e.getAttribute("target")) && "_self" !== f || e.origin !== location.origin || e.hasAttribute("download") || a.metaKey || a.ctrlKey || a.altKey || a.shiftKey) || !c || (a.preventDefault(), b.open(a.currentTarget, a, c, d))
        }])
    }, 902844, a => {
        function b(a) {
            if ("u" < typeof window || null == window.navigator) return !1;
            let b = window.navigator.userAgentData?.brands;
            return Array.isArray(b) && b.some(b => a.test(b.brand)) || a.test(window.navigator.userAgent)
        }

        function c(a) {
            return "u" > typeof window && null != window.navigator && a.test(window.navigator.userAgentData?.platform || window.navigator.platform)
        }

        function d(a) {
            let b = null;
            return () => (null == b && (b = a()), b)
        }
        let e = d(function() {
                return c(/^Mac/i)
            }),
            f = d(function() {
                return c(/^iPhone/i)
            }),
            g = d(function() {
                return c(/^iPad/i) || e() && navigator.maxTouchPoints > 1
            }),
            h = d(function() {
                return f() || g()
            }),
            i = d(function() {
                return e() || h()
            }),
            j = d(function() {
                return b(/AppleWebKit/i) && !k()
            }),
            k = d(function() {
                return b(/Chrome/i)
            }),
            l = d(function() {
                return b(/Android/i)
            }),
            m = d(function() {
                return b(/Firefox/i)
            });
        a.s(["B", 0, l, "C", 0, m, "F", 0, e, "G", 0, i, "I", 0, h, "X", 0, g, "i", 0, j, "o", 0, k])
    }, 402390, 653374, 347781, a => {
        let b = a => a?.ownerDocument ?? document,
            c = a => a && "window" in a && a.window === a ? a : b(a).defaultView || window;

        function d(a) {
            return null !== a && "object" == typeof a && "nodeType" in a && "number" == typeof a.nodeType && a.nodeType === Node.DOCUMENT_FRAGMENT_NODE && "host" in a
        }

        function e() {
            return !1
        }
        a.s(["R", 0, d, "d", 0, c, "o", 0, b], 653374), a.s(["f", 0, e], 347781), a.s(["C", 0, function(a, b) {
            if (!e()) return !!b && !!a && a.contains(b);
            if (!a || !b) return !1;
            let c = b;
            for (; null !== c;) {
                if (c === a) return !0;
                c = "SLOT" === c.tagName && c.assignedSlot ? c.assignedSlot.parentNode : d(c) ? c.host : c.parentNode
            }
            return !1
        }, "J", 0, function(a) {
            if (!a) return !1;
            let b = a.getRootNode(),
                d = c(a);
            if (!(b instanceof d.Document || b instanceof d.ShadowRoot)) return !1;
            let e = b.activeElement;
            return null != e && a.contains(e)
        }, "t", 0, function(a) {
            if (e() && a.target instanceof Element && a.target.shadowRoot) {
                if ("composedPath" in a) return a.composedPath()[0] ?? null;
                else if ("composedPath" in a.nativeEvent) return a.nativeEvent.composedPath()[0] ?? null
            }
            return a.target
        }, "z", 0, (a = document) => {
            if (!e()) return a.activeElement;
            let b = a.activeElement;
            for (; b && "shadowRoot" in b && b.shadowRoot?.activeElement;) b = b.shadowRoot.activeElement;
            return b
        }], 402390)
    }, 111659, a => {
        var b = a.i(708705),
            c = a.i(278582);
        let d = c.default.useInsertionEffect ?? b.f;
        a.s(["f", 0, function(a) {
            let b = (0, c.useRef)(null);
            return d(() => {
                b.current = a
            }, [a]), (0, c.useCallback)((...a) => {
                let c = b.current;
                return c?.(...a)
            }, [])
        }])
    }, 708705, a => {
        var b = a.i(278582);
        let c = "u" > typeof document ? b.default.useLayoutEffect : () => {};
        a.s(["f", 0, c])
    }, 199111, a => {
        var b = a.i(278582);
        a.s(["f", 0, function(a) {
            let c = (0, b.useRef)(null),
                d = (0, b.useRef)(void 0),
                e = (0, b.useCallback)(b => {
                    if ("function" == typeof a) {
                        let c = a(b);
                        return () => {
                            "function" == typeof c ? c() : a(null)
                        }
                    }
                    if (a) return a.current = b, () => {
                        a.current = null
                    }
                }, [a]);
            return (0, b.useMemo)(() => ({
                get current() {
                    return c.current
                },
                set current(a) {
                    c.current = a, d.current && (d.current(), d.current = void 0), null != a && (d.current = e(a))
                }
            }), [e])
        }])
    }, 836447, a => {
        var b = a.i(708705);
        a.s(["f", 0, function(a, c) {
            (0, b.f)(() => {
                if (a && a.ref && c) return a.ref.current = c.current, () => {
                    a.ref && (a.ref.current = null)
                }
            })
        }])
    }]);
})()

//# debugId=f9cf577e-bb0a-d9d9-840d-8f663b1057dc