;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "10c0b9bc-2507-6704-47ff-3185ef9d7506")
    } catch (e) {}
}();
(() => {
    "use strict";
    (globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 9946, 578152, a => {
        var b = a.i(783663),
            c = a.i(569738),
            d = a.i(278582);
        let e = (0, d.createContext)({}),
            f = (0, c.L)(function(a, c) {
                [a, c] = (0, b.T)(a, c, e);
                let {
                    elementType: f = "label",
                    ...g
                } = a, h = b.P[f];
                return d.default.createElement(h, {
                    className: "react-aria-Label",
                    ...g,
                    ref: c
                })
            });
        a.s(["Q", 0, f, "z", 0, e], 578152);
        var g = a.i(361610),
            h = a.i(996471);
        a.i(983183), a.i(718405);
        let i = new Map,
            j = !1;
        try {
            j = "exceptZero" === new Intl.NumberFormat("de-DE", {
                signDisplay: "exceptZero"
            }).resolvedOptions().signDisplay
        } catch {}
        let k = !1;
        try {
            k = "unit" === new Intl.NumberFormat("de-DE", {
                style: "unit",
                unit: "degree"
            }).resolvedOptions().style
        } catch {}
        a.i(773562);
        let l = (0, d.createContext)(null);
        var m = a.i(932078),
            n = a.i(746133),
            o = a.i(813092),
            p = a.i(107256),
            q = a.i(81407);
        let r = (0, d.createContext)({}),
            s = (0, c.L)(function(a, c) {
                [a, c] = (0, b.T)(a, c, r);
                let e = a,
                    {
                        isPending: f
                    } = e,
                    {
                        buttonProps: i,
                        isPressed: j
                    } = (0, n.f)(a, c);
                i = function(a, b) {
                    if (b) {
                        for (let b in a) b.startsWith("on") && !t.test(b) && (a[b] = void 0);
                        a.href = void 0, a.target = void 0
                    }
                    return a
                }(i, f);
                let {
                    focusProps: k,
                    isFocused: s,
                    isFocusVisible: u
                } = (0, o.f)(a), {
                    hoverProps: v,
                    isHovered: w
                } = (0, p.f)({
                    ...a,
                    isDisabled: a.isDisabled || f
                }), x = {
                    isHovered: w,
                    isPressed: (e.isPressed || j) && !f,
                    isFocused: s,
                    isFocusVisible: u,
                    isDisabled: a.isDisabled || !1,
                    isPending: f ?? !1
                }, y = (0, b.U)({
                    ...a,
                    values: x,
                    defaultClassName: "react-aria-Button"
                }), z = (0, q.H)(i.id), A = (0, q.H)(), B = i["aria-labelledby"];
                f && (B ? B = `${B} ${A}` : i["aria-label"] && (B = `${z} ${A}`));
                let C = (0, d.useRef)(f);
                (0, d.useEffect)(() => {
                    let a = {
                        "aria-labelledby": B || z
                    };
                    !C.current && s && f ? (0, m.f)(a, "assertive") : C.current && s && !f && (0, m.f)(a, "assertive"), C.current = f
                }, [f, s, B, z]);
                let D = (0, g.f)(a, {
                    global: !0
                });
                return delete D.onClick, d.default.createElement(b.P.button, {
                    ...(0, h.f)(D, y, i, k, v),
                    type: "submit" === i.type && f ? "button" : i.type,
                    id: z,
                    ref: c,
                    "aria-labelledby": B,
                    slot: a.slot || void 0,
                    "aria-disabled": f ? "true" : i["aria-disabled"],
                    "data-disabled": a.isDisabled || void 0,
                    "data-pressed": x.isPressed || void 0,
                    "data-hovered": w || void 0,
                    "data-focused": s || void 0,
                    "data-pending": f || void 0,
                    "data-focus-visible": u || void 0
                }, d.default.createElement(l.Provider, {
                    value: {
                        id: A
                    }
                }, y.children))
            }),
            t = /Focus|Blur|Hover|Pointer(Enter|Leave|Over|Out)|Mouse(Enter|Leave|Over|Out)/;
        a.s(["C", 0, r, "K", 0, s], 9946)
    }, 977496, a => {
        var b = a.i(783663),
            c = a.i(124993),
            d = a.i(361610),
            e = a.i(996471),
            f = a.i(278582),
            g = a.i(813092),
            h = a.i(107256);
        let i = (0, f.createContext)(null),
            j = (0, f.forwardRef)(function(a, j) {
                [a, j] = (0, b.T)(a, j, i);
                let k = a.href && !a.isDisabled ? "a" : "span",
                    {
                        linkProps: l,
                        isPressed: m
                    } = (0, c.f)({
                        ...a,
                        elementType: k
                    }, j),
                    n = b.P[k],
                    {
                        hoverProps: o,
                        isHovered: p
                    } = (0, h.f)(a),
                    {
                        focusProps: q,
                        isFocused: r,
                        isFocusVisible: s
                    } = (0, g.f)(),
                    t = (0, b.U)({
                        ...a,
                        defaultClassName: "react-aria-Link",
                        values: {
                            isCurrent: !!a["aria-current"],
                            isDisabled: a.isDisabled || !1,
                            isPressed: m,
                            isHovered: p,
                            isFocused: r,
                            isFocusVisible: s
                        }
                    }),
                    u = (0, d.f)(a, {
                        global: !0
                    });
                return delete u.onClick, f.default.createElement(n, {
                    ref: j,
                    slot: a.slot || void 0,
                    ...(0, e.f)(u, t, l, o, q),
                    "data-focused": r || void 0,
                    "data-hovered": p || void 0,
                    "data-pressed": m || void 0,
                    "data-focus-visible": s || void 0,
                    "data-current": !!a["aria-current"] || void 0,
                    "data-disabled": a.isDisabled || void 0
                }, t.children)
            });
        a.s(["L", 0, j, "z", 0, i])
    }, 783663, a => {
        var b = a.i(996471),
            c = a.i(238272),
            d = a.i(278582),
            e = a.i(708705),
            f = a.i(199111);
        let g = Symbol("default");

        function h(a, b) {
            let c = (0, d.useContext)(a);
            if (null === b) return null;
            if (c && "object" == typeof c && "slots" in c && c.slots) {
                let a = b || g;
                if (!c.slots[a]) {
                    let a = new Intl.ListFormat().format(Object.keys(c.slots).map(a => `"${a}"`)),
                        d = b ? `Invalid slot "${b}".` : "A slot prop is required.";
                    throw Error(`${d} Valid slot names are ${a}.`)
                }
                return c.slots[a]
            }
            return c
        }

        function i(a, b, f) {
            let {
                render: g,
                ...h
            } = b, i = (0, d.useRef)(null), j = (0, d.useMemo)(() => (0, c.f)(f, i), [f, i]);
            (0, e.f)(() => {}, [a, g]);
            let k = {
                ...h,
                ref: j
            };
            return g ? g(k, void 0) : d.default.createElement(a, k)
        }
        let j = {},
            k = new Proxy({}, {
                get(a, b) {
                    if ("string" != typeof b) return;
                    let c = j[b];
                    return c || (c = (0, d.forwardRef)(i.bind(null, b)), j[b] = c), c
                }
            });
        a.s(["C", 0, h, "P", 0, k, "T", 0, function(a, e, g) {
            let {
                ref: i,
                ...j
            } = h(g, a.slot) || {}, k = (0, f.f)((0, d.useMemo)(() => (0, c.f)(e, i), [e, i])), l = (0, b.f)(j, a);
            return "style" in j && j.style && "style" in a && a.style && ("function" == typeof j.style || "function" == typeof a.style ? l.style = b => {
                let c = "function" == typeof j.style ? j.style(b) : j.style,
                    d = {
                        ...b.defaultStyle,
                        ...c
                    },
                    e = "function" == typeof a.style ? a.style({
                        ...b,
                        defaultStyle: d
                    }) : a.style;
                return {
                    ...d,
                    ...e
                }
            } : l.style = {
                ...j.style,
                ...a.style
            }), [l, k]
        }, "U", 0, function(a) {
            let {
                className: b,
                style: c,
                children: e,
                defaultClassName: f,
                defaultChildren: g,
                defaultStyle: h,
                values: i,
                render: j
            } = a;
            return (0, d.useMemo)(() => {
                let a, d, k;
                return a = "function" == typeof b ? b({
                    ...i,
                    defaultClassName: f
                }) : b, d = "function" == typeof c ? c({
                    ...i,
                    defaultStyle: h || {}
                }) : c, k = "function" == typeof e ? e({
                    ...i,
                    defaultChildren: g
                }) : null == e ? g : e, {
                    className: a ?? f,
                    style: d || h ? {
                        ...h,
                        ...d
                    } : void 0,
                    children: k ?? g,
                    "data-rac": "",
                    render: j ? a => j(a, i) : void 0
                }
            }, [b, c, e, f, g, h, i, j])
        }, "W", 0, function(a, b) {
            return c => b("function" == typeof a ? a(c) : a, c)
        }, "X", 0, g, "Z", 0, function(a = !0) {
            let [b, c] = (0, d.useState)(a), f = (0, d.useRef)(!1), g = (0, d.useCallback)(a => {
                f.current = !0, c(!!a)
            }, []);
            return (0, e.f)(() => {
                f.current || c(!1)
            }, []), [g, b]
        }, "g", 0, function({
            values: a,
            children: b
        }) {
            for (let [c, e] of a) b = d.default.createElement(c.Provider, {
                value: e
            }, b);
            return b
        }, "h", 0, function(a) {
            let b = /^(data-.*)$/,
                c = {};
            for (let d in a) b.test(d) || (c[d] = a[d]);
            return c
        }])
    }, 569738, a => {
        var b = a.i(278582);
        "u" > typeof HTMLTemplateElement && (Object.defineProperty(HTMLTemplateElement.prototype, "firstChild", {
            configurable: !0,
            enumerable: !0,
            get: function() {
                return this.content.firstChild
            }
        }), Object.defineProperty(HTMLTemplateElement.prototype, "appendChild", {
            configurable: !0,
            enumerable: !0,
            value: function(a) {
                return this.content.appendChild(a)
            }
        }), Object.defineProperty(HTMLTemplateElement.prototype, "removeChild", {
            configurable: !0,
            enumerable: !0,
            value: function(a) {
                return this.content.removeChild(a)
            }
        }), Object.defineProperty(HTMLTemplateElement.prototype, "insertBefore", {
            configurable: !0,
            enumerable: !0,
            value: function(a, b) {
                return this.content.insertBefore(a, b)
            }
        }));
        let c = (0, b.createContext)(!1);
        a.s(["L", 0, function(a) {
            let d = (d, e) => (0, b.useContext)(c) ? null : a(d, e);
            return d.displayName = a.displayName || a.name, (0, b.forwardRef)(d)
        }, "e", 0, function() {
            return (0, b.useContext)(c)
        }, "g", 0, function(a) {
            if ((0, b.useContext)(c)) return b.default.createElement(b.default.Fragment, null, a.children);
            let d = b.default.createElement(c.Provider, {
                value: !0
            }, a.children);
            return b.default.createElement("template", null, d)
        }])
    }, 825585, a => {
        var b = a.i(303998),
            c = a.i(163165),
            d = a.i(94918),
            e = a.i(266828);
        a.s(["default", 0, a => {
            let {
                target: f = "_self",
                children: g,
                variant: h = "primary",
                href: i,
                icon: j,
                iconDirection: k = "right",
                size: l = "md",
                disabled: m,
                disableAnimation: n = !1,
                onClick: o,
                onLinkClick: p,
                type: q = "button",
                ariaLabel: r,
                decorative: s,
                role: t,
                className: u,
                id: v,
                tabIndex: w,
                "aria-expanded": x,
                "aria-controls": y,
                "data-link-location": z,
                "data-link-id": A
            } = a, B = (0, e.f)(), C = j ?? null, D = !!C, E = r ?? (g ? void 0 : D ? `${h} button with icon` : `${h} button`), F = {
                iconLeft: "left" === k ? C ?? void 0 : void 0,
                iconRight: "right" === k ? C ?? void 0 : void 0
            }, G = {
                ...z && {
                    "data-link-location": z
                },
                ...A && {
                    "data-link-id": A
                },
                ...z && B && {
                    "data-link-url": B
                }
            };
            return s ? (0, b.jsx)(c.Button, {
                decorative: !0,
                variant: h,
                size: l,
                ...F,
                disableAnimation: n || m,
                className: u,
                role: t,
                id: v,
                tabIndex: w,
                "aria-expanded": x,
                "aria-controls": y,
                ...r && {
                    "aria-label": r
                },
                onClick: o,
                ...G,
                children: g
            }) : i ? (0, b.jsx)(c.Button, {
                variant: h,
                size: l,
                ...F,
                disableAnimation: n || m,
                href: i,
                target: f,
                isDisabled: m,
                onPress: a => {
                    a.continuePropagation(), o?.()
                },
                ...E && {
                    "aria-label": E
                },
                className: u,
                render: a => (0, b.jsx)(d.Link, {
                    ...a,
                    onClick: b => {
                        a.onClick?.(b), p?.(b)
                    },
                    href: i,
                    role: "button",
                    id: v,
                    tabIndex: w,
                    "aria-expanded": x,
                    "aria-controls": y,
                    ...G
                }),
                children: g
            }) : (0, b.jsx)(c.Button, {
                variant: h,
                size: l,
                ...F,
                disableAnimation: n,
                isDisabled: m,
                type: q,
                onPress: o,
                id: v,
                "aria-expanded": x,
                "aria-controls": y,
                excludeFromTabOrder: -1 === w || void 0,
                ...E && {
                    "aria-label": E
                },
                className: u,
                ...G,
                children: g
            })
        }])
    }, 78070, a => {
        let b = a.i(825585).default;
        a.s(["f", 0, b])
    }, 94918, a => {
        var b = a.i(913624),
            c = a.i(847764);
        let {
            Link: d,
            redirect: e,
            usePathname: f,
            useRouter: g
        } = (0, b.f)({
            locales: ["en", "fr", "es", "de", "pt", "ru", "cn", "ja", "kr", "vn"],
            localePrefix: "as-needed",
            defaultLocale: "en"
        }), h = (0, c.f)(d);
        a.s(["Link", 0, h, "usePathname", 0, f])
    }, 266828, a => {
        var b = a.i(278582),
            c = a.i(94918);
        a.s(["f", 0, () => {
            let a = (0, c.usePathname)(),
                [d, e] = (0, b.useState)();
            return (0, b.useEffect)(() => e(a), [a]), d
        }])
    }, 163165, a => {
        var b = a.i(877940),
            c = a.i(38215),
            d = a.i(520111),
            e = a.i(303998);
        let f = ({
                children: a,
                className: b = ""
            }) => (0, e.jsx)("span", {
                className: `mango:grid mango:h-3 mango:w-3 mango:shrink-0 mango:place-items-center mango:text-sm ${b}`,
                children: a
            }),
            g = ({
                direction: a
            }) => (0, e.jsx)(f, {
                className: "mango:opacity-0 mango:transition-all mango:duration-300 mango:group-data-[hovered]/btn:opacity-100 mango:group-hover/btn:opacity-100 mango:group-hover-button:opacity-100",
                children: "left" === a ? (0, e.jsx)(c.c, {
                    size: 12,
                    "aria-hidden": !0
                }) : (0, e.jsx)(d.c, {
                    size: 12,
                    "aria-hidden": !0
                })
            });

        function h({
            label: a,
            iconLeft: c,
            iconRight: d,
            animate: j
        }) {
            if (c && d) return (0, e.jsxs)(e.Fragment, {
                children: [(0, e.jsx)(f, {
                    children: c
                }), a, (0, e.jsx)(f, {
                    children: d
                })]
            });
            let k = c ?? d,
                l = c && !d ? "left" : "right",
                m = null;
            return k ? m = j ? (0, e.jsx)(i, {
                icon: k
            }) : (0, e.jsx)(f, {
                children: k
            }) : j && (m = (0, e.jsx)(g, {
                direction: l
            })), (0, e.jsxs)("span", {
                className: (0, b.Y)({
                    direction: l,
                    slide: j && !k
                }),
                children: [a, m]
            })
        }
        let i = ({
            icon: a
        }) => (0, e.jsx)("span", {
            className: "mango:h-3 mango:w-3 mango:overflow-hidden",
            children: (0, e.jsxs)("span", {
                className: "mango:flex mango:w-6 mango:-translate-x-3 mango:items-center mango:justify-center mango:transition-all mango:duration-300 mango:group-data-[hovered]/btn:translate-x-0 mango:group-hover/btn:translate-x-0 mango:group-hover-button:translate-x-0",
                children: [(0, e.jsx)(f, {
                    className: "mango:opacity-0 mango:transition-opacity mango:duration-300 mango:group-data-[hovered]/btn:opacity-100 mango:group-hover/btn:opacity-100 mango:group-hover-button:opacity-100",
                    children: a
                }), (0, e.jsx)(f, {
                    className: "mango:opacity-100 mango:transition-opacity mango:duration-300 mango:group-data-[hovered]/btn:opacity-0 mango:group-hover/btn:opacity-0 mango:group-hover-button:opacity-0",
                    children: a
                })]
            })
        });
        var j = a.i(9946),
            k = a.i(977496);
        a.s(["Button", 0, function(a) {
            let {
                variant: c,
                size: d,
                iconLeft: f,
                iconRight: g,
                disableAnimation: i = !1,
                decorative: l,
                children: m,
                className: n,
                ...o
            } = a, p = !m && !!(f ?? g), q = f && !g ? "left" : g && !f ? "right" : "none";
            if (l) return (0, e.jsx)("span", {
                ...o,
                className: (0, b.X)({
                    variant: c,
                    size: d,
                    iconOnly: p,
                    iconSide: q,
                    className: n
                }),
                children: h({
                    label: m,
                    iconLeft: f,
                    iconRight: g,
                    animate: !i
                })
            });
            let r = a => (0, b.r)({
                    variant: c,
                    size: d,
                    iconOnly: p,
                    iconSide: q,
                    className: "function" == typeof n ? n(a) : n
                }),
                s = a => {
                    let b = a ?? {};
                    return h({
                        label: "function" == typeof m ? m(a) : m,
                        iconLeft: f,
                        iconRight: g,
                        animate: !i && !b.isDisabled && !b.isPending
                    })
                };
            return "href" in a && a.href ? (0, e.jsx)(k.L, {
                ...o,
                className: r,
                children: s
            }) : (0, e.jsx)(j.K, {
                ...o,
                className: r,
                children: s
            })
        }], 163165)
    }, 877940, a => {
        var b = a.i(837826);
        let c = (0, b.f)({
                base: ["mango:group/btn mango:relative mango:flex mango:w-fit mango:items-center mango:justify-center mango:gap-2 mango:whitespace-nowrap mango:rounded-full", "mango:cursor-pointer mango:font-sans mango:text-sm mango:leading-4 mango:font-semibold mango:tracking-[-0.01rem]", "mango:box-border mango:py-0 mango:no-underline", "mango:transition-[box-shadow,background-color,color,border-color,scale] mango:duration-300", "mango:data-[pressed]:scale-95", "mango:data-[disabled]:cursor-not-allowed mango:data-[disabled]:opacity-40", "mango:outline-hidden", "mango:data-[focus-visible]:before:pointer-events-none mango:data-[focus-visible]:before:absolute", "mango:data-[focus-visible]:before:box-border mango:data-[focus-visible]:before:-inset-1 mango:data-[focus-visible]:before:z-10", "mango:data-[focus-visible]:before:rounded-full mango:data-[focus-visible]:before:border-2", "mango:data-[focus-visible]:before:border-blue-focus mango:data-[focus-visible]:before:content-['']"],
                variants: {
                    variant: {
                        primary: "mango:border-0 mango:bg-blue-500 mango:text-white mango:btn-primary-shadow-default mango:data-[hovered]:bg-blue-600 mango:data-[pressed]:bg-blue-700 mango:data-[pressed]:btn-primary-shadow-pressed",
                        secondary: "mango:border-0 mango:bg-gray-50 mango:text-black mango:btn-secondary-shadow-default mango:data-[hovered]:bg-gray-100 mango:data-[pressed]:bg-gray-200 mango:dark:bg-gray-800 mango:dark:text-white mango:dark:btn-secondary-shadow-default-dark mango:dark:data-[hovered]:bg-gray-900 mango:dark:data-[pressed]:bg-gray-950 mango:dark:data-[pressed]:btn-secondary-shadow-pressed-dark mango:data-[pressed]:btn-secondary-shadow-pressed",
                        outline: "mango:border mango:border-gray-300 mango:bg-transparent mango:text-black mango:data-[hovered]:border-gray-400 mango:data-[pressed]:border-gray-500 mango:dark:border-gray-700 mango:dark:text-white mango:dark:data-[hovered]:border-gray-600",
                        ghost: "mango:border mango:border-transparent mango:bg-transparent mango:text-black mango:data-[hovered]:border-black mango:data-[pressed]:border-gray-300 mango:dark:text-white mango:dark:data-[hovered]:border-white mango:dark:data-[pressed]:border-gray-600"
                    },
                    size: {
                        lg: "mango:h-12.5",
                        md: "mango:h-11.5",
                        sm: "mango:h-9.5",
                        xs: "mango:h-8"
                    },
                    iconOnly: {
                        true: "mango:aspect-square mango:px-0",
                        false: ""
                    },
                    iconSide: {
                        none: "",
                        left: "",
                        right: ""
                    }
                },
                compoundVariants: [{
                    size: "lg",
                    iconOnly: !1,
                    iconSide: "none",
                    class: "mango:px-8"
                }, {
                    size: "md",
                    iconOnly: !1,
                    iconSide: "none",
                    class: "mango:px-6.5"
                }, {
                    size: "sm",
                    iconOnly: !1,
                    iconSide: "none",
                    class: "mango:px-5"
                }, {
                    size: "xs",
                    iconOnly: !1,
                    iconSide: "none",
                    class: "mango:px-4"
                }, {
                    size: "lg",
                    iconOnly: !1,
                    iconSide: "right",
                    class: "mango:pl-9 mango:pr-8"
                }, {
                    size: "md",
                    iconOnly: !1,
                    iconSide: "right",
                    class: "mango:pl-7.5 mango:pr-6.5"
                }, {
                    size: "sm",
                    iconOnly: !1,
                    iconSide: "right",
                    class: "mango:pl-6 mango:pr-5"
                }, {
                    size: "xs",
                    iconOnly: !1,
                    iconSide: "right",
                    class: "mango:pl-5 mango:pr-4"
                }, {
                    size: "lg",
                    iconOnly: !1,
                    iconSide: "left",
                    class: "mango:pl-8 mango:pr-9"
                }, {
                    size: "md",
                    iconOnly: !1,
                    iconSide: "left",
                    class: "mango:pl-6.5 mango:pr-7.5"
                }, {
                    size: "sm",
                    iconOnly: !1,
                    iconSide: "left",
                    class: "mango:pl-5 mango:pr-6"
                }, {
                    size: "xs",
                    iconOnly: !1,
                    iconSide: "left",
                    class: "mango:pl-4 mango:pr-5"
                }],
                defaultVariants: {
                    variant: "primary",
                    size: "md",
                    iconOnly: !1,
                    iconSide: "none"
                }
            }),
            d = (0, b.f)({
                extend: c,
                variants: {
                    variant: {
                        primary: "mango:hover:bg-blue-600 mango:group-hover-button:bg-blue-600",
                        secondary: "mango:hover:bg-gray-100 mango:group-hover-button:bg-gray-100 mango:dark:hover:bg-gray-900 mango:dark:group-hover-button:bg-gray-900",
                        outline: "mango:hover:border-gray-400 mango:group-hover-button:border-gray-400 mango:dark:hover:border-gray-600 mango:dark:group-hover-button:border-gray-600",
                        ghost: "mango:hover:border-black mango:group-hover-button:border-black mango:dark:hover:border-white mango:dark:group-hover-button:border-white"
                    }
                }
            }),
            e = (0, b.f)({
                base: "mango:flex mango:items-center mango:justify-center mango:gap-2 mango:transition-all mango:duration-300",
                variants: {
                    direction: {
                        left: "mango:flex-row-reverse",
                        right: ""
                    },
                    slide: {
                        true: "mango:group-data-[hovered]/btn:translate-x-0 mango:group-hover/btn:translate-x-0 mango:group-hover-button:translate-x-0"
                    }
                },
                compoundVariants: [{
                    direction: "left",
                    slide: !0,
                    class: "mango:-translate-x-2"
                }, {
                    direction: "right",
                    slide: !0,
                    class: "mango:translate-x-2"
                }]
            });
        a.s(["X", 0, d, "Y", 0, e, "r", 0, c])
    }, 242042, a => {
        var b = a.i(278582);
        let c = b.forwardRef((a, c) => {
            let {
                alt: d,
                color: e = "currentColor",
                size: f = "1em",
                weight: g = "regular",
                mirrored: h = !1,
                children: i,
                weights: j,
                ...k
            } = a;
            return b.createElement("svg", {
                ref: c,
                xmlns: "http://www.w3.org/2000/svg",
                width: f,
                height: f,
                fill: e,
                viewBox: "0 0 256 256",
                transform: h ? "scale(-1, 1)" : void 0,
                ...k
            }, !!d && b.createElement("title", null, d), i, j.get(g))
        });
        c.displayName = "SSRBase", a.s(["w", 0, c])
    }, 38215, 520111, a => {
        var b = a.i(242042),
            c = a.i(278582);
        let d = new Map([
                ["bold", c.createElement(c.Fragment, null, c.createElement("path", {
                    d: "M228,128a12,12,0,0,1-12,12H69l51.52,51.51a12,12,0,0,1-17,17l-72-72a12,12,0,0,1,0-17l72-72a12,12,0,0,1,17,17L69,116H216A12,12,0,0,1,228,128Z"
                }))],
                ["duotone", c.createElement(c.Fragment, null, c.createElement("path", {
                    d: "M112,56V200L40,128Z",
                    opacity: "0.2"
                }), c.createElement("path", {
                    d: "M216,120H120V56a8,8,0,0,0-13.66-5.66l-72,72a8,8,0,0,0,0,11.32l72,72A8,8,0,0,0,120,200V136h96a8,8,0,0,0,0-16ZM104,180.69,51.31,128,104,75.31Z"
                }))],
                ["fill", c.createElement(c.Fragment, null, c.createElement("path", {
                    d: "M224,128a8,8,0,0,1-8,8H120v64a8,8,0,0,1-13.66,5.66l-72-72a8,8,0,0,1,0-11.32l72-72A8,8,0,0,1,120,56v64h96A8,8,0,0,1,224,128Z"
                }))],
                ["light", c.createElement(c.Fragment, null, c.createElement("path", {
                    d: "M222,128a6,6,0,0,1-6,6H54.49l61.75,61.76a6,6,0,1,1-8.48,8.48l-72-72a6,6,0,0,1,0-8.48l72-72a6,6,0,0,1,8.48,8.48L54.49,122H216A6,6,0,0,1,222,128Z"
                }))],
                ["regular", c.createElement(c.Fragment, null, c.createElement("path", {
                    d: "M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"
                }))],
                ["thin", c.createElement(c.Fragment, null, c.createElement("path", {
                    d: "M220,128a4,4,0,0,1-4,4H49.66l65.17,65.17a4,4,0,0,1-5.66,5.66l-72-72a4,4,0,0,1,0-5.66l72-72a4,4,0,0,1,5.66,5.66L49.66,124H216A4,4,0,0,1,220,128Z"
                }))]
            ]),
            e = c.forwardRef((a, e) => c.createElement(b.w, {
                ref: e,
                ...a,
                weights: d
            }));
        e.displayName = "ArrowLeftIcon", a.s(["c", 0, e], 38215);
        let f = new Map([
                ["bold", c.createElement(c.Fragment, null, c.createElement("path", {
                    d: "M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"
                }))],
                ["duotone", c.createElement(c.Fragment, null, c.createElement("path", {
                    d: "M216,128l-72,72V56Z",
                    opacity: "0.2"
                }), c.createElement("path", {
                    d: "M221.66,122.34l-72-72A8,8,0,0,0,136,56v64H40a8,8,0,0,0,0,16h96v64a8,8,0,0,0,13.66,5.66l72-72A8,8,0,0,0,221.66,122.34ZM152,180.69V75.31L204.69,128Z"
                }))],
                ["fill", c.createElement(c.Fragment, null, c.createElement("path", {
                    d: "M221.66,133.66l-72,72A8,8,0,0,1,136,200V136H40a8,8,0,0,1,0-16h96V56a8,8,0,0,1,13.66-5.66l72,72A8,8,0,0,1,221.66,133.66Z"
                }))],
                ["light", c.createElement(c.Fragment, null, c.createElement("path", {
                    d: "M220.24,132.24l-72,72a6,6,0,0,1-8.48-8.48L201.51,134H40a6,6,0,0,1,0-12H201.51L139.76,60.24a6,6,0,0,1,8.48-8.48l72,72A6,6,0,0,1,220.24,132.24Z"
                }))],
                ["regular", c.createElement(c.Fragment, null, c.createElement("path", {
                    d: "M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"
                }))],
                ["thin", c.createElement(c.Fragment, null, c.createElement("path", {
                    d: "M218.83,130.83l-72,72a4,4,0,0,1-5.66-5.66L206.34,132H40a4,4,0,0,1,0-8H206.34L141.17,58.83a4,4,0,0,1,5.66-5.66l72,72A4,4,0,0,1,218.83,130.83Z"
                }))]
            ]),
            g = c.forwardRef((a, d) => c.createElement(b.w, {
                ref: d,
                ...a,
                weights: f
            }));
        g.displayName = "ArrowRightIcon", a.s(["c", 0, g], 520111)
    }, 837826, a => {
        let b, c, d, e;
        var f, g = /\s+/g,
            h = (...a) => {
                var b;
                let c = [],
                    d = a => {
                        if (!a && 0 !== a && 0n !== a) return;
                        if (Array.isArray(a)) {
                            for (let b = 0, c = a.length; b < c; b++) d(a[b]);
                            return
                        }
                        let b = typeof a;
                        if ("string" === b || "number" === b || "bigint" === b) {
                            if ("number" === b && a != a) return;
                            c.push(String(a))
                        } else if ("object" === b) {
                            let b = Object.keys(a);
                            for (let d = 0, e = b.length; d < e; d++) {
                                let e = b[d];
                                a[e] && c.push(e)
                            }
                        }
                    };
                for (let b = 0, c = a.length; b < c; b++) {
                    let c = a[b];
                    null != c && d(c)
                }
                return c.length > 0 ? "string" == typeof(b = c.join(" ")) && b ? b.replace(g, " ").trim() : b : void 0
            },
            i = a => !1 === a ? "false" : !0 === a ? "true" : 0 === a ? "0" : a,
            j = a => {
                if (!a || "object" != typeof a) return !0;
                for (let b in a) return !1;
                return !0
            },
            k = (a, b) => {
                for (let c = 0; c < a.length; c++) {
                    let d = a[c];
                    Array.isArray(d) ? k(d, b) : d && b.push(d)
                }
            },
            l = (...a) => {
                let b = [];
                k(a, b);
                let c = [];
                for (let a = 0; a < b.length; a++) b[a] && c.push(b[a]);
                return c
            },
            m = (a, b) => {
                let c = {};
                for (let d in a) {
                    let e = a[d];
                    if (d in b) {
                        let a = b[d];
                        Array.isArray(e) || Array.isArray(a) ? c[d] = l(a, e) : "object" == typeof e && "object" == typeof a && e && a ? c[d] = m(e, a) : c[d] = a + " " + e
                    } else c[d] = e
                }
                for (let d in b) d in a || (c[d] = b[d]);
                return c
            },
            n = {
                twMerge: !0,
                twMergeConfig: {}
            },
            o = (b = null, c = {}, d = !1, {
                get cachedTwMerge() {
                    return b
                },
                set cachedTwMerge(a) {
                    b = a
                },
                get cachedTwMergeConfig() {
                    return c
                },
                set cachedTwMergeConfig(a) {
                    c = a
                },
                get didTwMergeConfigChange() {
                    return d
                },
                set didTwMergeConfigChange(a) {
                    d = a
                },
                reset() {
                    b = null, c = {}, d = !1
                }
            }),
            {
                createTV: p,
                tv: q
            } = (f = (...a) => b => h(a) || void 0, {
                tv: e = (a, b) => {
                    let {
                        extend: c = null,
                        slots: d = {},
                        variants: e = {},
                        compoundVariants: g = [],
                        compoundSlots: k = [],
                        defaultVariants: p = {}
                    } = a, q = {
                        ...n,
                        ...b
                    }, r = c?.base ? h(c.base, a?.base) : a?.base, s = c?.variants && !j(c.variants) ? m(e, c.variants) : e, t = c?.defaultVariants && !j(c.defaultVariants) ? {
                        ...c.defaultVariants,
                        ...p
                    } : p;
                    j(q.twMergeConfig) || ((a, b) => {
                        if (a === b) return !0;
                        if (!a || !b) return !1;
                        let c = Object.keys(a),
                            d = Object.keys(b);
                        if (c.length !== d.length) return !1;
                        for (let e = 0; e < c.length; e++) {
                            let f = c[e];
                            if (!d.includes(f) || a[f] !== b[f]) return !1
                        }
                        return !0
                    })(q.twMergeConfig, o.cachedTwMergeConfig) || (o.didTwMergeConfigChange = !0, o.cachedTwMergeConfig = q.twMergeConfig);
                    let u = j(c?.slots),
                        v = j(d) ? {} : {
                            base: h(a?.base, u && c?.base),
                            ...d
                        },
                        w = u ? v : ((a, b) => {
                            for (let c in b)
                                if (Object.prototype.hasOwnProperty.call(b, c)) {
                                    let d = b[c];
                                    c in a ? a[c] = h(a[c], d) : a[c] = d
                                } return a
                        })({
                            ...c?.slots
                        }, j(v) ? {
                            base: a?.base
                        } : v),
                        x = j(c?.compoundVariants) ? g : l(c?.compoundVariants, g),
                        y = a => {
                            if (j(s) && j(d) && u) return f(r, a?.class, a?.className)(q);
                            if (x && !Array.isArray(x)) throw TypeError(`The "compoundVariants" prop must be an array. Received: ${typeof x}`);
                            if (k && !Array.isArray(k)) throw TypeError(`The "compoundSlots" prop must be an array. Received: ${typeof k}`);
                            let b = (b, c = s, d = null, e = null) => {
                                    let f = c[b];
                                    if (!f || j(f)) return null;
                                    let g = e?.[b] ?? a?.[b];
                                    if (null === g) return null;
                                    let h = i(g);
                                    if ("object" == typeof h) return null;
                                    let k = t?.[b];
                                    return f[(null != h ? h : i(k)) || "false"]
                                },
                                c = (a, c) => {
                                    if (!s || "object" != typeof s) return null;
                                    let d = [];
                                    for (let e in s) {
                                        let f = b(e, s, a, c),
                                            g = "base" === a && "string" == typeof f ? f : f && f[a];
                                        g && d.push(g)
                                    }
                                    return d
                                },
                                e = {};
                            for (let b in a) {
                                let c = a[b];
                                void 0 !== c && (e[b] = c)
                            }
                            let g = (b, c) => {
                                    let d = "object" == typeof a?.[b] ? {
                                        [b]: a[b]?.initial
                                    } : {};
                                    return {
                                        ...t,
                                        ...e,
                                        ...d,
                                        ...c
                                    }
                                },
                                h = (a = [], b) => {
                                    let c = [],
                                        d = a.length;
                                    for (let e = 0; e < d; e++) {
                                        let {
                                            class: d,
                                            className: f,
                                            ...h
                                        } = a[e], i = !0, j = g(null, b);
                                        for (let a in h) {
                                            let b = h[a],
                                                c = j[a];
                                            if (Array.isArray(b)) {
                                                if (!b.includes(c)) {
                                                    i = !1;
                                                    break
                                                }
                                            } else {
                                                if ((null == b || !1 === b) && (null == c || !1 === c)) continue;
                                                if (c !== b) {
                                                    i = !1;
                                                    break
                                                }
                                            }
                                        }
                                        i && (d && c.push(d), f && c.push(f))
                                    }
                                    return c
                                },
                                l = a => {
                                    let b = h(x, a);
                                    if (!Array.isArray(b)) return b;
                                    let c = {};
                                    for (let a = 0; a < b.length; a++) {
                                        let d = b[a];
                                        if ("string" == typeof d) c.base = f(c.base, d)(q);
                                        else if ("object" == typeof d)
                                            for (let a in d) c[a] = f(c[a], d[a])(q)
                                    }
                                    return c
                                },
                                m = a => {
                                    if (k.length < 1) return null;
                                    let b = {},
                                        c = g(null, a);
                                    for (let a = 0; a < k.length; a++) {
                                        let {
                                            slots: d = [],
                                            class: e,
                                            className: f,
                                            ...g
                                        } = k[a];
                                        if (!j(g)) {
                                            let a = !0;
                                            for (let b in g) {
                                                let d = c[b],
                                                    e = g[b];
                                                if (void 0 === d || (Array.isArray(e) ? !e.includes(d) : e !== d)) {
                                                    a = !1;
                                                    break
                                                }
                                            }
                                            if (!a) continue
                                        }
                                        for (let a = 0; a < d.length; a++) {
                                            let c = d[a];
                                            b[c] || (b[c] = []), b[c].push([e, f])
                                        }
                                    }
                                    return b
                                };
                            if (!j(d) || !u) {
                                let a = {};
                                if ("object" == typeof w && !j(w))
                                    for (let b in w) a[b] = a => {
                                        let d = l(a),
                                            e = m(a);
                                        return f(w[b], c(b, a), d[b], e ? e[b] : void 0, a?.class, a?.className)(q)
                                    };
                                return a
                            }
                            return f(r, (() => {
                                if (!s) return null;
                                let a = Object.keys(s),
                                    c = [];
                                for (let d = 0; d < a.length; d++) {
                                    let e = b(a[d], s);
                                    e && c.push(e)
                                }
                                return c
                            })(), h(x), a?.class, a?.className)(q)
                        };
                    return y.variantKeys = (() => {
                        if (s && "object" == typeof s) return Object.keys(s)
                    })(), y.extend = c, y.base = r, y.slots = w, y.variants = s, y.defaultVariants = t, y.compoundSlots = k, y.compoundVariants = x, y
                },
                createTV: a => (b, c) => e(b, c ? m(a, c) : a)
            });
        a.s(["f", 0, q], 837826)
    }]);
})()

//# debugId=10c0b9bc-2507-6704-47ff-3185ef9d7506