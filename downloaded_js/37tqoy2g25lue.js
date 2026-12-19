;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "3ce1c56a-5465-6a59-a316-63bbfd342ca1")
    } catch (e) {}
}();
(() => {
    "use strict";
    (globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 93799, a => {
        var b = a.i(303998),
            c = a.i(778915),
            d = a.i(278582),
            e = a.i(728692),
            f = a.i(825610),
            g = a.i(869324),
            h = a.i(452496);
        let i = {
                tabCards: (0, c.default)(() => a.A(728864), {
                    loadableGenerated: {
                        modules: [653131]
                    }
                }),
                mediaFirst: (0, c.default)(() => a.A(431043), {
                    loadableGenerated: {
                        modules: [500861]
                    }
                })
            },
            j = (0, c.default)(() => a.A(228210).then(a => a.MangoFormModals), {
                loadableGenerated: {
                    modules: [402433]
                }
            }),
            k = {
                tabCards: f.f.dynamicHeroTabHeroAction,
                mediaFirst: f.f.dynamicHeroScrollHeroAction
            },
            l = ({
                panel: a,
                method: b,
                location: c
            }) => (0, g.f)({
                event: "userEvent",
                event_name: "tab_action",
                properties: {
                    tab_action_name: (0, e.Q)(a),
                    tab_action: b,
                    tab_action_location: c
                }
            });
        a.s(["default", 0, ({
            layout: a,
            formActions: c,
            ...e
        }) => {
            let [f, g] = (0, d.useState)(null), m = i[a];
            return (0, b.jsxs)(b.Fragment, {
                children: [(0, b.jsx)(m, {
                    ...e,
                    onPanelOpen: l,
                    onOpenModal: g,
                    isMobile: h.l
                }), c.length > 0 && (0, b.jsx)(j, {
                    actions: c,
                    openFormKey: f,
                    onClose: () => g(null),
                    location: k[a]
                })]
            })
        }])
    }, 417480, a => {
        var b = a.i(303998);
        let c = (0, a.i(778915).default)(() => a.A(752893), {
            loadableGenerated: {
                modules: [700721]
            }
        });
        var d = a.i(686049),
            e = a.i(195377);
        a.s(["default", 0, ({
            labels: a,
            tools: f,
            optionKey: g,
            optionTitle: h,
            trackingId: i
        }) => (0, b.jsx)(c, {
            labels: a,
            tools: f,
            trackingId: i,
            onSubmit: a => (0, e.m)({
                ...a,
                optionKey: g,
                optionTitle: (0, d.f)(h)
            })
        })], 417480)
    }, 339860, a => {
        var b = a.i(778915);
        let c = (0, b.default)(() => a.A(966746), {
                loadableGenerated: {
                    modules: [970287]
                }
            }),
            d = (0, b.default)(() => a.A(214974), {
                loadableGenerated: {
                    modules: [721223]
                }
            }),
            e = (0, b.default)(() => a.A(291172), {
                loadableGenerated: {
                    modules: [576717]
                }
            }),
            f = (0, b.default)(() => a.A(307596), {
                loadableGenerated: {
                    modules: [678729]
                }
            }),
            g = (0, b.default)(() => a.A(593549), {
                loadableGenerated: {
                    modules: [867829]
                }
            }),
            h = (0, b.default)(() => a.A(664894), {
                loadableGenerated: {
                    modules: [615890]
                }
            }),
            i = (0, b.default)(() => a.A(707796), {
                loadableGenerated: {
                    modules: [262635]
                }
            }),
            j = (0, b.default)(() => a.A(914883), {
                loadableGenerated: {
                    modules: [594611]
                }
            }),
            k = (0, b.default)(() => a.A(517906), {
                loadableGenerated: {
                    modules: [917028]
                }
            }),
            l = (0, b.default)(() => a.A(736617), {
                loadableGenerated: {
                    modules: [392684]
                }
            }),
            m = (0, b.default)(() => a.A(712703), {
                loadableGenerated: {
                    modules: [539785]
                }
            }),
            n = (0, b.default)(() => a.A(271798), {
                loadableGenerated: {
                    modules: [319869]
                }
            }),
            o = (0, b.default)(() => a.A(879537), {
                loadableGenerated: {
                    modules: [948504]
                }
            }),
            p = (0, b.default)(() => a.A(329548), {
                loadableGenerated: {
                    modules: [291181]
                }
            }),
            q = (0, b.default)(() => a.A(200737), {
                loadableGenerated: {
                    modules: [615863]
                }
            }),
            r = (0, b.default)(() => a.A(405160), {
                loadableGenerated: {
                    modules: [623207]
                }
            }),
            s = (0, b.default)(() => a.A(732288), {
                loadableGenerated: {
                    modules: [10191]
                }
            }),
            t = (0, b.default)(() => a.A(967457), {
                loadableGenerated: {
                    modules: [996591]
                }
            }),
            u = (0, b.default)(() => a.A(601861), {
                loadableGenerated: {
                    modules: [527831]
                }
            }),
            v = (0, b.default)(() => a.A(822623), {
                loadableGenerated: {
                    modules: [89635]
                }
            }),
            w = (0, b.default)(() => a.A(910694), {
                loadableGenerated: {
                    modules: [771138]
                }
            }),
            x = (0, b.default)(() => a.A(409101), {
                loadableGenerated: {
                    modules: [16479]
                }
            }),
            y = (0, b.default)(() => a.A(775896), {
                loadableGenerated: {
                    modules: [369446]
                }
            }),
            z = (0, b.default)(() => a.A(818042), {
                loadableGenerated: {
                    modules: [531058]
                }
            }),
            A = (0, b.default)(() => a.A(520526), {
                loadableGenerated: {
                    modules: [408657]
                }
            }),
            B = (0, b.default)(() => a.A(254009), {
                loadableGenerated: {
                    modules: [877873]
                }
            }),
            C = (0, b.default)(() => a.A(901936), {
                loadableGenerated: {
                    modules: [244338]
                }
            }),
            D = (0, b.default)(() => a.A(248625), {
                loadableGenerated: {
                    modules: [63496]
                }
            }),
            E = (0, b.default)(() => a.A(10200), {
                loadableGenerated: {
                    modules: [122289]
                }
            }),
            F = (0, b.default)(() => a.A(217368), {
                loadableGenerated: {
                    modules: [354884]
                }
            }),
            G = (0, b.default)(() => a.A(879742), {
                loadableGenerated: {
                    modules: [494131]
                }
            }),
            H = (0, b.default)(() => a.A(376659), {
                loadableGenerated: {
                    modules: [735556]
                }
            });
        a.s(["LazyAccordion", 0, x, "LazyAnimatedOutlines", 0, y, "LazyBentoBox", 0, z, "LazyChartPicker", 0, A, "LazyContentHeader", 0, B, "LazyEvents", 0, D, "LazyHeadlinerBlock", 0, c, "LazyMangoAlertBlock", 0, d, "LazyMangoAlternateNavigationBlock", 0, e, "LazyMangoCallToActionBlock", 0, f, "LazyMangoCardsClient", 0, g, "LazyMangoCarouselBlockClient", 0, o, "LazyMangoCommercePortableText", 0, v, "LazyMangoCommercePortableTextTable", 0, w, "LazyMangoComparisonTableBlock", 0, h, "LazyMangoContactBlock", 0, i, "LazyMangoDeluxeAnnouncementBannerBlock", 0, j, "LazyMangoDynamicAccordionClient", 0, C, "LazyMangoFeatureListBlockClient", 0, p, "LazyMangoFeedbackBlock", 0, k, "LazyMangoFilteredContentGridClient", 0, l, "LazyMangoFullWidthBlockClient", 0, q, "LazyMangoHeroBlockClient", 0, r, "LazyMangoMarkdownTableBlock", 0, m, "LazyMangoMediaBlockClient", 0, s, "LazyMangoPricingCardsBlockClient", 0, t, "LazyMangoReportMenuBlock", 0, n, "LazyMangoSpotlightBlockClient", 0, u, "LazySpeakerCardGrid", 0, E, "LazyStatement", 0, F, "LazyTableOfContent", 0, G, "LazyTestimonials", 0, H])
    }, 555959, a => {
        let b = (0, a.i(778915).default)(() => a.A(246259), {
            loadableGenerated: {
                modules: [88021]
            }
        });
        a.s(["default", 0, b])
    }, 452496, a => {
        let b = /Android|Mobile|webOS|BlackBerry|IEMobile|Opera Mini/i,
            c = (a = navigator, c = window.matchMedia?.bind(window)) => {
                try {
                    let d = a.userAgentData;
                    if (d?.mobile === !0 || d?.platform === "Android" || ((a = navigator) => {
                            try {
                                let b = a.userAgent || "";
                                if (/iPhone|iPad|iPod/.test(b)) return !0;
                                return "number" == typeof a.maxTouchPoints && a.maxTouchPoints > 1 && "MacIntel" === a.platform && /AppleWebKit/.test(b) && !/Chrome/.test(b)
                            } catch {
                                return !1
                            }
                        })(a)) return !0;
                    let e = a.userAgent || "";
                    if (b.test(e)) return !0;
                    return /Linux/.test(e) && (a.maxTouchPoints ?? 0) > 0 && c?.("(pointer: coarse)").matches === !0
                } catch {
                    return !1
                }
            };
        a.s(["Y", 0, a => (a ?? []).flatMap(a => "actionForm" === a._type ? [a] : "actionMobileForm" === a._type ? [(({
            _key: a,
            title: b,
            form: c
        }) => ({
            _key: a,
            _type: "actionForm",
            title: b,
            form: c
        }))(a)] : []), "h", 0, (a, b) => {
            let d = a._key;
            if (d) return a => {
                c() && (a.preventDefault(), b(d))
            }
        }, "l", 0, c])
    }, 527232, a => {
        var b = a.i(303998),
            c = a.i(53432),
            d = a.i(266828);
        a.s(["default", 0, ({
            tracking: a,
            ...e
        }) => (0, b.jsx)(c.default, {
            ...e,
            "data-link-location": a.location,
            "data-link-id": a.id,
            "data-link-url": (0, d.f)()
        })])
    }, 575146, a => {
        var b = a.i(303998),
            c = a.i(278582);
        let d = (0, c.createContext)({
            isGated: !1,
            setIsGated: () => {},
            formSubmitted: !1,
            setFormSubmitted: () => {}
        });
        a.s(["GateContextProvider", 0, ({
            children: a
        }) => {
            let [e, f] = (0, c.useState)(!1), [g, h] = (0, c.useState)(!1);
            return (0, b.jsx)(d.Provider, {
                value: {
                    isGated: g,
                    setIsGated: h,
                    formSubmitted: e,
                    setFormSubmitted: f
                },
                children: a
            })
        }, "useGateContext", 0, () => (0, c.useContext)(d)])
    }, 641077, a => {
        var b = a.i(303998),
            c = a.i(278582);
        let d = (0, c.createContext)({
            products: []
        });
        a.s(["PageCommerceProvider", 0, function({
            products: a,
            children: e
        }) {
            let f = (0, c.useMemo)(() => ({
                products: a
            }), [a]);
            return (0, b.jsx)(d.Provider, {
                value: f,
                children: e
            })
        }, "usePageCommerce", 0, function() {
            return (0, c.useContext)(d)
        }])
    }, 195377, a => {
        a.i(305918);
        var b = a.i(885740);
        let c = "voterID";
        a.s(["G", 0, function(a, b) {
            try {
                let c = `voteValue_${a}`,
                    d = localStorage.getItem(c);
                if (d) return d;
                return localStorage.setItem(c, b), b
            } catch {
                return b
            }
        }, "c", 0, function(a) {
            try {
                return localStorage.getItem(`voteValue_${a}`)
            } catch {
                return null
            }
        }, "i", 0, async function(a, c, d) {
            let e, f = 0 === (e = [...(function() {
                    let a = new Map;
                    if ("u" < typeof document) return a;
                    for (let b of document.cookie.split("; ").filter(Boolean)) {
                        let [c, d] = b.split("=", 2);
                        if (void 0 === d) continue;
                        let e = c.trim(),
                            f = decodeURIComponent(d);
                        a.set(e, f)
                    }
                    return a
                })().keys()].filter(a => a.startsWith("AMP_") && !a.startsWith("AMP_MKTG_"))).length ? null : e[0].slice(4) || null,
                g = await async function() {
                    try {
                        let a = await (0, b.f)();
                        return a.users[0]?.userId ?? null
                    } catch {
                        return null
                    }
                }(), h = {
                    voterID: d,
                    timestamp: new Date().toISOString(),
                    voteValue: c,
                    ...void 0 !== a ? {
                        formId: a
                    } : {},
                    pageUrl: window.location.href,
                    ...f ? {
                        amplitudeId: f
                    } : {},
                    ...g ? {
                        unityUserId: g
                    } : {}
                }, i = await fetch("https://proxy-prd.hexagon.unity.com/api/feedback-vote", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(h)
                });
            if (!i.ok) {
                let a = "";
                try {
                    let b = await i.json();
                    a = b.details ?? b.error ?? ""
                } catch {}
                throw Error(a ? `Feedback vote failed (${i.status}): ${a}` : `Feedback vote failed: ${i.status}`)
            }
        }, "m", 0, async function(a) {
                let b = new AbortController,
                    c = setTimeout(() => b.abort(), 1e4),
                    d = await fetch(new URL("/api/prompt-feedback", "https://proxy-prd.hexagon.unity.com/api/feedback-vote"), {
                        method: "POST",
                        signal: b.signal,
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            comment: a.comment,
                            outcome: a.outcome,
                            agent: a.agent,
                            optionKey: a.optionKey,
                            optionTitle: a.optionTitle,
                            pagePath: window.location.pathname,
                            timestamp: new Date().toISOString()
                        })
                    }).finally(() => clearTimeout(c));
                if (!d.ok) throw Error(`Prompt feedback failed: ${d.status}`)
            }, "t", 0,
            function() {
                try {
                    let a = localStorage.getItem(c);
                    if (a) return a;
                    let b = crypto.randomUUID();
                    return localStorage.setItem(c, b), b
                } catch {
                    return ""
                }
            }])
    }, 554206, a => {
        var b = a.i(278582),
            c = a.i(844929);
        let d = new Map([
                ["bold", b.createElement(b.Fragment, null, b.createElement("path", {
                    d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z"
                }))],
                ["duotone", b.createElement(b.Fragment, null, b.createElement("path", {
                    d: "M208,48V208a8,8,0,0,1-8,8H160a8,8,0,0,1-8-8V48a8,8,0,0,1,8-8h40A8,8,0,0,1,208,48ZM96,40H56a8,8,0,0,0-8,8V208a8,8,0,0,0,8,8H96a8,8,0,0,0,8-8V48A8,8,0,0,0,96,40Z",
                    opacity: "0.2"
                }), b.createElement("path", {
                    d: "M200,32H160a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm0,176H160V48h40ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Zm0,176H56V48H96Z"
                }))],
                ["fill", b.createElement(b.Fragment, null, b.createElement("path", {
                    d: "M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Z"
                }))],
                ["light", b.createElement(b.Fragment, null, b.createElement("path", {
                    d: "M200,34H160a14,14,0,0,0-14,14V208a14,14,0,0,0,14,14h40a14,14,0,0,0,14-14V48A14,14,0,0,0,200,34Zm2,174a2,2,0,0,1-2,2H160a2,2,0,0,1-2-2V48a2,2,0,0,1,2-2h40a2,2,0,0,1,2,2ZM96,34H56A14,14,0,0,0,42,48V208a14,14,0,0,0,14,14H96a14,14,0,0,0,14-14V48A14,14,0,0,0,96,34Zm2,174a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V48a2,2,0,0,1,2-2H96a2,2,0,0,1,2,2Z"
                }))],
                ["regular", b.createElement(b.Fragment, null, b.createElement("path", {
                    d: "M200,32H160a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm0,176H160V48h40ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Zm0,176H56V48H96Z"
                }))],
                ["thin", b.createElement(b.Fragment, null, b.createElement("path", {
                    d: "M200,36H160a12,12,0,0,0-12,12V208a12,12,0,0,0,12,12h40a12,12,0,0,0,12-12V48A12,12,0,0,0,200,36Zm4,172a4,4,0,0,1-4,4H160a4,4,0,0,1-4-4V48a4,4,0,0,1,4-4h40a4,4,0,0,1,4,4ZM96,36H56A12,12,0,0,0,44,48V208a12,12,0,0,0,12,12H96a12,12,0,0,0,12-12V48A12,12,0,0,0,96,36Zm4,172a4,4,0,0,1-4,4H56a4,4,0,0,1-4-4V48a4,4,0,0,1,4-4H96a4,4,0,0,1,4,4Z"
                }))]
            ]),
            e = b.forwardRef((a, e) => b.createElement(c.f, {
                ref: e,
                ...a,
                weights: d
            }));
        e.displayName = "PauseIcon", a.s(["Pause", 0, e, "PauseIcon", 0, e], 554206)
    }, 980986, a => {
        var b = a.i(278582),
            c = a.i(844929);
        let d = new Map([
                ["bold", b.createElement(b.Fragment, null, b.createElement("path", {
                    d: "M234.49,111.07,90.41,22.94A20,20,0,0,0,60,39.87V216.13a20,20,0,0,0,30.41,16.93l144.08-88.13a19.82,19.82,0,0,0,0-33.86ZM84,208.85V47.15L216.16,128Z"
                }))],
                ["duotone", b.createElement(b.Fragment, null, b.createElement("path", {
                    d: "M228.23,134.69,84.15,222.81A8,8,0,0,1,72,216.12V39.88a8,8,0,0,1,12.15-6.69l144.08,88.12A7.82,7.82,0,0,1,228.23,134.69Z",
                    opacity: "0.2"
                }), b.createElement("path", {
                    d: "M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z"
                }))],
                ["fill", b.createElement(b.Fragment, null, b.createElement("path", {
                    d: "M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z"
                }))],
                ["light", b.createElement(b.Fragment, null, b.createElement("path", {
                    d: "M231.36,116.19,87.28,28.06a14,14,0,0,0-14.18-.27A13.69,13.69,0,0,0,66,39.87V216.13a13.69,13.69,0,0,0,7.1,12.08,14,14,0,0,0,14.18-.27l144.08-88.13a13.82,13.82,0,0,0,0-23.62Zm-6.26,13.38L81,217.7a2,2,0,0,1-2.06,0,1.78,1.78,0,0,1-1-1.61V39.87a1.78,1.78,0,0,1,1-1.61A2.06,2.06,0,0,1,80,38a2,2,0,0,1,1,.31L225.1,126.43a1.82,1.82,0,0,1,0,3.14Z"
                }))],
                ["regular", b.createElement(b.Fragment, null, b.createElement("path", {
                    d: "M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z"
                }))],
                ["thin", b.createElement(b.Fragment, null, b.createElement("path", {
                    d: "M230.32,117.9,86.24,29.79a11.91,11.91,0,0,0-12.17-.23A11.71,11.71,0,0,0,68,39.89V216.11a11.71,11.71,0,0,0,6.07,10.33,11.91,11.91,0,0,0,12.17-.23L230.32,138.1a11.82,11.82,0,0,0,0-20.2Zm-4.18,13.37L82.06,219.39a4,4,0,0,1-4.07.07,3.77,3.77,0,0,1-2-3.35V39.89a3.77,3.77,0,0,1,2-3.35,4,4,0,0,1,4.07.07l144.08,88.12a3.8,3.8,0,0,1,0,6.54Z"
                }))]
            ]),
            e = b.forwardRef((a, e) => b.createElement(c.f, {
                ref: e,
                ...a,
                weights: d
            }));
        e.displayName = "PlayIcon", a.s(["Play", 0, e, "PlayIcon", 0, e], 980986)
    }, 686049, a => {
        var b = {
                0: 8203,
                1: 8204,
                2: 8205,
                3: 8290,
                4: 8291,
                5: 8288,
                6: 65279,
                7: 8289,
                8: 119155,
                9: 119156,
                a: 119157,
                b: 119158,
                c: 119159,
                d: 119160,
                e: 119161,
                f: 119162
            },
            c = {
                0: 8203,
                1: 8204,
                2: 8205,
                3: 65279
            },
            d = {
                0: String.fromCodePoint(c[0]),
                1: String.fromCodePoint(c[1]),
                2: String.fromCodePoint(c[2]),
                3: String.fromCodePoint(c[3])
            };
        [, , , , ].fill(String.fromCodePoint(c[0])).join(""), Object.fromEntries(Object.entries(d).map(a => [a[1], +a[0]])), Object.fromEntries(Object.entries(b).map(a => a.reverse()));
        var e = `${Object.values(b).map(a=>`\\u{${a.toString(16)}}`).join("")}`,
            f = RegExp(`[${e}]{4,}`, "gu");
        a.s(["f", 0, function(a) {
            var b, c;
            return a && JSON.parse({
                cleaned: (b = JSON.stringify(a)).replace(f, ""),
                encoded: (null == (c = b.match(f)) ? void 0 : c[0]) || ""
            }.cleaned)
        }])
    }, 717714, a => {
        var b = a.i(876009),
            c = a.i(494004),
            d = a.i(278582);
        a.s(["f", 0, function() {
            b.E.current || (0, c.f)();
            let [a] = (0, d.useState)(b.d.current);
            return a
        }])
    }, 825455, a => {
        var b = a.i(278582),
            c = a.i(513038);
        let d = {
            some: 0,
            all: 1
        };
        a.s(["f", 0, function(a, {
            root: e,
            margin: f,
            amount: g,
            once: h = !1,
            initial: i = !1
        } = {}) {
            let [j, k] = (0, b.useState)(i);
            return (0, b.useEffect)(() => {
                if (!a.current || h && j) return;
                let b = {
                    root: e && e.current || void 0,
                    margin: f,
                    amount: g
                };
                return function(a, b, {
                    root: e,
                    margin: f,
                    amount: g = "some"
                } = {}) {
                    let h = (0, c.f)(a),
                        i = new WeakMap,
                        j = new IntersectionObserver(a => {
                            a.forEach(a => {
                                let c = i.get(a.target);
                                if (!!c !== a.isIntersecting)
                                    if (a.isIntersecting) {
                                        let c = b(a.target, a);
                                        "function" == typeof c ? i.set(a.target, c) : j.unobserve(a.target)
                                    } else "function" == typeof c && (c(a), i.delete(a.target))
                            })
                        }, {
                            root: e,
                            rootMargin: f,
                            threshold: "number" == typeof g ? g : d[g]
                        });
                    return h.forEach(a => j.observe(a)), () => j.disconnect()
                }(a.current, () => (k(!0), h ? void 0 : () => k(!1)), b)
            }, [e, a, f, h, g]), j
        }], 825455)
    }, 494004, 876009, a => {
        let b = {
                current: null
            },
            c = {
                current: !1
            };
        a.s(["E", 0, c, "d", 0, b], 876009);
        let d = "u" > typeof window;
        a.s(["f", 0, function() {
            if (c.current = !0, d)
                if (window.matchMedia) {
                    let a = window.matchMedia("(prefers-reduced-motion)"),
                        c = () => b.current = a.matches;
                    a.addEventListener("change", c), c()
                } else b.current = !1
        }], 494004)
    }, 513038, a => {
        a.s(["f", 0, function(a, b, c) {
            if (null == a) return [];
            if (a instanceof EventTarget) return [a];
            if ("string" == typeof a) {
                let d = document;
                b && (d = b.current);
                let e = c?.[a] ?? d.querySelectorAll(a);
                return e ? Array.from(e) : []
            }
            return Array.from(a).filter(a => null != a)
        }])
    }, 82557, a => {
        var b = a.i(361610),
            c = a.i(996471),
            d = a.i(107256);
        a.s(["f", 0, function(a, e) {
            let f = (0, b.f)(a, {
                    labelable: !0
                }),
                {
                    hoverProps: g
                } = (0, d.f)({
                    onHoverStart: () => e?.open(!0),
                    onHoverEnd: () => e?.close()
                });
            return {
                tooltipProps: (0, c.f)(f, g, {
                    role: "tooltip"
                })
            }
        }])
    }, 86721, a => {
        var b = a.i(528837),
            c = a.i(996471),
            d = a.i(835349),
            e = a.i(107256),
            f = a.i(81407),
            g = a.i(278582);
        a.s(["f", 0, function(a, h, i) {
            let {
                isDisabled: j,
                trigger: k,
                shouldCloseOnPress: l = !0
            } = a, m = (0, f.H)(), n = (0, g.useRef)(!1), o = (0, g.useRef)(!1), p = () => {
                (n.current || o.current) && h.open(o.current)
            }, q = a => {
                n.current || o.current || h.close(a)
            };
            (0, g.useEffect)(() => {
                let a = a => {
                    i && i.current && "Escape" === a.key && (a.stopPropagation(), h.close(!0))
                };
                if (h.isOpen) return document.addEventListener("keydown", a, !0), () => {
                    document.removeEventListener("keydown", a, !0)
                }
            }, [i, h]);
            let r = () => {
                    l && (o.current = !1, n.current = !1, q(!0))
                },
                {
                    hoverProps: s
                } = (0, e.f)({
                    isDisabled: j,
                    onHoverStart: () => {
                        "focus" !== k && ("pointer" === (0, b.E)() ? n.current = !0 : n.current = !1, p())
                    },
                    onHoverEnd: () => {
                        "focus" !== k && (o.current = !1, n.current = !1, q())
                    }
                }),
                {
                    focusableProps: t
                } = (0, d.F)({
                    isDisabled: j,
                    onFocus: () => {
                        (0, b.v)() && (o.current = !0, p())
                    },
                    onBlur: () => {
                        o.current = !1, n.current = !1, q(!0)
                    }
                }, i);
            return {
                triggerProps: {
                    "aria-describedby": h.isOpen ? m : void 0,
                    ...(0, c.f)(t, s, {
                        onPointerDown: r,
                        onKeyDown: r
                    }),
                    tabIndex: void 0
                },
                tooltipProps: {
                    id: m
                }
            }
        }])
    }, 949877, a => {
        var b = a.i(982391),
            c = a.i(278582);
        a.s(["f", 0, function(a) {
            let [d, e] = (0, b.f)(a.isOpen, a.defaultOpen || !1, a.onOpenChange), f = (0, c.useCallback)(() => {
                e(!0)
            }, [e]), g = (0, c.useCallback)(() => {
                e(!1)
            }, [e]), h = (0, c.useCallback)(() => {
                e(!d)
            }, [e, d]);
            return {
                isOpen: d,
                setOpen: e,
                open: f,
                close: g,
                toggle: h
            }
        }])
    }, 145038, a => {
        var b = a.i(949877),
            c = a.i(278582);
        let d = {},
            e = 0,
            f = !1,
            g = null,
            h = null;
        a.s(["f", 0, function(a = {}) {
            let {
                delay: i = 1500,
                closeDelay: j = 500
            } = a, {
                isOpen: k,
                open: l,
                close: m
            } = (0, b.f)(a), n = (0, c.useMemo)(() => `${++e}`, []), o = (0, c.useRef)(null), p = (0, c.useRef)(m), q = () => {
                d[n] = t
            }, r = () => {
                for (let a in d) a !== n && (d[a](!0), delete d[a])
            }, s = () => {
                o.current && clearTimeout(o.current), o.current = null, r(), q(), f = !0, l(), g && (clearTimeout(g), g = null), h && (clearTimeout(h), h = null)
            }, t = a => {
                a || j <= 0 ? (o.current && clearTimeout(o.current), o.current = null, p.current()) : o.current || (o.current = setTimeout(() => {
                    o.current = null, p.current()
                }, j)), g && (clearTimeout(g), g = null), f && (h && clearTimeout(h), h = setTimeout(() => {
                    delete d[n], h = null, f = !1
                }, Math.max(500, j)))
            };
            return (0, c.useEffect)(() => {
                p.current = m
            }, [m]), (0, c.useEffect)(() => () => {
                o.current && clearTimeout(o.current), d[n] && delete d[n]
            }, [n]), {
                isOpen: k,
                open: a => {
                    a || !(i > 0) || o.current ? s() : (r(), q(), k || f ? k || s() : (g && clearTimeout(g), g = setTimeout(() => {
                        g = null, f = !0, s()
                    }, i)))
                },
                close: t
            }
        }])
    }, 868767, a => {
        var b = a.i(303998),
            c = a.i(278582),
            d = a.i(145038),
            e = a.i(82557),
            f = a.i(86721),
            g = a.i(996471),
            h = a.i(722978);
        let i = ({
            state: a,
            content: c,
            hasArrow: d,
            placement: f,
            ...i
        }) => {
            let {
                tooltipProps: j
            } = (0, e.f)(i, a);
            return (0, b.jsx)("span", {
                className: (0, h.U)("text-tiny absolute z-10 w-max max-w-[180px] rounded-lg bg-white p-4 text-left text-gray-900 drop-shadow-lg dark:bg-gray-800 dark:text-gray-100", (a => {
                    switch (a) {
                        case "top":
                            return "left-1/2 translate-x-[-50%] -top-1/2 translate-y-[-105%]";
                        case "left":
                            return "left-0 translate-x-[-105%] top-1/2 translate-y-[-50%]";
                        case "right":
                            return "left-[100%] top-1/2 translate-y-[-50%] ml-3.5";
                        default:
                            return "left-1/2 translate-x-[-50%] top-[100%] mt-3.5"
                    }
                })(f), d && (a => {
                    switch (a) {
                        case "top":
                            return "after:left-1/2 after:top-[100%] after:-translate-x-1/2 after:content-[''] after:absolute after:border-[6px] after:border-x-transparent after:border-b-transparent after:border-t-white dark:after:border-t-gray-800";
                        case "left":
                            return "after:content-[''] after:absolute after:top-1/2 after:right-0 after:translate-x-[12px] after:-translate-y-1/2 after:border-[6px] after:border-y-transparent after:border-r-transparent after:border-l-white dark:after:border-l-gray-800";
                        case "right":
                            return "before:content-[''] before:absolute before:top-1/2 before:right-[100%] before:-translate-y-1/2 before:border-[6px] before:border-y-transparent before:border-l-transparent before:border-r-white dark:before:border-r-gray-800";
                        default:
                            return "before:left-1/2 before:top-0 before:-translate-y-[12px]  before:-translate-x-1/2 before:content-[''] before:absolute before:border-[6px] before:border-x-transparent before:border-t-transparent before:border-b-white dark:before:border-b-gray-800"
                    }
                })(f)),
                style: {
                    wordBreak: "break-word",
                    overflowWrap: "break-word"
                },
                ...(0, g.f)(i, j),
                children: c
            })
        };
        a.s(["default", 0, ({
            content: a,
            placement: e = "bottom",
            hasArrow: g = !0,
            tooltipOptions: h = {
                delay: 300,
                closeDelay: 0,
                isDisabled: !1
            },
            children: j
        }) => {
            let k = (0, d.f)(h),
                l = (0, c.useRef)(null),
                {
                    triggerProps: m,
                    tooltipProps: n
                } = (0, f.f)(h, k, l);
            return (0, b.jsxs)("span", {
                className: "relative",
                children: [(0, b.jsx)("span", {
                    ref: l,
                    ...m,
                    children: j
                }), k.isOpen && (0, b.jsx)(i, {
                    state: k,
                    content: a,
                    placement: e,
                    hasArrow: g,
                    ...n
                })]
            })
        }])
    }, 880749, a => {
        var b = a.i(303998),
            c = a.i(278582),
            d = a.i(896684),
            e = a.i(722978),
            f = a.i(825455),
            g = a.i(717714),
            h = a.i(554206),
            i = a.i(980986),
            j = a.i(514957),
            k = a.i(78070);
        let l = (0, a.i(778915).default)(() => a.A(297223), {
                loadableGenerated: {
                    modules: [238774]
                },
                ssr: !1
            }),
            m = ({
                url: a,
                playing: c = !0,
                isActive: d = !0,
                loop: e = !0,
                muted: f = !0,
                playsinline: g = !0,
                controls: h = !1,
                onReady: i,
                onPlay: j,
                onPlaying: k,
                className: m,
                style: n
            }) => (0, b.jsx)(l, {
                src: a,
                playing: d && c,
                loop: e,
                muted: f,
                playsInline: g,
                controls: h,
                width: "100%",
                height: "100%",
                className: m ?? "object-cover [--media-object-fit:cover]",
                style: n,
                onReady: i,
                onPlay: j,
                onPlaying: k && (a => {
                    let b = a.currentTarget;
                    k(b.nativeEl ?? b)
                })
            }),
            n = {
                "top-right": "absolute top-3 right-3 z-20",
                "top-left": "absolute top-3 left-3 z-20",
                "bottom-right": "absolute bottom-3 right-3 z-20",
                "bottom-left": "absolute bottom-3 left-3 z-20",
                center: "absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
            },
            o = {
                "top-right": "xs",
                "top-left": "xs",
                "bottom-right": "xs",
                "bottom-left": "xs",
                center: "md"
            },
            p = ({
                position: a,
                isPlaying: c,
                onToggle: d
            }) => (0, b.jsx)("span", {
                className: n[a],
                children: (0, b.jsx)(k.f, {
                    disableAnimation: !0,
                    icon: c ? (0, b.jsx)(h.Pause, {
                        weight: "fill"
                    }) : (0, b.jsx)(i.Play, {
                        weight: "fill"
                    }),
                    variant: "secondary",
                    size: o[a],
                    onClick: d,
                    ariaLabel: c ? "Pause video" : "Play video"
                })
            }),
            q = ({
                poster: a,
                posterSizes: c,
                posterPriority: f,
                visible: g,
                onClick: h,
                showPlayBadge: k,
                dim: l
            }) => {
                let m = (0, e.U)("absolute inset-0 transition-opacity duration-500", g ? "opacity-100 z-10" : "pointer-events-none opacity-0"),
                    n = (0, b.jsxs)(b.Fragment, {
                        children: [(0, b.jsx)(d.default, {
                            src: a.src,
                            alt: a.alt ?? "",
                            fill: !0,
                            sizes: c,
                            priority: f,
                            className: (0, e.U)("object-cover", l && "brightness-75"),
                            ...a.placeholder ? {
                                placeholder: "blur",
                                blurDataURL: a.placeholder
                            } : {}
                        }), k && (0, b.jsx)("span", {
                            className: "absolute inset-0 flex items-center justify-center",
                            children: (0, b.jsx)("span", {
                                className: "dark:bg-mango-black/90 flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-black shadow-md transition-transform group-hover:scale-110 group-focus-visible:scale-110 dark:text-white",
                                children: (0, b.jsx)(j.f, {
                                    as: i.Play,
                                    size: "1.5rem",
                                    weight: "fill"
                                })
                            })
                        })]
                    });
                return h ? (0, b.jsx)("button", {
                    type: "button",
                    "aria-label": "Play video",
                    className: `group block w-full ${m}`,
                    onClick: h,
                    children: n
                }) : (0, b.jsx)("div", {
                    className: m,
                    children: n
                })
            };
        a.s(["default", 0, ({
            src: a,
            mode: d = "click-to-play",
            poster: e,
            posterSizes: h = "100vw",
            posterPriority: i = !1,
            controls: j,
            isActive: k = !0,
            playing: l,
            onPlayingChange: n,
            onReady: o,
            onPlay: r,
            onPlaying: s,
            className: t
        }) => {
            let u = (0, c.useRef)(null),
                v = (0, f.f)(u, {
                    once: !0
                }),
                w = (0, g.f)(),
                x = "click-to-play" === d,
                y = "autoplay" === d,
                [z, A] = (0, c.useState)(y),
                B = l ?? z,
                [C, D] = (0, c.useState)(!1),
                [E, F] = (0, c.useState)(y),
                G = a => {
                    A(a), a && F(!0), n?.(a)
                },
                H = x ? B : v && !w,
                I = !!e?.src && !(C && E),
                J = j ? "string" == typeof j ? j : B ? j.playing : j.paused : "none",
                K = x ? () => G(!0) : void 0;
            return (0, b.jsxs)("div", {
                ref: u,
                className: t ?? "relative aspect-video w-full overflow-hidden rounded-2xl bg-mango-black",
                children: [H && (0, b.jsx)(m, {
                    url: a,
                    isActive: k,
                    playing: B,
                    loop: !x,
                    muted: !x,
                    playsinline: !x,
                    controls: x,
                    onReady: () => {
                        D(!0), o?.()
                    },
                    onPlay: r,
                    onPlaying: s
                }), e?.src && (0, b.jsx)(q, {
                    poster: e,
                    posterSizes: h,
                    posterPriority: i,
                    visible: I,
                    onClick: K,
                    showPlayBadge: x,
                    dim: x
                }), "none" !== J && C && (0, b.jsx)(p, {
                    position: J,
                    isPlaying: B,
                    onToggle: () => G(!B)
                })]
            })
        }], 880749)
    }, 913207, a => {
        let b = (0, a.i(778915).default)(() => a.A(535534), {
            loadableGenerated: {
                modules: [188678]
            }
        });
        a.s(["default", 0, b])
    }, 514957, a => {
        var b = a.i(303998),
            c = a.i(722978);
        a.s(["f", 0, ({
            as: a,
            className: d,
            size: e = "1.5rem",
            weight: f = "regular"
        }) => (0, b.jsx)("div", {
            style: {
                height: e,
                width: e,
                color: "inherit"
            },
            children: (0, b.jsx)(a, {
                size: e,
                className: (0, c.U)("text-inherit", d),
                weight: f
            })
        })])
    }, 728692, a => {
        a.s(["A", 0, a => "touch" === a ? "tap" : "click", "B", 0, "Hero panels", "F", 0, a => {
            let [b = "", ...c] = a.map(a => a.title), d = 0;
            for (; d < b.length && c.every(a => a[d] === b[d]);) d++;
            let e = b.slice(0, d),
                f = e.search(/\s\S*$/) + 1,
                g = a.some(a => a.title.slice(f).includes("\n")) ? e.lastIndexOf("\n") + 1 : f;
            return {
                start: b.slice(0, g),
                ends: a.map(a => a.title.slice(g))
            }
        }, "K", 0, a => a.title.replace(/\s+/g, " ").trim(), "Q", 0, a => a.panelName.toLowerCase()])
    }, 945263, a => {
        var b = a.i(163165),
            c = a.i(838064),
            d = a.i(242042),
            e = a.i(278582);
        let f = new Map([
                ["bold", e.createElement(e.Fragment, null, e.createElement("path", {
                    d: "M216,28H88A12,12,0,0,0,76,40V76H40A12,12,0,0,0,28,88V216a12,12,0,0,0,12,12H168a12,12,0,0,0,12-12V180h36a12,12,0,0,0,12-12V40A12,12,0,0,0,216,28ZM156,204H52V100H156Zm48-48H180V88a12,12,0,0,0-12-12H100V52H204Z"
                }))],
                ["duotone", e.createElement(e.Fragment, null, e.createElement("path", {
                    d: "M216,40V168H168V88H88V40Z",
                    opacity: "0.2"
                }), e.createElement("path", {
                    d: "M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z"
                }))],
                ["fill", e.createElement(e.Fragment, null, e.createElement("path", {
                    d: "M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32Zm-8,128H176V88a8,8,0,0,0-8-8H96V48H208Z"
                }))],
                ["light", e.createElement(e.Fragment, null, e.createElement("path", {
                    d: "M216,34H88a6,6,0,0,0-6,6V82H40a6,6,0,0,0-6,6V216a6,6,0,0,0,6,6H168a6,6,0,0,0,6-6V174h42a6,6,0,0,0,6-6V40A6,6,0,0,0,216,34ZM162,210H46V94H162Zm48-48H174V88a6,6,0,0,0-6-6H94V46H210Z"
                }))],
                ["regular", e.createElement(e.Fragment, null, e.createElement("path", {
                    d: "M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z"
                }))],
                ["thin", e.createElement(e.Fragment, null, e.createElement("path", {
                    d: "M216,36H88a4,4,0,0,0-4,4V84H40a4,4,0,0,0-4,4V216a4,4,0,0,0,4,4H168a4,4,0,0,0,4-4V172h44a4,4,0,0,0,4-4V40A4,4,0,0,0,216,36ZM164,212H44V92H164Zm48-48H172V88a4,4,0,0,0-4-4H92V44H212Z"
                }))]
            ]),
            g = e.forwardRef((a, b) => e.createElement(d.w, {
                ref: b,
                ...a,
                weights: f
            }));
        g.displayName = "CopyIcon";
        var h = a.i(303998);
        a.s(["CopyCodeButton", 0, function({
            code: a,
            copyLabel: d,
            copiedLabel: f
        }) {
            let [i, j] = (0, e.useState)(!1), [k, l] = (0, e.useState)(!1), m = (0, e.useRef)(void 0), n = (0, e.useRef)(void 0);
            return (0, e.useEffect)(() => () => {
                clearTimeout(m.current), clearTimeout(n.current)
            }, []), (0, h.jsxs)(h.Fragment, {
                children: [(0, h.jsx)(b.Button, {
                    variant: "outline",
                    size: "sm",
                    "aria-label": d,
                    iconLeft: i ? (0, h.jsx)(c.f, {
                        size: 12,
                        "aria-hidden": !0
                    }) : (0, h.jsx)(g, {
                        size: 12,
                        "aria-hidden": !0
                    }),
                    onPress: async () => {
                        try {
                            await navigator.clipboard.writeText(a)
                        } catch {
                            return
                        }
                        j(!0), l(!1), clearTimeout(n.current), n.current = setTimeout(() => l(!0), 100), clearTimeout(m.current), m.current = setTimeout(() => {
                            j(!1), l(!1)
                        }, 2e3)
                    }
                }), (0, h.jsx)("span", {
                    role: "status",
                    className: "mango:sr-only",
                    children: k ? f : ""
                })]
            })
        }], 945263)
    }, 838064, a => {
        var b = a.i(242042),
            c = a.i(278582);
        let d = new Map([
                ["bold", c.createElement(c.Fragment, null, c.createElement("path", {
                    d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z"
                }))],
                ["duotone", c.createElement(c.Fragment, null, c.createElement("path", {
                    d: "M232,56V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Z",
                    opacity: "0.2"
                }), c.createElement("path", {
                    d: "M205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z"
                }))],
                ["fill", c.createElement(c.Fragment, null, c.createElement("path", {
                    d: "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z"
                }))],
                ["light", c.createElement(c.Fragment, null, c.createElement("path", {
                    d: "M228.24,76.24l-128,128a6,6,0,0,1-8.48,0l-56-56a6,6,0,0,1,8.48-8.48L96,191.51,219.76,67.76a6,6,0,0,1,8.48,8.48Z"
                }))],
                ["regular", c.createElement(c.Fragment, null, c.createElement("path", {
                    d: "M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"
                }))],
                ["thin", c.createElement(c.Fragment, null, c.createElement("path", {
                    d: "M226.83,74.83l-128,128a4,4,0,0,1-5.66,0l-56-56a4,4,0,0,1,5.66-5.66L96,194.34,221.17,69.17a4,4,0,1,1,5.66,5.66Z"
                }))]
            ]),
            e = c.forwardRef((a, e) => c.createElement(b.w, {
                ref: e,
                ...a,
                weights: d
            }));
        e.displayName = "CheckIcon", a.s(["f", 0, e], 838064)
    }]);
})()

//# debugId=3ce1c56a-5465-6a59-a316-63bbfd342ca1