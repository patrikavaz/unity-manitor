;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "7024b6b4-504b-3d1b-fed5-deed3782c165")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 427075, a => {
            "use strict";
            let b, c, d, e, f, g, h, i, j, k, l, m, n, o, p, q, r, s, t, u, v, w, x, y, z, A, B, C, D, E, F, G, H, I, J, K, L, M;
            var N, O, P, Q, R, S, T, U, V, W, X, Y, Z, $, _, aa, ab, ac, ad, ae, af, ag, ah, ai, aj = a.i(813061),
                ak = a.i(432764),
                al = a.i(414542),
                am = a.i(920618);

            function an(a, b, c = [b], d = "npm") {
                let e = (a._metadata = a._metadata || {}).sdk = a._metadata.sdk || {};
                e.name || (e.name = `sentry.javascript.${b}`, e.packages = c.map(a => ({
                    name: `${d}:@sentry/${a}`,
                    version: am.f
                })), e.version = am.f)
            }
            var ao = a.i(309578),
                ap = a.i(932881),
                aq = a.i(997629);
            let ar = [];

            function as(a, b) {
                for (let c of b) c?.afterAllSetup && c.afterAllSetup(a)
            }

            function at(a, b, c) {
                if (c[b.name]) {
                    aq.f && ak.h.log(`Integration skipped because it was already installed: ${b.name}`);
                    return
                }
                if (c[b.name] = b, ar.includes(b.name) || "function" != typeof b.setupOnce || (b.setupOnce(), ar.push(b.name)), b.setup && "function" == typeof b.setup && b.setup(a), "function" == typeof b.preprocessEvent) {
                    let c = b.preprocessEvent.bind(b);
                    a.on("preprocessEvent", (b, d) => c(b, d, a))
                }
                if ("function" == typeof b.processEvent) {
                    let c = b.processEvent.bind(b),
                        d = Object.assign((b, d) => c(b, d, a), {
                            id: b.name
                        });
                    a.addEventProcessor(d)
                } ["processSpan", "processSegmentSpan"].forEach(c => {
                    let d = b[c];
                    "function" == typeof d && a.on(c, c => d.call(b, c, a))
                }), aq.f && ak.h.log(`Integration installed: ${b.name}`)
            }

            function au(a) {
                let b = [];
                a.message && b.push(a.message);
                try {
                    let c = a.exception.values[a.exception.values.length - 1];
                    c?.value && (b.push(c.value), c.type && b.push(`${c.type}: ${c.value}`))
                } catch {}
                return b
            }
            var av = a.i(530598),
                aw = a.i(39561);
            let ax = [/^Script error\.?$/, /^Javascript error: Script error\.? on line 0$/, /^ResizeObserver loop completed with undelivered notifications.$/, /^Cannot redefine property: googletag$/, /^Can't find variable: gmo$/, /^undefined is not an object \(evaluating 'a\.[A-Z]'\)$/, /can't redefine non-configurable property "solana"/, /vv\(\)\.getRestrictions is not a function/, /Can't find variable: _AutofillCallbackHandler/, /Object Not Found Matching Id:\d+, MethodName:simulateEvent/, /Java exception was raised during method invocation$/, /Java object is gone$/];

            function ay(a = {}, b = {}) {
                return {
                    allowUrls: [...a.allowUrls || [], ...b.allowUrls || []],
                    denyUrls: [...a.denyUrls || [], ...b.denyUrls || []],
                    ignoreErrors: [...a.ignoreErrors || [], ...b.ignoreErrors || [], ...a.disableErrorDefaults ? [] : ax],
                    ignoreTransactions: [...a.ignoreTransactions || [], ...b.ignoreTransactions || []]
                }
            }

            function az(a) {
                try {
                    let b = [...a.exception?.values ?? []].reverse().find(a => a.mechanism?.parent_id === void 0 && a.stacktrace?.frames?.length),
                        c = b?.stacktrace?.frames;
                    return c ? function(a = []) {
                        for (let b = a.length - 1; b >= 0; b--) {
                            let c = a[b];
                            if (c && "<anonymous>" !== c.filename && "[native code]" !== c.filename) return c.filename || null
                        }
                        return null
                    }(c) : null
                } catch {
                    return aq.f && ak.h.error(`Cannot extract url for event ${(0,av.N)(a)}`), null
                }
            }
            var aA = a.i(419369);
            let aB = new WeakMap;
            var aC = a.i(551364),
                aD = a.i(511091),
                aE = a.i(319074),
                aF = a.i(764580);

            function aG(a, b) {
                let c = (0, ap.l)(),
                    d = (0, ap.V)();
                if (!c) return;
                let {
                    beforeBreadcrumb: e = null,
                    maxBreadcrumbs: f = 100
                } = c.getOptions();
                if (f <= 0) return;
                let g = {
                        timestamp: (0, aF.i)(),
                        ...a
                    },
                    h = e ? (0, aE.E)(aq.f ? "The `beforeBreadcrumb` callback threw an error, dropping the breadcrumb:" : "", () => (0, ak.D)(() => e(g, b)), () => null) : g;
                null !== h && (c.emit && c.emit("beforeAddBreadcrumb", h, b), d.addBreadcrumb(h, f))
            }
            var aH = a.i(267269);
            let aI = {},
                aJ = {};

            function aK(a, b) {
                return aI[a] = aI[a] || [], aI[a].push(b), () => {
                    let c = aI[a];
                    if (c) {
                        let a = c.indexOf(b); - 1 !== a && c.splice(a, 1)
                    }
                }
            }

            function aL(a, b) {
                if (!aJ[a]) {
                    aJ[a] = !0;
                    try {
                        b()
                    } catch (b) {
                        aq.f && ak.h.error(`Error while instrumenting ${a}`, b)
                    }
                }
            }

            function aM(a, b) {
                let c = a && aI[a];
                if (c)
                    for (let d of c) try {
                        d(b)
                    } catch (b) {
                        aq.f && ak.h.error(`Error while triggering instrumentation handler.
Type: ${a}
Name: ${(0,aH.n)(d)}
Error:`, b)
                    }
            }
            let aN = new Set([]),
                aO = new Set;

            function aP() {
                "console" in al.f && ak.u.forEach(function(a) {
                    !aO.has(a) && a in al.f.console && (aO.add(a), (0, aA.Q)(al.f.console, a, function(b) {
                        return ak.r[a] = b,
                            function(...b) {
                                let c = b[0],
                                    d = ak.r[a],
                                    e = aN.size && "string" == typeof c && (0, aw.$)(c, aN);
                                e || aM("console", {
                                    args: b,
                                    level: a
                                }), (!e || aq.f && ak.h.isEnabled()) && d?.apply(al.f.console, b)
                            }
                    }))
                })
            }

            function aQ(a) {
                return "util" in al.f && "function" == typeof al.f.util.format ? al.f.util.format(...a) : (0, aw.c)(a, " ")
            }

            function aR(a, b) {
                let c = (0, aH.s)(a),
                    d = (0, aH.s)(b);
                if (!c || !d) return !c && !d;
                if (d.length !== c.length) return !1;
                for (let a = 0; a < d.length; a++) {
                    let b = d[a],
                        e = c[a];
                    if (b.filename !== e.filename || b.lineno !== e.lineno || b.colno !== e.colno || b.function !== e.function) return !1
                }
                return !0
            }

            function aS(a, b) {
                let c = a.fingerprint,
                    d = b.fingerprint;
                if (!c || !d) return !c && !d;
                try {
                    return c.join("") === d.join("")
                } catch {
                    return !1
                }
            }

            function aT(a) {
                return a.exception?.values?.[0]
            }
            var aU = a.i(390740),
                aV = a.i(989542),
                aW = a.i(762783),
                aX = a.i(597968),
                aY = a.i(396450),
                aZ = a.i(445972),
                a$ = a.i(993448),
                a_ = a.i(134454),
                a0 = a.i(646162),
                a1 = a.i(785509);

            function a2() {
                let a;
                return "u" > typeof window && (!(!("u" > typeof __SENTRY_BROWSER_BUNDLE__ && __SENTRY_BROWSER_BUNDLE__) && "[object process]" === Object.prototype.toString.call(void 0 !== aj.default ? aj.default : 0)) || (a = al.f.process, a?.type === "renderer"))
            }

            function a3(a, b) {
                var c, d, e, f, g;
                let h, i, j = b ?? (g = a, a4().get(g)) ?? [];
                if (0 === j.length) return;
                let k = a.getOptions(),
                    l = (c = k._metadata, d = k.tunnel, e = a.getDsn(), f = a.getDataCollectionOptions().userInfo, h = {}, c?.sdk && (h.sdk = {
                        name: c.sdk.name,
                        version: c.sdk.version
                    }), d && e && (h.dsn = (0, aV._)(e)), (0, aX.H)(h, [(i = f ? "auto" : "never", [{
                        type: "log",
                        item_count: j.length,
                        content_type: "application/vnd.sentry.items.log+json"
                    }, {
                        version: 2,
                        ...a2() && {
                            ingest_settings: {
                                infer_ip: i,
                                infer_user_agent: i
                            }
                        },
                        items: j
                    }])]));
                a4().set(a, []), a.emit("flushLogs"), a.sendEnvelope(l)
            }

            function a4() {
                return (0, a$.u)("clientToLogBufferMap", () => new WeakMap)
            }

            function a5(a, b) {
                var c, d, e, f, g;
                let h, i, j = b ?? (g = a, a6().get(g)) ?? [];
                if (0 === j.length) return;
                let k = a.getOptions(),
                    l = (c = k._metadata, d = k.tunnel, e = a.getDsn(), f = a.getDataCollectionOptions().userInfo, h = {}, c?.sdk && (h.sdk = {
                        name: c.sdk.name,
                        version: c.sdk.version
                    }), d && e && (h.dsn = (0, aV._)(e)), (0, aX.H)(h, [(i = f ? "auto" : "never", [{
                        type: "trace_metric",
                        item_count: j.length,
                        content_type: "application/vnd.sentry.items.trace-metric+json"
                    }, {
                        version: 2,
                        ...a2() && {
                            ingest_settings: {
                                infer_ip: i,
                                infer_user_agent: i
                            }
                        },
                        items: j
                    }])]));
                a6().set(a, []), a.emit("flushMetrics"), a.sendEnvelope(l)
            }

            function a6() {
                return (0, a$.u)("clientToMetricBufferMap", () => new WeakMap)
            }
            var a7 = a.i(96342);

            function a8(a) {
                return !!a && "function" == typeof a && "_static" in a && !!a._static
            }
            let a9 = !1;

            function ba(a, b) {
                let c = (0, aE.E)(aq.f ? "The `beforeSendSpan` callback threw an error, sending the span unmodified:" : "", () => b(a), () => a);
                return c || (a9 || ((0, ak.D)(() => {
                    console.warn("[Sentry] Returning null from `beforeSendSpan` is disallowed. To drop certain spans, configure the respective integrations directly or use `ignoreSpans`.")
                }), a9 = !0), a)
            }

            function bb(a, b) {
                let c = b.getDataCollectionOptions().userInfo ? "auto" : "never";
                return [{
                    type: "span",
                    item_count: a.length,
                    content_type: "application/vnd.sentry.items.span.v2+json"
                }, {
                    version: 2,
                    ingest_settings: a2() ? {
                        infer_ip: c,
                        infer_user_agent: c
                    } : void 0,
                    items: a
                }]
            }

            function bc(a) {
                return "stream" === a.getOptions().traceLifecycle
            }

            function bd(a) {
                let b = {
                    trace_id: a.trace_id,
                    span_id: a.span_id,
                    parent_span_id: a.parent_span_id,
                    name: a.description || "",
                    start_timestamp: a.start_timestamp,
                    end_timestamp: a.timestamp,
                    status: a.status && "ok" !== a.status && "cancelled" !== a.status ? "error" : "ok",
                    is_segment: !1,
                    attributes: {
                        ...a.data
                    },
                    links: a.links
                };
                return (0, aD.g)(b)
            }
            var be = a.i(981317);

            function bf(a) {
                return "object" == typeof a && "function" == typeof a.unref && a.unref(), a
            }
            let bg = Symbol.for("SentryBufferFullError");

            function bh(a = 100) {
                let b = new Set;
                return {
                    get $() {
                        return Array.from(b)
                    },
                    add: function(c) {
                        if (!(b.size < a)) return (0, be.K)(bg);
                        let d = c();
                        return b.add(d), d.then(() => {
                            b.delete(d)
                        }, () => {
                            b.delete(d)
                        }), d
                    },
                    drain: function(a) {
                        if (!b.size) return (0, be.Y)(!0);
                        let c = Promise.allSettled(Array.from(b)).then(() => !0);
                        return a ? Promise.race([c, new Promise(b => bf(setTimeout(() => b(!1), a)))]) : c
                    }
                }
            }
            var bi = a.i(636933),
                bj = a.i(820899),
                bk = a.i(151348);

            function bl(a) {
                ak.h.log(`Ignoring span ${a.op} - ${a.description} because it matches \`ignoreSpans\`.`)
            }

            function bm(a, b) {
                if (!b?.length) return !1;
                for (let d of b) {
                    var c;
                    if ("string" == typeof(c = d) || c instanceof RegExp) {
                        if (a.description && (0, aw.w)(a.description, d)) return aq.f && bl(a), !0;
                        continue
                    }
                    let b = !!d.attributes && Object.keys(d.attributes).length > 0;
                    if (!d.name && !d.op && !b) continue;
                    let e = !d.name || a.description && (0, aw.w)(a.description, d.name),
                        f = !d.op || a.op && (0, aw.w)(a.op, d.op),
                        g = !d.attributes || Object.entries(d.attributes).every(([b, c]) => (function(a, b) {
                            return "string" == typeof a && ("string" == typeof b || b instanceof RegExp) ? (0, aw.w)(a, b) : Array.isArray(a) && Array.isArray(b) ? a.length === b.length && a.every((a, c) => a === b[c]) : a === b
                        })(a.attributes?.[b], c));
                    if (e && f && g) return aq.f && bl(a), !0
                }
                return !1
            }
            let bn = {
                    request: !0,
                    response: !0
                },
                bo = ["incomingRequest", "outgoingRequest", "incomingResponse", "outgoingResponse"],
                bp = !0,
                bq = !0,
                br = !0,
                bs = !0,
                bt = "Not capturing exception because it's already been captured.",
                bu = "Discarded session because of missing or non-string release",
                bv = Symbol.for("SentryInternalError"),
                bw = Symbol.for("SentryDoNotSendEventError");

            function bx(a) {
                return {
                    message: a,
                    [bv]: !0
                }
            }

            function by(a) {
                return {
                    message: a,
                    [bw]: !0
                }
            }

            function bz(a) {
                return (0, a_.t)(a) && bv in a
            }

            function bA(a) {
                return (0, a_.t)(a) && bw in a
            }

            function bB(a, b, c, d, e) {
                let f, g = 0,
                    h = !1;
                a.on(c, () => {
                    g = 0, clearTimeout(f), h = !1
                }), a.on(b, b => {
                    if ((g += d(b)) >= 8e5) e(a);
                    else if (!h) {
                        let b = a.getOptions()._flushInterval ?? 5e3;
                        b > 0 && (h = !0, f = bf(setTimeout(() => {
                            e(a)
                        }, b)))
                    }
                }), a.on("flush", () => {
                    e(a)
                })
            }
            class bC {
                constructor(a) {
                    let b;
                    this._options = {
                        attachStacktrace: !0,
                        ...a,
                        traceLifecycle: "static" === a.traceLifecycle ? "static" : "stream"
                    }, this._integrations = {}, this._numProcessing = 0, this._outcomes = {}, this._hooks = {}, this._eventProcessors = [], this._promiseBuffer = bh(a.transportOptions?.bufferSize ?? 64), this._dataCollection = {
                        userInfo: (b = a.dataCollection ?? {}).userInfo ?? !0,
                        cookies: b.cookies ?? !0,
                        httpHeaders: function(a) {
                            return void 0 === a ? {
                                ...bn
                            } : "boolean" == typeof a || "allow" in a || "deny" in a ? {
                                request: a,
                                response: a
                            } : {
                                request: a.request ?? bn.request,
                                response: a.response ?? bn.response
                            }
                        }(b.httpHeaders),
                        httpBodies: b.httpBodies ?? bo,
                        urlQueryParams: b.urlQueryParams ?? !0,
                        graphQL: {
                            document: b.graphQL?.document ?? bp,
                            variables: b.graphQL?.variables ?? bq
                        },
                        genAI: {
                            inputs: b.genAI?.inputs ?? br,
                            outputs: b.genAI?.outputs ?? bs
                        },
                        databaseQueryData: b.databaseQueryData ?? !0,
                        queues: b.queues ?? !0,
                        stackFrameVariables: b.stackFrameVariables ?? !0,
                        frameContextLines: b.frameContextLines ?? 5
                    }, this._unhandledSessionStatus = "crashed", a.dsn ? this._dsn = (0, aV.p)(a.dsn) : aq.f && ak.h.warn("No DSN provided, client will not send events.");
                    let {
                        beforeSendSpan: c,
                        traceLifecycle: d
                    } = this._options;
                    if (aq.f && c && a8(c) !== ("static" === d) && (0, ak.D)(() => {
                            console.warn(`Ignoring \`beforeSendSpan\`: ${"static"===d?"wrap it with":"remove"} \`Sentry.withStaticSpan\` to use it with \`traceLifecycle: "${d}"\`.`)
                        }), this._dsn) {
                        var e, f, g;
                        let b, c, d, h = (e = this._dsn, f = a.tunnel, g = a._metadata ? a._metadata.sdk : void 0, f || `${b=e.protocol?`${e.protocol}:`:"",c=e.port?`:${e.port}`:"",`${b}//${e.host}${c}${e.path?`/${e.path}`:""}/api/`}${e.projectId}/envelope/?${d={sentry_version:"7"},e.publicKey&&(d.sentry_key=e.publicKey),g&&(d.sentry_client=`
                            $ {
                                g.name
                            }
                            /${g.version}`),new URLSearchParams(d).toString()}`);this._transport=a.transport({tunnel:this._options.tunnel,recordDroppedEvent:this.recordDroppedEvent.bind(this),...a.transportOptions,url:h})}bB(this,"afterCaptureLog","flushLogs",bG,a3),bB(this,"afterCaptureMetric","flushMetrics",bF,a5)}captureException(a,b,c){let d=(0,av.c)();if((0,av.n)(a))return aq.f&&ak.h.log(bt),d;let e={event_id:d,...b};return this._process(()=>this.eventFromException(a,e).then(a=>this._captureEvent(a,e,c)).then(a=>a),"error"),e.event_id}captureMessage(a,b,c,d){let e={event_id:(0,av.c)(),...c},f=(0,a_.S)(a)?a:String(a),g=(0,a_.n)(a),h=g?this.eventFromMessage(f,b,e):this.eventFromException(a,e);return this._process(()=>h.then(a=>this._captureEvent(a,e,d)),g?"unknown":"error"),e.event_id}captureEvent(a,b,c){let d=(0,av.c)();if(b?.originalException&&(0,av.n)(b.originalException))return aq.f&&ak.h.log(bt),d;let e={event_id:d,...b},f=a.sdkProcessingMetadata||{},g=f.capturedSpanScope,h=f.capturedSpanIsolationScope,i=(0,aX.p)(a.type);return this._process(()=>this._captureEvent(a,e,g||c,h),i),e.event_id}captureSession(a){this.sendSession(a),(0,a7.d)(a,{init:!1})}getDsn(){return this._dsn}getOptions(){return this._options}getDataCollectionOptions(){return this._dataCollection}getSdkMetadata(){return this._options._metadata}getTransport(){return this._transport}async flush(a){let b=this._transport;if(this.emit("flush"),!b)return!0;let c=await this._isClientDoneProcessing(a),d=await b.flush(a);return c&&d}async close(a){let b=await this.flush(a);return this.getOptions().enabled=!1,this.emit("close"),b}getEventProcessors(){return this._eventProcessors}addEventProcessor(a){this._eventProcessors.push(a)}init(){if(this._isEnabled()||this._options.integrations.some(({name:a})=>a.startsWith("Spotlight"))){var a;this._setupIntegrations(),"stream"===(a=this._options).traceLifecycle&&(a.beforeSendTransaction||a.ignoreTransactions?.length)&&(0,ak.D)(()=>{console.warn("[Sentry] `beforeSendTransaction` and `ignoreTransactions` are ignored with `traceLifecycle: 'stream'` (enabled by default). Use `beforeSendSpan` and `ignoreSpans` instead, or set `traceLifecycle: 'static'`.")})}}getIntegrationByName(a){return this._integrations[a]}getIntegrationNames(){return Object.keys(this._integrations)}addIntegration(a){let b=this._integrations[a.name];!b&&a.beforeSetup&&a.beforeSetup(this),at(this,a,this._integrations),b||as(this,[a])}sendEvent(a,b={}){var c,d,e;let f,g,h,i;this.emit("beforeSendEvent",a,b);let j=function(a,b){if("transaction"!==a.type||!a.spans?.length||!a.sdkProcessingMetadata?.hasGenAiSpans||bc(b))return;let c=[],d=[];for(let b of a.spans)b.op?.startsWith("gen_ai.")?c.push(bd(b)):d.push(b);if(0!==c.length)return a.spans=d,bb(c,b)}(a,this),k=(c=this._dsn,d=this._options._metadata,e=this._options.tunnel,f=(0,aX.X)(d),g=a.type&&"replay_event"!==a.type?a.type:"event",!function(a,b){if(!b)return;let c=a.sdk||{};a.sdk={...c,name:c.name||b.name,version:c.version||b.version,integrations:[...a.sdk?.integrations||[],...b.integrations||[]],packages:[...a.sdk?.packages||[],...b.packages||[]],settings:a.sdk?.settings||b.settings?{...a.sdk?.settings,...b.settings}:void 0}}(a,d?.sdk),h=(0,aX.w)(a,f,e,c),delete a.sdkProcessingMetadata,i=[{type:g},a],(0,aX.H)(h,[i]));for(let a of b.attachments||[])k=(0,aX.S)(k,(0,aX.i)(a));j&&(k=(0,aX.S)(k,j)),this.sendEnvelope(k).then(b=>this.emit("afterSendEvent",a,b))}sendSession(a){var b,c,d;let e,f,g,{release:h,environment:i=aW.f}=this._options;if("aggregates"in a){let b=a.attrs||{};if(!b.release&&!h){aq.f&&ak.h.warn(bu);return}b.release=b.release||h,b.environment=b.environment||i,a.attrs=b}else{if(!a.release&&!h){aq.f&&ak.h.warn(bu);return}a.release=a.release||h,a.environment=a.environment||i}this.emit("beforeSendSession",a);let j=(b=this._dsn,c=this._options._metadata,d=this._options.tunnel,e=(0,aX.X)(c),f={sent_at:new Date((0,aY.D)()).toISOString(),...e&&{sdk:e},...!!d&&b&&{dsn:(0,aV._)(b)}},g="aggregates"in a?[{type:"sessions"},a]:[{type:"session"},a.toJSON()],(0,aX.H)(f,[g]));this.sendEnvelope(j)}recordDroppedEvent(a,b,c=1){if(this._options.sendClientReports){let d=`${a}:${b}`;aq.f&&ak.h.log(`Recording outcome: "${d}"${c>1?` (${c} times)`:""}`),this._outcomes[d]=(this._outcomes[d]||0)+c}}on(a,b){let c=this._hooks[a]=this._hooks[a]||new Set,d=(...a)=>b(...a);return c.add(d),()=>{c.delete(d)}}emit(a,...b){let c=this._hooks[a];c&&c.forEach(a=>a(...b))}async sendEnvelope(a){if(this.emit("beforeEnvelope",a),this._isEnabled()&&this._transport)try{let b=await this._transport.send(a);return this.emit("afterEnvelope",a),b}catch(a){return aq.f&&ak.h.error("Error while sending envelope:",a),{}}return aq.f&&ak.h.error("Transport disabled"),{}}registerCleanup(a){}dispose(){}_setupIntegrations(){var a;let b,{integrations:c}=this._options;this._integrations=(a=this,b={},c.forEach(b=>{b?.beforeSetup&&b.beforeSetup(a)}),c.forEach(c=>{c&&at(a,c,b)}),b),as(this,c)}_updateSessionFromEvent(a,b){let c="fatal"===b.level,d=!1,e=b.exception?.values;if(e){for(let a of(d=!0,c=!1,e))if(a.mechanism?.handled===!1){c=!0;break}}let f="ok"===a.status;(f&&0===a.errors||f&&c)&&((0,a7.d)(a,{...c&&{status:this._unhandledSessionStatus},errors:a.errors||Number(d||c)}),this.captureSession(a))}async _isClientDoneProcessing(a){let b=0;for(;!a||b<a;){if(await new Promise(a=>setTimeout(a,1)),!this._numProcessing)return!0;b++}return!1}_isEnabled(){return!1!==this.getOptions().enabled&&void 0!==this._transport}_prepareEvent(a,b,c,d){let e=this.getOptions(),f=this.getIntegrationNames();return!b.integrations&&f.length&&(b.integrations=f),this.emit("preprocessEvent",a,b),a.type||d.setLastEventId(a.event_id||b.event_id),(0,bk.H)(e,a,b,c,this,d).then(a=>(null===a||(this.emit("postprocessEvent",a,b),a.contexts={trace:{...a.contexts?.trace,...(0,ap.i)(c)},...a.contexts},a.sdkProcessingMetadata={dynamicSamplingContext:(0,a1.H)(this,c),...a.sdkProcessingMetadata}),a))}_captureEvent(a,b={},c=(0,ap.d)(),d=(0,ap.V)()){return aq.f&&bD(a)&&ak.h.log(`Captured error event \`${au(a)[0]||"<unknown>"}\``),this._processEvent(a,b,c,d).then(a=>a.event_id,a=>{aq.f&&(bA(a)?ak.h.log(a.message):bz(a)?ak.h.warn(a.message):ak.h.warn(a))})}_processEvent(a,b,c,d){let e=this.getOptions(),{sampleRate:f}=e,g=bE(a),h=bD(a),i=a.type||"error",j=`before send for type \`${i}\``,k="before_send",l=void 0===f?void 0:(0,bj.f)(f),m=(0,aX.p)(a.type);return this._prepareEvent(a,b,c,d).then(a=>{if(null===a)throw by("An event processor returned `null`, will not send event.");return b.data?.__sentry__===!0?a:function(a,b){let c=`${b} must return \`null\` or a valid event.`;if((0,a_.l)(a))return a.then(a=>{if(!(0,a_.d)(a)&&null!==a)throw bx(c);return a},a=>{throw bx(`${b} rejected with ${a}`)});if(!(0,a_.d)(a)&&null!==a)throw bx(c);return a}(function(a,b,c,d,e){let{beforeSend:f,ignoreSpans:g,beforeSendTransaction:h}=b,i=a8(b.beforeSendSpan)&&b.beforeSendSpan,j=c;if(bD(j)&&f){let a=j;return(0,aE.E)(aq.f?"The `beforeSend` callback threw an error, dropping the event:":"",()=>f(a,d),()=>(e(),null))}if(bE(j)){if(i||g){let b=function(a){let{trace_id:b,parent_span_id:c,span_id:d,status:e,origin:f,data:g,op:h}=a.contexts?.trace??{};return{data:g??{},description:a.transaction,op:h,parent_span_id:c,span_id:d??"",start_timestamp:a.start_timestamp??0,status:e??"ok",timestamp:a.timestamp,trace_id:b??"",origin:f,profile_id:g?.[aC.q],exclusive_time:g?.[aC._],measurements:a.measurements,is_segment:!0}}(j);if(g?.length&&bm({description:b.description,op:b.op,attributes:b.data},g))return null;if(i){let a=ba(b,i);j=(0,bi.f)(c,{type:"transaction",timestamp:a.timestamp,start_timestamp:a.start_timestamp,transaction:a.description,contexts:{trace:{trace_id:a.trace_id,span_id:a.span_id,parent_span_id:a.parent_span_id,op:a.op,status:a.status,origin:a.origin,data:{...a.data,...a.profile_id&&{[aC.q]:a.profile_id},...a.exclusive_time&&{[aC._]:a.exclusive_time}}}},measurements:a.measurements})}if(j.spans){let b=[],c=j.spans;for(let a of c){if(g?.length&&bm({description:a.description,op:a.op,attributes:a.data},g)){!function(a,b){let c=b.parent_span_id,d=b.span_id;if(c)for(let b of a)b.parent_span_id===d&&(b.parent_span_id=c)}(c,a);continue}i?b.push(ba(a,i)):b.push(a)}let d=j.spans.length-b.length;d&&a.recordDroppedEvent("before_send","span",d),j.spans=b}}if(h){if(j.spans){let a=j.spans.length;j.sdkProcessingMetadata={...c.sdkProcessingMetadata,spanCountBeforeProcessing:a}}return(0,aE.E)(aq.f?"The `beforeSendTransaction` callback threw an error, dropping the event:":"",()=>h(j,d),()=>(e(),null))}}return j}(this,e,a,b,()=>{k="callback_error"}),j)}).then(e=>{if(null===e){if(this.recordDroppedEvent(k,m),g){let b=a.spans||[];this.recordDroppedEvent(k,"span",1+b.length)}let b="callback_error"===k?"threw an error":"returned `null`";throw by(`${j} ${b}, will not send event.`)}let i=c.getSession()||d.getSession();if(h&&i&&this._updateSessionFromEvent(i,e),h&&"number"==typeof l&&(0,aY.T)()>l)throw this.recordDroppedEvent("sample_rate","error"),by(`Discarding event because it's not included in the random sample (sampling rate = ${f})`);if(g){let a=(e.sdkProcessingMetadata?.spanCountBeforeProcessing||0)-(e.spans?e.spans.length:0);a>0&&this.recordDroppedEvent("before_send","span",a)}let n=e.transaction_info;return g&&n&&e.transaction!==a.transaction&&(e.transaction_info={...n,source:"custom"}),this.sendEvent(e,b),e}).then(null,a=>{if(bA(a)||bz(a))throw a;throw this.captureException(a,{mechanism:{handled:!1,type:"internal"},data:{__sentry__:!0},originalException:a}),bx(`Event processing pipeline threw an error, original event will not be sent. Details have been sent as a new event.
                            Reason: $ {
                                a
                            }
                            `)})}_process(a,b){this._numProcessing++,this._promiseBuffer.add(a).then(a=>(this._numProcessing--,a),a=>(this._numProcessing--,a===bg&&this.recordDroppedEvent("queue_overflow",b),a))}_clearOutcomes(){let a=this._outcomes;return this._outcomes={},Object.entries(a).map(([a,b])=>{let[c,d]=a.split(":");return{reason:c,category:d,quantity:b}})}_flushOutcomes(){var a;let b;aq.f&&ak.h.log("Flushing outcomes...");let c=this._clearOutcomes();if(0===c.length){aq.f&&ak.h.log("No outcomes to send");return}if(!this._dsn){aq.f&&ak.h.log("No dsn provided, will not send outcomes");return}aq.f&&ak.h.log("Sending outcomes:",c);let d=(a=this._options.tunnel&&(0,aV._)(this._dsn),b=[{type:"client_report"},{timestamp:(0,aF.i)(),discarded_events:c}],(0,aX.H)(a?{dsn:a}:{},[b]));this.sendEnvelope(d)}}function bD(a){return void 0===a.type}function bE(a){return"transaction"===a.type}function bF(a){let b=0;return a.name&&(b+=2*a.name.length),(b+=8)+bH(a.attributes)}function bG(a){let b=0;return a.message&&(b+=2*a.message.length),b+bH(a.attributes)}function bH(a){if(!a)return 0;let b=0;return Object.values(a).forEach(a=>{Array.isArray(a)?b+=a.length*bI(a[0]):(0,a_.n)(a)?b+=bI(a):b+=100}),b}function bI(a){return"string"==typeof a?2*a.length:"number"==typeof a?8:4*("boolean"==typeof a)}function bJ(a){"aggregates"in a?a.attrs?.ip_address===void 0&&(a.attrs={...a.attrs,ip_address:"{{auto}}"}):void 0===a.ipAddress&&(a.ipAddress="{{auto}}")}function bK(a){return(0,a_.b)(a)&&"__sentry_fetch_url_host__"in a&&"string"==typeof a.__sentry_fetch_url_host__?`
                            $ {
                                a.message
                            }($ {
                                a.__sentry_fetch_url_host__
                            })`:a.message}function bL(a,b){var c,d;let e,f,g=bN(a,b),h={type:(c=b,!(e=c?.name)&&bP(c)?c.message&&Array.isArray(c.message)&&2==c.message.length?c.message[0]:"WebAssembly.Exception":e),value:(d=b,f=d?.message,bP(d)?Array.isArray(d.message)&&2==d.message.length?d.message[1]:"wasm exception":f?f.error&&"string"==typeof f.error.message?bK(f.error):bK(d):"No error message")};return g.length&&(h.stacktrace={frames:g}),void 0===h.type&&""===h.value&&(h.value="Unrecoverable error caught"),h}function bM(a,b){return{exception:{values:[bL(a,b)]}}}function bN(a,b){var c,d;let e=b.stacktrace||b.stack||"",f=(c=b)&&bO.test(c.message)?1:0,g="number"==typeof(d=b).framesToPop?d.framesToPop:0;try{return a(e,f,g)}catch{}return[]}let bO=/Minified React error #\d+;/i;function bP(a){return"u">typeof WebAssembly&&void 0!==WebAssembly.Exception&&a instanceof WebAssembly.Exception}function bQ(a,b,c,d,e){let f;if((0,a_.u)(b)&&b.error)return bM(a,b.error);if((0,a_.U)(b)||(0,a_.a)(b)){if("stack"in b){f=bM(a,b);let e=f.exception?.values?.[0];if(d&&c&&e&&!e.stacktrace){let b=bN(a,c);b.length&&(e.stacktrace={frames:b},(0,av.o)(f,{synthetic:!0}))}}else{let e=b.name||((0,a_.U)(b)?"DOMError":"DOMException"),g=b.message?`
                            $ {
                                e
                            }: $ {
                                b.message
                            }
                            `:e;f=bR(a,g,c,d),(0,av.T)(f,g)}return f}if((0,a_.b)(b))return bM(a,b);if((0,a_.d)(b)||(0,a_.z)(b))return f=function(a,b,c,d){let e=(0,ap.l)(),f=e?.getOptions().normalizeDepth,g=Object.values(b).find(a_.b),h={__serialized__:(0,aU.B)(b,f)};if(g)return{exception:{values:[bL(a,g)]},extra:h};let i={exception:{values:[{type:(0,a_.z)(b)?b.constructor.name:d?"UnhandledRejection":"Error",value:function(a,{isUnhandledRejection:b}){let c=(0,aA.v)(a),d=b?"promise rejection":"exception";if((0,a_.u)(a))return`
                            Event`ErrorEvent\` captured as ${d} with message \`${a.message}\``;
                            if ((0, a_.z)(a)) {
                                let b = function(a) {
                                    try {
                                        let b = Object.getPrototypeOf(a);
                                        return b ? b.constructor.name : void 0
                                    } catch {}
                                }(a);
                                return `Event \`${b}\` (type=${a.type}) captured as ${d}`
                            }
                            return `Object captured as ${d} with keys: ${c}`
                        }(b, {
                            isUnhandledRejection: d
                        })
                    }]
            }, extra: h
        };
        if (c) {
            let b = bN(a, c);
            b.length && (i.exception.values[0].stacktrace = {
                frames: b
            })
        }
        return i
    }(a, b, c, e), (0, av.o)(f, {
        synthetic: !0
    }), f;
    let g = String(b);
    return f = bR(a, g, c, d), (0, av.T)(f, g, void 0), (0, av.o)(f, {
        synthetic: !0
    }), f
}

function bR(a, b, c, d) {
    let e = {};
    if (d && c) {
        let d = bN(a, c);
        d.length && (e.exception = {
            values: [{
                value: b,
                stacktrace: {
                    frames: d
                }
            }]
        }), (0, av.o)(e, {
            synthetic: !0
        })
    }
    if ((0, a_.S)(b)) {
        let {
            __sentry_template_string__: a,
            __sentry_template_values__: c
        } = b;
        return e.logentry = {
            message: a,
            params: c
        }, e
    }
    return e.message = b, e
}
let bS = al.f;

function bT() {
    try {
        return bS.document?.location.href ?? ""
    } catch {
        return ""
    }
}
let bU = al.f,
    bV = 0,
    bW = [];

function bX(a) {
    if (bV > 0) return !0;
    let b = a ? bW.findIndex(b => {
        var c, d;
        return c = b, d = a, c.msg === d.msg && c.url === d.url && c.line === d.line && c.column === d.column
    }) : -1;
    return -1 !== b && (bW.splice(b, 1), !0)
}

function bY(a, b = {}) {
    if ("function" != typeof a) return a;
    try {
        if (Object.prototype.hasOwnProperty.call(a, "__sentry_wrapped__")) {
            let b = a.__sentry_wrapped__;
            if ("function" == typeof b) return b;
            return a
        }
        if ((0, aA.R)(a)) return a
    } catch {
        return a
    }
    let c = function(...c) {
        al.f._sentryWrappedDepth = (al.f._sentryWrappedDepth || 0) + 1;
        try {
            let d = c.map(a => bY(a, b));
            return a.apply(this, d)
        } catch (a) {
            throw bV++, setTimeout(() => {
                bV--
            }), (0, ap.h)(d => {
                d.addEventProcessor(a => (b.mechanism && ((0, av.T)(a, void 0, void 0), (0, av.o)(a, b.mechanism)), a.extra = {
                    ...a.extra,
                    arguments: c
                }, a)), (0, ao.y)(a)
            }), a
        } finally {
            al.f._sentryWrappedDepth = (al.f._sentryWrappedDepth || 0) - 1
        }
    };
    try {
        for (let b in a) Object.prototype.hasOwnProperty.call(a, b) && (c[b] = a[b])
    } catch {}(0, aA.u)(c, a), (0, aA.O)(a, "__sentry_wrapped__", c);
    try {
        Object.getOwnPropertyDescriptor(c, "name").configurable && Object.defineProperty(c, "name", {
            get: () => a.name
        })
    } catch {}
    return c
}

function bZ() {
    let a = bT(),
        {
            referrer: b
        } = bU.document || {},
        {
            userAgent: c
        } = bU.navigator || {};
    return {
        url: a,
        headers: {
            ...b && {
                Referer: b
            },
            ...c && {
                "User-Agent": c
            }
        }
    }
}
class b$ extends bC {
    constructor(a) {
        var b;
        let c = (b = a, {
            release: "string" == typeof __SENTRY_RELEASE__ ? __SENTRY_RELEASE__ : bU.SENTRY_RELEASE?.id,
            sendClientReports: !0,
            parentSpanIsAlwaysRootSpan: !0,
            ...b
        });
        an(c, "browser", ["browser"], bU.SENTRY_SDK_SOURCE || "npm"), super(c), this._unhandledSessionStatus = "unhandled";
        let {
            userInfo: d
        } = this.getDataCollectionOptions();
        c._metadata?.sdk && (c._metadata.sdk.settings = {
            infer_ip: d ? "auto" : "never",
            ...c._metadata.sdk.settings
        });
        let {
            sendClientReports: e
        } = this._options;
        bU.document && bU.document.addEventListener("visibilitychange", () => {
            "hidden" === bU.document.visibilityState && (e && this._flushOutcomes(), queueMicrotask(() => {
                this.flush()
            }))
        }), d && this.on("beforeSendSession", bJ)
    }
    eventFromException(a, b) {
        var c, d;
        let e;
        return c = this._options.stackParser, d = this._options.attachStacktrace, e = bQ(c, a, b?.syntheticException || void 0, d), (0, av.o)(e), e.level = "error", b?.event_id && (e.event_id = b.event_id), (0, be.Y)(e)
    }
    eventFromMessage(a, b = "info", c) {
        return function(a, b, c = "info", d, e) {
            let f = bR(a, b, d?.syntheticException || void 0, e);
            return f.level = c, d?.event_id && (f.event_id = d.event_id), (0, be.Y)(f)
        }(this._options.stackParser, a, b, c, this._options.attachStacktrace)
    }
    _prepareEvent(a, b, c, d) {
        return a.platform = a.platform || "javascript", super._prepareEvent(a, b, c, d)
    }
}
let b_ = al.f;

function b0(a) {
    return a && /^function\s+\w+\(\)\s+\{\s+\[native code\]\s+\}$/.test(a.toString())
}

function b1(a, b) {
    return (0, a_.t)(a) && !!a[b]
}

function b2(a) {
    return "string" == typeof a ? a : a ? b1(a, "url") ? a.url : a.toString ? a.toString() : "" : ""
}

function b3(a) {
    if (void 0 !== a) return a >= 400 && a < 500 ? "warning" : a >= 500 ? "error" : void 0
}
var b4 = a.i(351384);
let b5 = "[Filtered]",
    b6 = ["auth", "token", "secret", "session", "password", "passwd", "pwd", "key", "jwt", "bearer", "sso", "saml", "csrf", "xsrf", "credentials", "sid", "identity", "set-cookie", "cookie"];

function b7(a, b, c) {
    if (!1 === b) return !0;
    let d = a.toLowerCase();
    if ((null != c ? [...b6, ...c] : b6).some(a => d.includes(a))) return !0;
    if (!0 === b) return !1;
    let e = ("deny" in b ? b.deny : b.allow).some(a => d.includes(a.toLowerCase()));
    return "deny" in b ? e : !e
}

function b8(a, b, c) {
    if (!1 === b) return {};
    let d = {};
    for (let e of Object.keys(a)) d[e] = b7(e, b, c) ? b5 : a[e];
    return d
}

function b9(a, b) {
    if (a && !1 !== b) return a.split("&").map(a => {
        let c = a.indexOf("="),
            d = -1 === c ? a : a.slice(0, c),
            e = new URLSearchParams(`${d}=`).keys().next().value;
        return void 0 !== e && b7(e, b) ? `${d}=${b5}` : a
    }).join("&")
}

function ca(a) {
    return (a ?? (0, ap.l)())?.getDataCollectionOptions().urlQueryParams ?? !0
}

function cb(a, b) {
    return void 0 === a ? void 0 : function(a, b) {
        let c = a.indexOf("#"),
            d = -1 === c ? a.length : c,
            e = a.indexOf("?");
        if (-1 === e || e > d) return a;
        let f = a.slice(0, e),
            g = a.slice(e + 1, d),
            h = a.slice(d),
            i = b9(g, b);
        return i ? `${f}?${i}${h}` : `${f}${h}`
    }(a, ca(b))
}

function cc(a) {
    if (!a) return {};
    let b = a.match(/^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/);
    if (!b) return {};
    let c = b[6] || "",
        d = b[8] || "";
    return {
        host: b[4],
        path: b[5],
        protocol: b[2],
        search: c,
        hash: d,
        relative: b[5] + c + d
    }
}

function cd(a, b = !0) {
    if (a.startsWith("data:")) {
        let c = a.match(/^data:([^;,]+)/),
            d = c ? c[1] : "text/plain",
            e = a.includes(";base64,"),
            f = a.indexOf(","),
            g = "";
        if (b && -1 !== f) {
            let b = a.slice(f + 1);
            g = b.length > 10 ? `${b.slice(0,10)}... [truncated]` : b
        }
        return `data:${d}${e?",base64":""}${g?`,${g}`:""}`
    }
    return a
}

function ce() {
    if (!bS.document) return;
    let a = aM.bind(null, "dom"),
        b = cf(a, !0);
    bS.document.addEventListener("click", b, !1), bS.document.addEventListener("keypress", b, !1), ["EventTarget", "Node"].forEach(b => {
        let c = bS[b]?.prototype;
        c?.hasOwnProperty?.("addEventListener") && ((0, aA.Q)(c, "addEventListener", function(b) {
            return function(c, d, e) {
                if ("click" === c || "keypress" == c) try {
                    let d = this.__sentry_instrumentation_handlers__ = this.__sentry_instrumentation_handlers__ || {},
                        f = d[c] = d[c] || {
                            refCount: 0
                        };
                    if (!f.handler) {
                        let d = cf(a);
                        f.handler = d, b.call(this, c, d, e)
                    }
                    f.refCount++
                } catch {}
                return b.call(this, c, d, e)
            }
        }), (0, aA.Q)(c, "removeEventListener", function(a) {
            return function(b, c, d) {
                if ("click" === b || "keypress" == b) try {
                    let c = this.__sentry_instrumentation_handlers__ || {},
                        e = c[b];
                    e && (e.refCount--, e.refCount <= 0 && (a.call(this, b, e.handler, d), e.handler = void 0, delete c[b]), 0 === Object.keys(c).length && delete this.__sentry_instrumentation_handlers__)
                } catch {}
                return a.call(this, b, c, d)
            }
        }))
    })
}

function cf(a, e = !1) {
    return f => {
        var g;
        if (!f || f._sentryCaptured) return;
        let h = function(a) {
            try {
                return a.target
            } catch {
                return null
            }
        }(f);
        if (g = f.type, "keypress" === g && (!h?.tagName || "INPUT" !== h.tagName && "TEXTAREA" !== h.tagName && !h.isContentEditable && 1)) return;
        (0, aA.O)(f, "_sentryCaptured", !0), h && !h._sentryId && (0, aA.O)(h, "_sentryId", (0, av.c)());
        let i = "keypress" === f.type ? "input" : f.type;
        ! function(a) {
            if (a.type !== c) return !1;
            try {
                if (!a.target || a.target._sentryId !== d) return !1
            } catch {}
            return !0
        }(f) && (a({
            event: f,
            name: i,
            global: e
        }), c = f.type, d = h ? h._sentryId : void 0), clearTimeout(b), b = bS.setTimeout(() => {
            d = void 0, c = void 0
        }, 1e3)
    }
}
let cg = "__sentry_xhr_v3__";

function ch() {
    if (!bS.XMLHttpRequest) return;
    let a = XMLHttpRequest.prototype;
    a.open = new Proxy(a.open, {
        apply(a, b, c) {
            let d = Error(),
                e = 1e3 * (0, aF.R)(),
                f = (0, a_.Z)(c[0]) ? c[0].toUpperCase() : void 0,
                g = function(a) {
                    if ((0, a_.Z)(a)) return a;
                    try {
                        return a.toString()
                    } catch {}
                }(c[1]);
            if (!f || !g) return a.apply(b, c);
            b[cg] = {
                method: f,
                url: g,
                request_headers: {}
            }, "POST" === f && g.match(/sentry_key/) && (b.__sentry_own_request__ = !0);
            let h = () => {
                let a = b[cg];
                if (a && 4 === b.readyState) {
                    try {
                        a.status_code = b.status
                    } catch {}
                    aM("xhr", {
                        endTimestamp: 1e3 * (0, aF.R)(),
                        startTimestamp: e,
                        xhr: b,
                        virtualError: d
                    }), d = void 0, b.removeEventListener("readystatechange", h)
                }
            };
            return "onreadystatechange" in b && "function" == typeof b.onreadystatechange ? b.onreadystatechange = new Proxy(b.onreadystatechange, {
                apply: (a, b, c) => (h(), a.apply(b, c))
            }) : b.addEventListener("readystatechange", h), b.setRequestHeader = new Proxy(b.setRequestHeader, {
                apply(a, b, c) {
                    let [d, e] = c, f = b[cg];
                    return f && (0, a_.Z)(d) && (0, a_.Z)(e) && (f.request_headers[d.toLowerCase()] = e), a.apply(b, c)
                }
            }), a.apply(b, c)
        }
    }), a.send = new Proxy(a.send, {
        apply(a, b, c) {
            let d = b[cg];
            return d && (void 0 !== c[0] && (d.body = c[0]), aM("xhr", {
                startTimestamp: 1e3 * (0, aF.R)(),
                xhr: b
            })), a.apply(b, c)
        }
    })
}

function ci(a) {
    let b = "history";
    aK(b, a), aL(b, cj)
}

function cj() {
    function a(a) {
        return function(...b) {
            let c = b.length > 2 ? b[2] : void 0;
            if (c) {
                let d = e,
                    f = function(a) {
                        try {
                            return new URL(a, bS.location.origin).toString()
                        } catch {
                            return a
                        }
                    }(String(c));
                if (e = f, d === f) return a.apply(this, b);
                aM("history", {
                    from: d,
                    to: f
                })
            }
            return a.apply(this, b)
        }
    }
    bS.addEventListener("popstate", () => {
        let a = bS.location.href,
            b = e;
        e = a, b === a || aM("history", {
            from: b,
            to: a
        })
    }), "history" in bS && bS.history && ((0, aA.Q)(bS.history, "pushState", a), (0, aA.Q)(bS.history, "replaceState", a))
}
let ck = {};
try {
    "u" > typeof Node && (ck.parentNode = Object.getOwnPropertyDescriptor(Node.prototype, "parentNode").get), "u" > typeof Element && (ck.tagName = Object.getOwnPropertyDescriptor(Element.prototype, "tagName").get, ck.id = Object.getOwnPropertyDescriptor(Element.prototype, "id").get, ck.className = Object.getOwnPropertyDescriptor(Element.prototype, "className").get, ck.getAttribute = Element.prototype.getAttribute), "u" > typeof HTMLElement && (ck.dataset = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "dataset").get)
} catch {}

function cl(a, b, c) {
    let d = ck[b];
    if (d) try {
        return d.call(a, c)
    } catch {}
    let e = a[b];
    return "function" == typeof e ? e.call(a, c) : e
}

function cm(a, b = {}) {
    if (!a) return "<unknown>";
    try {
        let c, d = a,
            e = [],
            f = 0,
            g = 0,
            h = Array.isArray(b) ? b : b.keyAttrs,
            i = !Array.isArray(b) && b.maxStringLength || 80;
        for (; d && f++ < 5 && (c = function(a, b) {
                let c = [],
                    d = cl(a, "tagName");
                if (!d) return "";
                if ("u" > typeof HTMLElement && a instanceof HTMLElement) {
                    let b = cl(a, "dataset");
                    if (b) {
                        if (b.sentryComponent) return b.sentryComponent;
                        if (b.sentryElement) return b.sentryElement
                    }
                }
                c.push(d.toLowerCase());
                let e = b?.length ? b.filter(b => cl(a, "getAttribute", b)).map(b => [b, cl(a, "getAttribute", b)]) : null;
                if (e?.length) e.forEach(a => {
                    c.push(`[${a[0]}="${a[1]}"]`)
                });
                else {
                    let b = cl(a, "id");
                    b && c.push(`#${b}`);
                    let d = cl(a, "className");
                    if (d && (0, a_.Z)(d))
                        for (let a of d.split(/\s+/)) c.push(`.${a}`)
                }
                for (let b of ["aria-label", "type", "name", "title", "alt"]) {
                    let d = cl(a, "getAttribute", b);
                    d && c.push(`[${b}="${d}"]`)
                }
                return c.join("")
            }(d, h), "html" !== c && (!(f > 1) || !(g + 3 * e.length + c.length >= i)));) e.push(c), g += c.length, d = cl(d, "parentNode");
        return e.reverse().join(" > ")
    } catch {
        return "<unknown>"
    }
}

function cn(a, b = 5) {
    if (!al.f.HTMLElement) return null;
    let c = a;
    for (let a = 0; a < b && c; a++) {
        if (c instanceof HTMLElement) {
            if (c.dataset.sentryComponent) return c.dataset.sentryComponent;
            if (c.dataset.sentryElement) return c.dataset.sentryElement
        }
        c = c.parentNode
    }
    return null
}
let co = "EventTarget,Window,Node,ApplicationCache,AudioTrackList,BroadcastChannel,ChannelMergerNode,CryptoOperation,EventSource,FileReader,HTMLUnknownElement,IDBDatabase,IDBRequest,IDBTransaction,KeyOperation,MediaController,MessagePort,ModalWindow,Notification,SVGElementInstance,Screen,SharedWorker,TextTrack,TextTrackCue,TextTrackList,WebSocket,WebSocketWorker,Worker,XMLHttpRequest,XMLHttpRequestEventTarget,XMLHttpRequestUpload".split(",");

function cp(a) {
    return function(...b) {
        let c = b[0];
        return b[0] = bY(c, {
            mechanism: {
                handled: !1,
                type: `auto.browser.browserapierrors.${(0,aH.n)(a)}`
            }
        }), a.apply(this, b)
    }
}

function cq(a) {
    return function(b) {
        return a.apply(this, [bY(b, {
            mechanism: {
                data: {
                    handler: (0, aH.n)(a)
                },
                handled: !1,
                type: "auto.browser.browserapierrors.requestAnimationFrame"
            }
        })])
    }
}

function cr(a) {
    return function(...b) {
        let c = this;
        return ["onload", "onerror", "onprogress", "onreadystatechange"].forEach(a => {
            a in c && "function" == typeof c[a] && (0, aA.Q)(c, a, function(b) {
                let c = {
                        mechanism: {
                            data: {
                                handler: (0, aH.n)(b)
                            },
                            handled: !1,
                            type: `auto.browser.browserapierrors.xhr.${a}`
                        }
                    },
                    d = (0, aA.R)(b);
                return d && (c.mechanism.data.handler = (0, aH.n)(d)), bY(b, c)
            })
        }), a.apply(this, b)
    }
}

function cs(a, b, c) {
    bS.document && bS.addEventListener(a, b, c)
}

function ct(a, b, c) {
    bS.document && bS.removeEventListener(a, b, c)
}
a.i(121284);

function cu(a, b) {
    let c = a.attributes ?? (a.attributes = {});
    Object.entries(b).forEach(([a, b]) => {
        null == b || a in c || (c[a] = b)
    })
}

function cv() {
    try {
        let a = bU.Intl;
        if (!a) return;
        let b = a.DateTimeFormat().resolvedOptions();
        return {
            locale: b.locale,
            timezone: b.timeZone,
            calendar: b.calendar
        }
    } catch {
        return
    }
}
let cw = null;

function cx() {
    cw = al.f.onerror, al.f.onerror = function(a, b, c, d, e) {
        return aM("error", {
            column: d,
            error: e,
            line: c,
            msg: a,
            url: b
        }), !!cw && cw.apply(this, arguments)
    }, al.f.onerror.__SENTRY_INSTRUMENTED__ = !0
}
let cy = null;

function cz() {
    cy = al.f.onunhandledrejection, al.f.onunhandledrejection = function(a) {
        return aM("unhandledrejection", a), !cy || cy.apply(this, arguments)
    }, al.f.onunhandledrejection.__SENTRY_INSTRUMENTED__ = !0
}

function cA(a) {}

function cB() {
    let a = (0, ap.l)();
    return a?.getOptions() || {
        stackParser: () => [],
        attachStacktrace: !1
    }
}

function cC(a) {
    return Array.isArray(a.errors)
}

function cD(a, b, c) {
    a.mechanism = {
        handled: !0,
        type: "auto.core.linked_errors",
        ...cC(c) && {
            is_exception_group: !0
        },
        ...a.mechanism,
        exception_id: b
    }
}

function cE(a, b, c, d) {
    a.mechanism = {
        handled: !0,
        ...a.mechanism,
        type: "chained",
        source: b,
        exception_id: c,
        parent_id: d
    }
}

function cF(a, b, c, d) {
    let e = {
        filename: a,
        function: "<anonymous>" === b ? aH.z : b,
        in_app: !0
    };
    return void 0 !== c && (e.lineno = c), void 0 !== d && (e.colno = d), e
}
let cG = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
    cH = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
    cI = /\((\S*)(?::(\d+))(?::(\d+))\)/,
    cJ = /at (.+?) ?\(data:(.+?),/,
    cK = [30, a => {
        let b = a.match(cJ);
        if (b) return {
            filename: `<data:${b[2]}>`,
            function: b[1]
        };
        let c = cG.exec(a);
        if (c) {
            let [, a, b, d] = c;
            return cF(a, aH.z, +b, +d)
        }
        let d = cH.exec(a);
        if (d) {
            if (d[2]?.indexOf("eval") === 0) {
                let a = cI.exec(d[2]);
                a && (d[2] = a[1], d[3] = a[2], d[4] = a[3])
            }
            let [a, b] = cP(d[1] || aH.z, d[2]);
            return cF(b, a, d[3] ? +d[3] : void 0, d[4] ? +d[4] : void 0)
        }
    }],
    cL = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
    cM = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
    cN = [50, a => {
        let b = cL.exec(a);
        if (b) {
            if (b[3] && b[3].indexOf(" > eval") > -1) {
                let a = cM.exec(b[3]);
                a && (b[1] = b[1] || "eval", b[3] = a[1], b[4] = a[2], b[5] = "")
            }
            let a = b[3],
                c = b[1] || aH.z;
            return [c, a] = cP(c, a), cF(a, c, b[4] ? +b[4] : void 0, b[5] ? +b[5] : void 0)
        }
    }],
    cO = (0, aH.O)(cK, cN),
    cP = (a, b) => {
        let c = -1 !== a.indexOf("safari-extension"),
            d = -1 !== a.indexOf("safari-web-extension");
        return c || d ? [-1 !== a.indexOf("@") ? a.split("@")[0] : aH.z, c ? `safari-extension:${b}` : `safari-web-extension:${b}`] : [a, b]
    },
    cQ = {};

function cR(a, b = function(a) {
    let b = cQ[a];
    if (b) return b;
    let c = bS[a];
    if (b0(c)) return cQ[a] = c.bind(bS);
    let d = bS.document;
    if (d && "function" == typeof d.createElement) try {
        let b = d.createElement("iframe");
        b.hidden = !0, d.head.appendChild(b);
        let e = b.contentWindow;
        e?.[a] && (c = e[a]), d.head.removeChild(b)
    } catch (a) {}
    return c ? cQ[a] = c.bind(bS) : c
}("fetch")) {
    let c = 0,
        d = 0;
    return function(a, b, c = bh(a.bufferSize || 64)) {
        let d = {};
        return {
            send: function(e) {
                let f = [];
                if ((0, aX.E)(e, (b, c) => {
                        let e = (0, aX.h)(c);
                        ! function(a, b, c = (0, aY.D)()) {
                            return (a[b] || a.all || 0) > c
                        }(d, e) ? f.push(b): a.recordDroppedEvent("ratelimit_backoff", e)
                    }), 0 === f.length) return Promise.resolve({});
                let g = (0, aX.H)(e[0], f),
                    h = b => {
                        if ((0, aX.Q)(g, ["client_report"])) {
                            aq.f && ak.h.warn(`Dropping client report. Will not send outcomes (reason: ${b}).`);
                            return
                        }(0, aX.E)(g, (c, d) => {
                            a.recordDroppedEvent(b, (0, aX.h)(d))
                        })
                    };
                return c.add(() => b({
                    body: (0, aX.k)(g)
                }).then(a => (413 === a.statusCode ? (aq.f && ak.h.error("Sentry responded with status code 413. Envelope was discarded due to exceeding size limits."), h("send_error")) : (aq.f && void 0 !== a.statusCode && (a.statusCode < 200 || a.statusCode >= 300) && ak.h.warn(`Sentry responded with status code ${a.statusCode} to sent event.`), d = function(a, {
                    statusCode: b,
                    headers: c
                }, d = (0, aY.D)()) {
                    let e = {
                            ...a
                        },
                        f = c?.["x-sentry-rate-limits"],
                        g = c?.["retry-after"];
                    if (f)
                        for (let a of f.trim().split(",")) {
                            let [b, c, , , f] = a.split(":", 5), g = parseInt(b, 10), h = (isNaN(g) ? 60 : g) * 1e3;
                            if (c)
                                for (let a of c.split(";")) "metric_bucket" === a ? (!f || f.split(";").includes("custom")) && (e[a] = d + h) : e[a] = d + h;
                            else e.all = d + h
                        } else g ? e.all = d + function(a, b = (0, aY.D)()) {
                            let c = parseInt(`${a}`, 10);
                            if (!isNaN(c)) return 1e3 * c;
                            let d = Date.parse(`${a}`);
                            return isNaN(d) ? 6e4 : d - b
                        }(g, d) : 429 === b && (e.all = d + 6e4);
                    return e
                }(d, a)), a), a => {
                    throw h("network_error"), aq.f && ak.h.error("Encountered error running transport request:", a), a
                })).then(a => a, a => {
                    if (a === bg) return aq.f && ak.h.error("Skipped sending event because buffer is full."), h("queue_overflow"), Promise.resolve({});
                    throw a
                })
            },
            flush: a => c.drain(a)
        }
    }(a, async function(e) {
        let f = e.body.length;
        c += f, d++;
        let g = {
            body: e.body,
            method: "POST",
            referrerPolicy: "strict-origin",
            headers: a.headers,
            keepalive: c <= 6e4 && d < 15,
            ...a.fetchOptions
        };
        try {
            let c = await b(a.url, g);
            return {
                statusCode: c.status,
                headers: {
                    "x-sentry-rate-limits": c.headers.get("X-Sentry-Rate-Limits"),
                    "retry-after": c.headers.get("Retry-After")
                }
            }
        } catch (a) {
            throw cQ.fetch = void 0, a
        } finally {
            c -= f, d--
        }
    }, bh(a.bufferSize || 40))
}
let cS = /^HTML(\w*)Element$/;

function cT(a) {
    if ("u" > typeof window && a === window) return "[Window]";
    if ("u" > typeof document && a === document) return "[Document]";
    if (function(a) {
            if ("u" < typeof Element) return !1;
            try {
                return a instanceof Element
            } catch {
                return !1
            }
        }(a)) {
        let b, c = (b = Object.getPrototypeOf(a), b?.constructor ? b.constructor.name : "null prototype");
        if (cS.test(c)) return `[HTMLElement: ${cm(a)}]`
    }
}

function cU(a) {
    let b;
    return [((a = {}) => {
        let b;
        return {
            name: "EventFilters",
            setup(c) {
                b = ay(a, c.getOptions())
            },
            processEvent: (c, d, e) => (b || (b = ay(a, e.getOptions())), ! function(a, b) {
                if (a.type) {
                    if ("transaction" === a.type && function(a, b) {
                            if (!b?.length) return !1;
                            let c = a.transaction;
                            return !!c && (0, aw.$)(c, b)
                        }(a, b.ignoreTransactions)) return aq.f && ak.h.warn(`Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${(0,av.N)(a)}`), !0
                } else {
                    var c, d, e;
                    if (c = a, d = b.ignoreErrors, d?.length && au(c).some(a => (0, aw.$)(a, d))) return aq.f && ak.h.warn(`Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${(0,av.N)(a)}`), !0;
                    if (e = a, e.exception?.values?.length && !e.message && !e.exception.values.some(a => a.stacktrace || a.type && "Error" !== a.type || a.value)) return aq.f && ak.h.warn(`Event dropped due to not having an error message, error type or stacktrace.
Event: ${(0,av.N)(a)}`), !0;
                    if (function(a, b) {
                            if (!b?.length) return !1;
                            let c = az(a);
                            return !!c && (0, aw.$)(c, b)
                        }(a, b.denyUrls)) return aq.f && ak.h.warn(`Event dropped due to being matched by \`denyUrls\` option.
Event: ${(0,av.N)(a)}.
Url: ${az(a)}`), !0;
                    if (! function(a, b) {
                            if (!b?.length) return !0;
                            let c = az(a);
                            return !c || (0, aw.$)(c, b)
                        }(a, b.allowUrls)) return aq.f && ak.h.warn(`Event dropped due to not being matched by \`allowUrls\` option.
Event: ${(0,av.N)(a)}.
Url: ${az(a)}`), !0
                }
                return !1
            }(c, b) ? c : null)
        }
    })(), {
        name: "FunctionToString",
        setupOnce() {
            let a = Function.prototype.toString;
            try {
                Function.prototype.toString = function(...b) {
                    let c, d = (0, aA.R)(this);
                    try {
                        aB.has((0, ap.l)()) && void 0 !== d && (c = d)
                    } catch {}
                    return a.apply(c ?? this, b)
                }
            } catch {}
        },
        setup(a) {
            aB.set(a, !0)
        }
    }, {
        name: "ConversationId",
        setup(a) {
            a.on("spanStart", a => {
                let b = (0, ap.d)().getScopeData(),
                    c = (0, ap.V)().getScopeData(),
                    d = b.conversationId || c.conversationId;
                if (d) {
                    let {
                        op: b,
                        data: c,
                        description: e
                    } = (0, aD.U)(a);
                    if (!b?.startsWith("gen_ai.") && !c["ai.operationId"] && !e?.startsWith("ai.")) return;
                    a.setAttribute(aC.E, d)
                }
            })
        }
    }, ((a = {}) => {
        let b = {
            XMLHttpRequest: !0,
            eventTarget: !0,
            requestAnimationFrame: !0,
            setInterval: !0,
            setTimeout: !0,
            unregisterOriginalCallbacks: !1,
            ...a
        };
        return {
            name: "BrowserApiErrors",
            setupOnce() {
                b.setTimeout && (0, aA.Q)(bU, "setTimeout", cp), b.setInterval && (0, aA.Q)(bU, "setInterval", cp), b.requestAnimationFrame && (0, aA.Q)(bU, "requestAnimationFrame", cq), b.XMLHttpRequest && "XMLHttpRequest" in bU && (0, aA.Q)(XMLHttpRequest.prototype, "send", cr);
                let a = b.eventTarget;
                a && (Array.isArray(a) ? a : co).forEach(a => {
                    var c, d;
                    let e;
                    c = a, d = b, e = bU[c]?.prototype, void(e?.hasOwnProperty?.("addEventListener") && ((0, aA.Q)(e, "addEventListener", function(a) {
                        return function(b, e, f) {
                            var g, h, i, j;
                            try {
                                g = e, "function" == typeof g.handleEvent && (e.handleEvent = bY(e.handleEvent, {
                                    mechanism: {
                                        data: {
                                            handler: (0, aH.n)(e),
                                            target: c
                                        },
                                        handled: !1,
                                        type: "auto.browser.browserapierrors.handleEvent"
                                    }
                                }))
                            } catch {}
                            return d.unregisterOriginalCallbacks && (h = this, i = b, j = e, h && "object" == typeof h && "removeEventListener" in h && "function" == typeof h.removeEventListener && h.removeEventListener(i, j)), a.apply(this, [b, bY(e, {
                                mechanism: {
                                    data: {
                                        handler: (0, aH.n)(e),
                                        target: c
                                    },
                                    handled: !1,
                                    type: "auto.browser.browserapierrors.addEventListener"
                                }
                            }), f])
                        }
                    }), (0, aA.Q)(e, "removeEventListener", function(a) {
                        return function(b, c, d) {
                            try {
                                if (Object.prototype.hasOwnProperty.call(c, "__sentry_wrapped__")) {
                                    let e = c.__sentry_wrapped__;
                                    e && a.call(this, b, e, d)
                                }
                            } catch {}
                            return a.call(this, b, c, d)
                        }
                    })))
                })
            }
        }
    })(), ((a = {}) => {
        let b = {
            dom: !0,
            fetch: !0,
            history: !0,
            sentry: !0,
            xhr: !0,
            ...a
        };
        return {
            name: "Breadcrumbs",
            setup(a) {
                var c, d, e, f, g, h, i;
                let j, k;
                b.dom && (aK("dom", (c = a, d = b.dom, function(a) {
                    let b, e;
                    if ((0, ap.l)() !== c) return;
                    let f = "object" == typeof d ? d.serializeAttribute : void 0,
                        g = "object" == typeof d && "number" == typeof d.maxStringLength ? d.maxStringLength : void 0;
                    g && g > 1024 && (g = 1024), "string" == typeof f && (f = [f]);
                    try {
                        var h;
                        let c = a.event,
                            d = (h = c) && h.target ? c.target : c;
                        b = cm(d, {
                            keyAttrs: f,
                            maxStringLength: g
                        }), e = cn(d)
                    } catch {
                        b = "<unknown>"
                    }
                    if (0 === b.length) return;
                    let i = {
                        category: `ui.${a.name}`,
                        message: b
                    };
                    e && (i.data = {
                        "ui.component_name": e
                    }), aG(i, {
                        event: a.event,
                        name: a.name,
                        global: a.global
                    })
                })), aL("dom", ce)), b.xhr && (aK("xhr", (e = a, function(a) {
                    if ((0, ap.l)() !== e) return;
                    let {
                        startTimestamp: b,
                        endTimestamp: c
                    } = a, d = a.xhr[cg];
                    if (!b || !c || !d) return;
                    let {
                        method: f,
                        url: g,
                        status_code: h,
                        body: i
                    } = d, j = {
                        xhr: a.xhr,
                        input: i,
                        startTimestamp: b,
                        endTimestamp: c
                    }, k = {
                        category: "xhr",
                        data: {
                            method: f,
                            url: g,
                            status_code: h
                        },
                        type: "http",
                        level: b3(h)
                    };
                    e.emit("beforeOutgoingRequestBreadcrumb", k, j), aG(k, j)
                })), aL("xhr", ch)), b.fetch && (g = (f = a, function(a) {
                    if ((0, ap.l)() !== f) return;
                    let {
                        startTimestamp: b,
                        endTimestamp: c
                    } = a;
                    if (c && (!a.fetchData.url.match(/sentry_key/) || "POST" !== a.fetchData.method))
                        if (a.error) {
                            let d = {
                                    data: a.error,
                                    input: a.args,
                                    startTimestamp: b,
                                    endTimestamp: c
                                },
                                e = {
                                    category: "fetch",
                                    data: a.fetchData,
                                    level: "error",
                                    type: "http"
                                };
                            f.emit("beforeOutgoingRequestBreadcrumb", e, d), aG(e, d)
                        } else {
                            let d = a.response,
                                e = {
                                    ...a.fetchData,
                                    status_code: d?.status
                                },
                                g = {
                                    input: a.args,
                                    response: d,
                                    startTimestamp: b,
                                    endTimestamp: c
                                },
                                h = {
                                    category: "fetch",
                                    data: e,
                                    type: "http",
                                    level: b3(e.status_code)
                                };
                            f.emit("beforeOutgoingRequestBreadcrumb", h, g), aG(h, g)
                        }
                }), k = aK(j = "fetch", g), aL(j, () => void((!a2() || function() {
                    if ("string" == typeof EdgeRuntime) return !0;
                    if (! function() {
                            if (!("fetch" in b_)) return !1;
                            try {
                                return new Headers, new Request("data:,"), new Response, !0
                            } catch {
                                return !1
                            }
                        }()) return !1;
                    if (b0(b_.fetch)) return !0;
                    let a = !1,
                        b = b_.document;
                    if (b && "function" == typeof b.createElement) try {
                        let c = b.createElement("iframe");
                        c.hidden = !0, b.head.appendChild(c), c.contentWindow?.fetch && (a = b0(c.contentWindow.fetch)), b.head.removeChild(c)
                    } catch (a) {
                        aq.f && ak.h.warn("Could not create sandbox iframe for pure fetch check, bailing to window.fetch: ", a)
                    }
                    return a
                }()) && (0, aA.Q)(al.f, "fetch", function(a) {
                    return new Proxy(a, {
                        apply(a, b, c) {
                            let d = Error(),
                                {
                                    method: e,
                                    url: f
                                } = function(a) {
                                    if (0 === a.length) return {
                                        method: "GET",
                                        url: ""
                                    };
                                    if (2 === a.length) {
                                        let [b, c] = a;
                                        return {
                                            url: b2(b),
                                            method: b1(c, "method") ? String(c.method).toUpperCase() : (0, a_.G)(b) && b1(b, "method") ? String(b.method).toUpperCase() : "GET"
                                        }
                                    }
                                    let b = a[0];
                                    return {
                                        url: b2(b),
                                        method: b1(b, "method") ? String(b.method).toUpperCase() : "GET"
                                    }
                                }(c),
                                g = {
                                    args: c,
                                    fetchData: {
                                        method: e,
                                        url: f
                                    },
                                    startTimestamp: 1e3 * (0, aF.R)(),
                                    virtualError: d,
                                    headers: function(a) {
                                        let [b, c] = a;
                                        try {
                                            if ("object" == typeof c && null !== c && "headers" in c && c.headers) return new Headers(c.headers);
                                            if ((0, a_.G)(b)) return new Headers(b.headers)
                                        } catch {}
                                    }(c)
                                };
                            return aM("fetch", {
                                ...g
                            }), Reflect.apply(a, al.f, c).then(async a => (aM("fetch", {
                                ...g,
                                endTimestamp: 1e3 * (0, aF.R)(),
                                response: a
                            }), a), a => {
                                aM("fetch", {
                                    ...g,
                                    endTimestamp: 1e3 * (0, aF.R)(),
                                    error: a
                                }), (0, a_.b)(a) && void 0 === a.stack && (a.stack = d.stack, (0, aA.O)(a, "framesToPop", 1));
                                let b = (0, ap.l)(),
                                    c = b?.getOptions().enhanceFetchErrorMessages ?? "always";
                                if (!1 !== c && (0, a_.b)(a) && "TypeError" === a.name && ("Failed to fetch" === a.message || "Load failed" === a.message || "NetworkError when attempting to fetch resource." === a.message)) try {
                                    let b = new URL(g.fetchData.url).host;
                                    "always" === c ? a.message = `${a.message} (${b})` : (0, aA.O)(a, "__sentry_fetch_url_host__", b)
                                } catch {}
                                throw a
                            })
                        }
                    })
                })))), b.history && ci((h = a, function(a) {
                    if ((0, ap.l)() !== h) return;
                    let b = a.from,
                        c = a.to,
                        d = cc(bU.location.href),
                        e = b ? cc(b) : void 0,
                        f = cc(c);
                    e?.path || (e = d), d.protocol === f.protocol && d.host === f.host && (c = f.relative), d.protocol === e.protocol && d.host === e.host && (b = e.relative), aG({
                        category: "navigation",
                        data: {
                            from: b,
                            to: c
                        }
                    })
                })), b.sentry && a.on("beforeSendEvent", (i = a, function(a) {
                    (0, ap.l)() === i && aG({
                        category: `sentry.${"transaction"===a.type?"transaction":"event"}`,
                        event_id: a.event_id,
                        level: a.level,
                        message: (0, av.N)(a)
                    }, {
                        event: a
                    })
                }))
            }
        }
    })(), ((a = {}) => {
        let b = new Set(a.levels || ak.u);
        return {
            name: "Console",
            setup(c) {
                let d, e, f = (e = aK(d = "console", ({
                    args: a,
                    level: d
                }) => {
                    (0, ap.l)() === c && b.has(d) && function(a, b) {
                        let c = {
                            category: "console",
                            data: {
                                arguments: b,
                                logger: "console"
                            },
                            level: "warn" === a ? "warning" : ["fatal", "error", "warning", "log", "info", "debug"].includes(a) ? a : "log",
                            message: aQ(b)
                        };
                        if ("assert" === a)
                            if (!1 !== b[0]) return;
                            else {
                                let a = b.slice(1);
                                c.message = a.length > 0 ? `Assertion failed: ${aQ(a)}` : "Assertion failed", c.data.arguments = a
                            } aG(c, {
                            input: b,
                            level: a
                        })
                    }(d, a)
                }), aL(d, aP), e);
                if (c.registerCleanup(f), a.filter) {
                    let b = function(a) {
                        for (let b of a) aN.add(b);
                        return () => {
                            for (let b of a) aN.delete(b)
                        }
                    }(a.filter);
                    c.registerCleanup(b)
                }
            }
        }
    })(), ((a = {}) => {
        let b = {
            onerror: !0,
            onunhandledrejection: !0,
            ...a
        };
        return {
            name: "GlobalHandlers",
            setupOnce() {
                Error.stackTraceLimit = 50
            },
            setup(a) {
                var c, d;
                let e, f;
                b.onerror && (c = a, aK(e = "error", a => {
                    var b, d, e, f;
                    let g, h, i, j, k, {
                        stackParser: l,
                        attachStacktrace: m
                    } = cB();
                    if ((0, ap.l)() !== c || bX(a)) return;
                    let {
                        msg: n,
                        url: o,
                        line: p,
                        column: q,
                        error: r
                    } = a, s = (b = bQ(l, r || n, void 0, m, !1), d = o, e = p, f = q, 0 === (k = (j = (i = (h = (g = b.exception = b.exception || {}).values = g.values || [])[0] = h[0] || {}).stacktrace = i.stacktrace || {}).frames = j.frames || []).length && k.push({
                        colno: f,
                        lineno: e,
                        filename: function(a) {
                            if ((0, a_.Z)(a) && 0 !== a.length) return a.startsWith("data:") ? `<${cd(a,!1)}>` : a
                        }(d) ?? bT(),
                        function: aH.z,
                        in_app: !0
                    }), b);
                    s.level = "error", (0, ao.f)(s, {
                        originalException: r,
                        mechanism: {
                            handled: !1,
                            type: "auto.browser.global_handlers.onerror"
                        }
                    })
                }), aL(e, cx), cA("onerror")), b.onunhandledrejection && (d = a, aK(f = "unhandledrejection", a => {
                    var b;
                    let {
                        stackParser: c,
                        attachStacktrace: e
                    } = cB();
                    if ((0, ap.l)() !== d || bX()) return;
                    let f = function(a) {
                            if ((0, a_.n)(a)) return a;
                            try {
                                if ("reason" in a) return a.reason;
                                if ("detail" in a && "reason" in a.detail) return a.detail.reason
                            } catch {}
                            return a
                        }(a),
                        g = (0, a_.n)(f) ? (b = f, {
                            exception: {
                                values: [{
                                    type: "UnhandledRejection",
                                    value: `Non-Error promise rejection captured with value: ${String(b)}`
                                }]
                            }
                        }) : bQ(c, f, void 0, e, !0);
                    g.level = "error", (0, ao.f)(g, {
                        originalException: f,
                        mechanism: {
                            handled: !1,
                            type: "auto.browser.global_handlers.onunhandledrejection"
                        }
                    })
                }), aL(f, cz), cA("onunhandledrejection"))
            }
        }
    })(), ((a = {}) => {
        let b = a.limit || 5,
            c = a.key || "cause";
        return {
            name: "LinkedErrors",
            preprocessEvent(a, d, e) {
                ! function(a, b, c, d, e, f) {
                    if (!e.exception?.values || !f || !(0, a_.b)(f.originalException)) return;
                    let g = e.exception.values.length > 0 ? e.exception.values[e.exception.values.length - 1] : void 0;
                    g && (e.exception.values = function a(b, c, d, e, f, g, h, i) {
                        if (g.length >= d + 1) return g;
                        let j = [...g];
                        if ((0, a_.b)(e[f])) {
                            cD(h, i, e);
                            let g = b(c, e[f]),
                                k = j.length;
                            cE(g, f, k, i), j = a(b, c, d, e[f], f, [g, ...j], g, k)
                        }
                        return cC(e) && e.errors.forEach((g, k) => {
                            if ((0, a_.b)(g)) {
                                cD(h, i, e);
                                let l = b(c, g),
                                    m = j.length;
                                cE(l, `errors[${k}]`, m, i), j = a(b, c, d, g, f, [l, ...j], l, m)
                            }
                        }), j
                    }(a, b, d, f.originalException, c, e.exception.values, g, 0))
                }(bL, e.getOptions().stackParser, c, b, a, d)
            }
        }
    })(), {
        name: "Dedupe",
        processEvent(a) {
            if (a.type) return a;
            try {
                var c, d, e, f, g, h;
                let i, j, k, l;
                if (c = a, (d = b) && (e = c, f = d, i = e.message, j = f.message, (i || j) && (!i || j) && (i || !j) && i === j && aS(e, f) && aR(e, f) && 1 || (g = c, h = d, k = aT(h), l = aT(g), k && l && k.type === l.type && k.value === l.value && aS(g, h) && aR(g, h)))) return aq.f && ak.h.warn("Event dropped due to being a duplicate of previously captured event."), null
            } catch {}
            return b = a
        }
    }, {
        name: "HttpContext",
        preprocessEvent(a, b, c) {
            if (!bU.navigator && !bU.location && !bU.document) return;
            let {
                url: d,
                headers: e
            } = bZ(), f = c.getDataCollectionOptions().httpHeaders.request, g = Object.entries(a.request?.headers ?? {}).filter(([a]) => !(a in e)), h = {
                ...b8(e, f),
                ...Object.fromEntries(g)
            };
            a.request = {
                url: d,
                ...a.request,
                ...Object.keys(h).length > 0 ? {
                    headers: h
                } : {
                    headers: void 0
                }
            }
        },
        processSpan(a, b) {
            if (!bU.navigator && !bU.location && !bU.document) return;
            let c = bZ(),
                d = b8(c.headers, b.getDataCollectionOptions().httpHeaders.request),
                e = d.Referer,
                {
                    hostname: f,
                    protocol: g
                } = bU.location || {};
            cu(a, {
                [b4.r]: d["User-Agent"],
                [b4.e]: "file:" === g || "localhost" === f || "127.0.0.1" === f || "[::1]" === f || !!f?.endsWith(".localhost"),
                ...a.is_segment && {
                    [b4.V]: a.attributes?.[b4.n] !== "http.client" ? cb(c.url) : void 0,
                    [`${b4.y}.referer`]: e ? [e] : void 0
                }
            })
        }
    }, {
        name: "CultureContext",
        preprocessEvent(a) {
            let b = cv();
            b && (a.contexts = {
                ...a.contexts,
                culture: {
                    ...b,
                    ...a.contexts?.culture
                }
            })
        },
        processSegmentSpan(a) {
            let b = cv();
            b && cu(a, {
                "culture.locale": b.locale,
                "culture.timezone": b.timezone,
                "culture.calendar": b.calendar
            })
        }
    }, ((a = {}) => {
        let b = a.lifecycle ?? "page";
        return {
            name: "BrowserSession",
            setupOnce() {
                if (void 0 === bU.document) return;
                (0, ao.M)({
                    ignoreDuration: !0
                });
                let a = !1;
                (a => {
                    let b = bS.requestIdleCallback || bS.setTimeout;
                    if (bS.document?.visibilityState === "hidden") a();
                    else {
                        let c = !1,
                            d = () => {
                                c || (a(), c = !0)
                            };
                        cs("visibilitychange", d, {
                            once: !0,
                            capture: !0
                        }), b(() => {
                            d(), ct("visibilitychange", d, {
                                capture: !0
                            })
                        })
                    }
                })(() => {
                    a || ((0, ao.L)(), a = !0)
                });
                let c = (0, ap.V)(),
                    d = c.getUser();
                c.addScopeListener(b => {
                    let c = b.getUser();
                    (d?.id !== c?.id || d?.ip_address !== c?.ip_address) && (d = c, a && (0, ao.L)())
                }), "route" === b && ci(({
                    from: b,
                    to: c
                }) => {
                    b !== c && ((0, ao.M)({
                        ignoreDuration: !0
                    }), (0, ao.L)(), a = !0)
                })
            }
        }
    })()]
}
var cV = a.i(278582);

function cW(a) {
    return (0, a_.d)(a) && "nativeEvent" in a && "preventDefault" in a && "stopPropagation" in a ? "[SyntheticEvent]" : cT(a)
}
a.i(85971), a.i(108922);
a.i(919610), a.i(185658);
a.i(523299), a.i(89268);
a.i(413007), a.i(798844), a.i(143829);
a.i(597121);
a.i(377656);
let cX = -1,
    cY = new Set,
    cZ = a => {
        if ("hidden" === document.visibilityState) {
            if ("visibilitychange" === a.type)
                for (let a of cY) a();
            isFinite(cX) || (cX = "visibilitychange" === a.type ? a.timeStamp : 0, removeEventListener("prerenderingchange", cZ, !0))
        }
    },
    c$ = new WeakMap,
    c_ = a => {
        document.prerendering ? addEventListener("prerenderingchange", a, !0) : a()
    },
    c0 = 0,
    c1 = () => f ? c0 : performance.interactionCount ?? 0;
class c2 {
    u = 0;
    v = [];
    m = new Map;
    p;
    T;
    _() {
        return c1() - this.u
    }
    M() {
        this.u = c1(), this.v.length = 0, this.m.clear()
    }
    L(a) {
        let b = this._(),
            c = Math.min(this.v.length - 1, Math.floor(b / 50));
        return b && -1 === c && ("soft-navigation" === a || "back-forward-cache" === a) ? {
            P: 8,
            id: -1,
            entries: []
        } : this.v[c]
    }
    h(a) {
        if (this.p?.(a), !a.interactionId) return;
        let b = this.v.at(-1),
            c = this.m.get(a.interactionId);
        if (c || this.v.length < 10 || a.duration > b.P) {
            if (c ? a.duration > c.P ? (c.entries = [a], c.P = a.duration) : a.duration === c.P && a.startTime === c.entries[0].startTime && c.entries.push(a) : (c = {
                    id: a.interactionId,
                    entries: [a],
                    P: a.duration
                }, this.m.set(c.id, c), this.v.push(c)), this.v.sort((a, b) => b.P - a.P), this.v.length > 10)
                for (let a of this.v.splice(10)) this.m.delete(a.id);
            this.T?.(c)
        }
    }
}
let c3 = a => {
    document.prerendering ? c_(() => c3(a)) : "complete" !== document.readyState ? addEventListener("load", () => c3(a), !0) : setTimeout(a)
};
class c4 {
    constructor(a) {
        this._maxSize = a, this._cache = new Map
    }
    get size() {
        return this._cache.size
    }
    get(a) {
        let b = this._cache.get(a);
        if (void 0 !== b) return this._cache.delete(a), this._cache.set(a, b), b
    }
    set(a, b) {
        if (this._cache.size >= this._maxSize) {
            let a = this._cache.keys().next().value;
            this._cache.delete(a)
        }
        this._cache.set(a, b)
    }
    remove(a) {
        let b = this._cache.get(a);
        return b && this._cache.delete(a), b
    }
    clear() {
        this._cache.clear()
    }
    keys() {
        return Array.from(this._cache.keys())
    }
    values() {
        let a = [];
        return this._cache.forEach(b => a.push(b)), a
    }
}
new c4(5), new c4(5);
al.f;
al.f;
al.f;
let c5 = /^(\S+:\\|\/?)([\s\S]*?)((?:\.{1,2}|[^/\\]+?|)(\.[^./\\]*|))(?:[/\\]*)$/;

function c6(...a) {
    let b = "",
        c = !1;
    for (let d = a.length - 1; d >= -1 && !c; d--) {
        let e = d >= 0 ? a[d] : "/";
        e && (b = `${e}/${b}`, c = "/" === e.charAt(0))
    }
    return b = (function(a, b) {
        let c = 0;
        for (let b = a.length - 1; b >= 0; b--) {
            let d = a[b];
            "." === d ? a.splice(b, 1) : ".." === d ? (a.splice(b, 1), c++) : c && (a.splice(b, 1), c--)
        }
        if (b)
            for (; c--;) a.unshift("..");
        return a
    })(b.split("/").filter(a => !!a), !c).join("/"), (c ? "/" : "") + b || "."
}

function c7(a) {
    let b = 0;
    for (; b < a.length && "" === a[b]; b++);
    let c = a.length - 1;
    for (; c >= 0 && "" === a[c]; c--);
    return b > c ? [] : a.slice(b, c - b + 1)
}
let c8 = /\/_next\/static\/chunks\/(main-|main-app-|polyfills-|webpack-|framework-|framework\.)[0-9a-f]+\.js(:\d+)*$/,
    c9 = (new c4(100), al.f),
    da = !1,
    db = al.f;

function dc(a) {
    return {
        ...a,
        path: "path" in a && Array.isArray(a.path) ? a.path.join(".") : void 0,
        keys: "keys" in a ? JSON.stringify(a.keys) : void 0,
        unionErrors: "unionErrors" in a ? JSON.stringify(a.unionErrors) : void 0
    }
}
let dd = "u" > typeof globalThis ? globalThis : a.g,
    de = "_faroInternal",
    df = {
        api: {
            pushLog: () => {},
            pushError: () => {},
            changeStacktraceParser: () => {},
            getStacktraceParser: () => void 0,
            pushMeasurement: () => {},
            pushTraces: () => {},
            getOTEL: () => void 0,
            getTraceContext: () => void 0,
            initOTEL: () => {},
            isOTELInitialized: () => !1,
            setUser: () => {},
            resetUser: () => {},
            setSession: () => {},
            resetSession: () => {},
            getSession: () => void 0,
            setView: () => {},
            getView: () => void 0,
            setPage: () => {},
            getPage: () => void 0,
            pushEvent: () => {},
            startUserAction: () => void 0,
            getActiveUserAction: () => void 0
        }
    };

function dg(a) {
    return (dg = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(a) {
        return typeof a
    } : function(a) {
        return a && "function" == typeof Symbol && a.constructor === Symbol && a !== Symbol.prototype ? "symbol" : typeof a
    })(a)
}

function dh(a, b) {
    var c = Object.keys(a);
    if (Object.getOwnPropertySymbols) {
        var d = Object.getOwnPropertySymbols(a);
        b && (d = d.filter(function(b) {
            return Object.getOwnPropertyDescriptor(a, b).enumerable
        })), c.push.apply(c, d)
    }
    return c
}

function di(a) {
    for (var b = 1; b < arguments.length; b++) {
        var c = null != arguments[b] ? arguments[b] : {};
        b % 2 ? dh(Object(c), !0).forEach(function(b) {
            ! function(a, b, c) {
                var d;
                (d = function(a, b) {
                    if ("object" != dg(a) || !a) return a;
                    var c = a[Symbol.toPrimitive];
                    if (void 0 !== c) {
                        var d = c.call(a, b || "default");
                        if ("object" != dg(d)) return d;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === b ? String : Number)(a)
                }(b, "string"), (b = "symbol" == dg(d) ? d : d + "") in a) ? Object.defineProperty(a, b, {
                    value: c,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }): a[b] = c
            }(a, b, c[b])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(a, Object.getOwnPropertyDescriptors(c)) : dh(Object(c)).forEach(function(b) {
            Object.defineProperty(a, b, Object.getOwnPropertyDescriptor(c, b))
        })
    }
    return a
}

function dj(a, b) {
    return typeof a === b
}

function dk(a, b) {
    return Object.prototype.toString.call(a) === `[object ${b}]`
}

function dl(a, b) {
    try {
        return a instanceof b
    } catch (a) {
        return !1
    }
}
let dm = a => dj(a, "number") && !isNaN(a) || dj(a, "bigint"),
    dn = a => !dj(a, "null") && dj(a, "object"),
    dp = a => dk(a, "Array"),
    dq = "u" > typeof Event,
    dr = "u" > typeof Error;

function ds(a) {
    return null == a || (dp(a) || dj(a, "string") ? 0 === a.length : !!dn(a) && 0 === Object.keys(a).length)
}
let dt = new WeakMap;

function du(a) {
    let b = dt.get(a);
    if (!b) {
        let c = [],
            d = [];
        b = {
            addSessionUpdateListener: a => {
                c.push(a)
            },
            removeSessionUpdateListener: a => {
                c = c.filter(b => b !== a)
            },
            notifySessionUpdate: a => {
                c.forEach(b => b(a))
            },
            shouldCapture: () => d.every(a => a()),
            addCaptureFilter: a => {
                d.push(a)
            },
            removeCaptureFilter: a => {
                d = d.filter(b => b !== a)
            }
        }, dt.set(a, b)
    }
    return b
}
var dv = class {
    constructor(a, b, c) {
        this.metas = a, this.transports = b, this.onActivate = c, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = a => {
            var b, c, d, e, f;
            let g = this.pending;
            if ("overrides" === a.type) {
                this.pending = {
                    reset: null != (e = null == g ? void 0 : g.reset) && e,
                    inheritOverrides: null == (f = null == g ? void 0 : g.inheritOverrides) || f,
                    session: di(di({}, null == g ? void 0 : g.session), {}, {
                        overrides: di(di({}, null == g ? void 0 : g.session.overrides), a.overrides)
                    })
                };
                return
            }
            let h = a.session,
                i = ds(h) || null != h && "id" in h && !h.id,
                j = null != (b = null == h ? void 0 : h.overrides) ? b : null == g ? void 0 : g.session.overrides;
            this.pending = {
                reset: i || !(null == h ? void 0 : h.id) && null != (c = null == g ? void 0 : g.reset) && c,
                inheritOverrides: (!!a.overrides || (null == h ? void 0 : h.overrides) === void 0) && (null == (d = null == g ? void 0 : g.inheritOverrides) || d),
                session: {
                    id: null == h ? void 0 : h.id,
                    attributes: (null == h ? void 0 : h.attributes) && di({}, h.attributes),
                    overrides: a.overrides ? di(di({}, null == g ? void 0 : g.session.overrides), a.overrides) : j && di({}, j)
                }
            }
        }, this.activate = () => {
            this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
    }
    initialize() {
        var a, b;
        this.waiting = !0, du(this.metas).addSessionUpdateListener(this.recordUpdate), du(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null == (a = (b = this.metas).addCaptureListener) || a.call(b, this.activate), this.activate()
    }
    destroy() {
        var a, b;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), du(this.metas).removeSessionUpdateListener(this.recordUpdate), null == (a = (b = this.metas).removeCaptureListener) || a.call(b, this.activate), du(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
    }
};

function dw(a = df) {
    var b, c, d;
    let e = a.config.sessionTracking,
        f = null != (b = null != (c = null == e || null == (d = e.sampler) ? void 0 : d.call(e, {
            metas: a.metas.value
        })) ? c : null == e ? void 0 : e.samplingRate) ? b : 1,
        g = "number" == typeof f ? Math.min(1, Math.max(0, f)) : 0;
    if (!(g > 0)) return !1;
    if (1 === g) return !0;
    try {
        let a = "u" > typeof window ? window.crypto : void 0;
        if ("function" == typeof(null == a ? void 0 : a.getRandomValues)) {
            let b = new Uint32Array(1);
            return a.getRandomValues(b), b[0] / 0x100000000 < g
        }
    } catch (a) {}
    return Math.random() < g
}
let dx = "sessionStorage",
    dy = "localStorage";

function dz(a) {
    try {
        let b;
        b = window[a];
        let c = "__faro_storage_test__";
        return b.setItem(c, c), b.removeItem(c), !0
    } catch (c) {
        var b;
        return null == (b = df.internalLogger) || b.info(`Web storage of type ${a} is not available. Reason: ${c}`), !1
    }
}

function dA(a, b) {
    return dF(b) ? window[b].getItem(a) : null
}

function dB(a, b, c) {
    if (dF(c)) try {
        window[c].setItem(a, b)
    } catch (a) {}
}

function dC(a, b) {
    dF(b) && window[b].removeItem(a)
}
let dD = dz(dy),
    dE = dz(dx);

function dF(a) {
    return a === dy ? dD : a === dx && dE
}
let dG = "com.grafana.faro.session",
    dH = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: 9e5
    },
    dI = "session_start",
    dJ = "session_resume";

function dK() {
    return Date.now()
}

function dL() {
    return "u" > typeof performance && "function" == typeof performance.now ? performance.now() : Date.now()
}

function dM() {
    return (new Date).toISOString()
}

function dN(a) {
    return new Date(a).toISOString()
}

function dO(a, b) {
    if (a === b) return !0;
    if (dj(a, "number") && isNaN(a)) return dj(b, "number") && isNaN(b);
    let c = dp(a),
        d = dp(b);
    if (c !== d) return !1;
    if (c && d) {
        let c = a.length;
        if (c !== b.length) return !1;
        for (let d = c; 0 != d--;)
            if (!dO(a[d], b[d])) return !1;
        return !0
    }
    let e = dn(a),
        f = dn(b);
    if (e !== f) return !1;
    if (a && b && e && f) {
        let c = Object.keys(a),
            d = Object.keys(b);
        if (c.length !== d.length) return !1;
        for (let a of c)
            if (!d.includes(a)) return !1;
        for (let d of c)
            if (!dO(a[d], b[d])) return !1;
        return !0
    }
    return !1
}

function dP(a = 10) {
    let b = new Uint32Array(a),
        c = "u" > typeof globalThis ? globalThis.crypto : void 0;
    if (null == c ? void 0 : c.getRandomValues) c.getRandomValues(b);
    else
        for (let c = 0; c < a; c++) b[c] = Math.floor(0x100000000 * Math.random());
    let d = "";
    for (let c = 0; c < a; c++) d += "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789" [b[c] % 59];
    return d
}

function dQ({
    sessionId: a,
    started: b,
    lastActivity: c,
    isSampled: d = !0
} = {}, e = df) {
    var f;
    let g = dK(),
        h = null == (f = e.config) || null == (f = f.sessionTracking) ? void 0 : f.generateSessionId;
    return null == a && (a = "function" == typeof h ? h() : dP()), {
        sessionId: a,
        lastActivity: null != c ? c : g,
        started: null != b ? b : g,
        isSampled: d
    }
}

function dR(a) {
    if (null == a) return !1;
    let b = dK();
    return b - a.started < 144e5 && b - a.lastActivity < 9e5
}

function dS({
    fetchUserSession: a,
    storeUserSession: b,
    adoptSession: c,
    updateInterval: d = 0
}, e = df) {
    let f = 0;
    return function({
        forceSessionExtend: g = !1,
        refreshActivity: h = !0
    } = {}) {
        var i, j, k, l, m, n;
        if (!a || !b) return;
        let o = dK();
        if (!g && o < f && f - o <= d) return;
        let p = e.config.sessionTracking,
            q = null == p ? void 0 : p.persistent;
        if (q && !dD || !q && !dE) return;
        let r = a();
        if (f = Math.min(o + d, (null != (i = null == r ? void 0 : r.started) ? i : o) + 144e5, (null != (j = null == r ? void 0 : r.lastActivity) ? j : o) + 9e5), !1 === g && dR(r)) {
            h && b(di(di({}, r), {}, {
                lastActivity: o
            }));
            let a = null == (k = e.metas.value.session) ? void 0 : k.id;
            null != c && null != r.sessionMeta && r.sessionId !== a && c(r.sessionMeta)
        } else {
            let a = dU(dQ({
                isSampled: dw(e)
            }, e), r, e);
            f = o + d, b(a), null == (l = e.api) || l.setSession(a.sessionMeta), null == p || null == (m = p.onSessionChange) || m.call(p, null != (n = null == r ? void 0 : r.sessionMeta) ? n : null, a.sessionMeta)
        }
    }
}

function dT({
    fetchUserSession: a,
    storeUserSession: b,
    updateInterval: c = 0
}) {
    let d, e = 0;
    return f => {
        let g = dK();
        if (f === d && g < e && e - g <= c) return;
        d = f, e = g + c;
        let h = a();
        (null == h ? void 0 : h.sessionId) === f && dR(h) && b(di(di({}, h), {}, {
            lastActivity: g
        }))
    }
}

function dU(a, b, c = df) {
    var d, e, f, g, h, i;
    let j = di(di({}, a), {}, {
            sessionMeta: {
                id: a.sessionId,
                attributes: function(a) {
                    let b = {};
                    for (let c of Object.keys(a)) {
                        let d = a[c];
                        void 0 !== d && (b[c] = d)
                    }
                    return b
                }(di(di(di({}, null == (d = c.config.sessionTracking) || null == (d = d.session) ? void 0 : d.attributes), null != (e = null == (f = c.metas.value.session) ? void 0 : f.attributes) ? e : {}), {}, {
                    isSampled: a.isSampled.toString()
                }))
            }
        }),
        k = null != (g = null == (h = c.metas.value.session) ? void 0 : h.overrides) ? g : null == b || null == (i = b.sessionMeta) ? void 0 : i.overrides;
    ds(k) || (j.sessionMeta.overrides = k);
    let l = null == b ? void 0 : b.sessionId;
    return null != l && (j.sessionMeta.attributes.previousSession = l), j
}

function dV({
    fetchUserSession: a,
    storeUserSession: b
}, c = df) {
    let d = !1;
    return function(e) {
        if (d) return;
        let f = e.session,
            g = a(),
            h = null == f ? void 0 : f.id,
            i = null == f ? void 0 : f.attributes,
            j = null == f ? void 0 : f.overrides,
            k = null == g ? void 0 : g.sessionMeta,
            l = null == k ? void 0 : k.overrides,
            m = !!j && !dO(j, l),
            n = !!i && !dO(i, null == k ? void 0 : k.attributes);
        if (f && h !== (null == g ? void 0 : g.sessionId) || n || m) {
            var o, p;
            let a = null != g && h === g.sessionId,
                e = a ? dU(g, g, c) : dU(dQ({
                    sessionId: h,
                    isSampled: dw(c)
                }, c), g, c),
                f = null == g || null == (o = g.sessionMeta) || null == (o = o.attributes) ? void 0 : o.previousSession;
            a && null != f && f !== e.sessionId && (e.sessionMeta.attributes.previousSession = f), (null == (p = e.sessionMeta.attributes) ? void 0 : p.previousSession) === e.sessionId && delete e.sessionMeta.attributes.previousSession, b(e),
                function(a, b, c = {}, d = {}) {
                    var e, f, g;
                    if (!b) return;
                    let h = c.serviceName,
                        i = null != (e = null != (f = d.serviceName) ? f : null == (g = a.metas.value.app) ? void 0 : g.name) ? e : "";
                    h && h !== i && a.api.pushEvent("service_name_override", {
                        serviceName: h,
                        previousServiceName: i
                    })
                }(c, m, j, l), d = !0;
            try {
                c.api.setSession(e.sessionMeta)
            } finally {
                d = !1
            }
        }
    }
}

function dW(a = {}) {
    let b;
    return JSON.stringify(null != a ? a : {}, (b = new WeakSet, function(a, c) {
        if (dn(c) && null !== c) {
            if (b.has(c)) return null;
            b.add(c)
        }
        return c
    }))
}

function dX(a = {}) {
    let b = {};
    for (let [c, d] of Object.entries(a)) b[c] = dn(d) && null !== d ? dW(d) : String(d);
    return b
}
var dY = class a {
    constructor(b = df) {
        this.context = b, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = a => {
            this.adopting = !0;
            try {
                var b;
                null == (b = this.context.api) || b.setSession(a)
            } finally {
                this.adopting = !1
            }
        }, this.updateSession = ({
            refreshActivity: a = !0
        } = {}) => this.updateUserSession({
            refreshActivity: a
        }), this.recordActivity = dT({
            fetchUserSession: a.fetchUserSession,
            storeUserSession: a.storeUserSession,
            updateInterval: 1e3
        }), this.updateUserSession = dS({
            fetchUserSession: a.fetchUserSession,
            storeUserSession: a.storeUserSession,
            adoptSession: this.adoptSession,
            updateInterval: 1e3
        }, b), this.init()
    }
    static removeUserSession() {
        dC(dG, a.storageTypeLocal)
    }
    static storeUserSession(b) {
        dB(dG, dW(b), a.storageTypeLocal)
    }
    static fetchUserSession() {
        let b = dA(dG, a.storageTypeLocal);
        return b ? JSON.parse(b) : null
    }
    init() {
        document.addEventListener("visibilitychange", () => {
            if ("visible" === document.visibilityState) {
                var a;
                this.updateSession({
                    refreshActivity: !1
                });
                let b = null == (a = this.context.api) || null == (a = a.getSession()) ? void 0 : a.id;
                b && this.recordActivity(b)
            }
        }), this.context.metas.addListener(dV({
            fetchUserSession: a.fetchUserSession,
            storeUserSession: a.storeUserSession
        }, this.context))
    }
};
dY.storageTypeLocal = dy;
var dZ = class a {
    constructor(b = df) {
        this.context = b, this.isAdopting = () => !1, this.updateSession = ({
            refreshActivity: a = !0
        } = {}) => this.updateUserSession({
            refreshActivity: a
        }), this.recordActivity = dT({
            fetchUserSession: a.fetchUserSession,
            storeUserSession: a.storeUserSession,
            updateInterval: 1e3
        }), this.updateUserSession = dS({
            fetchUserSession: a.fetchUserSession,
            storeUserSession: a.storeUserSession,
            updateInterval: 1e3
        }, b), this.init()
    }
    static removeUserSession() {
        dC(dG, a.storageTypeSession)
    }
    static storeUserSession(b) {
        dB(dG, dW(b), a.storageTypeSession)
    }
    static fetchUserSession() {
        let b = dA(dG, a.storageTypeSession);
        return b ? JSON.parse(b) : null
    }
    init() {
        document.addEventListener("visibilitychange", () => {
            if ("visible" === document.visibilityState) {
                var a;
                this.updateSession({
                    refreshActivity: !1
                });
                let b = null == (a = this.context.api) || null == (a = a.getSession()) ? void 0 : a.id;
                b && this.recordActivity(b)
            }
        }), this.context.metas.addListener(dV({
            fetchUserSession: a.fetchUserSession,
            storeUserSession: a.storeUserSession
        }, this.context))
    }
};

function d$(a) {
    return (null == a ? void 0 : a.persistent) ? dY : dZ
}

function d_() {}
dZ.storageTypeSession = dx;
let d0 = {
    debug: d_,
    error: d_,
    info: d_,
    prefix: "Faro",
    warn: d_
};

function d1(a) {
    return (d1 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(a) {
        return typeof a
    } : function(a) {
        return a && "function" == typeof Symbol && a.constructor === Symbol && a !== Symbol.prototype ? "symbol" : typeof a
    })(a)
}

function d2(a, b) {
    var c = Object.keys(a);
    if (Object.getOwnPropertySymbols) {
        var d = Object.getOwnPropertySymbols(a);
        b && (d = d.filter(function(b) {
            return Object.getOwnPropertyDescriptor(a, b).enumerable
        })), c.push.apply(c, d)
    }
    return c
}

function d3(a) {
    for (var b = 1; b < arguments.length; b++) {
        var c = null != arguments[b] ? arguments[b] : {};
        b % 2 ? d2(Object(c), !0).forEach(function(b) {
            ! function(a, b, c) {
                var d;
                (d = function(a, b) {
                    if ("object" != d1(a) || !a) return a;
                    var c = a[Symbol.toPrimitive];
                    if (void 0 !== c) {
                        var d = c.call(a, b || "default");
                        if ("object" != d1(d)) return d;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === b ? String : Number)(a)
                }(b, "string"), (b = "symbol" == d1(d) ? d : d + "") in a) ? Object.defineProperty(a, b, {
                    value: c,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }): a[b] = c
            }(a, b, c[b])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(a, Object.getOwnPropertyDescriptors(c)) : d2(Object(c)).forEach(function(b) {
            Object.defineProperty(a, b, Object.getOwnPropertyDescriptor(c, b))
        })
    }
    return a
}
let d4 = d3({}, console);
var d5 = class {
        constructor() {
            this.unpatchedConsole = d4, this.internalLogger = d0, this.config = {}, this.metas = {}
        }
        logDebug(...a) {
            this.internalLogger.debug(`${this.name}
`, ...a)
        }
        logInfo(...a) {
            this.internalLogger.info(`${this.name}
`, ...a)
        }
        logWarn(...a) {
            this.internalLogger.warn(`${this.name}
`, ...a)
        }
        logError(...a) {
            this.internalLogger.error(`${this.name}
`, ...a)
        }
    },
    d6 = class extends d5 {
        constructor(...a) {
            super(...a), this.api = {}, this.transports = {}
        }
    };
let d7 = "2.14.0";
var d8 = class extends d6 {
    constructor(...a) {
        super(...a), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = d7, this.isAdoptingSession = () => !1
    }
    sendSessionStartEvent(a) {
        var b, c;
        let d = a.session;
        if (d && d.id !== (null == (b = this.notifiedSession) ? void 0 : b.id)) {
            if (this.isAdoptingSession()) {
                this.notifiedSession = d;
                return
            }
            if (this.notifiedSession && this.notifiedSession.id === (null == (c = d.attributes) ? void 0 : c.previousSession)) {
                this.api.pushEvent("session_extend", {}, void 0, {
                    skipDedupe: !0
                }), this.notifiedSession = d;
                return
            }
            this.notifiedSession = d, this.api.pushEvent(dI, {}, void 0, {
                skipDedupe: !0
            })
        }
    }
    createInitialSession(a, b, c) {
        var d, e, f, g, h, i, j, k, l;
        let m, n, o = null == c ? void 0 : c.session,
            p = a.fetchUserSession();
        if (b.persistent && b.maxSessionPersistenceTime && p) {
            let a = dK();
            p.lastActivity < a - b.maxSessionPersistenceTime && (dY.removeUserSession(), p = null)
        }
        let q = dR(p);
        if ((null == c ? void 0 : c.reset) || !q || (null == o ? void 0 : o.id) && o.id !== (null == p ? void 0 : p.sessionId)) {
            let a = (n = dQ({
                    sessionId: (null == c ? void 0 : c.reset) ? void 0 : null != (f = null == o ? void 0 : o.id) ? f : null == (g = b.session) ? void 0 : g.id,
                    isSampled: dw(this)
                }, this)).sessionId,
                d = c && q ? null == p || null == (h = p.sessionMeta) ? void 0 : h.overrides : void 0,
                e = d ? di(di({}, null == (i = b.session) ? void 0 : i.overrides), d) : null == (j = b.session) ? void 0 : j.overrides;
            n.sessionMeta = di({
                id: a,
                attributes: di({
                    isSampled: n.isSampled.toString()
                }, null == (k = b.session) ? void 0 : k.attributes)
            }, e ? {
                overrides: e
            } : {}), m = dI
        } else {
            let a = null == p ? void 0 : p.sessionId;
            n = dQ({
                sessionId: a,
                isSampled: p.isSampled || !1,
                started: null == p ? void 0 : p.started
            }, this);
            let c = null == p ? void 0 : p.sessionMeta,
                f = di(di({}, null == (d = b.session) ? void 0 : d.overrides), null == c ? void 0 : c.overrides);
            n.sessionMeta = di(di({}, b.session), {}, {
                id: a,
                attributes: di(di(di({}, null == (e = b.session) ? void 0 : e.attributes), null == c ? void 0 : c.attributes), {}, {
                    isSampled: n.isSampled.toString()
                }),
                overrides: f
            }), m = dJ
        }
        if (o && (n.sessionMeta = di(di({}, n.sessionMeta), {}, {
                attributes: di(di(di({}, null == (l = n.sessionMeta) ? void 0 : l.attributes), o.attributes), {}, {
                    isSampled: n.isSampled.toString()
                })
            }), o.overrides)) {
            let a = (null == c ? void 0 : c.inheritOverrides) ? di(di({}, n.sessionMeta.overrides), o.overrides) : o.overrides;
            Object.keys(a).length > 0 ? n.sessionMeta.overrides = a : delete n.sessionMeta.overrides
        }
        return {
            initialSession: n,
            lifecycleType: m
        }
    }
    registerBeforeSendHook(a) {
        var b;
        this.beforeSendHook = b => {
            var c, d, e, f;
            let g = null == (c = b.meta.session) ? void 0 : c.id;
            g && !this.transports.isPaused() && a(g);
            let h = null == (d = b.meta.session) ? void 0 : d.attributes;
            if (h && (null == h ? void 0 : h.isSampled) === "true") {
                let a = JSON.parse(JSON.stringify(b)),
                    c = null == (e = a.meta.session) ? void 0 : e.attributes;
                return null == c || delete c.isSampled, 0 === Object.keys(null != c ? c : {}).length && (null == (f = a.meta.session) || delete f.attributes), a
            }
            return null
        }, null == (b = this.transports) || b.addBeforeSendHooks(this.beforeSendHook)
    }
    initialize() {
        var a;
        this.logDebug("init session instrumentation");
        let b = document.prerendering;
        if ((null == (a = this.config.sessionTracking) ? void 0 : a.enabled) && (b || this.prerenderSession)) {
            null != this.prerenderSession || (this.prerenderSession = new dv(this.metas, this.transports, a => {
                this.prerenderSession = void 0, this.initializeSession(a)
            })), this.prerenderSession.initialize();
            return
        }
        this.initializeSession()
    }
    initializeSession(a) {
        let b = this.config.sessionTracking;
        if (null == b ? void 0 : b.enabled) {
            var c, d;
            let e = d$(b),
                f = new e(this);
            this.isAdoptingSession = f.isAdopting, this.registerBeforeSendHook(f.recordActivity);
            let {
                initialSession: g,
                lifecycleType: h
            } = this.createInitialSession(e, b, a);
            e.storeUserSession(g);
            let i = g.sessionMeta;
            this.notifiedSession = i, this.api.setSession(i), this.captureListener = () => {
                this.transports.isPaused() || f.updateSession({
                    refreshActivity: !1
                })
            }, null == (c = (d = this.metas).addCaptureListener) || c.call(d, this.captureListener), h === dI && this.api.pushEvent(dI, {}, void 0, {
                skipDedupe: !0
            }), h === dJ && this.api.pushEvent(dJ, {}, void 0, {
                skipDedupe: !0
            })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
    }
    destroy() {
        var a, b, c;
        null == (a = this.prerenderSession) || a.destroy(), this.captureListener && (null == (b = (c = this.metas).removeCaptureListener) || b.call(c, this.captureListener), this.captureListener = void 0), this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
    }
};
let d9 = "http-request-start",
    ea = "http-request-end";
var eb = class a {
    constructor() {
        this.subscribers = []
    }
    subscribe(a) {
        return this.subscribers.push(a), {
            unsubscribe: () => this.unsubscribe(a)
        }
    }
    unsubscribe(a) {
        this.subscribers = this.subscribers.filter(b => b !== a)
    }
    notify(a) {
        this.subscribers.forEach(b => b(a))
    }
    first() {
        let b = new a,
            c = a => {
                b.notify(a), d.unsubscribe()
            },
            d = this.subscribe(c),
            e = b.unsubscribe.bind(b);
        return this.withUnsubscribeOverride(b, e, c)
    }
    takeWhile(b) {
        let c = new a,
            d = a => {
                b(a) ? c.notify(a) : c.unsubscribe(d)
            };
        this.subscribe(d);
        let e = c.unsubscribe.bind(c);
        return this.withUnsubscribeOverride(c, e, d)
    }
    filter(b) {
        let c = new a,
            d = a => {
                b(a) && c.notify(a)
            };
        this.subscribe(d);
        let e = c.unsubscribe.bind(c);
        return this.withUnsubscribeOverride(c, e, d)
    }
    merge(...b) {
        let c = new a,
            d = [];
        b.forEach(a => {
            let b = a.subscribe(a => {
                c.notify(a)
            });
            d.push(b)
        });
        let e = c.unsubscribeAll.bind(c);
        return c.unsubscribe = () => {
            d.forEach(a => a.unsubscribe()), e()
        }, c
    }
    withUnsubscribeOverride(a, b, c) {
        return a.unsubscribe = a => {
            b(a), this.unsubscribe(c)
        }, a
    }
    unsubscribeAll() {
        this.subscribers = []
    }
};
let ec = ((N = {}).TRACE = "trace", N.DEBUG = "debug", N.INFO = "info", N.LOG = "log", N.WARN = "warn", N.ERROR = "error", N),
    ed = ["trace", "debug", "info", "log", "warn", "error"],
    ee = !1,
    ef = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
    eg = a => a.map(a => dn(a) ? dW(a) : String(a)).join(" ");

function eh(a, b, c, d) {
    let e = {
        filename: a || document.location.href,
        function: b || "?"
    };
    return void 0 !== c && (e.lineno = c), void 0 !== d && (e.colno = d), e
}
let ei = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
    ej = /\((\S*)(?::(\d+))(?::(\d+))\)/,
    ek = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
    el = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
    em = "safari-extension",
    en = /Minified React error #\d+;/i;

function eo(a, b) {
    let c = null == a ? void 0 : a.includes(em),
        d = !c && (null == a ? void 0 : a.includes("safari-web-extension"));
    return c || d ? [(null == a ? void 0 : a.includes("@")) ? a.split("@")[0] : a, c ? `${em}:${b}` : `safari-web-extension:${b}`] : [a, b]
}

function ep(a) {
    let b = [];
    a.stacktrace ? b = a.stacktrace.split("\n").filter((a, b) => b % 2 == 0) : a.stack && (b = a.stack.split("\n"));
    let c = b.reduce((b, c, d) => {
        let e, f, g, h, i;
        if (c.length > 1024) return b;
        if (e = ei.exec(c)) {
            if (f = e[1], g = e[2], h = e[3], i = e[4], null == g ? void 0 : g.startsWith("eval")) {
                let a = ej.exec(g);
                a && (g = a[1], h = a[2], i = a[3])
            }
            g = (null == g ? void 0 : g.startsWith("address at ")) ? g.substring(11) : g, [f, g] = eo(f, g)
        } else if (e = ek.exec(c)) {
            if (f = e[1], g = e[3], h = e[4], i = e[5], g && g.includes(" > eval")) {
                let a = el.exec(g);
                a && (f = f || "eval", g = a[1], h = a[2])
            } else 0 === d && !i && dm(a.columnNumber) && (i = String(a.columnNumber + 1));
            [f, g] = eo(f, g)
        }
        return (g || f) && b.push(eh(g, f, h ? Number(h) : void 0, i ? Number(i) : void 0)), b
    }, []);
    return en.test(a.message) ? c.slice(1) : c
}

function eq(a) {
    let b, c, d, e, f = [];
    if (dk(a, "ErrorEvent") && a.error) b = a.error.message, c = a.error.name, f = ep(a.error);
    else if ((d = dk(a, "DOMError")) || dk(a, "DOMException")) {
        let {
            name: e,
            message: f
        } = a;
        c = null != e ? e : d ? "DOMError" : "DOMException", b = f ? `${c}: ${f}` : c
    } else if (dr && dl(a, Error)) c = a.name, b = a.message, f = ep(a);
    else(dn(a) || (e = dq && dl(a, Event))) && (c = e ? a.constructor.name : void 0, b = `Non-Error exception captured with keys: ${Object.keys(a)}`);
    return [b, c, f]
}

function er(a) {
    let b, c, [d, e, f, g, h] = a,
        i = [],
        j = dj(d, "string"),
        k = eh(e, "?", f, g);
    if (h || !j)[b, c, i] = eq(null != h ? h : d), 0 === i.length && (i = [k]);
    else if (j) {
        var l, m;
        let a, e;
        [b, c] = (e = null != (l = null == (a = d.match(ef)) ? void 0 : a[1]) ? l : "Error", [null != (m = null == a ? void 0 : a[2]) ? m : d, e]), i = [k]
    }
    return {
        value: b,
        type: c,
        stackFrames: i
    }
}

function es(a, b) {
    let c;
    return (c = a[0], dr && dl(c, Error)) ? er(a) : {
        value: b(a)
    }
}
let et = a => a.map(a => {
    try {
        return String(a)
    } catch (a) {
        return ""
    }
}).join(" ");
var eu = class a extends d6 {
    constructor(...a) {
        super(...a), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = d7, this.errorSerializer = et
    }
    initialize() {
        var b, c;
        let d = this.config.consoleInstrumentation,
            e = (null == d ? void 0 : d.serializeErrors) || !!(null == d ? void 0 : d.errorSerializer);
        this.errorSerializer = e ? null != (b = null == d ? void 0 : d.errorSerializer) ? b : eg : et;
        let f = null != (c = null == d ? void 0 : d.disabledLevels) ? c : a.defaultDisabledLevels,
            h = function(a) {
                if (g || (g = new eb), !ee) {
                    let b = null != a ? a : d4;
                    ed.forEach(a => {
                        console[a] = (...c) => {
                            var d;
                            g.notify({
                                type: "console",
                                level: a,
                                args: c
                            }), null == (d = b[a]) || d.apply(console, c)
                        }
                    }), ee = !0
                }
                return g
            }(this.unpatchedConsole);
        this.subscription = h.subscribe(({
            level: b,
            args: c
        }) => {
            if (!f.includes(b)) try {
                if (b !== ec.ERROR || (null == d ? void 0 : d.consoleErrorAsLog))
                    if (b === ec.ERROR && (null == d ? void 0 : d.consoleErrorAsLog)) {
                        let {
                            value: d,
                            type: e,
                            stackFrames: f
                        } = es(c, this.errorSerializer);
                        this.api.pushLog(d ? [a.consoleErrorPrefix + d] : c, {
                            level: b,
                            context: {
                                value: null != d ? d : "",
                                type: null != e ? e : "",
                                stackFrames: (null == f ? void 0 : f.length) ? eg(f) : ""
                            }
                        })
                    } else this.api.pushLog(c, {
                        level: b
                    });
                else {
                    let {
                        value: b,
                        type: d,
                        stackFrames: e
                    } = es(c, this.errorSerializer);
                    if (b && !d && !e) return void this.api.pushError(Error(a.consoleErrorPrefix + b));
                    this.api.pushError(Error(a.consoleErrorPrefix + b), {
                        type: d,
                        stackFrames: e
                    })
                }
            } catch (a) {
                this.logError(a)
            }
        })
    }
    destroy() {
        var a;
        null == (a = this.subscription) || a.unsubscribe(), this.subscription = void 0
    }
};
eu.defaultDisabledLevels = [ec.DEBUG, ec.TRACE, ec.LOG], eu.consoleErrorPrefix = "console.error: ";
let ev = [];
var ew = class extends d6 {
    constructor(...a) {
        super(...a), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = d7
    }
    initialize() {
        var a, b;
        let c, d;
        this.logDebug("Initializing"), a = this.api, c = window.onerror, window.onerror = (...b) => {
            try {
                let {
                    value: c,
                    type: d,
                    stackFrames: e
                } = er(b), f = b[4];
                if (c) {
                    let b = {
                        type: d,
                        stackFrames: e
                    };
                    null != f && (b.originalError = f), a.pushError(Error(c), b)
                }
            } finally {
                null == c || c.apply(window, b)
            }
        }, b = this.api, d = a => {
            var c, d;
            let e, f, g, h = a;
            h.reason ? h = a.reason : (null == (c = a.detail) ? void 0 : c.reason) && (h = null == (d = a.detail) ? void 0 : d.reason);
            let i = [];
            dn(e = h) || dj(e, "function") ? [f, g, i] = eq(h) : (f = `Non-Error promise rejection captured with value: ${String(h)}`, g = "UnhandledRejection"), f && b.pushError(Error(f), {
                type: g,
                stackFrames: i
            })
        }, window.addEventListener("unhandledrejection", d), ev.push(d)
    }
};
let ex = "unknown";
var ey = class extends d6 {
    constructor(...a) {
        super(...a), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = d7, this.waitingForActivation = !1, this.sendViewChangedEvent = a => {
            var b, c, d, e;
            if (this.waitingForActivation || document.prerendering) return;
            let f = a.view;
            if (f && f.name !== (null == (b = this.notifiedView) ? void 0 : b.name)) {
                let a = null != (c = null == (d = this.notifiedView) ? void 0 : d.name) ? c : ex;
                this.notifiedView = f, this.api.pushEvent("view_changed", {
                    fromView: a,
                    toView: null != (e = f.name) ? e : ex
                }, void 0, {
                    skipDedupe: !0
                })
            }
        }, this.prerenderListener = () => {
            window.queueMicrotask(() => {
                this.waitingForActivation && (this.waitingForActivation = !1, this.sendViewChangedEvent(this.metas.value))
            })
        }
    }
    initialize() {
        this.metas.addListener(this.sendViewChangedEvent), document.prerendering && (this.waitingForActivation = !0, document.addEventListener("prerenderingchange", this.prerenderListener, {
            once: !0
        }))
    }
    destroy() {
        this.waitingForActivation = !1, this.metas.removeListener(this.sendViewChangedEvent), document.removeEventListener("prerenderingchange", this.prerenderListener)
    }
};
class ez {
    t;
    o = 0;
    i = [];
    l(a) {
        if (a.hadRecentInput) return;
        let b = this.i[0],
            c = this.i.at(-1);
        this.o && b && c && a.startTime - c.startTime < 1e3 && a.startTime - b.startTime < 5e3 ? (this.o += a.value, this.i.push(a)) : (this.o = a.value, this.i = [a]), this.t?.(a)
    }
}
let eA = () => {
        let a = performance.getEntriesByType("navigation")[0];
        if (a && a.responseStart > 0 && a.responseStart < performance.now()) return a
    },
    eB = a => {
        if ("loading" === document.readyState) return "loading";
        let b = eA();
        if (b) {
            if (a < b.domInteractive) return "loading";
            if (0 === b.domContentLoadedEventStart || a < b.domContentLoadedEventStart) return "dom-interactive";
            if (0 === b.domComplete || a < b.domComplete) return "dom-content-loaded"
        }
        return "complete"
    },
    eC = a => {
        let b = a.nodeName;
        return 1 === a.nodeType ? b.toLowerCase() : b.toUpperCase().replace(/^#/, "")
    },
    eD = a => {
        let b = "";
        try {
            for (; 9 !== a?.nodeType;) {
                let c = a,
                    d = c.id ? "#" + c.id : [eC(c), ...Array.from(c.classList ?? []).sort()].join(".");
                if (b.length + d.length > 99) return b || d;
                if (b = b ? d + ">" + b : d, c.id) break;
                a = c.parentNode
            }
        } catch {}
        return b
    },
    eE = new WeakMap;

function eF(a, b) {
    let c = eE.get(b);
    return c || (c = new WeakMap, eE.set(b, c)), c.get(a) || c.set(a, new b), c.get(a)
}
let eG = -1,
    eH = a => {
        addEventListener("pageshow", b => {
            b.persisted && (eG = b.timeStamp, a(b))
        }, !0)
    },
    eI = (a, b, c, d) => {
        let e, f;
        return g => {
            let h;
            b.value >= 0 && (g || d) && ((f = b.value - (e ?? 0)) || void 0 === e) && (e = b.value, b.delta = f, h = b.value, b.rating = h > c[1] ? "poor" : h > c[0] ? "needs-improvement" : "good", a(b))
        }
    },
    eJ = a => {
        requestAnimationFrame(() => requestAnimationFrame(() => a()))
    },
    eK = () => eA()?.activationStart ?? 0,
    eL = -1,
    eM = new Set,
    eN = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
    eO = a => {
        if ("hidden" === document.visibilityState) {
            if ("visibilitychange" === a.type)
                for (let a of eM) a();
            isFinite(eL) || (eL = "visibilitychange" === a.type ? a.timeStamp : 0, removeEventListener("prerenderingchange", eO, !0))
        }
    },
    eP = (a = !1) => {
        if (a && (eL = 1 / 0), eL < 0) {
            let a = eK();
            eL = (document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find(b => "hidden" === b.name && b.startTime >= a)?.startTime) ?? eN(), addEventListener("visibilitychange", eO, !0), addEventListener("prerenderingchange", eO, !0), eH(() => {
                setTimeout(() => {
                    eL = eN()
                })
            })
        }
        return {
            get firstHiddenTime() {
                return eL
            },
            onHidden(a) {
                eM.add(a)
            }
        }
    },
    eQ = (a, b = -1, c, d = 0, e, f, g) => {
        let h = eA(),
            i = h?.navigationId || 0,
            j = "navigate";
        return c ? j = c : eG >= 0 ? j = "back-forward-cache" : h && (document.prerendering || eK() > 0 ? j = "prerender" : document.wasDiscarded ? j = "restore" : h.type && (j = h.type.replace(/_/g, "-"))), {
            name: a,
            value: b,
            rating: "good",
            delta: 0,
            entries: [],
            id: `v6-${Date.now()}-${Math.floor(0x82f79cd8fff*Math.random())+1e12}`,
            navigationType: j,
            navigationId: d || i,
            navigationInteractionId: e,
            navigationURL: f || h?.name,
            navigationStartTime: g || 0
        }
    },
    eR = (a, b, c = {}) => {
        try {
            let d = a.filter(a => PerformanceObserver.supportedEntryTypes.includes(a));
            if (d.length > 0) {
                let a = new PerformanceObserver(a => {
                    queueMicrotask(() => {
                        let c = a.getEntries();
                        d.length > 1 && c.sort((a, b) => a.startTime + a.duration - (b.startTime + b.duration)), b(c)
                    })
                });
                for (let b of d) a.observe({
                    type: b,
                    buffered: !0,
                    ...c
                });
                return a
            }
        } catch {}
    },
    eS = a => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && a && a.reportSoftNavs,
    eT = (a, b) => {
        if (a.set(b.navigationId, b), a.size > 2) {
            let b = a.keys().next().value;
            void 0 !== b && a.delete(b)
        }
    },
    eU = a => {
        let b = !1;
        return () => {
            b || (a(), b = !0)
        }
    };
class eV {
    u
}
let eW = a => {
        document.prerendering ? addEventListener("prerenderingchange", a, !0) : a()
    },
    eX = [1800, 3e3],
    eY = (a, b = {}) => {
        let c = eS(b);
        eW(() => {
            let d = eF(b, eV),
                e = eP(),
                f, g = eQ("FCP"),
                h = eR(["paint"], a => {
                    for (let b of a) "first-contentful-paint" === b.name && (h.disconnect(), b.startTime < e.firstHiddenTime && (g.value = Math.max(b.startTime - eK(), 0), g.entries.push(b), g.navigationId = b.navigationId || g.navigationId, f(!0)))
                });
            h && (f = eI(a, g, eX, b.reportAllChanges), eH(c => {
                f = eI(a, g = eQ("FCP", -1, "back-forward-cache", g.navigationId, g.navigationInteractionId, g.navigationURL, eG), eX, b.reportAllChanges), eJ(() => {
                    g.value = performance.now() - c.timeStamp, f(!0)
                })
            })), c && eR(["soft-navigation"], c => {
                c.forEach(c => {
                    d.u && c.navigationId && eT(d.u, c), (f = eI(a, g = eQ("FCP", Math.max((c.presentationTime || c.paintTime || 0) - c.startTime, 0), "soft-navigation", c.navigationId, c.interactionId, c.name, c.startTime), eX, b.reportAllChanges))(!0)
                })
            }, b)
        })
    },
    eZ = [.1, .25],
    e$ = a => a.find(a => 1 === a.node?.nodeType) || a[0],
    e_ = 0,
    e0 = 1 / 0,
    e1 = 0,
    e2 = a => {
        for (let b of a) b.interactionId && (e0 = Math.min(e0, b.interactionId), e_ = (e1 = Math.max(e1, b.interactionId)) ? (e1 - e0) / 7 + 1 : 0)
    },
    e3 = () => h ? e_ : performance.interactionCount ?? 0;
class e4 {
    h = 0;
    v = [];
    p = new Map;
    m;
    M;
    T() {
        return e3() - this.h
    }
    D() {
        this.h = e3(), this.v.length = 0, this.p.clear()
    }
    S(a) {
        let b = this.T(),
            c = Math.min(this.v.length - 1, Math.floor(b / 50));
        return b && -1 === c && ("soft-navigation" === a || "back-forward-cache" === a) ? {
            k: 8,
            id: -1,
            entries: []
        } : this.v[c]
    }
    l(a) {
        if (this.m?.(a), !a.interactionId) return;
        let b = this.v.at(-1),
            c = this.p.get(a.interactionId);
        if (c || this.v.length < 10 || a.duration > b.k) {
            if (c ? a.duration > c.k ? (c.entries = [a], c.k = a.duration) : a.duration === c.k && a.startTime === c.entries[0].startTime && c.entries.push(a) : (c = {
                    id: a.interactionId,
                    entries: [a],
                    k: a.duration
                }, this.p.set(c.id, c), this.v.push(c)), this.v.sort((a, b) => b.k - a.k), this.v.length > 10)
                for (let a of this.v.splice(10)) this.p.delete(a.id);
            this.M?.(c)
        }
    }
}
let e5 = a => {
        let b = 1e3 * ("requestIdleCallback" in globalThis),
            c = globalThis.requestIdleCallback || setTimeout,
            d = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) a();
        else {
            let e = eU(a),
                f = -1,
                g = () => {
                    d(f), e()
                };
            addEventListener("visibilitychange", g, {
                once: !0,
                capture: !0
            }), f = c(() => {
                removeEventListener("visibilitychange", g, {
                    capture: !0
                }), e()
            }, {
                timeout: b
            })
        }
    },
    e6 = [200, 500];
class e7 {
    m;
    u;
    l(a) {
        this.m?.(a)
    }
}
let e8 = [2500, 4e3],
    e9 = 50,
    fa = [];
eR(["resource"], a => {
    for (let b of a) fa.push(b), fa.length > e9 && fa.shift()
});
let fb = [800, 1800],
    fc = a => {
        document.prerendering ? eW(() => fc(a)) : "complete" !== document.readyState ? addEventListener("load", () => fc(a), !0) : setTimeout(a)
    },
    fd = "load_state",
    fe = "time_to_first_byte";
var ff = class {
        constructor(a, b) {
            this.corePushMeasurement = a, this.webVitalConfig = b
        }
        initialize() {
            this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
            var a;
            ((a, b = {}) => {
                let c = eF(b = Object.assign({}, b), ez),
                    d = new WeakMap;
                c.t = a => {
                    if (a?.sources?.length) {
                        let c = e$(a.sources),
                            e = c?.node;
                        if (e) {
                            let a = b.generateTarget?.(e) ?? eD(e);
                            d.set(c, a)
                        }
                    }
                }, ((a, b = {}) => {
                    let c = eP();
                    eY(eU(() => {
                        let d, e = eQ("CLS", 0),
                            f = eF(b, ez),
                            g = (c, g, h, i, j) => {
                                e = eQ("CLS", 0, c, g, h, i, j), f.o = 0, d = eI(a, e, eZ, b.reportAllChanges)
                            },
                            h = (a = !1) => {
                                f.o > e.value && (e.value = f.o, e.entries = f.i), d(a)
                            },
                            i = a => {
                                h(!0), g("soft-navigation", a.navigationId, a.interactionId, a.name, a.startTime)
                            },
                            j = a => {
                                for (let b of a) "soft-navigation" !== b.entryType ? f.l(b) : i(b);
                                h()
                            },
                            k = ["layout-shift"];
                        eS(b) && k.push("soft-navigation");
                        let l = eR(k, j);
                        l && (d = eI(a, e, eZ, b.reportAllChanges), c.onHidden(() => {
                            j(l.takeRecords()), d(!0)
                        }), eH(() => {
                            g("back-forward-cache", e.navigationId, e.navigationInteractionId, e.navigationURL, eG), eJ(d)
                        }), setTimeout(d))
                    }))
                })(b => {
                    a((a => {
                        let b = {};
                        if (a.entries.length) {
                            let c = a.entries.reduce((a, b) => a.value > b.value ? a : b);
                            if (c?.sources?.length) {
                                let a = e$(c.sources);
                                a && (b = {
                                    largestShiftTarget: d.get(a),
                                    largestShiftTime: c.startTime,
                                    largestShiftValue: c.value,
                                    largestShiftSource: a,
                                    largestShiftEntry: c,
                                    loadState: eB(c.startTime)
                                })
                            }
                        }
                        return Object.assign(a, {
                            attribution: b
                        })
                    })(b))
                }, b)
            })(a => {
                let {
                    loadState: b,
                    largestShiftValue: c,
                    largestShiftTime: d,
                    largestShiftTarget: e
                } = a.attribution, f = this.buildInitialValues(a);
                this.addIfPresent(f, "largest_shift_value", c), this.addIfPresent(f, "largest_shift_time", d);
                let g = this.buildInitialContext(a);
                this.addIfPresent(g, fd, b), this.addIfPresent(g, "largest_shift_target", e), this.pushMeasurement(f, g)
            }, {
                reportAllChanges: null == (a = this.webVitalConfig) ? void 0 : a.reportAllChanges
            })
        }
        measureFCP() {
            var a;
            ((a, b = {}) => {
                let c = eF(b = Object.assign({}, b), eV);
                eS(b) && (c.u = new Map), eY(b => {
                    a((a => {
                        let b = {
                            timeToFirstByte: 0,
                            firstByteToFCP: a.value,
                            loadState: eB(eG)
                        };
                        if ("soft-navigation" !== a.navigationType) {
                            if (a.entries.length) {
                                let c = eA(),
                                    d = a.entries.at(-1);
                                if (c) {
                                    let e = Math.max(0, c.responseStart - (c.activationStart || 0));
                                    b = {
                                        timeToFirstByte: e,
                                        firstByteToFCP: a.value - e,
                                        loadState: eB(a.entries[0].startTime),
                                        navigationEntry: c,
                                        fcpEntry: d
                                    }
                                }
                            }
                        } else {
                            let d = c.u?.get(a.navigationId);
                            d && (b = {
                                timeToFirstByte: 0,
                                firstByteToFCP: a.value,
                                loadState: "complete",
                                navigationEntry: d
                            })
                        }
                        return Object.assign(a, {
                            attribution: b
                        })
                    })(b))
                }, b)
            })(a => {
                let {
                    firstByteToFCP: b,
                    timeToFirstByte: c,
                    loadState: d
                } = a.attribution, e = this.buildInitialValues(a);
                this.addIfPresent(e, "first_byte_to_fcp", b), this.addIfPresent(e, fe, c);
                let f = this.buildInitialContext(a);
                this.addIfPresent(f, fd, d), this.pushMeasurement(e, f)
            }, {
                reportAllChanges: null == (a = this.webVitalConfig) ? void 0 : a.reportAllChanges
            })
        }
        measureINP() {
            var a;
            ((a, b = {}) => {
                let c = eF(b = Object.assign({}, b), e4),
                    d = [],
                    e = [],
                    f = 0,
                    g = new WeakMap,
                    i = new WeakMap,
                    j = !1,
                    k = () => {
                        j || (j = !0, e5(l))
                    },
                    l = () => {
                        let a = new Set(c.v.map(a => g.get(a.entries[0]))),
                            b = e.length - 10;
                        e = e.filter((c, d) => d >= b || a.has(c));
                        let h = new Set;
                        for (let a of e)
                            for (let b of m(a.startTime, a.processingEnd)) h.add(b);
                        let i = d.length - 10;
                        d = d.filter((a, b) => h.has(a) || b >= i && a.startTime > f), j = !1
                    };
                c.m = a => {
                    let c, d = a.startTime + a.duration;
                    f = Math.max(f, a.processingEnd);
                    for (let f = e.length - 1; f >= 0; f--) {
                        let g = e[f];
                        if (8 >= Math.abs(d - g.renderTime)) {
                            (c = g).startTime = Math.min(a.startTime, c.startTime), c.processingStart = Math.min(a.processingStart, c.processingStart), c.processingEnd = Math.max(a.processingEnd, c.processingEnd), b.includeProcessedEventEntries && c.entries.push(a);
                            break
                        }
                    }
                    c || (c = {
                        startTime: a.startTime,
                        processingStart: a.processingStart,
                        processingEnd: a.processingEnd,
                        renderTime: d,
                        entries: b.includeProcessedEventEntries ? [a] : []
                    }, e.push(c)), a.interactionId && g.set(a, c), k()
                }, c.M = a => {
                    if (!i.get(a)) {
                        let c = a.entries.find(a => a.target)?.target;
                        if (c) {
                            let d = b.generateTarget?.(c) ?? eD(c);
                            i.set(a, d)
                        } else {
                            let b = a.entries.find(a => a.targetSelector)?.targetSelector;
                            b && i.set(a, b)
                        }
                    }
                };
                let m = (a, b) => {
                    let c = [];
                    for (let e of d)
                        if (!(e.startTime + e.duration < a)) {
                            if (e.startTime > b) break;
                            c.push(e)
                        } return c
                };
                eR(["long-animation-frame"], a => {
                    d = d.concat(a), k()
                }, b), ((a, b = {}) => {
                    if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
                    let c = eP();
                    eW(() => {
                        "interactionCount" in performance || h || (h = eR(["event"], e2, {
                            durationThreshold: 0
                        }));
                        let d, e = eQ("INP"),
                            f = eF(b, e4),
                            g = (c, g, h, i, j) => {
                                f.D(), d = eI(a, e = eQ("INP", -1, c, g, h, i, j), e6, b.reportAllChanges)
                            },
                            i = () => {
                                let a = f.S(e.navigationType);
                                a && a.k !== e.value && (e.value = a.k, e.entries = a.entries, d())
                            },
                            j = a => {
                                i(), d(!0), g("soft-navigation", a.navigationId, a.interactionId, a.name, a.startTime)
                            },
                            k = (a, b = !1) => {
                                e5(() => {
                                    for (let b of a) "soft-navigation" !== b.entryType ? f.l(b) : j(b);
                                    i(), b && d(!0)
                                })
                            },
                            l = ["event", "first-input"];
                        eS(b) && l.push("soft-navigation");
                        let m = eR(l, k, {
                            ...b,
                            durationThreshold: b.durationThreshold ?? 40
                        });
                        d = eI(a, e, e6, b.reportAllChanges), m && (c.onHidden(() => {
                            k(m.takeRecords(), !0)
                        }), eH(() => {
                            g("back-forward-cache", e.navigationId, e.navigationInteractionId, e.navigationURL, eG)
                        }))
                    })
                })(b => {
                    a((a => {
                        if (0 === a.entries.length) {
                            let b = a.navigationStartTime || 0,
                                c = {
                                    processedEventEntries: [],
                                    longAnimationFrameEntries: [],
                                    inputDelay: 0,
                                    processingDuration: 0,
                                    presentationDelay: a.value,
                                    loadState: eB(b)
                                };
                            return Object.assign(a, {
                                attribution: c
                            })
                        }
                        let b = a.entries[0],
                            d = g.get(b),
                            e = Math.max(d.processingStart, b.startTime),
                            f = Math.max(b.startTime + b.duration, e),
                            h = Math.min(d.processingEnd, f),
                            j = d.entries.sort((a, b) => a.processingStart - b.processingStart),
                            k = m(b.startTime, h),
                            l = c.p.get(b.interactionId),
                            n = {
                                interactionTarget: i.get(l),
                                interactionType: b.name.startsWith("key") ? "keyboard" : "pointer",
                                interactionTime: b.startTime,
                                nextPaintTime: f,
                                processedEventEntries: j,
                                longAnimationFrameEntries: k,
                                inputDelay: e - b.startTime,
                                processingDuration: h - e,
                                presentationDelay: f - h,
                                loadState: eB(b.startTime),
                                longestScript: void 0,
                                totalScriptDuration: void 0,
                                totalStyleAndLayoutDuration: void 0,
                                totalPaintDuration: void 0,
                                totalUnattributedDuration: void 0
                            };
                        return (a => {
                            let b = a.interactionTime,
                                c = a.nextPaintTime;
                            if (!a.longAnimationFrameEntries?.length || !b || !c) return;
                            let d = a.inputDelay,
                                e = a.processingDuration,
                                f, g, h = 0,
                                i = 0,
                                j = 0,
                                k = 0;
                            for (let c of a.longAnimationFrameEntries)
                                for (let a of (i = i + c.startTime + c.duration - c.styleAndLayoutStart, c.scripts)) {
                                    let c = a.startTime + a.duration;
                                    if (c < b) continue;
                                    let j = c - Math.max(b, a.startTime),
                                        l = a.duration ? j / a.duration * a.forcedStyleAndLayoutDuration : 0;
                                    h += j - l, i += l, j > k && (g = a.startTime < b + d ? "input-delay" : a.startTime >= b + d + e ? "presentation-delay" : "processing-duration", f = a, k = j)
                                }
                            let l = a.longAnimationFrameEntries.at(-1),
                                m = l ? l.startTime + l.duration : 0;
                            m >= b + d + e && (j = c - m), f && g && (a.longestScript = {
                                entry: f,
                                subpart: g,
                                intersectingDuration: k
                            }), a.totalScriptDuration = h, a.totalStyleAndLayoutDuration = i, a.totalPaintDuration = j, a.totalUnattributedDuration = c - b - h - i - j
                        })(n), Object.assign(a, {
                            attribution: n
                        })
                    })(b))
                }, b)
            })(a => {
                var b;
                let {
                    interactionTime: c,
                    presentationDelay: d,
                    inputDelay: e,
                    processingDuration: f,
                    nextPaintTime: g,
                    loadState: h,
                    interactionTarget: i,
                    interactionType: j,
                    totalScriptDuration: k,
                    totalStyleAndLayoutDuration: l,
                    totalPaintDuration: m,
                    totalUnattributedDuration: n,
                    longestScript: o
                } = a.attribution, p = this.buildInitialValues(a);
                this.addIfPresent(p, "interaction_time", c), this.addIfPresent(p, "presentation_delay", d), this.addIfPresent(p, "input_delay", e), this.addIfPresent(p, "processing_duration", f), this.addIfPresent(p, "next_paint_time", g), this.addNumberIfDefined(p, "total_script_duration", k), this.addNumberIfDefined(p, "total_style_and_layout_duration", l), this.addNumberIfDefined(p, "total_paint_duration", m), this.addNumberIfDefined(p, "total_unattributed_duration", n), this.addNumberIfDefined(p, "longest_script_intersecting_duration", null == o ? void 0 : o.intersectingDuration);
                let q = this.buildInitialContext(a);
                this.addIfPresent(q, fd, h), this.addIfPresent(q, "interaction_target", i), this.addIfPresent(q, "interaction_type", j), this.addIfPresent(q, "longest_script_subpart", null == o ? void 0 : o.subpart), this.addIfPresent(q, "longest_script_invoker_type", null == o ? void 0 : o.entry.invokerType), (null == (b = this.webVitalConfig) ? void 0 : b.trackAttributionSources) && (this.addIfPresent(q, "longest_script_invoker", null == o ? void 0 : o.entry.invoker), this.addIfPresent(q, "longest_script_source_url", null == o ? void 0 : o.entry.sourceURL), this.addIfPresent(q, "longest_script_source_function_name", null == o ? void 0 : o.entry.sourceFunctionName), this.addIfPresent(q, "longest_script_source_char_position", (null == o ? void 0 : o.entry.sourceCharPosition) !== void 0 ? String(o.entry.sourceCharPosition) : void 0)), this.pushMeasurement(p, q)
            }, {
                reportAllChanges: null == (a = this.webVitalConfig) ? void 0 : a.reportAllChanges
            })
        }
        measureLCP() {
            var a;
            ((a, b = {}) => {
                null != (b = Object.assign({}, b)).resourceBufferSize && (e9 = b.resourceBufferSize);
                let c = eF(b, e7),
                    d = new WeakMap;
                eS(b) && (c.u = new Map), c.m = a => {
                    let c = a.element;
                    if (c) {
                        let e = b.generateTarget?.(c) ?? eD(c);
                        d.set(a, e)
                    } else a.id && d.set(a, `#${a.id}`)
                }, ((a, b = {}) => {
                    let c = !1,
                        d = eS(b);
                    eW(() => {
                        let e, f = eP(),
                            g = eQ("LCP"),
                            h = eF(b, e7),
                            i = (d, h, i, j, k) => {
                                e = eI(a, g = eQ("LCP", -1, d, h, i, j, k), e8, b.reportAllChanges), c = !1, "soft-navigation" === d && (f = eP(!0))
                            },
                            j = a => {
                                h.u && a.navigationId && eT(h.u, a), c || e(!0), i("soft-navigation", a.navigationId, a.interactionId, a.name, a.startTime);
                                let b = a.getLargestInteractionContentfulPaint?.();
                                b && k([b])
                            },
                            k = a => {
                                for (let c of (b.reportAllChanges || d || (a = a.slice(-1)), a)) {
                                    if (!c) continue;
                                    if ("soft-navigation" === c.entryType) {
                                        j(c);
                                        continue
                                    }
                                    let a = 0,
                                        b = [],
                                        d = c.startTime;
                                    if ("largest-contentful-paint" === c.entryType) a = Math.max(c.startTime - eK(), 0), h.l(c), b = [c];
                                    else if ("interaction-contentful-paint" === c.entryType) {
                                        if (!g.navigationId || "interactionId" in c && c.interactionId != g.navigationInteractionId) continue;
                                        a = Math.max((d = c.largestContentfulPaint?.renderTime || 0) - c.startTime, 0), c.largestContentfulPaint && (h.l(c.largestContentfulPaint), b = [c.largestContentfulPaint])
                                    }
                                    d < f.firstHiddenTime && (g.value = a, g.entries = b, e())
                                }
                            },
                            l = ["largest-contentful-paint"];
                        d && l.push("interaction-contentful-paint", "soft-navigation");
                        let m = eR(l, k);
                        if (m) {
                            e = eI(a, g, e8, b.reportAllChanges);
                            let f = ["keydown", "click", "visibilitychange"],
                                h = a => {
                                    if (a.isTrusted && !c) {
                                        let a = g.id;
                                        e5(() => {
                                            if (!c) {
                                                if (!d)
                                                    for (let a of (m.disconnect(), f)) removeEventListener(a, h, {
                                                        capture: !0
                                                    });
                                                a === g.id && (c = !0, e(!0))
                                            }
                                        })
                                    }
                                };
                            for (let a of f) addEventListener(a, h, {
                                capture: !0
                            });
                            eH(d => {
                                i("back-forward-cache", g.navigationId, g.navigationInteractionId, g.navigationURL, eG), e = eI(a, g, e8, b.reportAllChanges), eJ(() => {
                                    g.value = performance.now() - d.timeStamp, c = !0, e(!0)
                                })
                            })
                        }
                    })
                })(b => {
                    a((a => {
                        let b = {
                            timeToFirstByte: 0,
                            resourceLoadDelay: 0,
                            resourceLoadDuration: 0,
                            elementRenderDelay: a.value
                        };
                        if (a.entries.length) {
                            let e, f = a.entries.at(-1),
                                g = a => a.name === f.url && (a.requestStart || a.startTime) <= f.startTime,
                                h = f.url && (fa.findLast(g) || performance.getEntriesByType("resource").findLast(g));
                            b.target = d.get(f), b.lcpEntry = f, f.url && (b.url = f.url), h && (b.lcpResourceEntry = h);
                            let i = 0,
                                j = 0;
                            if ("soft-navigation" !== a.navigationType ? (e = eA(), i = e?.activationStart ?? 0, j = e?.responseStart ?? 0) : (i = a.navigationStartTime || 0, e = c.u?.get(a.navigationId)), e) {
                                let c = Math.max(0, j - i),
                                    d = Math.max(c, h ? (h.requestStart || h.startTime) - i : 0),
                                    f = Math.min(a.value, Math.max(d, h ? h.responseEnd - i : 0));
                                b = {
                                    ...b,
                                    timeToFirstByte: c,
                                    resourceLoadDelay: d - c,
                                    resourceLoadDuration: f - d,
                                    elementRenderDelay: a.value - f,
                                    navigationEntry: e
                                }
                            }
                        }
                        return Object.assign(a, {
                            attribution: b
                        })
                    })(b))
                }, b)
            })(a => {
                var b;
                let {
                    elementRenderDelay: c,
                    resourceLoadDelay: d,
                    resourceLoadDuration: e,
                    timeToFirstByte: f,
                    target: g,
                    url: h,
                    lcpResourceEntry: i
                } = a.attribution, j = this.buildInitialValues(a);
                this.addIfPresent(j, "element_render_delay", c), this.addIfPresent(j, "resource_load_delay", d), this.addIfPresent(j, "resource_load_duration", e), this.addIfPresent(j, fe, f);
                let k = this.buildInitialContext(a);
                this.addIfPresent(k, "element", g), (null == (b = this.webVitalConfig) ? void 0 : b.trackAttributionSources) && (this.addIfPresent(k, "resource_url", h), this.addIfPresent(k, "resource_delivery_type", null == i ? void 0 : i.deliveryType), this.addIfPresent(k, "resource_initiator_type", null == i ? void 0 : i.initiatorType)), this.pushMeasurement(j, k)
            }, {
                reportAllChanges: null == (a = this.webVitalConfig) ? void 0 : a.reportAllChanges
            })
        }
        measureTTFB() {
            var a;
            ((a, b = {}) => {
                ((a, b = {}) => {
                    let c = eS(b),
                        d = eQ("TTFB"),
                        e = eI(a, d, fb, b.reportAllChanges);
                    fc(() => {
                        let f = eA();
                        if (f) {
                            let g = f.responseStart;
                            d.value = Math.max(g - eK(), 0), d.entries = [f], e(!0), eH(() => {
                                (e = eI(a, d = eQ("TTFB", 0, "back-forward-cache", d.navigationId, d.navigationInteractionId, d.navigationURL, eG), fb, b.reportAllChanges))(!0)
                            }), c && eR(["soft-navigation"], c => {
                                c.forEach(c => {
                                    c.navigationId && ((d = eQ("TTFB", 0, "soft-navigation", c.navigationId, c.interactionId, c.name, c.startTime)).entries = [c], (e = eI(a, d, fb, b.reportAllChanges))(!0))
                                })
                            }, b)
                        }
                    })
                })(b => {
                    a((a => {
                        let b = a.entries[0],
                            c = {
                                waitingDuration: 0,
                                cacheDuration: 0,
                                dnsDuration: 0,
                                connectionDuration: 0,
                                requestDuration: 0,
                                navigationEntry: b
                            };
                        if (a.entries.length && b instanceof PerformanceNavigationTiming) {
                            let d = b.activationStart || 0,
                                e = Math.max((b.workerStart || b.fetchStart || 0) - d, 0),
                                f = Math.max(b.domainLookupStart - d, 0),
                                g = Math.max(b.connectStart - d, 0),
                                h = Math.max(b.connectEnd - d, 0);
                            c = {
                                waitingDuration: e,
                                cacheDuration: f - e,
                                dnsDuration: g - f,
                                connectionDuration: h - g,
                                requestDuration: a.value - h,
                                navigationEntry: b
                            }
                        }
                        return Object.assign(a, {
                            attribution: c
                        })
                    })(b))
                }, b)
            })(a => {
                let {
                    dnsDuration: b,
                    connectionDuration: c,
                    requestDuration: d,
                    waitingDuration: e,
                    cacheDuration: f
                } = a.attribution, g = this.buildInitialValues(a);
                this.addIfPresent(g, "dns_duration", b), this.addIfPresent(g, "connection_duration", c), this.addIfPresent(g, "request_duration", d), this.addIfPresent(g, "waiting_duration", e), this.addIfPresent(g, "cache_duration", f);
                let h = this.buildInitialContext(a);
                this.pushMeasurement(g, h)
            }, {
                reportAllChanges: null == (a = this.webVitalConfig) ? void 0 : a.reportAllChanges
            })
        }
        buildInitialValues(a) {
            return {
                [a.name.toLowerCase()]: a.value,
                delta: a.delta
            }
        }
        buildInitialContext(a) {
            var b;
            let c = null != (b = dA("com.grafana.faro.lastNavigationId", dx)) ? b : ex;
            return {
                id: a.id,
                rating: a.rating,
                navigation_type: a.navigationType,
                navigation_entry_id: c
            }
        }
        pushMeasurement(a, b) {
            this.corePushMeasurement({
                type: "web-vitals",
                values: a
            }, {
                context: b
            })
        }
        addIfPresent(a, b, c) {
            c && (a[b] = c)
        }
        addNumberIfDefined(a, b, c) {
            void 0 !== c && (a[b] = c)
        }
    },
    fg = class extends d6 {
        constructor(...a) {
            super(...a), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = d7
        }
        initialize() {
            this.logDebug("Initializing"), new ff(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
    };
let fh = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

function fi(a = []) {
    for (let b of a)
        if ("traceparent" === b.name) {
            if (!fh.test(b.description)) continue;
            let [, a, c] = b.description.split("-");
            if (null != a && null != c) return {
                traceId: a,
                spanId: c
            };
            break
        }
}

function fj(a, b = {
    wallNow: Date.now(),
    monoNow: performance.now()
}) {
    let {
        wallNow: c,
        monoNow: d
    } = b;
    return Math.min(c, c - (d - a))
}

function fk(a) {
    let b, {
        connectEnd: c,
        connectStart: d,
        decodedBodySize: e,
        domainLookupEnd: f,
        domainLookupStart: g,
        duration: h,
        encodedBodySize: i,
        fetchStart: j,
        initiatorType: k,
        name: l,
        nextHopProtocol: m,
        redirectEnd: n,
        redirectStart: o,
        renderBlockingStatus: p,
        requestStart: q,
        responseEnd: r,
        responseStart: s,
        responseStatus: t,
        secureConnectionStart: u,
        transferSize: v,
        workerStart: w
    } = a;
    return {
        name: l,
        httpHost: function(a) {
            try {
                return new URL(a).host || ex
            } catch (a) {
                return ex
            }
        }(l),
        duration: fl(h),
        tcpHandshakeTime: fl(c - d),
        dnsLookupTime: fl(f - g),
        tlsNegotiationTime: fl(c - u),
        responseStatus: fl(t),
        redirectTime: fl(n - o),
        requestTime: fl(s - q),
        responseTime: fl(r - s),
        fetchTime: fl(r - j),
        serviceWorkerTime: fl(w > 0 ? j - w : 0),
        decodedBodySize: fl(e),
        encodedBodySize: fl(i),
        cacheHitStatus: (b = "fullLoad", 0 === v ? e > 0 && (b = "cache") : null != t ? 304 === t && (b = "conditionalFetch") : i > 0 && v < i && (b = "conditionalFetch"), b),
        renderBlockingStatus: fl(p),
        protocol: m,
        initiatorType: k,
        visibilityState: document.visibilityState,
        ttfb: fl(s - q),
        transferSize: fl(v)
    }
}

function fl(a) {
    return null == a ? ex : "number" == typeof a ? Math.round(a > 0 ? a : 0).toString() : a.toString()
}

function fm(a = "") {
    return df.transports.transports.flatMap(a => a.getIgnoreUrls()).some(b => a && null != a.match(b))
}

function fn(a) {
    return dj(a, "string") ? a : a instanceof URL ? a.href : !ds(a) && dj(null == a ? void 0 : a.toString, "function") ? a.toString() : void 0
}
let fo = {
    initiatorType: ["xmlhttprequest", "fetch"]
};

function fp(a, b, c, d, e, f, g) {
    try {
        var h = a[f](g),
            i = h.value
    } catch (a) {
        c(a);
        return
    }
    h.done ? b(i) : Promise.resolve(i).then(d, e)
}

function fq(a) {
    return function() {
        var b = this,
            c = arguments;
        return new Promise(function(d, e) {
            var f = a.apply(b, c);

            function g(a) {
                fp(f, d, e, g, h, "next", a)
            }

            function h(a) {
                fp(f, d, e, g, h, "throw", a)
            }
            g(void 0)
        })
    }
}
let fr = new eb;
var fs = class extends d6 {
    constructor(...a) {
        super(...a), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = d7
    }
    initialize() {
        var a = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let b = !1,
            c = () => {
                var c = fq(function*() {
                    let c, d, e;
                    if (b) return;
                    let f = a.api.pushEvent,
                        {
                            faroNavigationId: g
                        } = yield(d = new Promise(a => {
                            c = a
                        }), new PerformanceObserver(a => {
                            var b;
                            let [d] = a.getEntries();
                            if (null == d || fm(d.name)) return;
                            let e = d.toJSON(),
                                g = fi(null == e ? void 0 : e.serverTiming),
                                h = null != (b = dA("com.grafana.faro.lastNavigationId", dx)) ? b : ex,
                                i = di(di({}, function(a) {
                                    var b;
                                    let {
                                        activationStart: c,
                                        domComplete: d,
                                        domContentLoadedEventEnd: e,
                                        domContentLoadedEventStart: f,
                                        domInteractive: g,
                                        fetchStart: h,
                                        loadEventEnd: i,
                                        loadEventStart: j,
                                        responseStart: k,
                                        type: l
                                    } = a, m = (null == (b = performance.timing) ? void 0 : b.domLoading) != null ? performance.timing.domLoading - performance.timeOrigin : null;
                                    return di(di({}, fk(a)), {}, {
                                        pageLoadTime: fl(d - h),
                                        documentParsingTime: fl(m ? g - m : null),
                                        domProcessingTime: fl(d - g),
                                        domContentLoadHandlerTime: fl(e - f),
                                        onLoadTime: fl(i - j),
                                        ttfb: fl(Math.max(k - (null != c ? c : 0), 0)),
                                        type: l
                                    })
                                }(e)), {}, {
                                    faroNavigationId: dP(),
                                    faroPreviousNavigationId: h
                                });
                            dB("com.grafana.faro.lastNavigationId", i.faroNavigationId, dx), f("faro.performance.navigation", i, void 0, {
                                spanContext: g,
                                timestampOverwriteMs: fj(e.startTime)
                            }), c(i)
                        }).observe({
                            type: "navigation",
                            buffered: !0
                        }), d);
                    b || null == g || (e = a.config.trackResources, new PerformanceObserver(a => {
                        let b = a.getEntries(),
                            c = {
                                wallNow: Date.now(),
                                monoNow: performance.now()
                            };
                        for (let a of b) {
                            if (fm(a.name)) continue;
                            null == fr || fr.notify({
                                type: "resource"
                            });
                            let b = a.toJSON(),
                                d = fi(null == b ? void 0 : b.serverTiming);
                            (null == e && function(a, b = {}) {
                                for (let [c, d] of Object.entries(b)) {
                                    let b = a[c];
                                    if (null == b) return !1;
                                    if (dp(d)) return d.includes(b);
                                    return b === d
                                }
                                return !0
                            }(b, fo) || e) && f("faro.performance.resource", di(di({}, fk(b)), {}, {
                                faroNavigationId: g,
                                faroResourceId: dP()
                            }), void 0, {
                                spanContext: d,
                                timestampOverwriteMs: fj(b.startTime, c)
                            })
                        }
                    }).observe({
                        type: "resource",
                        buffered: !0
                    }))
                });
                if ("complete" === document.readyState) c();
                else {
                    let a = () => {
                        "complete" === document.readyState && (c(), document.removeEventListener("readystatechange", a))
                    };
                    document.addEventListener("readystatechange", a)
                }
            };
        this.cancelInitialization = () => {
            b = !0, document.removeEventListener("prerenderingchange", c)
        }, document.prerendering ? document.addEventListener("prerenderingchange", c, {
            once: !0
        }) : c()
    }
    destroy() {
        var a;
        null == (a = this.cancelInitialization) || a.call(this), this.cancelInitialization = void 0
    }
};
let ft = "data-faro-user-action-name";

function fu(a) {
    return `data-${(a.startsWith("data-")?a.slice(5):a).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
}

function fv(a, b = 100, c = d_) {
    if (void 0 === a) return b;
    let d = 0 / 0;
    try {
        d = "string" == typeof a && "" === a.trim() ? 0 / 0 : Number(a)
    } catch (a) {}
    return !Number.isFinite(d) || d <= 0 ? (c(`initialActivityTimeout must be a finite number greater than zero; using ${b} ms`), b) : d > 1e3 ? (c("initialActivityTimeout cannot exceed 1000 ms; clamping to the maximum"), 1e3) : d
}

function fw(a, b, c) {
    return void 0 !== a && window.clearTimeout(a), window.setTimeout(() => {
        b()
    }, c)
}

function fx(a) {
    return a.type === ea
}

function fy() {
    return i || (i = new eb), j || (j = new MutationObserver((a, b) => {
        i.notify({
            type: "dom-mutation"
        })
    })).observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
    }), i
}
ft.replace(/-name$/, "-timeout");
let fz = "fetch",
    fA = !1;

function fB() {
    if (k) return k;

    function a(a) {
        k.notify({
            type: d9,
            request: a
        })
    }

    function b(a) {
        k.notify({
            type: ea,
            request: a
        })
    }
    return k = new eb, fA || (function({
        onRequestEnd: a,
        onRequestStart: b
    }) {
        m || (m = window.fetch), window.fetch = function() {
            var c, d;
            let e = null != (c = fn(arguments[0])) ? c : "",
                f = fm(e),
                g = (null != (d = arguments[1]) ? d : {}).method,
                h = dP();
            return f || b({
                url: e,
                method: g,
                requestId: h,
                apiType: fz
            }), m.apply(this, arguments).then(b => (f || a({
                url: e,
                method: g,
                requestId: h,
                apiType: fz
            }), b)).catch(b => {
                throw f || a({
                    url: e,
                    method: g,
                    requestId: h,
                    apiType: fz
                }), b
            })
        }
    }({
        onRequestStart: a,
        onRequestEnd: b
    }), function({
        onRequestStart: a,
        onRequestEnd: b
    }) {
        l || (l = XMLHttpRequest.prototype.open), XMLHttpRequest.prototype.open = function() {
            let c = arguments[1],
                d = fm(c),
                e = arguments[0],
                f = dP();
            this.addEventListener("loadstart", function() {
                d || a({
                    url: c,
                    method: e,
                    requestId: f,
                    apiType: "xhr"
                })
            }), this.addEventListener("load", function() {
                d || b({
                    url: c,
                    method: e,
                    requestId: f,
                    apiType: "xhr"
                })
            }), this.addEventListener("error", function() {
                d || b({
                    url: c,
                    method: e,
                    requestId: f,
                    apiType: "xhr"
                })
            }), this.addEventListener("abort", function() {
                d || b({
                    url: c,
                    method: e,
                    requestId: f,
                    apiType: "xhr"
                })
            }), l.apply(this, arguments)
        }
    }({
        onRequestStart: a,
        onRequestEnd: b
    }), fA = !0), k
}
let fC = !1,
    fD = ((O = {})[O.Started = 0] = "Started", O[O.Halted = 1] = "Halted", O[O.Cancelled = 2] = "Cancelled", O[O.Ended = 3] = "Ended", O);
var fE = class {
    constructor(a, b, c = 100) {
        this.userAction = a, this.logDebug = b, this.initialActivityTimeout = c, this.http = fB(), this.dom = fy(), this.perf = (n || (n = new eb), fC || (fr.subscribe(a => {
            "resource" === a.type && n.notify({
                type: "resource-entry"
            })
        }), fC = !0), n), this.isValid = !1, this.runningRequests = new Map
    }
    attach() {
        this.allMonitorsSub = new eb().merge(this.http, this.dom, this.perf).takeWhile(() => [fD.Started, fD.Halted].includes(this.userAction.getState())).filter(a => this.userAction.getState() !== fD.Halted || !!(fx(a) && this.runningRequests.has(a.request.requestId))).subscribe(a => {
            a.type === d9 && this.runningRequests.set(a.request.requestId, a.request), fx(a) && this.runningRequests.delete(a.request.requestId), fx(a) ? this.userAction.getState() === fD.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        }), this.stateSub = this.userAction.filter(a => [fD.Ended, fD.Cancelled].includes(a)).first().subscribe(() => this.cleanup()), this.startupTid = fw(this.startupTid, () => {
            this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }, this.initialActivityTimeout)
    }
    scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout(() => {
            this.userAction.getState() === fD.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }, 100)
    }
    haltAction() {
        this.userAction.getState() === fD.Started && (this.userAction.halt(), this.startHaltTimeout())
    }
    startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = fw(this.haltTid, () => {
            this.userAction.getState() === fD.Halted && this.endAction()
        }, 1e4)
    }
    endAction() {
        this.userAction.end(), this.cleanup()
    }
    cancelAction() {
        this.userAction.cancel(), this.cleanup()
    }
    cleanup() {
        var a, b;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null == (a = this.allMonitorsSub) || a.unsubscribe(), null == (b = this.stateSub) || b.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
    }
    clearTimer(a) {
        void 0 !== a && window.clearTimeout(a)
    }
};
let fF = "normal";
var fG = class {
        constructor() {
            this.buffer = []
        }
        addItem(a) {
            this.buffer.push(a)
        }
        flushBuffer(a) {
            if (dj(a, "function"))
                for (let b of this.buffer) a(b);
            this.buffer.length = 0
        }
        size() {
            return this.buffer.length
        }
    },
    fH = class extends eb {
        constructor({
            name: a,
            parentId: b,
            trigger: c,
            transports: d,
            attributes: e,
            trackUserActionsExcludeItem: f,
            importance: g = fF,
            pushEvent: h
        }) {
            super(), this.name = a, this.attributes = e, this.id = dP(), this.trigger = c, this.parentId = null != b ? b : this.id, this.trackUserActionsExcludeItem = f, this.importance = g, this._pushEvent = h, this._itemBuffer = new fG, this._transports = d, this._state = 0, this._start()
        }
        addItem(a) {
            return 0 === this._state && (this._itemBuffer.addItem(a), !0)
        }
        _start() {
            this._state = 0, 0 === this._state && (this.startTime = dK(), this._startTimeMono = dL())
        }
        halt() {
            0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
            0 === this._state && this._itemBuffer.flushBuffer(a => {
                this._transports.execute(a)
            }), this._state = 2, this.notify(this._state)
        }
        end() {
            if (2 === this._state) return;
            let a = dK(),
                b = dL() - this._startTimeMono;
            this._state = 3, this._itemBuffer.flushBuffer(a => {
                var b, c;
                if (b = a, (null == (c = this.trackUserActionsExcludeItem) ? void 0 : c(b)) || "measurement" === b.type && "web-vitals" === b.payload.type) return void this._transports.execute(a);
                let d = d3(d3({}, a), {}, {
                    payload: d3(d3({}, a.payload), {}, {
                        action: {
                            parentId: this.id,
                            name: this.name
                        }
                    })
                });
                this._transports.execute(d)
            }), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", d3({
                userActionName: this.name,
                userActionStartTime: this.startTime.toString(),
                userActionEndTime: a.toString(),
                userActionDuration: b.toString(),
                userActionTrigger: this.trigger,
                userActionImportance: this.importance
            }, dX(this.attributes)), void 0, {
                timestampOverwriteMs: this.startTime,
                customPayloadTransformer: a => (a.action = {
                    id: this.id,
                    name: this.name
                }, a)
            })
        }
        getState() {
            return this._state
        }
    };
let fI = new eb;

function fJ(a, b) {
    return !!a && (null == a ? void 0 : a.getState()) === 0 && (a.addItem(b), !0)
}
var fK = class extends d6 {
        constructor(...a) {
            super(...a), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = d7
        }
        initialize() {
            let {
                processUserEvent: a,
                processUserActionStarted: b
            } = function(a, b = d_) {
                var c;
                let {
                    api: d,
                    config: e,
                    internalLogger: f
                } = a, g = fv(null == (c = e.userActionsInstrumentation) ? void 0 : c.initialActivityTimeout, 100, b);
                return {
                    processUserEvent: function(a) {
                        var b, c, f, g;
                        let h, i, j = null != (b = null == (c = e.userActionsInstrumentation) ? void 0 : c.dataAttributeName) ? b : ft,
                            k = a.target;
                        if (!(k instanceof Element)) return;
                        let l = function(a, b) {
                                let c = a;
                                for (; c;) {
                                    if (c.hasAttribute(b)) return c;
                                    c = c.parentElement
                                }
                                return null
                            }(k, fu(j)),
                            m = function(a, b) {
                                if (!a) return;
                                let c = fu(b).slice(5).replace(/-(.)/g, (a, b) => b.toUpperCase()),
                                    d = a.dataset;
                                for (let a in d)
                                    if (a === c) return d[a]
                            }(l, j);
                        if (!l || !m) return;
                        let n = (f = l, g = j, null === (i = f.getAttribute((h = fu(g)).endsWith("-name") ? `${h.slice(0,-5)}-timeout` : `${h}-timeout`)) ? void 0 : Number(i));
                        d.startUserAction(m, {}, {
                            triggerName: a.type,
                            initialActivityTimeout: n
                        })
                    },
                    processUserActionStarted: function(a, c) {
                        let d = fv(c, g, b);
                        new fE(a, f.debug, d).attach()
                    }
                }
            }(df, a => this.logWarn(a));
            this._processUserEvent = a, this._processKeydown = b => {
                [" ", "Enter"].includes(b.key) && a(b)
            }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = fI.subscribe(({
                type: a,
                userAction: c,
                initialActivityTimeout: d
            }) => {
                "user_action_start" === a && b(c, d)
            })
        }
        destroy() {
            var a;
            this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null == (a = this._userActionSub) || a.unsubscribe()
        }
    },
    fL = class extends d6 {
        constructor() {
            super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = d7, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
            document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
            document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(a) {
            let b = {
                blockedURI: a.blockedURI,
                columnNumber: a.columnNumber,
                disposition: a.disposition,
                documentURI: a.documentURI,
                effectiveDirective: a.effectiveDirective,
                lineNumber: a.lineNumber,
                originalPolicy: a.originalPolicy,
                referrer: a.referrer,
                sample: a.sample,
                sourceFile: a.sourceFile,
                statusCode: a.statusCode,
                violatedDirective: a.violatedDirective
            };
            this.api.pushEvent("securitypolicyviolation", dX(b))
        }
    },
    fM = class extends eb {
        constructor(a, b) {
            var c, d, e, f;
            super(), this._tracking = !1, this.eventsObservable = a, this._options = {
                inactivityMs: null != (c = null == b ? void 0 : b.inactivityMs) ? c : 100,
                drainTimeoutMs: null != (d = null == b ? void 0 : b.drainTimeoutMs) ? d : 1e4,
                isOperationStart: null != (e = null == b ? void 0 : b.isOperationStart) ? e : () => void 0,
                isOperationEnd: null != (f = null == b ? void 0 : b.isOperationEnd) ? f : () => void 0
            }, this._initialize()
        }
        _initialize() {
            this.eventsObservable.filter(() => this._tracking).subscribe(a => {
                var b, c, d;
                this._lastEventTime = dL(), null == (b = this._currentEvents) || b.push(a);
                let e = this._options.isOperationStart(a);
                e && (null == (c = this._activeOperations) || c.set(e, !0));
                let f = this._options.isOperationEnd(a);
                f && (null == (d = this._activeOperations) || d.delete(f)), this._scheduleInactivityCheck()
            })
        }
        startTracking() {
            this._tracking || (this._tracking = !0, this._startTime = dL(), this._lastEventTime = this._startTime, this.notify({
                message: "tracking-started"
            }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
        }
        stopTracking() {
            let a;
            this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), a = this.hasActiveOperations() ? dL() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
                message: "tracking-ended",
                events: this._currentEvents,
                duration: a
            })
        }
        _scheduleInactivityCheck() {
            this._inactivityTid = fN(this._inactivityTid, () => {
                this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
            }, this._options.inactivityMs)
        }
        _startDrainTimeout() {
            this._drainTid = fN(this._drainTid, () => {
                this.stopTracking()
            }, this._options.drainTimeoutMs)
        }
        hasActiveOperations() {
            return !!this._activeOperations && this._activeOperations.size > 0
        }
        _clearTimer(a) {
            a && clearTimeout(a)
        }
    };

function fN(a, b, c) {
    return a && clearTimeout(a), a = setTimeout(() => {
        b()
    }, c)
}
let fO = new Set,
    fP = new Map,
    fQ = !1;
var fR = class extends d6 {
    constructor(...a) {
        super(...a), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = d7
    }
    initialize() {
        var a;
        let b = fB(),
            c = fy(),
            d = function() {
                function a(a, b) {
                    let c = null != b ? b : location.href;
                    c !== q && (p.notify({
                        type: "url-change",
                        from: q,
                        to: c,
                        trigger: a
                    }), q = c)
                }
                if (p || (p = new eb, q = location.href), !fQ)
                    if ("navigation" in window && "NavigateEvent" in window) {
                        v = b => {
                            try {
                                let c = null == b ? void 0 : b.destination;
                                (null == c ? void 0 : c.sameDocument) && "string" == typeof c.url && a("navigate", c.url)
                            } catch (a) {}
                        }, window.navigation.addEventListener("navigate", v);
                        let b = window.NavigateEvent;
                        b && b.prototype && "function" == typeof b.prototype.intercept && (w || (w = b.prototype.intercept), b.prototype.intercept = function(b) {
                            try {
                                let b = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                                    c = null === this || void 0 === this ? void 0 : this.destination;
                                b && c && !1 === c.sameDocument && "string" == typeof c.url && a("navigate-intercept", c.url)
                            } catch (a) {}
                            return w.call(this, b)
                        }), fQ = !0
                    } else r || (r = window.history.pushState), window.history.pushState = function(...b) {
                        let c = r.apply(window.history, b);
                        return a("pushState"), c
                    }, s || (s = window.history.replaceState), window.history.replaceState = function(...b) {
                        let c = s.apply(window.history, b);
                        return a("replaceState"), c
                    }, t = () => a("popstate"), u = () => a("hashchange"), window.addEventListener("popstate", t), window.addEventListener("hashchange", u), fQ = !0;
                return p
            }(),
            e = (a = ["pointerdown", "keydown"], o || (o = new eb), a.forEach(a => {
                if (!fO.has(a)) {
                    let b = () => {
                        o.notify({
                            type: "interaction",
                            name: a
                        })
                    };
                    window.addEventListener(a, b), fO.add(a), fP.set(a, b)
                }
            }), o),
            f = new fM(new eb().merge(b, c, d), {
                inactivityMs: 100,
                drainTimeoutMs: 1e4,
                isOperationStart: a => a.type === d9 ? a.request.requestId : void 0,
                isOperationEnd: a => a.type === ea ? a.request.requestId : void 0
            });
        f.filter(a => "tracking-ended" === a.message).subscribe(a => {
            var b, c, d;
            if ((null == (b = a.events) ? void 0 : b.some(a => "url-change" === a.type)) && (null == (c = a.events) ? void 0 : c.some(a => "dom-mutation" === a.type))) {
                let b = null == (d = a.events) ? void 0 : d.find(a => "url-change" === a.type);
                df.api.pushEvent("faro.navigation", {
                    fromUrl: null == b ? void 0 : b.from,
                    toUrl: null == b ? void 0 : b.to,
                    sameDocument: String(!0),
                    duration: a.duration
                })
            }
        }), e.subscribe(() => {
            f.startTracking()
        })
    }
};

function fS(a = {}) {
    let b = [new fK, new ew, new fg, new d8, new ey, new fR];
    return !1 !== a.enablePerformanceInstrumentation && b.unshift(new fs), !1 !== a.enableContentSecurityPolicyInstrumentation && b.push(new fL), !1 !== a.captureConsole && b.push(new eu), b
}

function fT(a) {
    return {
        frames: ep(a)
    }
}
var fU = a.i(798539);

function fV() {
    let a = "u" > typeof navigator ? navigator.userAgent : "";
    return x === a && y || (y = new fU.UAParser(a).getResult(), x = a), y
}
let fW = () => {
        let {
            browser: a,
            os: b,
            ua: c
        } = fV(), {
            name: d,
            version: e
        } = a, {
            name: f,
            version: g
        } = b, h = navigator.language, i = c.includes("Mobi"), j = function() {
            if (d && e && "userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
            browser: {
                name: null != d ? d : ex,
                version: null != e ? e : ex,
                os: `${null!=f?f:ex} ${null!=g?g:ex}`,
                userAgent: null != c ? c : ex,
                language: null != h ? h : ex,
                mobile: i,
                brands: null != j ? j : ex,
                viewportWidth: `${window.innerWidth}`,
                viewportHeight: `${window.innerHeight}`
            }
        }
    },
    fX = () => {
        let {
            name: a,
            version: b
        } = fV().os;
        if (!a && !b) return {};
        let c = {};
        return a && (c.name = a), b && (c.version = b), {
            os: c
        }
    },
    fY = () => ({
        sdk: {
            name: "faro-web",
            version: d7
        }
    }),
    fZ = () => {
        let a = window.k6;
        return {
            k6: di({
                isK6Browser: !0
            }, (null == a ? void 0 : a.testRunId) && {
                testRunId: null == a ? void 0 : a.testRunId
            })
        }
    };

function f$(a, b) {
    if (null == a) return {};
    var c, d, e = function(a, b) {
        if (null == a) return {};
        var c = {};
        for (var d in a)
            if (({}).hasOwnProperty.call(a, d)) {
                if (b.includes(d)) continue;
                c[d] = a[d]
            } return c
    }(a, b);
    if (Object.getOwnPropertySymbols) {
        var f = Object.getOwnPropertySymbols(a);
        for (d = 0; d < f.length; d++) c = f[d], b.includes(c) || ({}).propertyIsEnumerable.call(a, c) && (e[c] = a[c])
    }
    return e
}
let f_ = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
    f0 = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
    f1 = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
    f2 = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    f3 = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    f4 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function f5({
    weekday: a,
    day: b,
    month: c,
    year: d,
    hour: e,
    minute: f,
    second: g
}) {
    if (d < 1900 || b < 1 || e > 23 || f > 59 || g > 60) return;
    let h = 60 === g,
        i = new Date(0);
    if (i.setUTCFullYear(d, c, b), i.setUTCHours(e, f, h ? 59 : g, 0), i.getUTCDay() === a && i.getUTCDate() === b && i.getUTCMonth() === c && i.getUTCFullYear() === d && i.getUTCHours() === e && i.getUTCMinutes() === f && i.getUTCSeconds() === (h ? 59 : g)) return i.getTime() + 1e3 * !!h
}
var f6 = class {
        constructor(a) {
            this.options = a, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
        }
        reserve() {
            var a, b = this;
            if (this.admitted >= this.options.bufferSize) return;
            this.admitted++;
            let c = this.sequence++,
                d = !1,
                e = () => {
                    !d && (d = !0, this.admitted--)
                };
            return {
                deliver: (a = fq(function*(a) {
                    let d, e = b.options.getNow(),
                        f = 0;
                    for (;;) {
                        var g, h, i;
                        let j = b.options.retry.maxAttempts - f,
                            k = yield b.runAttempt(() => a(j, b.unloading), f > 0);
                        if (f += k.attemptsMade, "success" === k.kind) return {
                            kind: "success",
                            attempts: f,
                            elapsedTimeMs: b.options.getNow() - e
                        };
                        if (d = k.failure, "terminal" === k.kind || b.unloading) return {
                            kind: "terminal",
                            attempts: f,
                            elapsedTimeMs: b.options.getNow() - e,
                            failure: d
                        };
                        if (f >= b.options.retry.maxAttempts) return {
                            kind: "terminal",
                            attempts: f,
                            elapsedTimeMs: b.options.getNow() - e,
                            failure: d,
                            reason: "retries-exhausted"
                        };
                        if (null != k.retryAfterMs && k.retryAfterMs > b.options.retry.maxBackoffMs) return {
                            kind: "terminal",
                            attempts: f,
                            elapsedTimeMs: b.options.getNow() - e,
                            failure: d,
                            reason: "retry-after-too-long"
                        };
                        let l = Math.min(null != (g = k.retryAfterMs) ? g : b.options.retry.initialBackoffMs * Math.pow(b.options.retry.backoffMultiplier, f - 1), b.options.retry.maxBackoffMs);
                        if (null == (h = (i = b.options).onRetry) || h.call(i, l, f + 1), yield b.waitForTurn(c, l)) {
                            let c = b.options.retry.maxAttempts - f,
                                d = yield b.runAttempt(() => a(c, !0));
                            return f += d.attemptsMade, {
                                kind: "success" === d.kind ? "success" : "terminal",
                                attempts: f,
                                elapsedTimeMs: b.options.getNow() - e,
                                failure: "success" === d.kind ? void 0 : d.failure
                            }
                        }
                    }
                }), function(b) {
                    return a.apply(this, arguments)
                }),
                release: e
            }
        }
        flush() {
            this.unloading = !0, this.nextSendAt = 0;
            let a = this.waiting.splice(0);
            for (let b of (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), a)) b.resolve(!0);
            this.runNextAttempt()
        }
        resume() {
            this.unloading = !1
        }
        runAttempt(a, b = !1) {
            return new Promise((c, d) => {
                let e = () => {
                    this.inProgress++;
                    let b = () => {
                        this.inProgress--, this.runNextAttempt()
                    };
                    a().then(a => {
                        b(), c(a)
                    }, a => {
                        b(), d(a)
                    })
                };
                this.attemptQueue.push({
                    run: e,
                    isRedelivery: b
                }), this.runNextAttempt()
            })
        }
        runNextAttempt() {
            for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
                let a = this.options.getNow(),
                    b = this.attemptQueue.findIndex(({
                        isRedelivery: b
                    }) => this.unloading || !b || a >= this.nextSendAt);
                if (b < 0) {
                    this.redeliveryTimer = setTimeout(() => {
                        this.redeliveryTimer = void 0, this.runNextAttempt()
                    }, Math.max(0, this.nextSendAt - a));
                    return
                }
                let [c] = this.attemptQueue.splice(b, 1);
                c.isRedelivery && !this.unloading && (this.nextSendAt = a + 1), c.run()
            }
        }
        waitForTurn(a, b) {
            let c = Math.min(b * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
            return new Promise(b => {
                this.waiting.push({
                    sequence: a,
                    readyAt: this.options.getNow() + c,
                    resolve: b
                }), this.waiting.sort((a, b) => a.readyAt === b.readyAt ? a.sequence - b.sequence : a.readyAt - b.readyAt), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
            })
        }
        scheduleNext() {
            if (null != this.waitingTimer || 0 === this.waiting.length) return;
            let a = this.waiting[0],
                b = a.readyAt;
            this.waitingTimer = setTimeout(() => {
                this.waitingTimer = void 0;
                let b = this.waiting.indexOf(a);
                b >= 0 && this.waiting.splice(b, 1), a.resolve(!1), this.scheduleNext()
            }, Math.max(0, b - this.options.getNow()))
        }
    },
    f7 = class extends d5 {
        isBatched() {
            return !1
        }
        getIgnoreUrls() {
            return []
        }
    };

function f8(a) {
    let {
        size: b,
        concurrency: c
    } = a, d = [], e = 0, f = () => {
        if (e < c && d.length) {
            let {
                producer: a,
                resolve: b,
                reject: c
            } = d.shift();
            e++, a().then(a => {
                e--, f(), b(a)
            }, a => {
                e--, f(), c(a)
            })
        }
    };
    return {
        add: a => {
            if (d.length + e >= b) throw Error("Task buffer full");
            return new Promise((b, c) => {
                d.push({
                    producer: a,
                    resolve: b,
                    reject: c
                }), f()
            })
        }
    }
}
let f9 = ((P = {}).EXCEPTION = "exception", P.LOG = "log", P.MEASUREMENT = "measurement", P.TRACE = "trace", P.EVENT = "event", P),
    ga = {
        exception: "exceptions",
        log: "logs",
        measurement: "measurements",
        trace: "traces",
        event: "events"
    },
    gb = ["headers"],
    gc = ["keepalive", "signal"],
    gd = new Set([408, 425, 429, 500, 502, 503, 504]),
    ge = new Set([429, 503]),
    gf = 0,
    gg = 0;
var gh = class extends Error {},
    gi = class extends f7 {
        constructor(a) {
            var b, c, d, e, f, g, h, i, j, k, l, m, n, o, p, q, r;
            super(), this.options = a, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = d7, this.pendingCustomSends = 0, this.getNow = null != (b = a.getNow) ? b : Date.now, this.requestTimeoutMs = null != (c = a.requestTimeoutMs) ? c : 1e4, this.compressionEnabled = null != (d = a.requestCompression) && d && "u" > typeof CompressionStream, a.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "u" < typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new f6({
                bufferSize: null != (e = a.bufferSize) ? e : 30,
                concurrency: null != (f = a.concurrency) ? f : 5,
                retry: {
                    maxAttempts: null != (g = null == (h = a.retry) ? void 0 : h.maxAttempts) ? g : 3,
                    initialBackoffMs: null != (i = null != (j = null == (k = a.retry) ? void 0 : k.initialBackoffMs) ? j : a.defaultRateLimitBackoffMs) ? i : 1e3,
                    maxBackoffMs: null != (l = null == (m = a.retry) ? void 0 : m.maxBackoffMs) ? l : 3e4,
                    backoffMultiplier: null != (n = null == (o = a.retry) ? void 0 : o.backoffMultiplier) ? n : 2
                },
                getNow: this.getNow,
                getRandom: null != (p = a.getRandom) ? p : Math.random,
                onRetry: (a, b) => {
                    this.logDebug(`Retrying failed request after ${a}ms. Attempt ${b}.`)
                }
            }), this.customPromiseBuffer = f8({
                size: null != (q = a.bufferSize) ? q : 30,
                concurrency: null != (r = a.concurrency) ? r : 5
            }), this.defaultPromiseBuffer = {
                add: a => {
                    if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(a);
                    let b = this.deliveryQueue.reserve();
                    if (!b) throw Error("Task buffer full");
                    return this.runBufferedTask(b, a)
                }
            }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "u" > typeof window && (window.addEventListener("pagehide", () => this.deliveryQueue.flush()), window.addEventListener("pageshow", a => {
                a.persisted && this.deliveryQueue.resume()
            }))
        }
        send(a) {
            var b = this;
            return fq(function*() {
                let c = b.promiseBuffer;
                if (c === b.defaultPromiseBuffer && c.add === b.defaultBufferAdd) return void(yield b.deliver(a));
                b.pendingCustomSends++;
                try {
                    yield c.add(() => b.deliver(a))
                } catch (a) {
                    b.logError("Permanent delivery failure", {
                        error: a,
                        attempts: 0,
                        elapsedTimeMs: 0
                    })
                } finally {
                    b.pendingCustomSends--
                }
            })()
        }
        runBufferedTask(a, b) {
            return fq(function*() {
                let c;
                try {
                    return yield a.deliver(fq(function*() {
                        return c = yield b(), {
                            kind: "success",
                            attemptsMade: 1
                        }
                    })), c
                } finally {
                    a.release()
                }
            })()
        }
        deliver(a) {
            var b = this;
            return fq(function*() {
                let c = b.deliveryQueue.reserve();
                if (!c) return void b.logError("Permanent delivery failure", {
                    error: "Reliable delivery queue is full",
                    attempts: 0,
                    elapsedTimeMs: 0
                });
                try {
                    let d = yield b.prepareRequest(a), e = yield c.deliver((a, c) => b.performAttempt(d, a, c));
                    "terminal" === e.kind && b.logError("retries-exhausted" === e.reason ? "Delivery retries exhausted" : "Permanent delivery failure", di(di({}, e.failure), {}, {
                        reason: e.reason,
                        attempts: e.attempts,
                        elapsedTimeMs: e.elapsedTimeMs
                    }))
                } catch (a) {
                    b.logError("Permanent delivery failure", {
                        error: a,
                        attempts: 0,
                        elapsedTimeMs: 0
                    })
                } finally {
                    c.release()
                }
            })()
        }
        getIgnoreUrls() {
            var a;
            return [this.options.url].concat(null != (a = this.config.ignoreUrls) ? a : [])
        }
        isBatched() {
            return !0
        }
        prepareRequest(a) {
            var b = this;
            return fq(function*() {
                var c, d;
                let e, f = (e = {
                        meta: {}
                    }, void 0 !== a[0] && (e.meta = a[0].meta), a.forEach(a => {
                        switch (a.type) {
                            case "log":
                            case "event":
                            case "exception":
                            case "measurement": {
                                let b = ga[a.type],
                                    c = e[b];
                                e = d3(d3({}, e), {}, {
                                    [b]: void 0 === c ? [a.payload] : [...c, a.payload]
                                });
                                break
                            }
                            case "trace":
                                e = d3(d3({}, e), {}, {
                                    traces: function(a, b) {
                                        var c, d;
                                        if (void 0 === b) return a;
                                        if (void 0 === a) return {
                                            resourceSpans: b
                                        };
                                        let e = null == (c = a.resourceSpans) ? void 0 : c[0];
                                        if (void 0 === e) return a;
                                        let f = (null == e ? void 0 : e.scopeSpans) || [],
                                            g = (null == b || null == (d = b[0]) ? void 0 : d.scopeSpans) || [];
                                        return d3(d3({}, a), {}, {
                                            resourceSpans: [d3(d3({}, e), {}, {
                                                scopeSpans: [...f, ...g]
                                            })]
                                        })
                                    }(e.traces, a.payload.resourceSpans)
                                })
                        }
                    }), e),
                    g = null == (c = f.meta.session) ? void 0 : c.id,
                    h = JSON.stringify(f),
                    i = null != (d = b.options.requestOptions) ? d : {},
                    {
                        headers: j = {}
                    } = i,
                    k = f$(i, gb),
                    {
                        keepalive: l,
                        signal: m
                    } = k,
                    n = f$(k, gc),
                    o = {};
                for (let [a, b] of Object.entries(j)) o[a] = "function" == typeof b ? yield b(): b;
                let p = h,
                    q = "u" < typeof TextEncoder ? h.length : new TextEncoder().encode(h).byteLength,
                    r = {};
                return b.compressionEnabled && (q = (p = yield b.compress(h)).size, r["Content-Encoding"] = "gzip"), {
                    bodySize: q,
                    sessionId: g,
                    requestInit: di({
                        method: "POST",
                        headers: di(di(di(di(di({
                            "Content-Type": "application/json"
                        }, r), o), b.options.apiKey ? {
                            "x-api-key": b.options.apiKey
                        } : {}), g ? {
                            "x-faro-session-id": g
                        } : {}), {}, {
                            "Idempotency-Key": dP(20)
                        }),
                        body: p
                    }, n)
                }
            })()
        }
        performAttempt(a, b, c) {
            var d = this;
            return fq(function*() {
                var e, f;
                let g = null == (e = d.options.requestOptions) ? void 0 : e.signal;
                if (null == g ? void 0 : g.aborted) return {
                    kind: "terminal",
                    failure: {
                        error: g.reason
                    },
                    attemptsMade: 0
                };
                let h = 0;
                try {
                    let e = yield d.fetchWithKeepaliveFallback(a.requestInit, a.bodySize, !!c || (null == (f = d.options.requestOptions) ? void 0 : f.keepalive), b, () => h++);
                    if (d.handleResponse(e, a.sessionId), e.status >= 200 && e.status < 300) return {
                        kind: "success",
                        attemptsMade: h
                    };
                    let g = {
                        status: e.status
                    };
                    if (!gd.has(e.status) || c) return {
                        kind: "terminal",
                        failure: g,
                        attemptsMade: h
                    };
                    return {
                        kind: "retry",
                        failure: g,
                        attemptsMade: h,
                        retryAfterMs: ge.has(e.status) ? d.getRetryAfterDelayMs(e) : void 0
                    }
                } catch (b) {
                    let a = {
                        error: b
                    };
                    if ((null == g ? void 0 : g.aborted) || !d.isFetchNetworkError(b) || c) return {
                        kind: "terminal",
                        failure: a,
                        attemptsMade: h
                    };
                    return {
                        kind: "retry",
                        failure: a,
                        attemptsMade: h
                    }
                }
            })()
        }
        fetchWithKeepaliveFallback(a, b, c, d, e) {
            var f = this;
            return fq(function*() {
                let g = f.getNow(),
                    h = f.reserveKeepalive(b, c);
                try {
                    return yield f.fetchWithTimeout(di(di({}, a), {}, {
                        keepalive: h.keepalive
                    }), f.requestTimeoutMs, e)
                } catch (b) {
                    var i;
                    if (h.keepalive && d > 1 && f.isFetchNetworkError(b) && !(b instanceof gh) && !(null == (i = f.options.requestOptions) || null == (i = i.signal) ? void 0 : i.aborted)) {
                        f.logDebug("Retrying failed keepalive request with keepalive disabled.");
                        let b = f.requestTimeoutMs - (f.getNow() - g);
                        return f.fetchWithTimeout(di(di({}, a), {}, {
                            keepalive: !1
                        }), b, e)
                    }
                    throw b
                } finally {
                    h.release()
                }
            })()
        }
        fetchWithTimeout(a, b, c) {
            var d = this;
            return fq(function*() {
                var e;
                let f = null == (e = d.options.requestOptions) ? void 0 : e.signal;
                if (d.requestTimeoutMs <= 0 || "u" < typeof AbortController) return c(), fetch(d.options.url, di(di({}, a), {}, {
                    signal: f
                }));
                if (b <= 0) throw new gh("Request timed out");
                let g = new AbortController,
                    h = () => g.abort(null == f ? void 0 : f.reason);
                null == f || f.addEventListener("abort", h, {
                    once: !0
                });
                let i = !1,
                    j = setTimeout(() => {
                        i = !0, g.abort()
                    }, b);
                try {
                    return c(), yield fetch(d.options.url, di(di({}, a), {}, {
                        signal: g.signal
                    }))
                } catch (a) {
                    if (i && !(null == f ? void 0 : f.aborted)) throw new gh("Request timed out");
                    throw a
                } finally {
                    clearTimeout(j), null == f || f.removeEventListener("abort", h)
                }
            })()
        }
        getRetryAfterDelayMs(a) {
            let b = a.headers.get("Retry-After");
            if (!b) return;
            if (/^\d+$/.test(b)) {
                let a = 1e3 * Number(b);
                return Number.isFinite(a) ? a : 1 / 0
            }
            let c = this.getNow(),
                d = function(a, b) {
                    let c = f_.exec(a);
                    if (c) {
                        let [, a, b, d, e, f, g, h] = c;
                        return f5({
                            weekday: f2.indexOf(a),
                            day: Number(b),
                            month: f4.indexOf(d),
                            year: Number(e),
                            hour: Number(f),
                            minute: Number(g),
                            second: Number(h)
                        })
                    }
                    let d = f0.exec(a);
                    if (d) {
                        let [, a, c, e, f, g, h, i] = d, j = new Date(b);
                        if (Number.isNaN(j.getTime())) return;
                        let k = j.getUTCFullYear(),
                            l = 100 * Math.floor(k / 100) + Number(f);
                        l < k && (l += 100);
                        let m = f4.indexOf(e),
                            n = {
                                month: m,
                                day: Number(c),
                                hour: Number(g),
                                minute: Number(h),
                                second: Number(i),
                                millisecond: 0
                            },
                            o = {
                                month: j.getUTCMonth(),
                                day: j.getUTCDate(),
                                hour: j.getUTCHours(),
                                minute: j.getUTCMinutes(),
                                second: j.getUTCSeconds(),
                                millisecond: j.getUTCMilliseconds()
                            };
                        return (l > k + 50 || l === k + 50 && (n.month - o.month || n.day - o.day || n.hour - o.hour || n.minute - o.minute || n.second - o.second || n.millisecond - o.millisecond) > 0) && (l -= 100), f5({
                            weekday: f3.indexOf(a),
                            day: Number(c),
                            month: m,
                            year: l,
                            hour: Number(g),
                            minute: Number(h),
                            second: Number(i)
                        })
                    }
                    let e = f1.exec(a);
                    if (!e) return;
                    let [, f, g, h, i, j, k, l, m] = e;
                    return f5({
                        weekday: f2.indexOf(f),
                        day: Number(null != h ? h : i),
                        month: f4.indexOf(g),
                        year: Number(m),
                        hour: Number(j),
                        minute: Number(k),
                        second: Number(l)
                    })
                }(b, c);
            return null == d ? void 0 : Math.max(0, d - c)
        }
        reserveKeepalive(a, b) {
            if (!1 === b || a > 6e4 || gf + a > 6e4 || gg >= 9) return {
                keepalive: !1,
                release: d_
            };
            gf += a, gg++;
            let c = !1;
            return {
                keepalive: !0,
                release: () => {
                    !c && (c = !0, gf -= a, gg--)
                }
            }
        }
        handleResponse(a, b) {
            202 === a.status && "invalid" === a.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), b), a.text().catch(d_)
        }
        isFetchNetworkError(a) {
            return a instanceof TypeError || a instanceof gh || a instanceof DOMException && "AbortError" === a.name
        }
        compress(a) {
            return fq(function*() {
                let b = new ReadableStream({
                        start(b) {
                            b.enqueue(new TextEncoder().encode(a)), b.close()
                        }
                    }).pipeThrough(new CompressionStream("gzip")),
                    c = [],
                    d = b.getReader();
                for (;;) {
                    let {
                        done: a,
                        value: b
                    } = yield d.read();
                    if (a) return new Blob(c);
                    c.push(b)
                }
            })()
        }
        extendFaroSession(a, b, c) {
            var d, e;
            let f = a.sessionTracking;
            if (!(null == f ? void 0 : f.enabled)) return void b("Session expired.");
            let {
                fetchUserSession: g,
                storeUserSession: h
            } = d$(f), i = null == (d = this.metas.value.session) ? void 0 : d.id, j = null == (e = g()) ? void 0 : e.sessionId;
            c && c === i && c === j ? (dS({
                fetchUserSession: g,
                storeUserSession: h
            })({
                forceSessionExtend: !0
            }), b("Session expired; created new session.")) : b("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
        }
    };

function gj(a = d4, b = 1) {
    return b > 0 && (d0.error = b >= 1 ? function(...b) {
        a.error(`${d0.prefix}
`, ...b)
    } : d_, d0.warn = b >= 2 ? function(...b) {
        a.warn(`${d0.prefix}
`, ...b)
    } : d_, d0.info = b >= 3 ? function(...b) {
        a.info(`${d0.prefix}
`, ...b)
    } : d_, d0.debug = b >= 4 ? function(...b) {
        a.debug(`${d0.prefix}
`, ...b)
    } : d_), d0
}
let gk = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
    },
    gl = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"],
    gm = new WeakSet;

function gn(a) {
    return gm.add(a), a
}

function go(a, b) {
    if (a.capture) return gn(a.capture(b));
    let c = gn(a.value);
    return null == b || b(), c
}
var gp = class {
    constructor(a, b) {
        var c, d;
        this.signalBuffer = [], this.itemLimit = null != (c = null == b ? void 0 : b.itemLimit) ? c : 50, this.sendTimeout = null != (d = null == b ? void 0 : b.sendTimeout) ? d : 250, this.paused = (null == b ? void 0 : b.paused) || !1, this.sendFn = a, this.paused || this.start(), "u" > typeof document && document.addEventListener("visibilitychange", () => {
            "hidden" === document.visibilityState && this.flush()
        })
    }
    addItem(a) {
        !this.paused && (this.signalBuffer.push(a), this.signalBuffer.length >= this.itemLimit && this.flush())
    }
    start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval(() => this.flush(), this.sendTimeout))
    }
    pause() {
        this.paused = !0, clearInterval(this.flushInterval)
    }
    groupItems(a) {
        let b = new Map;
        return a.forEach(a => {
            let c = JSON.stringify(a.meta),
                d = b.get(c);
            d = void 0 === d ? [a] : [...d, a], b.set(c, d)
        }), Array.from(b.values())
    }
    flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        let a = this.signalBuffer;
        this.signalBuffer = [];
        try {
            this.groupItems(a).forEach(this.sendFn)
        } catch (b) {
            throw this.signalBuffer = [...a, ...this.signalBuffer], this.trimBufferToLimit(), b
        }
    }
    trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
    }
};
let gq = d4;

function gr(a) {
    return (gr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(a) {
        return typeof a
    } : function(a) {
        return a && "function" == typeof Symbol && a.constructor === Symbol && a !== Symbol.prototype ? "symbol" : typeof a
    })(a)
}

function gs(a, b) {
    var c = Object.keys(a);
    if (Object.getOwnPropertySymbols) {
        var d = Object.getOwnPropertySymbols(a);
        b && (d = d.filter(function(b) {
            return Object.getOwnPropertyDescriptor(a, b).enumerable
        })), c.push.apply(c, d)
    }
    return c
}

function gt(a) {
    for (var b = 1; b < arguments.length; b++) {
        var c = null != arguments[b] ? arguments[b] : {};
        b % 2 ? gs(Object(c), !0).forEach(function(b) {
            ! function(a, b, c) {
                var d;
                (d = function(a, b) {
                    if ("object" != gr(a) || !a) return a;
                    var c = a[Symbol.toPrimitive];
                    if (void 0 !== c) {
                        var d = c.call(a, b || "default");
                        if ("object" != gr(d)) return d;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === b ? String : Number)(a)
                }(b, "string"), (b = "symbol" == gr(d) ? d : d + "") in a) ? Object.defineProperty(a, b, {
                    value: c,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }): a[b] = c
            }(a, b, c[b])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(a, Object.getOwnPropertyDescriptors(c)) : gs(Object(c)).forEach(function(b) {
            Object.defineProperty(a, b, Object.getOwnPropertyDescriptor(c, b))
        })
    }
    return a
}

function gu(a) {
    return dj(a, "string") ? {
        stringValue: a
    } : dm(a) && Number.isInteger(a) ? {
        intValue: a
    } : dm(a) ? {
        doubleValue: a
    } : dj(a, "boolean") ? {
        boolValue: a
    } : dp(a) ? {
        arrayValue: {
            values: a.map(gu)
        }
    } : a instanceof Uint8Array ? {
        bytesValue: a
    } : dn(a) ? {
        kvlistValue: {
            values: Object.entries(a).map(([a, b]) => gv(a, b)).filter(gw)
        }
    } : {}
}

function gv(a, b) {
    if (null != b && "" !== b) return {
        key: a,
        value: gu(b)
    }
}

function gw(a) {
    return !!a && "string" == typeof(null == a ? void 0 : a.key) && void 0 !== (null == a ? void 0 : a.value)
}
var gx = a.i(798902);

function gy(a) {
    let {
        browser: b,
        sdk: c,
        app: d
    } = a.meta;
    return {
        attributes: [gv("browser.mobile", null == b ? void 0 : b.mobile), gv(gx.q, null == b ? void 0 : b.userAgent), gv("browser.language", null == b ? void 0 : b.language), gv("browser.brands", null == b ? void 0 : b.brands), gv("browser.platform", null == b ? void 0 : b.os), gv("browser.name", null == b ? void 0 : b.name), gv("browser.version", null == b ? void 0 : b.version), gv("browser.screen_width", null == b ? void 0 : b.viewportWidth), gv("browser.screen_height", null == b ? void 0 : b.viewportHeight), gv(gx.u, null == c ? void 0 : c.name), gv(gx.I, null == c ? void 0 : c.version), c ? gv(gx.a, gx.Z) : void 0, gv(gx.x, null == d ? void 0 : d.name), gv(gx.r, null == d ? void 0 : d.version), gv("service.namespace", null == d ? void 0 : d.namespace), gv("deployment.environment.name", null == d ? void 0 : d.environment)].filter(gw)
    }
}

function gz(a, b) {
    return "function" == typeof b ? gu(b(a)) : void 0
}
var gA = class {
    constructor({
        internalLogger: a,
        customOtlpTransform: b,
        transportItem: c
    }) {
        this.resourceSpans = [], this.internalLogger = a, this.resourceLogs = [], this.getLogTransforms = function(a, b) {
            function c(a) {
                return {
                    scope: {
                        name: "@grafana/faro-web-sdk",
                        version: d7
                    },
                    logRecords: [d(a)]
                }
            }

            function d(c) {
                let {
                    type: d
                } = c;
                switch (d) {
                    case f9.LOG:
                        return function(a) {
                            var b, c;
                            let {
                                meta: d,
                                payload: g
                            } = a, h = f(g.timestamp), i = gu(g.message);
                            return gt(gt({
                                timeUnixNano: h
                            }, function(a) {
                                switch (a) {
                                    case ec.TRACE:
                                        return {
                                            severityNumber: 1, severityText: "TRACE"
                                        };
                                    case ec.DEBUG:
                                        return {
                                            severityNumber: 5, severityText: "DEBUG"
                                        };
                                    case ec.INFO:
                                        return {
                                            severityNumber: 9, severityText: "INFO"
                                        };
                                    case ec.LOG:
                                        return {
                                            severityNumber: 10, severityText: "INFO2"
                                        };
                                    case ec.WARN:
                                        return {
                                            severityNumber: 13, severityText: "WARN"
                                        };
                                    case ec.ERROR:
                                        return {
                                            severityNumber: 17, severityText: "ERROR"
                                        }
                                }
                            }(g.level)), {}, {
                                body: i,
                                attributes: [...e(d), gv("faro.log.context", g.context)].filter(gw),
                                traceId: null == (b = g.trace) ? void 0 : b.trace_id,
                                spanId: null == (c = g.trace) ? void 0 : c.span_id
                            })
                        }(c);
                    case f9.EXCEPTION:
                        return function(a) {
                            var c, d;
                            let {
                                meta: g,
                                payload: h
                            } = a, i = f(h.timestamp), j = gz(a, null == b ? void 0 : b.createErrorLogBody);
                            return gt(gt({
                                timeUnixNano: i
                            }, j ? {
                                body: j
                            } : {}), {}, {
                                attributes: [...e(g), gv(gx.M, h.type), gv(gx.h, h.value), gv("faro.error.stacktrace", h.stacktrace), gv("faro.error.context", h.context)].filter(gw),
                                traceId: null == (c = h.trace) ? void 0 : c.trace_id,
                                spanId: null == (d = h.trace) ? void 0 : d.span_id
                            })
                        }(c);
                    case f9.EVENT:
                        return function(a) {
                            var b, c;
                            let {
                                meta: d,
                                payload: g
                            } = a;
                            return {
                                timeUnixNano: f(g.timestamp),
                                body: gu(g.name),
                                attributes: [...e(d), gv("event.name", g.name), gv("event.domain", g.domain), gv("event.attributes", g.attributes)].filter(gw),
                                traceId: null == (b = g.trace) ? void 0 : b.trace_id,
                                spanId: null == (c = g.trace) ? void 0 : c.span_id
                            }
                        }(c);
                    case f9.MEASUREMENT:
                        return function(a) {
                            var c, d;
                            let {
                                meta: g,
                                payload: h
                            } = a, i = f(h.timestamp), [j, k] = Object.entries(h.values).flat(), l = gz(a, null == b ? void 0 : b.createMeasurementLogBody);
                            return gt(gt({
                                timeUnixNano: i
                            }, l ? {
                                body: l
                            } : {}), {}, {
                                attributes: [...e(g), gv("measurement.type", h.type), gv("measurement.name", j), gv("measurement.value", k), gv("faro.measurement.context", h.context)].filter(gw),
                                traceId: null == (c = h.trace) ? void 0 : c.trace_id,
                                spanId: null == (d = h.trace) ? void 0 : d.span_id
                            })
                        }(c);
                    default:
                        return null == a || a.error(`Unknown TransportItemType: ${d}`), {}
                }
            }

            function e(a) {
                let {
                    view: b,
                    page: c,
                    session: d,
                    user: e
                } = a;
                return [gv("view.name", null == b ? void 0 : b.name), gv(gx.v, null == c ? void 0 : c.url), gv("page.id", null == c ? void 0 : c.id), gv("page.attributes", null == c ? void 0 : c.attributes), gv("session.id", null == d ? void 0 : d.id), gv("session.attributes", null == d ? void 0 : d.attributes), gv("user.id", null == e ? void 0 : e.id), gv("user.name", null == e ? void 0 : e.username), gv("user.email", null == e ? void 0 : e.email), gv("user.full_name", null == e ? void 0 : e.fullName), gv("user.roles", null == e ? void 0 : e.roles), gv("user.hash", null == e ? void 0 : e.hash), gv("user.attributes", null == e ? void 0 : e.attributes)].filter(gw)
            }

            function f(a) {
                return 1e6 * Date.parse(a)
            }
            return {
                toResourceLog: function(a) {
                    return {
                        resource: gy(a),
                        scopeLogs: [c(a)]
                    }
                },
                toScopeLog: c,
                toLogRecord: d
            }
        }(this.internalLogger, b), this.getTraceTransforms = (this.internalLogger, {
            toResourceSpan: function(a) {
                var b;
                let c = gy(a),
                    d = null == (b = a.payload.resourceSpans) || null == (b = b[0]) ? void 0 : b.scopeSpans;
                return {
                    resource: c,
                    scopeSpans: null != d ? d : []
                }
            }
        }), c && this.addResourceItem(c)
    }
    getPayload() {
        return {
            resourceLogs: this.resourceLogs,
            resourceSpans: this.resourceSpans
        }
    }
    addResourceItem(a) {
        var b, c, d;
        let {
            type: e
        } = a;
        try {
            switch (e) {
                case f9.LOG:
                case f9.EXCEPTION:
                case f9.EVENT:
                case f9.MEASUREMENT: {
                    let {
                        toLogRecord: c,
                        toResourceLog: d
                    } = this.getLogTransforms;
                    0 === this.resourceLogs.length ? this.resourceLogs = [d(a)] : null == (b = this.resourceLogs[0]) || null == (b = b.scopeLogs[0]) || b.logRecords.push(c(a));
                    break
                }
                case f9.TRACE: {
                    let {
                        toResourceSpan: b
                    } = this.getTraceTransforms;
                    this.resourceSpans.push(b(a));
                    break
                }
                default:
                    null == (c = this.internalLogger) || c.error(`Unknown TransportItemType: ${e}`)
            }
        } catch (a) {
            null == (d = this.internalLogger) || d.error(a)
        }
    }
};

function gB(a, b, c, d, e, f, g) {
    try {
        var h = a[f](g),
            i = h.value
    } catch (a) {
        c(a);
        return
    }
    h.done ? b(i) : Promise.resolve(i).then(d, e)
}

function gC(a) {
    return function() {
        var b = this,
            c = arguments;
        return new Promise(function(d, e) {
            var f = a.apply(b, c);

            function g(a) {
                gB(f, d, e, g, h, "next", a)
            }

            function h(a) {
                gB(f, d, e, g, h, "throw", a)
            }
            g(void 0)
        })
    }
}
let gD = ["headers"];
var gE = class extends f7 {
        constructor(a) {
            var b, c, d;
            super(), this.options = a, this.name = "@grafana/faro-web-sdk:transport-otlp-http", this.version = d7, this.sendingTracesDisabledUntil = new Date, this.sendingLogsDisabledUntil = new Date, this.rateLimitBackoffMs = null != (b = a.defaultRateLimitBackoffMs) ? b : 5e3, this.promiseBuffer = f8({
                size: null != (c = null == a ? void 0 : a.bufferSize) ? c : 30,
                concurrency: null != (d = null == a ? void 0 : a.concurrency) ? d : 5
            })
        }
        getIgnoreUrls() {
            var a;
            let {
                tracesURL: b = "",
                logsURL: c = ""
            } = this.options;
            return [b, c].filter(Boolean).concat(null != (a = this.config.ignoreUrls) ? a : [])
        }
        isBatched() {
            return !0
        }
        send(a) {
            var b = this;
            return gC(function*() {
                let c = new gA({
                    internalLogger: b.internalLogger,
                    customOtlpTransform: b.options.otlpTransform
                });
                a.forEach(a => c.addResourceItem(a)), yield b.sendPayload(c.getPayload())
            })()
        }
        sendPayload(a) {
            var b = this;
            return gC(function*() {
                try {
                    let {
                        tracesURL: c = "",
                        logsURL: d = ""
                    } = b.options;
                    for (let [e, f] of Object.entries(a)) {
                        let a;
                        if (!(dp(f) && f.length > 0)) continue;
                        let g = a => {},
                            h = "";
                        switch (e) {
                            case "resourceSpans":
                                h = c, a = b.sendingTracesDisabledUntil, g = a => {
                                    b.sendingTracesDisabledUntil = a
                                };
                                break;
                            case "resourceLogs":
                                h = d, a = b.sendingLogsDisabledUntil, g = a => {
                                    b.sendingLogsDisabledUntil = a
                                }
                        }
                        if (a && a > new Date(Date.now())) return void b.logWarn(`Dropping transport item due to too many requests. Backoff until ${a}`);
                        let i = JSON.stringify({
                                [e]: f
                            }),
                            {
                                requestOptions: j,
                                apiKey: k
                            } = b.options,
                            l = null != j ? j : {},
                            {
                                headers: m = {}
                            } = l,
                            n = function(a, b) {
                                if (null == a) return {};
                                var c, d, e = function(a, b) {
                                    if (null == a) return {};
                                    var c = {};
                                    for (var d in a)
                                        if (({}).hasOwnProperty.call(a, d)) {
                                            if (b.includes(d)) continue;
                                            c[d] = a[d]
                                        } return c
                                }(a, b);
                                if (Object.getOwnPropertySymbols) {
                                    var f = Object.getOwnPropertySymbols(a);
                                    for (d = 0; d < f.length; d++) c = f[d], b.includes(c) || ({}).propertyIsEnumerable.call(a, c) && (e[c] = a[c])
                                }
                                return e
                            }(l, gD);
                        h && (yield b.promiseBuffer.add(gC(function*() {
                            let c = {};
                            for (let [a, b] of Object.entries(m)) c[a] = "function" == typeof b ? yield Promise.resolve(b()): b;
                            return fetch(h, gt({
                                method: "POST",
                                headers: gt(gt({
                                    "Content-Type": "application/json"
                                }, c), k ? {
                                    "x-api-key": k
                                } : {}),
                                body: i,
                                keepalive: i.length <= 6e4
                            }, null != n ? n : {})).then(c => (429 === c.status && (g(b.getRetryAfterDate(c)), b.logWarn(`Too many requests, backing off until ${a}`)), c.text().catch(d_), c)).catch(a => {
                                b.logError("Failed sending payload to the receiver\n", JSON.parse(i), a)
                            })
                        })))
                    }
                } catch (a) {
                    b.logError(a)
                }
            })()
        }
        getRetryAfterDate(a) {
            let b = Date.now(),
                c = a.headers.get("Retry-After");
            if (c) {
                let a = Number(c);
                if (!isNaN(a)) return new Date(1e3 * a + b);
                let d = Date.parse(c);
                if (!isNaN(d)) return new Date(d)
            }
            return new Date(b + this.rateLimitBackoffMs)
        }
    },
    gF = class {
        constructor(a, b) {
            this.processor = a, this.metas = b
        }
        forceFlush() {
            return this.processor.forceFlush()
        }
        onStart(a, b) {
            var c;
            let d = this.metas.value.session;
            (null == d ? void 0 : d.id) && (a.attributes["session.id"] = d.id);
            let e = null != (c = this.metas.value.user) ? c : {};
            e.email && (a.attributes["user.email"] = e.email), e.id && (a.attributes["user.id"] = e.id), e.username && (a.attributes["user.name"] = e.username), e.fullName && (a.attributes["user.full_name"] = e.fullName), e.roles && (a.attributes["user.roles"] = e.roles.split(",").map(a => a.trim())), e.hash && (a.attributes["user.hash"] = e.hash), this.processor.onStart(a, b)
        }
        onEnd(a) {
            this.processor.onEnd(a)
        }
        shutdown() {
            return this.processor.shutdown()
        }
    },
    gG = class {
        constructor(a, b) {
            this.propagator = a, this.shouldOmitTraceContext = b
        }
        inject(a, b, c) {
            this.shouldOmitTraceContext() || this.propagator.inject(a, b, c)
        }
        extract(a, b, c) {
            return this.propagator.extract(a, b, c)
        }
        fields() {
            return this.propagator.fields()
        }
    },
    gH = a.i(400533);
(Q = _ || (_ = {}))[Q.SUCCESS = 0] = "SUCCESS", Q[Q.FAILED = 1] = "FAILED";
var gI = a.i(466986),
    gJ = a.i(426393),
    gK = class {
        constructor(a) {
            this.config = a
        }
        export (a, b) {
            let c = (0, gJ.createExportTraceServiceRequest)(a, gI.JSON_ENCODER);
            this.config.api.pushTraces(c),
                function(a = [], b) {
                    for (let e of a) {
                        let {
                            scopeSpans: a
                        } = e;
                        for (let e of a) {
                            let {
                                scope: a,
                                spans: f = []
                            } = e;
                            for (let e of f) {
                                var c, d;
                                if (e.kind !== gH.ESpanKind.SPAN_KIND_CLIENT) continue;
                                let f = {
                                        traceId: e.traceId.toString(),
                                        spanId: e.spanId.toString()
                                    },
                                    g = {};
                                for (let a of e.attributes) g[a.key] = String(Object.values(a.value)[0]);
                                Number.isNaN(e.endTimeUnixNano) || Number.isNaN(e.startTimeUnixNano) || (g.duration_ns = String(Number(e.endTimeUnixNano) - Number(e.startTimeUnixNano)));
                                let h = (null != (c = null == a ? void 0 : a.name) ? c : "").indexOf("-"),
                                    i = ex;
                                (null == a ? void 0 : a.name) && (-1 === h && (i = null != (d = a.name.split("/")[1]) ? d : a.name), h > -1 && (i = null == a ? void 0 : a.name.substring(h + 1))), b.pushEvent(`faro.tracing.${i}`, g, void 0, {
                                    spanContext: f,
                                    timestampOverwriteMs: Number(e.endTimeUnixNano) / 1e6,
                                    customPayloadTransformer: a => {
                                        if (null != g["faro.action.user.name"] && null != g["faro.action.user.parentId"]) {
                                            var b, c;
                                            a.action = {
                                                name: g["faro.action.user.name"],
                                                parentId: g["faro.action.user.parentId"]
                                            }, null == (b = a.attributes) || delete b["faro.action.user.name"], null == (c = a.attributes) || delete c["faro.action.user.parentId"]
                                        }
                                        return a
                                    }
                                })
                            }
                        }
                    }
                }(c.resourceSpans, this.config.api), b({
                    code: _.SUCCESS
                })
        }
        shutdown() {
            return Promise.resolve(void 0)
        }
    },
    gL = a.i(122625),
    gM = a.i(926070),
    gN = a.i(399086);
(R = aa || (aa = {}))[R.INTERNAL = 0] = "INTERNAL", R[R.SERVER = 1] = "SERVER", R[R.CLIENT = 2] = "CLIENT", R[R.PRODUCER = 3] = "PRODUCER", R[R.CONSUMER = 4] = "CONSUMER", (S = ab || (ab = {}))[S.UNSET = 0] = "UNSET", S[S.OK = 1] = "OK", S[S.ERROR = 2] = "ERROR";
var gO = a.i(280041);
class gP {}
class gQ {
    addCallback(a) {}
    removeCallback(a) {}
}
let gR = new class {
        createGauge(a, b) {
            return gT
        }
        createHistogram(a, b) {
            return gU
        }
        createCounter(a, b) {
            return gS
        }
        createUpDownCounter(a, b) {
            return gV
        }
        createObservableGauge(a, b) {
            return gX
        }
        createObservableCounter(a, b) {
            return gW
        }
        createObservableUpDownCounter(a, b) {
            return gY
        }
        addBatchObservableCallback(a, b) {}
        removeBatchObservableCallback(a) {}
    },
    gS = new class extends gP {
        add(a, b) {}
    },
    gT = new class extends gP {
        record(a, b) {}
    },
    gU = new class extends gP {
        record(a, b) {}
    },
    gV = new class extends gP {
        add(a, b) {}
    },
    gW = new class extends gQ {},
    gX = new class extends gQ {},
    gY = new class extends gQ {},
    gZ = new class {
        getMeter(a, b, c) {
            return gR
        }
    };
var g$ = a.i(336092),
    g_ = a.i(130252);
let g0 = "metrics",
    g1 = (class a {
        static getInstance() {
            return this._instance || (this._instance = new a), this._instance
        }
        setGlobalMeterProvider(a) {
            return (0, g$.P)(g0, a, g_.f.instance())
        }
        getMeterProvider() {
            return (0, g$.S)(g0) || gZ
        }
        getMeter(a, b, c) {
            return this.getMeterProvider().getMeter(a, b, c)
        }
        disable() {
            (0, g$.Y)(g0, g_.f.instance())
        }
    }).getInstance(),
    g2 = Symbol.for("io.opentelemetry.js.api.logs"),
    g3 = globalThis;
class g4 {
    emit(a) {}
    enabled() {
        return !1
    }
}
let g5 = new g4,
    g6 = new class {
        getLogger(a, b, c) {
            return new g4
        }
    };
class g7 {
    constructor(a, b, c, d) {
        this._provider = a, this.name = b, this.version = c, this.options = d
    }
    emit(a) {
        this._getLogger().emit(a)
    }
    enabled(a) {
        return this._getLogger().enabled(a)
    }
    _getLogger() {
        if (this._delegate) return this._delegate;
        let a = this._provider._getDelegateLogger(this.name, this.version, this.options);
        return a ? (this._delegate = a, this._delegate) : g5
    }
}
class g8 {
    getLogger(a, b, c) {
        var d;
        return null != (d = this._getDelegateLogger(a, b, c)) ? d : new g7(this, a, b, c)
    }
    _getDelegate() {
        var a;
        return null != (a = this._delegate) ? a : g6
    }
    _setDelegate(a) {
        this._delegate = a
    }
    _getDelegateLogger(a, b, c) {
        var d;
        return null == (d = this._delegate) ? void 0 : d.getLogger(a, b, c)
    }
}
let g9 = (class a {
        constructor() {
            this._proxyLoggerProvider = new g8
        }
        static getInstance() {
            return this._instance || (this._instance = new a), this._instance
        }
        setGlobalLoggerProvider(a) {
            return g3[g2] ? this.getLoggerProvider() : (g3[g2] = b => 1 === b ? a : g6, this._proxyLoggerProvider._setDelegate(a), a)
        }
        getLoggerProvider() {
            var a, b;
            return null != (b = null == (a = g3[g2]) ? void 0 : a.call(g3, 1)) ? b : this._proxyLoggerProvider
        }
        getLogger(a, b, c) {
            return this.getLoggerProvider().getLogger(a, b, c)
        }
        disable() {
            delete g3[g2], this._proxyLoggerProvider = new g8
        }
    }).getInstance(),
    ha = console.error.bind(console);

function hb(a, b, c) {
    let d = !!a[b] && Object.prototype.propertyIsEnumerable.call(a, b);
    Object.defineProperty(a, b, {
        configurable: !0,
        enumerable: d,
        writable: !0,
        value: c
    })
}
let hc = (a, b, c) => {
        if (!a || !a[b]) return void ha("no original function " + String(b) + " to wrap");
        if (!c) {
            ha("no wrapper function"), ha(Error().stack);
            return
        }
        let d = a[b];
        if ("function" != typeof d || "function" != typeof c) return void ha("original object and wrapper must be functions");
        let e = c(d, b);
        return hb(e, "__original", d), hb(e, "__unwrap", () => {
            a[b] === e && hb(a, b, d)
        }), hb(e, "__wrapped", !0), hb(a, b, e), e
    },
    hd = (a, b, c) => {
        if (a) Array.isArray(a) || (a = [a]);
        else {
            ha("must provide one or more modules to patch"), ha(Error().stack);
            return
        }
        b && Array.isArray(b) ? a.forEach(a => {
            b.forEach(b => {
                hc(a, b, c)
            })
        }) : ha("must provide one or more functions to wrap on modules")
    },
    he = (a, b) => {
        if (!a || !a[b]) {
            ha("no function to unwrap."), ha(Error().stack);
            return
        }
        let c = a[b];
        c.__unwrap ? c.__unwrap() : ha("no original to unwrap to -- has " + String(b) + " already been unwrapped?")
    },
    hf = (a, b) => {
        if (a) Array.isArray(a) || (a = [a]);
        else {
            ha("must provide one or more modules to patch"), ha(Error().stack);
            return
        }
        b && Array.isArray(b) ? a.forEach(a => {
            b.forEach(b => {
                he(a, b)
            })
        }) : ha("must provide one or more functions to unwrap on modules")
    };

function hg(a) {
    a && a.logger && ("function" != typeof a.logger ? ha("new logger isn't a function, not replacing") : ha = a.logger)
}
hg.wrap = hc, hg.massWrap = hd, hg.unwrap = he, hg.massUnwrap = hf;
class hh {
    _config = {};
    _tracer;
    _meter;
    _logger;
    _diag;
    instrumentationName;
    instrumentationVersion;
    constructor(a, b, c) {
        this.instrumentationName = a, this.instrumentationVersion = b, this.setConfig(c), this._diag = gO.f.createComponentLogger({
            namespace: a
        }), this._tracer = gN.f.getTracer(a, b), this._meter = g1.getMeter(a, b), this._logger = g9.getLogger(a, b), this._updateMetricInstruments()
    }
    _wrap = hc;
    _unwrap = he;
    _massWrap = hd;
    _massUnwrap = hf;
    get meter() {
        return this._meter
    }
    setMeterProvider(a) {
        this._meter = a.getMeter(this.instrumentationName, this.instrumentationVersion), this._updateMetricInstruments()
    }
    get logger() {
        return this._logger
    }
    setLoggerProvider(a) {
        this._logger = a.getLogger(this.instrumentationName, this.instrumentationVersion)
    }
    getModuleDefinitions() {
        let a = this.init() ?? [];
        return Array.isArray(a) ? a : [a]
    }
    _updateMetricInstruments() {}
    getConfig() {
        return this._config
    }
    setConfig(a) {
        this._config = {
            enabled: !0,
            ...a
        }
    }
    setTracerProvider(a) {
        this._tracer = a.getTracer(this.instrumentationName, this.instrumentationVersion)
    }
    get tracer() {
        return this._tracer
    }
    _runSpanCustomizationHook(a, b, c, d) {
        if (a) try {
            a(c, d)
        } catch (a) {
            this._diag.error("Error running span customization hook due to exception in handler", {
                triggerName: b
            }, a)
        }
    }
}
class hi extends hh {
    constructor(a, b, c) {
        super(a, b, c), this._config.enabled && this.enable()
    }
}

function hj(a, b, c) {
    let d, e;
    try {
        e = a()
    } catch (a) {
        d = a
    } finally {
        if (b(d, e), d && !c) throw d;
        return e
    }
}
var hk = a.i(178452),
    hl = a.i(329390),
    hm = a.i(581638);

function hn(a, b, c, d = !0) {
    if (b in c && "number" == typeof c[b] && !(d && 0 === c[b])) return a.addEvent(b, c[b])
}

function ho(a, b, c = !1, d, e) {
    if (void 0 === d && (d = 0 !== b[ac.START_TIME]), c || (hn(a, ac.FETCH_START, b, d), hn(a, ac.DOMAIN_LOOKUP_START, b, d), hn(a, ac.DOMAIN_LOOKUP_END, b, d), hn(a, ac.CONNECT_START, b, d), hn(a, ac.SECURE_CONNECTION_START, b, d), hn(a, ac.CONNECT_END, b, d), hn(a, ac.REQUEST_START, b, d), hn(a, ac.RESPONSE_START, b, d), hn(a, ac.RESPONSE_END, b, d)), !e) {
        let c = b[ac.ENCODED_BODY_SIZE];
        void 0 !== c && a.setAttribute("http.response_content_length", c);
        let d = b[ac.DECODED_BODY_SIZE];
        void 0 !== d && c !== d && a.setAttribute("http.response_content_length_uncompressed", d)
    }
}

function hp() {
    return "u" > typeof location ? location.origin : void 0
}

function hq(a, b, c, d, e = new WeakSet, f) {
    var g, h, i, j, k, l;
    let m, n, o, p = hr(a),
        q = (g = a = p.toString(), h = b, i = c, j = d, k = e, l = f, m = (0, hk.O)(h), n = (0, hk.O)(i), (o = j.filter(a => {
            let b = (0, hk.O)((0, hk.N)(a[ac.FETCH_START])),
                c = (0, hk.O)((0, hk.N)(a[ac.RESPONSE_END]));
            return a.initiatorType.toLowerCase() === (l || "xmlhttprequest") && a.name === g && b >= m && c <= n
        })).length > 0 && (o = o.filter(a => !k.has(a))), o);
    if (0 === q.length) return {
        mainRequest: void 0
    };
    if (1 === q.length) return {
        mainRequest: q[0]
    };
    let r = q.slice().sort((a, b) => {
        let c = a[ac.FETCH_START],
            d = b[ac.FETCH_START];
        return c > d ? 1 : c < d ? -1 : 0
    });
    if (p.origin === hp() || !(r.length > 1)) return {
        mainRequest: q[0]
    };
    {
        let a = r[0],
            b = function(a, b, c) {
                let d, e = (0, hk.O)(c),
                    f = (0, hk.O)((0, hk.N)(b)),
                    g = a[1],
                    h = a.length;
                for (let b = 1; b < h; b++) {
                    let c = a[b],
                        h = (0, hk.O)((0, hk.N)(c[ac.FETCH_START])),
                        i = e - (0, hk.O)((0, hk.N)(c[ac.RESPONSE_END]));
                    h >= f && (!d || i < d) && (d = i, g = c)
                }
                return g
            }(r, a[ac.RESPONSE_END], c),
            d = a[ac.RESPONSE_END];
        return b[ac.FETCH_START] < d && (b = a, a = void 0), {
            corsPreFlightRequest: a,
            mainRequest: b
        }
    }
}

function hr(a) {
    if ("function" == typeof URL) return new URL(a, "u" > typeof document ? document.baseURI : "u" > typeof location ? location.href : void 0);
    let b = (C || (C = document.createElement("a")), C);
    return b.href = a, b
}

function hs(a, b) {
    let c = b || [];
    return ("string" == typeof c || c instanceof RegExp) && (c = [c]), hr(a).origin === hp() || c.some(b => (0, hl.c)(a, b))
}(T = ac || (ac = {})).CONNECT_END = "connectEnd", T.CONNECT_START = "connectStart", T.DECODED_BODY_SIZE = "decodedBodySize", T.DOM_COMPLETE = "domComplete", T.DOM_CONTENT_LOADED_EVENT_END = "domContentLoadedEventEnd", T.DOM_CONTENT_LOADED_EVENT_START = "domContentLoadedEventStart", T.DOM_INTERACTIVE = "domInteractive", T.DOMAIN_LOOKUP_END = "domainLookupEnd", T.DOMAIN_LOOKUP_START = "domainLookupStart", T.ENCODED_BODY_SIZE = "encodedBodySize", T.FETCH_START = "fetchStart", T.LOAD_EVENT_END = "loadEventEnd", T.LOAD_EVENT_START = "loadEventStart", T.NAVIGATION_START = "navigationStart", T.REDIRECT_END = "redirectEnd", T.REDIRECT_START = "redirectStart", T.REQUEST_START = "requestStart", T.RESPONSE_END = "responseEnd", T.RESPONSE_START = "responseStart", T.SECURE_CONNECTION_START = "secureConnectionStart", T.START_TIME = "startTime", T.UNLOAD_EVENT_END = "unloadEventEnd", T.UNLOAD_EVENT_START = "unloadEventStart", (U = ad || (ad = {})).METHOD_OPEN = "open", U.METHOD_SEND = "send", U.EVENT_ABORT = "abort", U.EVENT_ERROR = "error", U.EVENT_LOAD = "loaded", U.EVENT_TIMEOUT = "timeout";
var ht = a.i(636600);
let hu = gO.f.createComponentLogger({
        namespace: "@opentelemetry/opentelemetry-instrumentation-xml-http-request/utils"
    }),
    hv = new TextEncoder;

function hw(a) {
    return hv.encode(a).byteLength
}
let hx = {
        CONNECT: !0,
        DELETE: !0,
        GET: !0,
        HEAD: !0,
        OPTIONS: !0,
        PATCH: !0,
        POST: !0,
        PUT: !0,
        TRACE: !0,
        QUERY: !0
    },
    hy = {
        "https:": "443",
        "http:": "80"
    },
    hz = "0.222.0";
class hA extends hi {
    component = "xml-http-request";
    version = hz;
    moduleName = this.component;
    _tasksCount = 0;
    _xhrMem = new WeakMap;
    _usedResources = new WeakSet;
    constructor(a = {}) {
        super("@opentelemetry/instrumentation-xml-http-request", hz, a)
    }
    init() {}
    _addHeaders(a, b) {
        if (!hs(hr(b).href, this.getConfig().propagateTraceHeaderCorsUrls)) {
            let a = {};
            gL.f.inject(gM.f.active(), a), Object.keys(a).length > 0 && this._diag.debug("headers inject skipped due to CORS policy");
            return
        }
        let c = {};
        gL.f.inject(gM.f.active(), c), Object.keys(c).forEach(b => {
            a.setRequestHeader(b, String(c[b]))
        })
    }
    _addChildSpan(a, b) {
        gM.f.with(gN.f.setSpan(gM.f.active(), a), () => {
            let a = this.tracer.startSpan("CORS Preflight", {
                startTime: b[ac.FETCH_START]
            });
            ho(a, b, this.getConfig().ignoreNetworkEvents, void 0, !0), a.end(b[ac.RESPONSE_END])
        })
    }
    _addFinalSpanAttributes(a, b) {
        b.status && a.setAttribute(gx.i, b.status)
    }
    _applyAttributesAfterXHR(a, b) {
        let c = this.getConfig().applyCustomAttributesOnSpan;
        "function" == typeof c && hj(() => c(a, b), a => {
            a && this._diag.error("applyCustomAttributesOnSpan", a)
        }, !0)
    }
    _addResourceObserver(a, b) {
        let c = this._xhrMem.get(a);
        c && "function" == typeof PerformanceObserver && "function" == typeof PerformanceResourceTiming && (c.createdResources = {
            observer: new PerformanceObserver(a => {
                let d = a.getEntries(),
                    e = hr(b);
                d.forEach(a => {
                    "xmlhttprequest" === a.initiatorType && a.name === e.href && c.createdResources && c.createdResources.entries.push(a)
                })
            }),
            entries: []
        }, c.createdResources.observer.observe({
            entryTypes: ["resource"]
        }))
    }
    _clearResources() {
        0 === this._tasksCount && this.getConfig().clearTimingResources && (hm.f.clearResourceTimings(), this._xhrMem = new WeakMap, this._usedResources = new WeakSet)
    }
    _findResourceAndAddNetworkEvents(a, b, c, d, e) {
        if (!c || !d || !e || !a.createdResources) return;
        let f = a.createdResources.entries;
        f && f.length || (f = hm.f.getEntriesByType("resource"));
        let g = hq(hr(c).href, d, e, f, this._usedResources);
        if (g.mainRequest) {
            let a = g.mainRequest;
            this._markResourceAsUsed(a);
            let c = g.corsPreFlightRequest;
            c && (this._addChildSpan(b, c), this._markResourceAsUsed(c)), ho(b, a, this.getConfig().ignoreNetworkEvents, void 0, !0)
        }
    }
    _cleanPreviousSpanInformation(a) {
        let b = this._xhrMem.get(a);
        if (b) {
            let c = b.callbackToRemoveEvents;
            c && c(), this._xhrMem.delete(a)
        }
    }
    _createSpan(a, b, c) {
        let d, e, f, g = hr(b);
        if ((0, hl.Q)(g.href, this.getConfig().ignoreUrls)) return void this._diag.debug("ignoring span as url matches ignored url");
        let h = {},
            i = (d = function() {
                if (void 0 === D) {
                    let a = (0, ht.d)("OTEL_INSTRUMENTATION_HTTP_KNOWN_METHODS");
                    a && a.length > 0 ? (D = {}, a.forEach(a => {
                        D[a] = !0
                    })) : D = hx
                }
                return D
            }(), (e = c.toUpperCase()) in d ? e : "_OTHER");
        h[gx.U] = i, i !== c && (h[gx.O] = c), h[gx.v] = g.toString(), h[gx.$] = g.hostname;
        let j = (f = Number(g.port || hy[g.protocol])) && !isNaN(f) ? f : void 0;
        j && (h[gx.w] = j);
        let k = this.tracer.startSpan(i, {
            kind: aa.CLIENT,
            attributes: h
        });
        return k.addEvent(ad.METHOD_OPEN), this._cleanPreviousSpanInformation(a), this._xhrMem.set(a, {
            span: k,
            spanUrl: b
        }), k
    }
    _markResourceAsUsed(a) {
        this._usedResources.add(a)
    }
    _patchOpen() {
        return a => {
            let b = this;
            return function(...c) {
                if (!b._isEnabled) return a.apply(this, c);
                let d = c[0],
                    e = c[1];
                return b._createSpan(this, e, d), a.apply(this, c)
            }
        }
    }
    _patchSend() {
        let a = this;

        function b(b, c, d, e) {
            let f = a._xhrMem.get(c);
            if (!f) return;
            if (f.status = c.status, f.statusText = c.statusText, a._xhrMem.delete(c), f.span) {
                let b = f.span;
                a._applyAttributesAfterXHR(b, c), d ? e && (b.setStatus({
                    code: ab.ERROR,
                    message: e
                }), b.setAttribute(gx.Q, e)) : f.status && f.status >= 400 && (b.setStatus({
                    code: ab.ERROR
                }), b.setAttribute(gx.Q, String(f.status)))
            }
            let g = (0, hk.G)(),
                h = Date.now();
            setTimeout(() => {
                ! function(b, c, d, e) {
                    let f = c.callbackToRemoveEvents;
                    "function" == typeof f && f();
                    let {
                        span: g,
                        spanUrl: h,
                        sendStartTime: i
                    } = c;
                    g && (a._findResourceAndAddNetworkEvents(c, g, h, i, d), g.addEvent(b, e), a._addFinalSpanAttributes(g, c), g.end(e), a._tasksCount--), a._clearResources()
                }(b, f, g, h)
            }, 300)
        }

        function c() {
            b(ad.EVENT_ERROR, this, !0, "error")
        }

        function d() {
            b(ad.EVENT_ABORT, this, !1)
        }

        function e() {
            b(ad.EVENT_TIMEOUT, this, !0, "timeout")
        }

        function f() {
            this.status < 299 ? b(ad.EVENT_LOAD, this, !1) : b(ad.EVENT_ERROR, this, !1)
        }
        return b => function(...g) {
            if (!a._isEnabled) return b.apply(this, g);
            let h = a._xhrMem.get(this);
            if (!h) return b.apply(this, g);
            let i = h.span,
                j = h.spanUrl;
            if (i && j) {
                if (a.getConfig().measureRequestSize && g?.[0]) {
                    var k, l;
                    let a = (l = k = g[0], "u" > typeof Document && l instanceof Document) ? new XMLSerializer().serializeToString(document).length : "string" == typeof k ? hw(k) : k instanceof Blob ? k.size : k instanceof FormData ? function(a) {
                        let b = 0;
                        for (let [c, d] of a.entries()) b += c.length, d instanceof Blob ? b += d.size : b += d.length;
                        return b
                    }(k) : k instanceof URLSearchParams ? hw(k.toString()) : void 0 !== k.byteLength ? k.byteLength : void hu.warn("unknown body type");
                    void 0 !== a && i.setAttribute("http.request.body.size", a)
                }
                gM.f.with(gN.f.setSpan(gM.f.active(), i), () => {
                    a._tasksCount++, h.sendStartTime = (0, hk.G)(), i.addEvent(ad.METHOD_SEND), this.addEventListener("abort", d), this.addEventListener("error", c), this.addEventListener("load", f), this.addEventListener("timeout", e), h.callbackToRemoveEvents = () => {
                        let b;
                        this.removeEventListener("abort", d), this.removeEventListener("error", c), this.removeEventListener("load", f), this.removeEventListener("timeout", e), (b = a._xhrMem.get(this)) && (b.callbackToRemoveEvents = void 0), h.createdResources && h.createdResources.observer.disconnect()
                    }, a._addHeaders(this, j), a._addResourceObserver(this, j)
                })
            }
            return b.apply(this, g)
        }
    }
    enable() {
        if (!this._isEnabled) {
            if (this._isXhrPatched) {
                this._diag.debug("reactivating existing patch on", this.moduleName, this.version), this._isEnabled = !0;
                return
            }
            try {
                this._diag.debug("applying patch to", this.moduleName, this.version), this._wrap(XMLHttpRequest.prototype, "open", this._patchOpen()), this._wrap(XMLHttpRequest.prototype, "send", this._patchSend()), this._isXhrPatched = !0, this._isEnabled = !0
            } catch (a) {
                this._unwrap(XMLHttpRequest.prototype, "open"), this._unwrap(XMLHttpRequest.prototype, "send"), this._diag.warn("Failed to patch globalThis.XMLHttpRequest; instrumentation will not be enabled. Another script may have locked globalThis.XMLHttpRequest via Object.defineProperty.", a)
            }
        }
    }
    disable() {
        this._isEnabled && (this._isEnabled = !1, this._tasksCount = 0, this._xhrMem = new WeakMap, this._usedResources = new WeakSet)
    }
}
var hB = class extends hA {
    constructor(a = {}) {
        super(a), this.parentCreateSpan = this._createSpan.bind(this)
    }
    _patchOpen() {
        return a => {
            let b = this;
            return function(...c) {
                let d;
                try {
                    let a = c[0],
                        e = fn(c[1]);
                    d = b.parentCreateSpan(this, e, a)
                } catch (a) {
                    df.internalLogger.error(a)
                }
                let e = df.api.getActiveUserAction();
                return d && e && (null == e ? void 0 : e.getState()) === fD.Started && (d.setAttribute("faro.action.user.name", e.name), d.setAttribute("faro.action.user.parentId", e.parentId)), a.apply(this, c)
            }
        }
    }
};

function hC(a, b) {
    null != b && (0 === b || b >= 400 && b < 600) && a.setStatus({
        code: ab.ERROR
    })
}

function hD(a) {
    return (hD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(a) {
        return typeof a
    } : function(a) {
        return a && "function" == typeof Symbol && a.constructor === Symbol && a !== Symbol.prototype ? "symbol" : typeof a
    })(a)
}

function hE(a, b) {
    var c = Object.keys(a);
    if (Object.getOwnPropertySymbols) {
        var d = Object.getOwnPropertySymbols(a);
        b && (d = d.filter(function(b) {
            return Object.getOwnPropertyDescriptor(a, b).enumerable
        })), c.push.apply(c, d)
    }
    return c
}

function hF(a) {
    for (var b = 1; b < arguments.length; b++) {
        var c = null != arguments[b] ? arguments[b] : {};
        b % 2 ? hE(Object(c), !0).forEach(function(b) {
            ! function(a, b, c) {
                var d;
                (d = function(a, b) {
                    if ("object" != hD(a) || !a) return a;
                    var c = a[Symbol.toPrimitive];
                    if (void 0 !== c) {
                        var d = c.call(a, b || "default");
                        if ("object" != hD(d)) return d;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === b ? String : Number)(a)
                }(b, "string"), (b = "symbol" == hD(d) ? d : d + "") in a) ? Object.defineProperty(a, b, {
                    value: c,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }): a[b] = c
            }(a, b, c[b])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(a, Object.getOwnPropertyDescriptors(c)) : hE(Object(c)).forEach(function(b) {
            Object.defineProperty(a, b, Object.getOwnPropertyDescriptor(c, b))
        })
    }
    return a
}
let hG = gO.f.createComponentLogger({
        namespace: "@opentelemetry/opentelemetry-instrumentation-fetch/utils"
    }),
    hH = new TextEncoder;

function hI(a) {
    return hH.encode(a).byteLength
}
let hJ = {
        CONNECT: !0,
        DELETE: !0,
        GET: !0,
        HEAD: !0,
        OPTIONS: !0,
        PATCH: !0,
        POST: !0,
        PUT: !0,
        TRACE: !0,
        QUERY: !0
    },
    hK = {
        "https:": "443",
        "http:": "80"
    },
    hL = "0.222.0",
    hM = "u" > typeof PerformanceObserver;
class hN extends hi {
    component = "fetch";
    version = hL;
    moduleName = this.component;
    _usedResources = new WeakSet;
    _tasksCount = 0;
    constructor(a = {}) {
        super("@opentelemetry/instrumentation-fetch", hL, a)
    }
    init() {}
    _addChildSpan(a, b) {
        let c = this.tracer.startSpan("CORS Preflight", {
            startTime: b[ac.FETCH_START]
        }, gN.f.setSpan(gM.f.active(), a));
        ho(c, b, this.getConfig().ignoreNetworkEvents, void 0, !0), c.end(b[ac.RESPONSE_END])
    }
    _addFinalSpanAttributes(a, b) {
        let c, d = hr(b.url);
        a.setAttribute(gx.i, b.status), a.setAttribute(gx.$, d.hostname);
        let e = (c = Number(d.port || hK[d.protocol])) && !isNaN(c) ? c : void 0;
        e && a.setAttribute(gx.w, e)
    }
    _addHeaders(a, b) {
        if (!hs(b, this.getConfig().propagateTraceHeaderCorsUrls)) {
            let a = {};
            gL.f.inject(gM.f.active(), a), Object.keys(a).length > 0 && this._diag.debug("headers inject skipped due to CORS policy");
            return
        }
        if (a instanceof Request) gL.f.inject(gM.f.active(), a.headers, {
            set: (a, b, c) => a.set(b, "string" == typeof c ? c : String(c))
        });
        else {
            let b = new Headers(a.headers);
            gL.f.inject(gM.f.active(), b, {
                set: (a, b, c) => a.set(b, "string" == typeof c ? c : String(c))
            }), a.headers = b
        }
    }
    _clearResources() {
        0 === this._tasksCount && this.getConfig().clearTimingResources && (performance.clearResourceTimings(), this._usedResources = new WeakSet)
    }
    _createSpan(a, b = {}) {
        var c;
        let d, e;
        if (hl.Q(a, this.getConfig().ignoreUrls)) return void this._diag.debug("ignoring span as url matches ignored url");
        let f = {},
            g = b.method,
            h = (c = b.method || "GET", d = function() {
                if (void 0 === E) {
                    let a = (0, ht.d)("OTEL_INSTRUMENTATION_HTTP_KNOWN_METHODS");
                    a && a.length > 0 ? (E = {}, a.forEach(a => {
                        E[a] = !0
                    })) : E = hJ
                }
                return E
            }(), (e = c.toUpperCase()) in d ? e : "_OTHER");
        return f[gx.U] = h, h !== g && (f[gx.O] = g), f[gx.v] = a, this.tracer.startSpan(h, {
            kind: aa.CLIENT,
            attributes: f
        })
    }
    _findResourceAndAddNetworkEvents(a, b, c) {
        let d = b.entries;
        if (!d.length) {
            if (!performance.getEntriesByType) return;
            d = performance.getEntriesByType("resource")
        }
        let e = hq(b.spanUrl, b.startTime, c, d, this._usedResources, "fetch");
        if (e.mainRequest) {
            let b = e.mainRequest;
            this._markResourceAsUsed(b);
            let c = e.corsPreFlightRequest;
            c && (this._addChildSpan(a, c), this._markResourceAsUsed(c)), ho(a, b, this.getConfig().ignoreNetworkEvents, void 0, !0)
        }
    }
    _markResourceAsUsed(a) {
        this._usedResources.add(a)
    }
    _endSpan(a, b, c) {
        let d = hk.R(Date.now()),
            e = hk.G();
        this._addFinalSpanAttributes(a, c), c.status >= 400 && (a.setStatus({
            code: ab.ERROR
        }), a.setAttribute(gx.Q, String(c.status))), setTimeout(() => {
            b.observer?.disconnect(), this._findResourceAndAddNetworkEvents(a, b, e), this._tasksCount--, this._clearResources(), a.end(d)
        }, 300)
    }
    _patchConstructor() {
        return a => {
            let b = this;
            return function(...c) {
                let d;
                if (!b._isEnabled) return a.apply(this, c);
                let e = this,
                    f = hr(c[0] instanceof Request ? c[0].url : String(c[0])).href;
                d = c[0] instanceof Request ? null != c[1] ? new Request(c[0], c[1]) : c[0] : c[1] || {};
                let g = b._createSpan(f, d);
                if (!g) return a.apply(this, c);
                let h = b._prepareSpanData(f);

                function i(a, c) {
                    b._applyAttributesAfterFetch(a, d, c), b._endSpan(a, h, {
                        status: c.status || 0,
                        statusText: c.message,
                        url: f
                    })
                }

                function j(a, c) {
                    b._applyAttributesAfterFetch(a, d, c), c.status >= 200 && c.status < 400 ? b._endSpan(a, h, c) : b._endSpan(a, h, {
                        status: c.status,
                        statusText: c.statusText,
                        url: f
                    })
                }

                function k(a, c) {
                    try {
                        let b = c.clone().body;
                        if (b) {
                            let d = b.getReader(),
                                e = () => {
                                    d.read().then(({
                                        done: b
                                    }) => {
                                        b ? j(a, c) : e()
                                    }, b => {
                                        i(a, b)
                                    })
                                };
                            e()
                        } else j(a, c)
                    } catch (c) {
                        b._diag.error("Failed to read fetch response body", c), b._endSpan(a, h, {
                            status: 0,
                            url: f
                        })
                    }
                    return c
                }

                function l(a, c) {
                    try {
                        i(a, c)
                    } catch (d) {
                        b._diag.error("Failed to end span on fetch error", d), b._endSpan(a, h, {
                            status: c.status || 0,
                            url: f
                        })
                    }
                    throw c
                }
                return b.getConfig().measureRequestSize && (function(...a) {
                    if (a[0] instanceof URL || "string" == typeof a[0]) {
                        let b = a[1];
                        if (!b?.body) return Promise.resolve();
                        if (!(b.body instanceof ReadableStream)) return Promise.resolve(function(a) {
                            return "u" > typeof Document && a instanceof Document ? new XMLSerializer().serializeToString(document).length : "string" == typeof a ? hI(a) : a instanceof Blob ? a.size : a instanceof FormData ? function(a) {
                                let b = 0;
                                for (let [c, d] of a.entries()) b += c.length, d instanceof Blob ? b += d.size : b += d.length;
                                return b
                            }(a) : a instanceof URLSearchParams ? hI(a.toString()) : void 0 !== a.byteLength ? a.byteLength : void hG.warn("unknown body type")
                        }(b.body));
                        {
                            let {
                                body: a,
                                length: c
                            } = function(a) {
                                let b;
                                if (!a.pipeThrough) return hG.warn("Platform has ReadableStream but not pipeThrough!"), {
                                    body: a,
                                    length: Promise.resolve(void 0)
                                };
                                let c = 0,
                                    d = new Promise(a => {
                                        b = a
                                    }),
                                    e = new TransformStream({
                                        start() {},
                                        async transform(a, b) {
                                            let d = await a;
                                            c += d.byteLength, b.enqueue(a)
                                        },
                                        flush() {
                                            b(c)
                                        }
                                    });
                                return {
                                    body: a.pipeThrough(e),
                                    length: d
                                }
                            }(b.body);
                            return b.body = a, c
                        }
                    } {
                        let b = a[0];
                        return b?.body ? b.clone().text().then(a => hI(a)) : Promise.resolve()
                    }
                })(...c).then(a => {
                    a && g.setAttribute("http.request.body.size", a)
                }).catch(a => {
                    b._diag.warn("getFetchBodyLength", a)
                }), gM.f.with(gN.f.setSpan(gM.f.active(), g), () => (b._callRequestHook(g, d), b._addHeaders(d, f), b._tasksCount++, a.apply(e, d instanceof Request ? [d] : [f, d]).then(k.bind(e, g), l.bind(e, g))))
            }
        }
    }
    _applyAttributesAfterFetch(a, b, c) {
        let d = this.getConfig().applyCustomAttributesOnSpan;
        d && hj(() => d(a, b, c), a => {
            a && this._diag.error("applyCustomAttributesOnSpan", a)
        }, !0)
    }
    _callRequestHook(a, b) {
        let c = this.getConfig().requestHook;
        c && hj(() => c(a, b), a => {
            a && this._diag.error("requestHook", a)
        }, !0)
    }
    _prepareSpanData(a) {
        let b = hk.G(),
            c = [];
        if ("function" != typeof PerformanceObserver) return {
            entries: c,
            startTime: b,
            spanUrl: a
        };
        let d = new PerformanceObserver(b => {
            b.getEntries().forEach(b => {
                "fetch" === b.initiatorType && b.name === a && c.push(b)
            })
        });
        return d.observe({
            entryTypes: ["resource"]
        }), {
            entries: c,
            observer: d,
            startTime: b,
            spanUrl: a
        }
    }
    enable() {
        if (!hM) return void this._diag.warn("this instrumentation is intended for web usage only, it does not instrument server-side fetch()");
        if (!this._isEnabled) {
            if (this._isFetchPatched) {
                this._diag.debug("fetch constructor already patched"), this._isEnabled = !0;
                return
            }
            try {
                this._wrap(globalThis, "fetch", this._patchConstructor()), this._isFetchPatched = !0, this._isEnabled = !0
            } catch (a) {
                this._diag.warn("Failed to patch globalThis.fetch; instrumentation will not be enabled. Another script may have locked globalThis.fetch via Object.defineProperty.", a)
            }
        }
    }
    disable() {
        !hM || this._isEnabled && (this._isEnabled = !1, this._usedResources = new WeakSet)
    }
}
let hO = ["fetchInstrumentationOptions", "xhrInstrumentationOptions"];

function hP(a = {}) {
    var b;
    return (null == (b = a.attributes) ? void 0 : b.isSampled) === "true"
}(V = ae || (ae = {}))[V.NOT_RECORD = 0] = "NOT_RECORD", V[V.RECORD = 1] = "RECORD", V[V.RECORD_AND_SAMPLED = 2] = "RECORD_AND_SAMPLED";
var hQ = a.i(708331),
    hR = a.i(131007),
    hS = a.i(57271);
let hT = (0, hS.z)("OpenTelemetry SDK Context Key SUPPRESS_TRACING"),
    hU = "[_0-9a-z-*/]",
    hV = `[a-z]${hU}{0,255}`,
    hW = `[a-z0-9]${hU}{0,240}@[a-z]${hU}{0,13}`,
    hX = RegExp(`^(?:${hV}|${hW})$`),
    hY = /^[ -~]{0,255}[!-~]$/,
    hZ = /,|=/;

function h$(a) {
    return hY.test(a) && !hZ.test(a)
}
class h_ {
    _length;
    _rawTraceState;
    _internalState;
    constructor(a) {
        this._rawTraceState = "string" == typeof a ? a : "", this._length = this._rawTraceState.length
    }
    set(a, b) {
        if (!hX.test(a) || !h$(b)) return this;
        let c = this._getState(),
            d = c.get(a),
            e = this._length;
        if ("string" == typeof d ? e += b.length - d.length : e += a.length + b.length + (c.size > 0 ? 2 : 1), e > 512) return this;
        let f = new Map(c);
        return f.delete(a), f.set(a, b), this._fromState(f, e)
    }
    unset(a) {
        let b = this._getState(),
            c = b.get(a);
        if ("string" != typeof c) return this;
        let d = this._length - (a.length + c.length + 1);
        b.size > 1 && (d -= 1);
        let e = new Map(b);
        return e.delete(a), this._fromState(e, d)
    }
    get(a) {
        return this._getState().get(a)
    }
    serialize() {
        let a = "",
            b = 0;
        for (let c of this._getState()) b > 0 && (a = "," + a), a = `${c[0]}=${c[1]}` + a, b++;
        return a
    }
    _getState() {
        if (this._internalState) return this._internalState;
        let a = this._rawTraceState.split(","),
            b = new Map,
            c = 0;
        for (let d of a) {
            let a = d.trim(),
                e = a.indexOf("=");
            if (-1 === e) continue;
            let f = a.slice(0, e),
                g = a.slice(e + 1);
            if (!hX.test(f) || !h$(g)) continue;
            let h = c + a.length + +(b.size > 0);
            if (!(h > 512) && (b.set(f, g), c = h, b.size >= 32)) break
        }
        return this._length = c, this._internalState = new Map(Array.from(b.entries()).reverse()), this._internalState
    }
    _fromState(a, b) {
        let c = Object.create(h_.prototype);
        return c._internalState = a, c._length = b, c
    }
}
let h0 = "traceparent",
    h1 = "tracestate",
    h2 = RegExp("^\\s?((?!ff)[\\da-f]{2})-((?![0]{32})[\\da-f]{32})-((?![0]{16})[\\da-f]{16})-([\\da-f]{2})(-.*)?\\s?$");
class h3 {
    inject(a, b, c) {
        let d = gN.f.getSpanContext(a);
        if (!d || !0 === a.getValue(hT) || !(0, hQ.e)(d)) return;
        let e = `00-${d.traceId}-${d.spanId}-0${Number(d.traceFlags||hR.f.NONE).toString(16)}`;
        c.set(b, h0, e), d.traceState && c.set(b, h1, d.traceState.serialize())
    }
    extract(a, b, c) {
        let d, e = c.get(b, h0);
        if (!e) return a;
        let f = Array.isArray(e) ? e[0] : e;
        if ("string" != typeof f) return a;
        let g = (d = h2.exec(f)) && ("00" !== d[1] || !d[5]) ? {
            traceId: d[2],
            spanId: d[3],
            traceFlags: parseInt(d[4], 16)
        } : null;
        if (!g) return a;
        g.isRemote = !0;
        let h = c.get(b, h1);
        if (h) {
            let a = Array.isArray(h) ? h.join(",") : h;
            g.traceState = new h_("string" == typeof a ? a : void 0)
        }
        return gN.f.setSpanContext(a, g)
    }
    fields() {
        return [h0, h1]
    }
}
let h4 = {
        [gx.u]: "opentelemetry",
        "process.runtime.name": "browser",
        [gx.a]: gx.Z,
        [gx.I]: "2.9.0"
    },
    h5 = a => null !== a && "object" == typeof a && "function" == typeof a.then;
class h6 {
    _rawAttributes;
    _asyncAttributesPending = !1;
    _schemaUrl;
    _memoizedAttributes;
    static FromAttributeList(a, b) {
        let c = new h6({}, b);
        return c._rawAttributes = h8(a), c._asyncAttributesPending = a.filter(([a, b]) => h5(b)).length > 0, c
    }
    constructor(a, b) {
        let c = a.attributes ?? {};
        this._rawAttributes = Object.entries(c).map(([a, b]) => (h5(b) && (this._asyncAttributesPending = !0), [a, b])), this._rawAttributes = h8(this._rawAttributes), this._schemaUrl = function(a) {
            if ("string" == typeof a || void 0 === a) return a;
            gO.f.warn("Schema URL must be string or undefined, got %s. Schema URL will be ignored.", a)
        }(b?.schemaUrl)
    }
    get asyncAttributesPending() {
        return this._asyncAttributesPending
    }
    async waitForAsyncAttributes() {
        if (this.asyncAttributesPending) {
            for (let a = 0; a < this._rawAttributes.length; a++) {
                let [b, c] = this._rawAttributes[a];
                this._rawAttributes[a] = [b, h5(c) ? await c : c]
            }
            this._asyncAttributesPending = !1
        }
    }
    get attributes() {
        if (this.asyncAttributesPending && gO.f.error("Accessing resource attributes before async attributes settled"), this._memoizedAttributes) return this._memoizedAttributes;
        let a = {};
        for (let [b, c] of this._rawAttributes) {
            if (h5(c)) {
                gO.f.debug(`Unsettled resource attribute ${b} skipped`);
                continue
            }
            null != c && (a[b] ??= c)
        }
        return this._asyncAttributesPending || (this._memoizedAttributes = a), a
    }
    getRawAttributes() {
        return this._rawAttributes
    }
    get schemaUrl() {
        return this._schemaUrl
    }
    merge(a) {
        var b, c;
        let d, e, f;
        if (null == a) return this;
        let g = (b = this, c = a, d = b?.schemaUrl, f = void 0 === (e = c?.schemaUrl) || "" === e, void 0 === d || "" === d ? e : f || d === e ? d : void gO.f.warn('Schema URL merge conflict: old resource has "%s", updating resource has "%s". Resulting resource will have undefined Schema URL.', d, e));
        return h6.FromAttributeList([...a.getRawAttributes(), ...this.getRawAttributes()], g ? {
            schemaUrl: g
        } : void 0)
    }
}

function h7(a, b) {
    return h6.FromAttributeList(Object.entries(a), b)
}

function h8(a) {
    return a.map(([a, b]) => h5(b) ? [a, b.catch(b => {
        gO.f.debug("promise rejection for resource attribute: %s - %s", a, b)
    })] : [a, b])
}

function h9(a) {}
class ia {
    _promise;
    _resolve;
    _reject;
    constructor() {
        this._promise = new Promise((a, b) => {
            this._resolve = a, this._reject = b
        })
    }
    get promise() {
        return this._promise
    }
    resolve(a) {
        this._resolve(a)
    }
    reject(a) {
        this._reject(a)
    }
}
class ib {
    _isCalled = !1;
    _deferred = new ia;
    _callback;
    _that;
    constructor(a, b) {
        this._callback = a, this._that = b
    }
    get isCalled() {
        return this._isCalled
    }
    get promise() {
        return this._deferred.promise
    }
    call(...a) {
        if (!this._isCalled) {
            this._isCalled = !0;
            try {
                Promise.resolve(this._callback.call(this._that, ...a)).then(a => this._deferred.resolve(a), a => this._deferred.reject(a))
            } catch (a) {
                this._deferred.reject(a)
            }
        }
        return this._deferred.promise
    }
}

function ic(a) {
    try {
        var b;
        gO.f.error((b = a, "string" == typeof b ? b : JSON.stringify(function(a) {
            let b = {},
                c = a;
            for (; null !== c;) Object.getOwnPropertyNames(c).forEach(a => {
                if (b[a]) return;
                let d = c[a];
                d && (b[a] = String(d))
            }), c = Object.getPrototypeOf(c);
            return b
        }(b))))
    } catch {}
}(W = af || (af = {}))[W.SUCCESS = 0] = "SUCCESS", W[W.FAILED = 1] = "FAILED";
let id = (0, hS.z)("OpenTelemetry SDK Context Key SUPPRESS_TRACING");

function ie(a) {
    return !0 === a.getValue(id)
}
let ig = "otel.span.sampling_result",
    ih = new Map;
class ii {
    processedSpans;
    queueSize;
    queueSizeCallback;
    standardAttrs;
    droppedAttrs;
    constructor(a, b, c) {
        let d = ih.get(a) ?? 0;
        if (ih.set(a, d + 1), this.standardAttrs = {
                "otel.component.type": a,
                "otel.component.name": `${a}/${d}`
            }, this.droppedAttrs = {
                ...this.standardAttrs,
                [gx.Q]: "queue_full"
            }, this.processedSpans = b.createCounter("otel.sdk.processor.span.processed", {
                unit: "{span}",
                description: "The number of spans for which the processing has finished, either successful or failed."
            }), c) {
            let {
                capacity: a,
                getQueueSize: d
            } = c;
            b.createUpDownCounter("otel.sdk.processor.span.queue.capacity", {
                unit: "{span}",
                description: "The maximum number of spans the queue of a given instance of an SDK span processor can hold."
            }).add(a, this.standardAttrs), this.queueSize = b.createObservableUpDownCounter("otel.sdk.processor.span.queue.size", {
                unit: "{span}",
                description: "The number of spans in the queue of a given instance of an SDK span processor."
            }), this.queueSizeCallback = a => a.observe(d(), this.standardAttrs), this.queueSize.addCallback(this.queueSizeCallback)
        }
    }
    dropSpans(a) {
        this.processedSpans.add(a, this.droppedAttrs)
    }
    finishSpans(a, b) {
        if (!b) return void this.processedSpans.add(a, this.standardAttrs);
        let c = {
            ...this.standardAttrs,
            [gx.Q]: b.name
        };
        this.processedSpans.add(a, c)
    }
    shutdown() {
        this.queueSize && this.queueSizeCallback && this.queueSize.removeCallback(this.queueSizeCallback)
    }
}
class ij {
    _maxExportBatchSize;
    _maxQueueSize;
    _scheduledDelayMillis;
    _exportTimeoutMillis;
    _exporter;
    _metrics;
    _isExporting = !1;
    _finishedSpans = [];
    _timer;
    _shutdownOnce;
    _droppedSpansCount = 0;
    constructor(a) {
        this._exporter = a.exporter, this._maxExportBatchSize = a.maxExportBatchSize ?? 512, this._maxQueueSize = a.maxQueueSize ?? 2048, this._scheduledDelayMillis = a.scheduledDelayMillis ?? 5e3, this._exportTimeoutMillis = a.exportTimeoutMillis ?? 3e4, this._shutdownOnce = new ib(this._shutdown, this), this._maxExportBatchSize > this._maxQueueSize && (gO.f.warn("BatchSpanProcessor: maxExportBatchSize must be smaller or equal to maxQueueSize, setting maxExportBatchSize to match maxQueueSize"), this._maxExportBatchSize = this._maxQueueSize);
        let b = a.selfObsMeterProvider ? a.selfObsMeterProvider.getMeter("@opentelemetry/sdk-trace") : gR;
        this._metrics = new ii("batching_span_processor", b, {
            capacity: this._maxQueueSize,
            getQueueSize: () => this._finishedSpans.length
        })
    }
    forceFlush() {
        return this._shutdownOnce.isCalled ? this._shutdownOnce.promise : this._flushAll()
    }
    onStart(a, b) {}
    onEnd(a) {
        this._shutdownOnce.isCalled || (a.spanContext().traceFlags & hR.f.SAMPLED) != 0 && this._addToBuffer(a)
    }
    shutdown() {
        return this._shutdownOnce.call()
    }
    _shutdown() {
        return Promise.resolve().then(() => this.onShutdown()).then(() => this._flushAll()).then(() => (this._metrics.shutdown(), this._exporter.shutdown()))
    }
    _addToBuffer(a) {
        if (this._finishedSpans.length >= this._maxQueueSize) {
            0 === this._droppedSpansCount && gO.f.debug("maxQueueSize reached, dropping spans"), this._droppedSpansCount++, this._metrics.dropSpans(1);
            return
        }
        this._droppedSpansCount > 0 && (gO.f.warn(`Dropped ${this._droppedSpansCount} spans because maxQueueSize reached`), this._droppedSpansCount = 0), this._finishedSpans.push(a), this._maybeStartTimer()
    }
    _flushAll() {
        return new Promise((a, b) => {
            let c = [],
                d = Math.ceil(this._finishedSpans.length / this._maxExportBatchSize);
            for (let a = 0; a < d; a++) c.push(this._flushOneBatch());
            Promise.all(c).then(() => {
                a()
            }).catch(b)
        })
    }
    _flushOneBatch() {
        return (this._clearTimer(), 0 === this._finishedSpans.length) ? Promise.resolve() : new Promise((a, b) => {
            let c = setTimeout(() => {
                b(Error("Timeout"))
            }, this._exportTimeoutMillis);
            gM.f.with(gM.f.active().setValue(id, !0), () => {
                let d;
                this._finishedSpans.length <= this._maxExportBatchSize ? (d = this._finishedSpans, this._finishedSpans = []) : d = this._finishedSpans.splice(0, this._maxExportBatchSize);
                let e = () => this._exporter.export(d, e => {
                        clearTimeout(c), this._metrics.finishSpans(d.length, e.error), e.code === af.SUCCESS ? a() : b(e.error ?? Error("BatchSpanProcessor: span export failed"))
                    }),
                    f = null;
                for (let a = 0, b = d.length; a < b; a++) {
                    let b = d[a];
                    b.resource.asyncAttributesPending && b.resource.waitForAsyncAttributes && (f ??= []).push(b.resource.waitForAsyncAttributes())
                }
                null === f ? e() : Promise.all(f).then(e, a => {
                    ic(a), b(a)
                })
            })
        })
    }
    _maybeStartTimer() {
        if (this._isExporting) return;
        let a = () => {
            this._isExporting = !0, this._flushOneBatch().finally(() => {
                this._isExporting = !1, this._finishedSpans.length > 0 && (this._clearTimer(), this._maybeStartTimer())
            }).catch(a => {
                this._isExporting = !1, ic(a)
            })
        };
        if (this._finishedSpans.length >= this._maxExportBatchSize) return a();
        void 0 === this._timer && (this._timer = setTimeout(() => a(), this._scheduledDelayMillis), "number" != typeof this._timer && this._timer.unref())
    }
    _clearTimer() {
        void 0 !== this._timer && (clearTimeout(this._timer), this._timer = void 0)
    }
}
class ik extends ij {
    _visibilityChangeListener;
    _pageHideListener;
    constructor(a) {
        super(a), this.onInit(a)
    }
    onInit(a) {
        !0 !== a.disableAutoFlushOnDocumentHide && "u" > typeof document && (this._visibilityChangeListener = () => {
            "hidden" === document.visibilityState && this.forceFlush().catch(a => {
                ic(a)
            })
        }, this._pageHideListener = () => {
            this.forceFlush().catch(a => {
                ic(a)
            })
        }, document.addEventListener("visibilitychange", this._visibilityChangeListener), document.addEventListener("pagehide", this._pageHideListener))
    }
    onShutdown() {
        "u" > typeof document && (this._visibilityChangeListener && document.removeEventListener("visibilitychange", this._visibilityChangeListener), this._pageHideListener && document.removeEventListener("pagehide", this._pageHideListener))
    }
}
class il extends ik {
    constructor(a, b) {
        for (let [a, c] of(b || (b = {}), [
                ["maxExportBatchSize", "OTEL_BSP_MAX_EXPORT_BATCH_SIZE"],
                ["maxQueueSize", "OTEL_BSP_MAX_QUEUE_SIZE"],
                ["scheduledDelayMillis", "OTEL_BSP_SCHEDULE_DELAY"],
                ["exportTimeoutMillis", "OTEL_BSP_EXPORT_TIMEOUT"]
            ]))
            if (void 0 === b[a]) {
                let d = h9(c);
                void 0 !== d && (b[a] = d)
            } super({
            exporter: a,
            ...b
        })
    }
}
let im = Function.prototype.toString,
    io = im.call(Object),
    ip = Object.getPrototypeOf,
    iq = Object.prototype,
    ir = iq.hasOwnProperty,
    is = Symbol ? Symbol.toStringTag : void 0,
    it = iq.toString;

function iu(a) {
    var b, c, d;
    if (null == (b = a) || "object" != typeof b || "[object Object]" !== (null == (c = a) ? void 0 === c ? "[object Undefined]" : "[object Null]" : is && is in Object(c) ? function(a) {
            let b = ir.call(a, is),
                c = a[is],
                d = !1;
            try {
                a[is] = void 0, d = !0
            } catch {}
            let e = it.call(a);
            return d && (b ? a[is] = c : delete a[is]), e
        }(c) : (d = c, it.call(d)))) return !1;
    let e = ip(a);
    if (null === e) return !0;
    let f = ir.call(e, "constructor") && e.constructor;
    return "function" == typeof f && f instanceof f && im.call(f) === io
}

function iv(a) {
    return ix(a) ? a.slice() : a
}

function iw(a, b, c) {
    let d = c.get(a[b]) || [];
    for (let c = 0, e = d.length; c < e; c++) {
        let e = d[c];
        if (e.key === b && e.obj === a) return !0
    }
    return !1
}

function ix(a) {
    return Array.isArray(a)
}

function iy(a) {
    return "function" == typeof a
}

function iz(a) {
    return !iA(a) && !ix(a) && !iy(a) && "object" == typeof a
}

function iA(a) {
    return "string" == typeof a || "number" == typeof a || "boolean" == typeof a || void 0 === a || a instanceof Date || a instanceof RegExp || null === a
}
class iB {
    shouldSample() {
        return {
            decision: ae.NOT_RECORD
        }
    }
    toString() {
        return "AlwaysOffSampler"
    }
}
class iC {
    shouldSample() {
        return {
            decision: ae.RECORD_AND_SAMPLED
        }
    }
    toString() {
        return "AlwaysOnSampler"
    }
}
class iD {
    _root;
    _remoteParentSampled;
    _remoteParentNotSampled;
    _localParentSampled;
    _localParentNotSampled;
    constructor(a) {
        this._root = a.root, this._root || (ic(Error("ParentBasedSampler must have a root sampler configured")), this._root = new iC), this._remoteParentSampled = a.remoteParentSampled ?? new iC, this._remoteParentNotSampled = a.remoteParentNotSampled ?? new iB, this._localParentSampled = a.localParentSampled ?? new iC, this._localParentNotSampled = a.localParentNotSampled ?? new iB
    }
    shouldSample(a, b, c, d, e, f) {
        let g = gN.f.getSpanContext(a);
        return g && (0, hQ.e)(g) ? g.isRemote ? g.traceFlags & hR.f.SAMPLED ? this._remoteParentSampled.shouldSample(a, b, c, d, e, f) : this._remoteParentNotSampled.shouldSample(a, b, c, d, e, f) : g.traceFlags & hR.f.SAMPLED ? this._localParentSampled.shouldSample(a, b, c, d, e, f) : this._localParentNotSampled.shouldSample(a, b, c, d, e, f) : this._root.shouldSample(a, b, c, d, e, f)
    }
    toString() {
        return `ParentBased{root=${this._root.toString()}, remoteParentSampled=${this._remoteParentSampled.toString()}, remoteParentNotSampled=${this._remoteParentNotSampled.toString()}, localParentSampled=${this._localParentSampled.toString()}, localParentNotSampled=${this._localParentNotSampled.toString()}}`
    }
}
class iE {
    _ratio;
    _upperBound;
    constructor(a = 0) {
        this._ratio = this._normalize(a), this._upperBound = 1 === this._ratio ? 0x100000000 : Math.floor(0xffffffff * this._ratio)
    }
    shouldSample(a, b) {
        return {
            decision: (0, hQ.k)(b) && this._accumulate(b) < this._upperBound ? ae.RECORD_AND_SAMPLED : ae.NOT_RECORD
        }
    }
    toString() {
        return `TraceIdRatioBased{${this._ratio}}`
    }
    _normalize(a) {
        return "number" != typeof a || isNaN(a) ? 0 : a >= 1 ? 1 : a <= 0 ? 0 : a
    }
    _accumulate(a) {
        let b = 0;
        for (let c = 0; c < 32; c += 8) {
            let d = 0;
            for (let b = 0; b < 8; b++) {
                let e = a.charCodeAt(c + b);
                d = d << 4 | (e < 58 ? e - 48 : e < 71 ? e - 55 : e - 87)
            }
            b = (b ^ d) >>> 0
        }
        return b
    }
}

function iF() {
    let a = h9("OTEL_TRACES_SAMPLER_ARG");
    return null == a ? (gO.f.error("OTEL_TRACES_SAMPLER_ARG is blank, defaulting to 1."), 1) : a < 0 || a > 1 ? (gO.f.error(`OTEL_TRACES_SAMPLER_ARG=${a} was given, but it is out of range ([0..1]), defaulting to 1.`), 1) : a
}(X = ag || (ag = {})).AlwaysOff = "always_off", X.AlwaysOn = "always_on", X.ParentBasedAlwaysOff = "parentbased_always_off", X.ParentBasedAlwaysOn = "parentbased_always_on", X.ParentBasedTraceIdRatio = "parentbased_traceidratio", X.TraceIdRatio = "traceidratio";
let iG = {
        [gx.u]: "opentelemetry",
        "process.runtime.name": "browser",
        [gx.a]: gx.Z,
        [gx.I]: "2.12.0"
    },
    iH = a => null !== a && "object" == typeof a && "function" == typeof a.then;
class iI {
    _rawAttributes;
    _asyncAttributesPending = !1;
    _schemaUrl;
    _memoizedAttributes;
    static FromAttributeList(a, b) {
        let c = new iI({}, b);
        return c._rawAttributes = iJ(a), c._asyncAttributesPending = a.filter(([a, b]) => iH(b)).length > 0, c
    }
    constructor(a, b) {
        let c = a.attributes ?? {};
        this._rawAttributes = Object.entries(c).map(([a, b]) => (iH(b) && (this._asyncAttributesPending = !0), [a, b])), this._rawAttributes = iJ(this._rawAttributes), this._schemaUrl = function(a) {
            if ("string" == typeof a || void 0 === a) return a;
            gO.f.warn("Schema URL must be string or undefined, got %s. Schema URL will be ignored.", a)
        }(b?.schemaUrl)
    }
    get asyncAttributesPending() {
        return this._asyncAttributesPending
    }
    async waitForAsyncAttributes() {
        if (this.asyncAttributesPending) {
            for (let a = 0; a < this._rawAttributes.length; a++) {
                let [b, c] = this._rawAttributes[a];
                this._rawAttributes[a] = [b, iH(c) ? await c : c]
            }
            this._asyncAttributesPending = !1
        }
    }
    get attributes() {
        if (this.asyncAttributesPending && gO.f.error("Accessing resource attributes before async attributes settled"), this._memoizedAttributes) return this._memoizedAttributes;
        let a = {};
        for (let [b, c] of this._rawAttributes) {
            if (iH(c)) {
                gO.f.debug(`Unsettled resource attribute ${b} skipped`);
                continue
            }
            null != c && (a[b] ??= c)
        }
        return this._asyncAttributesPending || (this._memoizedAttributes = a), a
    }
    getRawAttributes() {
        return this._rawAttributes
    }
    get schemaUrl() {
        return this._schemaUrl
    }
    merge(a) {
        var b, c;
        let d, e, f;
        if (null == a) return this;
        let g = (b = this, c = a, d = b?.schemaUrl, f = void 0 === (e = c?.schemaUrl) || "" === e, void 0 === d || "" === d ? e : f || d === e ? d : void gO.f.warn('Schema URL merge conflict: old resource has "%s", updating resource has "%s". Resulting resource will have undefined Schema URL.', d, e));
        return iI.FromAttributeList([...a.getRawAttributes(), ...this.getRawAttributes()], g ? {
            schemaUrl: g
        } : void 0)
    }
}

function iJ(a) {
    return a.map(([a, b]) => iH(b) ? [a, b.catch(b => {
        gO.f.debug("promise rejection for resource attribute: %s - %s", a, b)
    })] : [a, b])
}(Y = ah || (ah = {}))[Y.NOT_RECORD = 0] = "NOT_RECORD", Y[Y.RECORD = 1] = "RECORD", Y[Y.RECORD_AND_SAMPLED = 2] = "RECORD_AND_SAMPLED";
var iK = a.i(466540);

function iL(a) {
    let b = {};
    if ("object" != typeof a || null == a) return b;
    for (let d in a) {
        var c;
        if (!Object.prototype.hasOwnProperty.call(a, d)) continue;
        if ("string" != typeof(c = d) || "" === c) {
            gO.f.warn(`Invalid attribute key: ${d}`);
            continue
        }
        let e = a[d];
        if (!iM(e)) {
            gO.f.warn(`Invalid attribute value set for key: ${d}`);
            continue
        }
        Array.isArray(e) ? b[d] = e.slice() : b[d] = e
    }
    return b
}

function iM(a) {
    return null == a || (Array.isArray(a) ? function(a) {
        let b;
        for (let c of a) {
            if (null == c) continue;
            let a = typeof c;
            if (a !== b) {
                if (!b && iN(a)) {
                    b = a;
                    continue
                }
                return !1
            }
        }
        return !0
    }(a) : iN(typeof a))
}

function iN(a) {
    switch (a) {
        case "number":
        case "boolean":
        case "string":
            return !0
    }
    return !1
}
let iO = performance;

function iP(a) {
    return [Math.trunc(a / 1e3), Math.round(a % 1e3 * 1e6)]
}

function iQ(a) {
    return Array.isArray(a) && 2 === a.length && "number" == typeof a[0] && "number" == typeof a[1]
}

function iR(a) {
    return iQ(a) || "number" == typeof a || a instanceof Date
}

function iS(a, b) {
    let c = [a[0] + b[0], a[1] + b[1]];
    return c[1] >= 1e9 && (c[1] -= 1e9, c[0] += 1), c
}
let iT = Symbol.for("nodejs.util.inspect.custom");

function iU(a) {
    let b = {};
    for (let [c, d] of a.getRawAttributes()) "function" != typeof d?.then && null != d && (b[c] ??= d);
    return b
}

function iV(a, b, c, d, e) {
    if ("number" == typeof c && c < 0) {
        let b = `[${a}]`;
        return d?.stylize ? d.stylize(b, "special") : b
    }
    if ("function" != typeof e || !d) return b;
    let f = {
        ...d,
        depth: null == d.depth ? d.depth : d.depth - 1
    };
    return `${a} ${e(b,f)}`
}
class iW {
    _spanContext;
    kind;
    parentSpanContext;
    attributes = {};
    links = [];
    events = [];
    startTime;
    resource;
    instrumentationScope;
    _droppedAttributesCount = 0;
    _droppedEventsCount = 0;
    _droppedLinksCount = 0;
    _attributesCount = 0;
    name;
    status = {
        code: ab.UNSET
    };
    endTime = [0, 0];
    _ended = !1;
    _duration = [-1, -1];
    _spanProcessor;
    _spanLimits;
    _attributeValueLengthLimit;
    _recordEndMetrics;
    _performanceStartTime;
    _performanceOffset;
    _startTimeProvided;
    constructor(a) {
        let b = Date.now();
        if (this._spanContext = a.spanContext, this._performanceStartTime = iO.now(), this._performanceOffset = b - (this._performanceStartTime + iO.timeOrigin), this._startTimeProvided = null != a.startTime, this._spanLimits = a.spanLimits, this._attributeValueLengthLimit = this._spanLimits.attributeValueLengthLimit ?? 0, this._spanProcessor = a.spanProcessor, this.name = a.name, this.parentSpanContext = a.parentSpanContext, this.kind = a.kind, a.links)
            for (let b of a.links) this.addLink(b);
        this.startTime = this._getTime(a.startTime ?? b), this.resource = a.resource, this.instrumentationScope = a.scope, this._recordEndMetrics = a.recordEndMetrics, null != a.attributes && this.setAttributes(a.attributes), this._spanProcessor.onStart(this, a.context)
    }
    spanContext() {
        return this._spanContext
    }
    setAttribute(a, b) {
        if (null == b || this._isSpanEnded()) return this;
        if (0 === a.length) return gO.f.warn(`Invalid attribute key: ${a}`), this;
        if (!iM(b)) return gO.f.warn(`Invalid attribute value set for key: ${a}`), this;
        let {
            attributeCountLimit: c
        } = this._spanLimits, d = !Object.prototype.hasOwnProperty.call(this.attributes, a);
        return void 0 !== c && this._attributesCount >= c && d ? this._droppedAttributesCount++ : (this.attributes[a] = this._truncateToSize(b), d && this._attributesCount++), this
    }
    setAttributes(a) {
        for (let b in a) Object.prototype.hasOwnProperty.call(a, b) && this.setAttribute(b, a[b]);
        return this
    }
    addEvent(a, b, c) {
        if (this._isSpanEnded()) return this;
        let {
            eventCountLimit: d
        } = this._spanLimits;
        if (0 === d) return gO.f.warn("No events allowed."), this._droppedEventsCount++, this;
        void 0 !== d && this.events.length >= d && (0 === this._droppedEventsCount && gO.f.debug("Dropping extra events."), this.events.shift(), this._droppedEventsCount++), iR(b) && (iR(c) || (c = b), b = void 0);
        let e = iL(b),
            {
                attributePerEventCountLimit: f
            } = this._spanLimits,
            g = {},
            h = 0,
            i = 0;
        for (let a in e) {
            if (!Object.prototype.hasOwnProperty.call(e, a)) continue;
            let b = e[a];
            if (void 0 !== f && i >= f) {
                h++;
                continue
            }
            g[a] = this._truncateToSize(b), i++
        }
        return this.events.push({
            name: a,
            attributes: g,
            time: this._getTime(c),
            droppedAttributesCount: h
        }), this
    }
    addLink(a) {
        if (this._isSpanEnded()) return this;
        let {
            linkCountLimit: b
        } = this._spanLimits;
        if (0 === b) return this._droppedLinksCount++, this;
        void 0 !== b && this.links.length >= b && (0 === this._droppedLinksCount && gO.f.debug("Dropping extra links."), this.links.shift(), this._droppedLinksCount++);
        let {
            attributePerLinkCountLimit: c
        } = this._spanLimits, d = iL(a.attributes), e = {}, f = 0, g = 0;
        for (let a in d) {
            if (!Object.prototype.hasOwnProperty.call(d, a)) continue;
            let b = d[a];
            if (void 0 !== c && g >= c) {
                f++;
                continue
            }
            e[a] = this._truncateToSize(b), g++
        }
        let h = {
            context: a.context
        };
        return g > 0 && (h.attributes = e), f > 0 && (h.droppedAttributesCount = f), this.links.push(h), this
    }
    addLinks(a) {
        for (let b of a) this.addLink(b);
        return this
    }
    setStatus(a) {
        if (this._isSpanEnded() || a.code === ab.UNSET || this.status.code === ab.OK) return this;
        let b = {
            code: a.code
        };
        return a.code === ab.ERROR && ("string" == typeof a.message ? b.message = a.message : null != a.message && gO.f.warn(`Dropping invalid status.message of type '${typeof a.message}', expected 'string'`)), this.status = b, this
    }
    updateName(a) {
        return this._isSpanEnded() || (this.name = a), this
    }
    end(a) {
        var b, c;
        let d, e;
        this._isSpanEnded() ? gO.f.error(`${this.name} ${this._spanContext.traceId}-${this._spanContext.spanId} - You can only call end() on a span once.`) : (this.endTime = this._getTime(a), this._duration = (b = this.startTime, d = (c = this.endTime)[0] - b[0], (e = c[1] - b[1]) < 0 && (d -= 1, e += 1e9), [d, e]), this._duration[0] < 0 && (gO.f.warn("Inconsistent start and end time, startTime > endTime. Setting span duration to 0ms.", this.startTime, this.endTime), this.endTime = this.startTime.slice(), this._duration = [0, 0]), this._droppedEventsCount > 0 && gO.f.warn(`Dropped ${this._droppedEventsCount} events because eventCountLimit reached`), this._droppedLinksCount > 0 && gO.f.warn(`Dropped ${this._droppedLinksCount} links because linkCountLimit reached`), this._spanProcessor.onEnding && this._spanProcessor.onEnding(this), this._recordEndMetrics?.(), this._ended = !0, this._spanProcessor.onEnd(this))
    }
    _getTime(a) {
        if ("number" == typeof a && a <= iO.now()) {
            var b;
            return b = a + this._performanceOffset, iS(iP(iO.timeOrigin), iP("number" == typeof b ? b : iO.now()))
        }
        if ("number" == typeof a) return iP(a);
        if (a instanceof Date) return iP(a.getTime());
        if (iQ(a)) return a;
        if (this._startTimeProvided) return iP(Date.now());
        let c = iO.now() - this._performanceStartTime;
        return iS(this.startTime, iP(c))
    }
    isRecording() {
        return !1 === this._ended
    }
    recordException(a, b) {
        let c = {};
        "string" == typeof a ? c[gx.h] = a : a && (a.code ? c[gx.M] = a.code.toString() : a.name && (c[gx.M] = a.name), a.message && (c[gx.h] = a.message), a.stack && (c[gx.y] = a.stack)), c[gx.M] || c[gx.h] ? this.addEvent("exception", c, b) : gO.f.warn(`Failed to record an exception ${a}`)
    }
    get duration() {
        return this._duration
    }
    get ended() {
        return this._ended
    }
    get droppedAttributesCount() {
        return this._droppedAttributesCount
    }
    get droppedEventsCount() {
        return this._droppedEventsCount
    }
    get droppedLinksCount() {
        return this._droppedLinksCount
    }
    _isSpanEnded() {
        if (this._ended) {
            let a = Error(`Operation attempted on ended Span {traceId: ${this._spanContext.traceId}, spanId: ${this._spanContext.spanId}}`);
            gO.f.warn(`Cannot execute the operation on ended Span {traceId: ${this._spanContext.traceId}, spanId: ${this._spanContext.spanId}}`, a)
        }
        return this._ended
    }
    _truncateToLimitUtil(a, b) {
        return a.length <= b ? a : a.substring(0, b)
    }
    _truncateToSize(a) {
        let b = this._attributeValueLengthLimit;
        return b <= 0 ? (gO.f.warn(`Attribute value limit must be positive, got ${b}`), a) : "string" == typeof a ? this._truncateToLimitUtil(a, b) : Array.isArray(a) ? a.map(a => "string" == typeof a ? this._truncateToLimitUtil(a, b) : a) : a
    } [iT](a, b, c) {
        return iV("SpanImpl", {
            name: this.name,
            kind: this.kind,
            spanContext: this._spanContext,
            parentSpanContext: this.parentSpanContext,
            status: this.status,
            startTime: this.startTime,
            endTime: this.endTime,
            duration: this._duration,
            ended: this._ended,
            attributes: this.attributes,
            events: this.events,
            links: this.links,
            droppedAttributesCount: this._droppedAttributesCount,
            droppedEventsCount: this._droppedEventsCount,
            droppedLinksCount: this._droppedLinksCount,
            instrumentationScope: this.instrumentationScope,
            resource: {
                attributes: iU(this.resource)
            }
        }, a, b, c)
    }
}
class iX {
    startedSpans;
    liveSpans;
    constructor(a) {
        this.startedSpans = a.createCounter("otel.sdk.span.started", {
            unit: "{span}",
            description: "The number of created spans."
        }), this.liveSpans = a.createUpDownCounter("otel.sdk.span.live", {
            unit: "{span}",
            description: "The number of currently live spans."
        })
    }
    startSpan(a, b) {
        var c;
        let d = function(a) {
            switch (a) {
                case ae.RECORD_AND_SAMPLED:
                    return "RECORD_AND_SAMPLE";
                case ae.RECORD:
                    return "RECORD_ONLY";
                case ae.NOT_RECORD:
                    return "DROP"
            }
        }(b);
        if (this.startedSpans.add(1, {
                "otel.span.parent.origin": (c = a) ? c.isRemote ? "remote" : "local" : "none",
                [ig]: d
            }), b === ae.NOT_RECORD) return () => {};
        let e = {
            [ig]: d
        };
        return this.liveSpans.add(1, e), () => {
            this.liveSpans.add(-1, e)
        }
    }
}
class iY {
    _sampler;
    _spanLimits;
    _idGenerator;
    instrumentationScope;
    _resource;
    _spanProcessor;
    _tracerMetrics;
    constructor(a, b) {
        this.instrumentationScope = a, this._sampler = b.sampler, this._spanLimits = b.spanLimits, this._resource = b.resource, this._idGenerator = b.idGenerator, this._spanProcessor = b.spanProcessor;
        let c = b.meterProvider.getMeter("@opentelemetry/sdk-trace", "2.12.0");
        this._tracerMetrics = new iX(c)
    }
    startSpan(a, b = {}, c = gM.f.active()) {
        let d, e, f;
        b.root && (c = gN.f.deleteSpan(c));
        let g = gN.f.getSpan(c);
        if (ie(c)) return gO.f.debug("Instrumentation suppressed, returning Noop Span"), gN.f.wrapSpanContext(iK.c);
        let h = g?.spanContext(),
            i = this._idGenerator.generateSpanId();
        h && gN.f.isSpanContextValid(h) ? (e = h.traceId, f = h.traceState, d = h) : e = this._idGenerator.generateTraceId();
        let j = b.kind ?? aa.INTERNAL,
            k = (b.links ?? []).map(a => ({
                context: a.context,
                attributes: iL(a.attributes)
            })),
            l = iL(b.attributes),
            m = this._sampler.shouldSample(c, e, a, j, l, k),
            n = this._tracerMetrics.startSpan(h, m.decision);
        f = m.traceState ?? f;
        let o = {
            traceId: e,
            spanId: i,
            traceFlags: m.decision === ah.RECORD_AND_SAMPLED ? hR.f.SAMPLED : hR.f.NONE,
            traceState: f
        };
        if (m.decision === ah.NOT_RECORD) return gO.f.debug("Recording is off, propagating context in a non-recording span"), gN.f.wrapSpanContext(o);
        let p = iL(Object.assign(l, m.attributes));
        return new iW({
            resource: this._resource,
            scope: this.instrumentationScope,
            context: c,
            spanContext: o,
            name: a,
            kind: j,
            links: k,
            parentSpanContext: d,
            attributes: p,
            startTime: b.startTime,
            spanProcessor: this._spanProcessor,
            spanLimits: this._spanLimits,
            recordEndMetrics: n
        })
    }
    startActiveSpan(a, b, c, d) {
        let e, f, g;
        if (arguments.length < 2) return;
        2 == arguments.length ? g = b : 3 == arguments.length ? (e = b, g = c) : (e = b, f = c, g = d);
        let h = f ?? gM.f.active(),
            i = this.startSpan(a, e, h),
            j = gN.f.setSpan(h, i);
        return gM.f.with(j, g, void 0, i)
    } [iT](a, b, c) {
        return iV("Tracer", {
            instrumentationScope: this.instrumentationScope,
            resource: {
                attributes: iU(this._resource)
            },
            spanLimits: this._spanLimits
        }, a, b, c)
    }
}
class iZ {
    _spanProcessors;
    constructor(a) {
        this._spanProcessors = a
    }
    forceFlush() {
        let a = [];
        for (let b of this._spanProcessors) a.push(b.forceFlush());
        return new Promise(b => {
            Promise.all(a).then(() => {
                b()
            }).catch(a => {
                ic(a || Error("MultiSpanProcessor: forceFlush failed")), b()
            })
        })
    }
    onStart(a, b) {
        for (let c of this._spanProcessors) c.onStart(a, b)
    }
    onEnding(a) {
        for (let b of this._spanProcessors) b.onEnding && b.onEnding(a)
    }
    onEnd(a) {
        for (let b of this._spanProcessors) b.onEnd(a)
    }
    shutdown() {
        let a = [];
        for (let b of this._spanProcessors) a.push(b.shutdown());
        return new Promise((b, c) => {
            Promise.all(a).then(() => {
                b()
            }, c)
        })
    }
}
let i$ = new Uint8Array(16),
    i_ = new Uint8Array(8),
    i0 = Array.from({
        length: 256
    }, (a, b) => b.toString(16).padStart(2, "0"));

function i1(a) {
    for (let b = 0; b < a.length; b++) a[b] = 256 * Math.random() >>> 0;
    for (let b = 0; b < a.length; b++)
        if (a[b] > 0) return;
    a[a.length - 1] = 1
}

function i2(a) {
    let b = "";
    for (let c = 0; c < a.length; c++) b += i0[a[c]];
    return b
}
class i3 {
    generateTraceId() {
        return i1(i$), i2(i$)
    }
    generateSpanId() {
        return i1(i_), i2(i_)
    }
}(Z = ai || (ai = {}))[Z.resolved = 0] = "resolved", Z[Z.timeout = 1] = "timeout", Z[Z.error = 2] = "error", Z[Z.unresolved = 3] = "unresolved";
class i4 {
    _resource;
    _activeSpanProcessor;
    _forceFlushTimeoutMillis;
    _tracerOptions;
    _tracers = new Map;
    constructor(a = {}) {
        var b;
        this._forceFlushTimeoutMillis = a.forceFlushTimeoutMillis ?? 3e4, this._resource = a.resource ?? (b = {
            [gx.x]: function() {
                if (void 0 === G) try {
                    let a = globalThis.process.argv0;
                    G = a ? `unknown_service:${a}` : "unknown_service"
                } catch {
                    G = "unknown_service"
                }
                return G
            }(),
            [gx.a]: iG[gx.a],
            [gx.u]: iG[gx.u],
            [gx.I]: iG[gx.I]
        }, iI.FromAttributeList(Object.entries(b), void 0));
        let c = a.spanProcessors ?? [];
        this._activeSpanProcessor = new iZ(c), this._tracerOptions = {
            resource: this._resource,
            sampler: a.sampler ?? new iD({
                root: new iC
            }),
            spanLimits: {
                attributeCountLimit: a.spanLimits?.attributeCountLimit ?? 128,
                attributeValueLengthLimit: a.spanLimits?.attributeValueLengthLimit ?? 1 / 0,
                eventCountLimit: a.spanLimits?.eventCountLimit ?? 128,
                linkCountLimit: a.spanLimits?.linkCountLimit ?? 128,
                attributePerEventCountLimit: a.spanLimits?.attributePerEventCountLimit ?? 128,
                attributePerLinkCountLimit: a.spanLimits?.attributePerLinkCountLimit ?? 128
            },
            idGenerator: a.idGenerator || new i3,
            spanProcessor: this._activeSpanProcessor,
            meterProvider: a.meterProvider ?? {
                getMeter: () => gR
            }
        }
    }
    getTracer(a, b, c) {
        let d = `${a}@${b||""}:${c?.schemaUrl||""}`;
        return this._tracers.has(d) || this._tracers.set(d, new iY({
            name: a,
            version: b,
            schemaUrl: c?.schemaUrl
        }, this._tracerOptions)), this._tracers.get(d)
    }
    forceFlush(a) {
        let b = a?.timeoutMillis ?? this._forceFlushTimeoutMillis,
            c = this._activeSpanProcessor._spanProcessors.map(a => new Promise(c => {
                let d, e = setTimeout(() => {
                    c(Error(`Span processor did not completed within timeout period of ${b} ms`)), d = ai.timeout
                }, b);
                a.forceFlush().then(() => {
                    clearTimeout(e), d !== ai.timeout && c(d = ai.resolved)
                }).catch(a => {
                    clearTimeout(e), d = ai.error, c(a)
                })
            }));
        return new Promise((a, b) => {
            Promise.all(c).then(c => {
                let d = c.filter(a => a !== ai.resolved);
                d.length > 0 ? b(d) : a()
            }).catch(a => b([a]))
        })
    }
    shutdown() {
        return this._activeSpanProcessor.shutdown()
    } [iT](a, b, c) {
        let d = this._activeSpanProcessor._spanProcessors;
        return iV("TracerProvider", {
            resource: {
                attributes: iU(this._resource)
            },
            tracers: Array.from(this._tracers.keys()),
            spanProcessors: d.map(a => a.constructor?.name ?? "SpanProcessor")
        }, a, b, c)
    }
}
class i5 extends i4 {
    constructor(a = {}) {
        let b, c = function(...a) {
            let b = a.shift(),
                c = new WeakMap;
            for (; a.length > 0;) b = function a(b, c, d = 0, e) {
                let f;
                if (!(d > 20)) {
                    if (d++, iA(b) || iA(c) || iy(c)) f = iv(c);
                    else if (ix(b)) {
                        if (f = b.slice(), ix(c))
                            for (let a = 0, b = c.length; a < b; a++) f.push(iv(c[a]));
                        else if (iz(c)) {
                            let a = Object.keys(c);
                            for (let b = 0, d = a.length; b < d; b++) {
                                let d = a[b];
                                "__proto__" !== d && "constructor" !== d && "prototype" !== d && (f[d] = iv(c[d]))
                            }
                        }
                    } else if (iz(b))
                        if (iz(c)) {
                            var g, h;
                            if (g = b, h = c, !(iu(g) && iu(h))) return c;
                            f = Object.assign({}, b);
                            let i = Object.keys(c);
                            for (let g = 0, h = i.length; g < h; g++) {
                                let h = i[g];
                                if ("__proto__" === h || "constructor" === h || "prototype" === h) continue;
                                let j = c[h];
                                if (iA(j)) void 0 === j ? delete f[h] : f[h] = j;
                                else {
                                    let g = f[h];
                                    if (iw(b, h, e) || iw(c, h, e)) delete f[h];
                                    else {
                                        if (iz(g) && iz(j)) {
                                            let a = e.get(g) || [],
                                                d = e.get(j) || [];
                                            a.push({
                                                obj: b,
                                                key: h
                                            }), d.push({
                                                obj: c,
                                                key: h
                                            }), e.set(g, a), e.set(j, d)
                                        }
                                        f[h] = a(f[h], j, d, e)
                                    }
                                }
                            }
                        } else f = c;
                    return f
                }
            }(b, a.shift(), 0, c);
            return b
        }({}, {
            sampler: function() {
                let a = ag.ParentBasedAlwaysOn;
                switch (a) {
                    case ag.AlwaysOn:
                        return new iC;
                    case ag.AlwaysOff:
                        return new iB;
                    case ag.ParentBasedAlwaysOn:
                        return new iD({
                            root: new iC
                        });
                    case ag.ParentBasedAlwaysOff:
                        return new iD({
                            root: new iB
                        });
                    case ag.TraceIdRatio:
                        return new iE(iF());
                    case ag.ParentBasedTraceIdRatio:
                        return new iD({
                            root: new iE(iF())
                        });
                    default:
                        return gO.f.error(`OTEL_TRACES_SAMPLER value "${a}" invalid, defaulting to "${ag.ParentBasedAlwaysOn}".`), new iD({
                            root: new iC
                        })
                }
            }(),
            forceFlushTimeoutMillis: 3e4,
            generalLimits: {
                attributeValueLengthLimit: h9("OTEL_ATTRIBUTE_VALUE_LENGTH_LIMIT") ?? 1 / 0,
                attributeCountLimit: h9("OTEL_ATTRIBUTE_COUNT_LIMIT") ?? 128
            },
            spanLimits: {
                attributeValueLengthLimit: h9("OTEL_SPAN_ATTRIBUTE_VALUE_LENGTH_LIMIT") ?? 1 / 0,
                attributeCountLimit: h9("OTEL_SPAN_ATTRIBUTE_COUNT_LIMIT") ?? 128,
                linkCountLimit: h9("OTEL_SPAN_LINK_COUNT_LIMIT") ?? 128,
                eventCountLimit: h9("OTEL_SPAN_EVENT_COUNT_LIMIT") ?? 128,
                attributePerEventCountLimit: h9("OTEL_SPAN_ATTRIBUTE_PER_EVENT_COUNT_LIMIT") ?? 128,
                attributePerLinkCountLimit: h9("OTEL_SPAN_ATTRIBUTE_PER_LINK_COUNT_LIMIT") ?? 128
            }
        }, ((b = Object.assign({}, a.spanLimits)).attributeCountLimit = a.spanLimits?.attributeCountLimit ?? a.generalLimits?.attributeCountLimit ?? h9("OTEL_SPAN_ATTRIBUTE_COUNT_LIMIT") ?? h9("OTEL_ATTRIBUTE_COUNT_LIMIT") ?? 128, b.attributeValueLengthLimit = a.spanLimits?.attributeValueLengthLimit ?? a.generalLimits?.attributeValueLengthLimit ?? h9("OTEL_SPAN_ATTRIBUTE_VALUE_LENGTH_LIMIT") ?? h9("OTEL_ATTRIBUTE_VALUE_LENGTH_LIMIT") ?? 1 / 0, Object.assign({}, a, {
            spanLimits: b
        })));
        delete c.generalLimits, super(c)
    }
}
class i6 {
    _enabled = !1;
    _currentContext = hS.C;
    _bindFunction(a = hS.C, b) {
        let c = this,
            d = function(...d) {
                return c.with(a, () => b.apply(this, d))
            };
        return Object.defineProperty(d, "length", {
            enumerable: !1,
            configurable: !0,
            writable: !1,
            value: b.length
        }), d
    }
    active() {
        return this._currentContext
    }
    bind(a, b) {
        return (void 0 === a && (a = this.active()), "function" == typeof b) ? this._bindFunction(a, b) : b
    }
    disable() {
        return this._currentContext = hS.C, this._enabled = !1, this
    }
    enable() {
        return this._enabled || (this._enabled = !0, this._currentContext = hS.C), this
    }
    with(a, b, c, ...d) {
        let e = this._currentContext;
        this._currentContext = a || hS.C;
        try {
            return b.call(c, ...d)
        } finally {
            this._currentContext = e
        }
    }
}
class i7 {
    _propagators;
    _fields;
    constructor(a = {}) {
        this._propagators = a.propagators ?? [];
        let b = new Set;
        for (let a of this._propagators)
            for (let c of "function" == typeof a.fields ? a.fields() : []) b.add(c);
        this._fields = Array.from(b)
    }
    inject(a, b, c) {
        for (let d of this._propagators) try {
            d.inject(a, b, c)
        } catch (a) {
            gO.f.warn(`Failed to inject with ${d.constructor.name}. Err: ${a.message}`)
        }
    }
    extract(a, b, c) {
        return this._propagators.reduce((a, d) => {
            try {
                return d.extract(a, b, c)
            } catch (a) {
                gO.f.warn(`Failed to extract with ${d.constructor.name}. Err: ${a.message}`)
            }
            return a
        }, a)
    }
    fields() {
        return this._fields.slice()
    }
}
let i8 = "baggage";
var i9 = a.i(681242);

function ja(a, b, c, d) {
    let e = 0;
    for (; e < a.length && c < 180;) {
        let f = a.indexOf(",", e),
            g = -1 === f ? a.length : f,
            h = g - e;
        if (h <= 4096) {
            let f = function(a) {
                let b, c, d;
                if (!a) return;
                let e = a.indexOf(";"),
                    f = -1 === e ? a : a.substring(0, e),
                    g = f.indexOf("=");
                if (g <= 0) return;
                let h = f.substring(0, g).trim(),
                    i = f.substring(g + 1).trim();
                if (h && i) {
                    try {
                        b = decodeURIComponent(h), c = decodeURIComponent(i)
                    } catch {
                        return
                    }
                    if (-1 !== e && e < a.length - 1) {
                        let b = a.substring(e + 1);
                        d = (0, i9.h)(b)
                    }
                    return {
                        key: b,
                        value: c,
                        metadata: d
                    }
                }
            }(a.substring(e, g));
            if (f) {
                let a = +(0 !== c) + h;
                if (d + a > 8192) break;
                b[f.key] = f.metadata ? {
                    value: f.value,
                    metadata: f.metadata
                } : {
                    value: f.value
                }, c++, d += a
            }
        }
        if (-1 === f) break;
        e = f + 1
    }
    return [c, d]
}
class jb {
    inject(a, b, c) {
        let d = gL.f.getBaggage(a);
        if (!d || ie(a)) return;
        let e = d.getAllEntries().map(([a, b]) => {
            let c = `${encodeURIComponent(a)}=${encodeURIComponent(b.value)}`;
            return void 0 !== b.metadata && (c += ";" + b.metadata.toString()), c
        }).filter(a => a.length <= 4096).slice(0, 180).reduce((a, b) => {
            let c = `${a}${""!==a?",":""}${b}`;
            return c.length > 8192 ? a : c
        }, "");
        e.length > 0 && c.set(b, i8, e)
    }
    extract(a, b, c) {
        let d = c.get(b, i8);
        if (!d) return a;
        let e = {},
            f = 0,
            g = 0;
        if (Array.isArray(d))
            for (let a = 0; a < d.length; a++)[f, g] = ja(d[a], e, f, g);
        else [f] = ja(d, e, f, g);
        return 0 === f ? a : gL.f.setBaggage(a, gL.f.createBaggage(e))
    }
    fields() {
        return [i8]
    }
}
let jc = "[_0-9a-z-*/]",
    jd = `[a-z]${jc}{0,255}`,
    je = `[a-z0-9]${jc}{0,240}@[a-z]${jc}{0,13}`,
    jf = RegExp(`^(?:${jd}|${je})$`),
    jg = /^[ -~]{0,255}[!-~]$/,
    jh = /,|=/;

function ji(a) {
    return jg.test(a) && !jh.test(a)
}
class jj {
    _length;
    _rawTraceState;
    _internalState;
    constructor(a) {
        this._rawTraceState = "string" == typeof a ? a : "", this._length = this._rawTraceState.length
    }
    set(a, b) {
        if (!jf.test(a) || !ji(b)) return this;
        let c = this._getState(),
            d = c.get(a),
            e = this._length;
        if ("string" == typeof d ? e += b.length - d.length : e += a.length + b.length + (c.size > 0 ? 2 : 1), e > 512) return this;
        let f = new Map(c);
        return f.delete(a), f.set(a, b), this._fromState(f, e)
    }
    unset(a) {
        let b = this._getState(),
            c = b.get(a);
        if ("string" != typeof c) return this;
        let d = this._length - (a.length + c.length + 1);
        b.size > 1 && (d -= 1);
        let e = new Map(b);
        return e.delete(a), this._fromState(e, d)
    }
    get(a) {
        return this._getState().get(a)
    }
    serialize() {
        let a = "",
            b = 0;
        for (let c of this._getState()) b > 0 && (a = "," + a), a = `${c[0]}=${c[1]}` + a, b++;
        return a
    }
    _getState() {
        if (this._internalState) return this._internalState;
        let a = this._rawTraceState.split(","),
            b = new Map,
            c = 0;
        for (let d of a) {
            let a = d.trim(),
                e = a.indexOf("=");
            if (-1 === e) continue;
            let f = a.slice(0, e),
                g = a.slice(e + 1);
            if (!jf.test(f) || !ji(g)) continue;
            let h = c + a.length + +(b.size > 0);
            if (!(h > 512) && (b.set(f, g), c = h, b.size >= 32)) break
        }
        return this._length = c, this._internalState = new Map(Array.from(b.entries()).reverse()), this._internalState
    }
    _fromState(a, b) {
        let c = Object.create(jj.prototype);
        return c._internalState = a, c._length = b, c
    }
}
let jk = "traceparent",
    jl = "tracestate",
    jm = RegExp("^\\s?((?!ff)[\\da-f]{2})-((?![0]{32})[\\da-f]{32})-((?![0]{16})[\\da-f]{16})-([\\da-f]{2})(-.*)?\\s?$");
class jn {
    inject(a, b, c) {
        let d = gN.f.getSpanContext(a);
        if (!d || ie(a) || !(0, hQ.e)(d)) return;
        let e = `00-${d.traceId}-${d.spanId}-0${Number(d.traceFlags||hR.f.NONE).toString(16)}`;
        c.set(b, jk, e), d.traceState && c.set(b, jl, d.traceState.serialize())
    }
    extract(a, b, c) {
        let d, e = c.get(b, jk);
        if (!e) return a;
        let f = Array.isArray(e) ? e[0] : e;
        if ("string" != typeof f) return a;
        let g = (d = jm.exec(f)) && ("00" !== d[1] || !d[5]) ? {
            traceId: d[2],
            spanId: d[3],
            traceFlags: parseInt(d[4], 16)
        } : null;
        if (!g) return a;
        g.isRemote = !0;
        let h = c.get(b, jl);
        if (h) {
            let a = Array.isArray(h) ? h.join(",") : h;
            g.traceState = new jj("string" == typeof a ? a : void 0)
        }
        return gN.f.setSpanContext(a, g)
    }
    fields() {
        return [jk, jl]
    }
}
class jo extends i5 {
    constructor(a = {}) {
        super(a)
    }
    register(a = {}) {
        gN.f.setGlobalTracerProvider(this),
            function(a) {
                if (null !== a) {
                    if (void 0 === a) return gL.f.setGlobalPropagator(new i7({
                        propagators: [new jn, new jb]
                    }));
                    gL.f.setGlobalPropagator(a)
                }
            }(a.propagator),
            function(a) {
                if (null !== a) {
                    if (void 0 === a) {
                        let a = new i6;
                        a.enable(), gM.f.setGlobalContextManager(a);
                        return
                    }
                    a.enable(), gM.f.setGlobalContextManager(a)
                }
            }(a.contextManager)
    }
}
var jp = class a extends d6 {
    constructor(a = {}) {
        super(), this.options = a, this.name = "@grafana/faro-web-tracing", this.version = d7
    }
    initialize() {
        var b, c, d, e, f;
        let g = this.options,
            h = {};
        this.config.app.name && (h[gx.x] = this.config.app.name), this.config.app.namespace && (h["service.namespace"] = this.config.app.namespace), this.config.app.version && (h[gx.r] = this.config.app.version), this.config.app.environment && (h["deployment.environment.name"] = this.config.app.environment, h["deployment.environment"] = this.config.app.environment);
        let i = this.metas.value.browser;
        dp(null == i ? void 0 : i.brands) && (h["browser.brands"] = i.brands.map(a => a.brand)), (null == i ? void 0 : i.language) && (h["browser.language"] = i.language), "boolean" == typeof(null == i ? void 0 : i.mobile) && (h["browser.mobile"] = !!i.mobile), (null == i ? void 0 : i.os) && (h["browser.platform"] = i.os), (null == i ? void 0 : i.userAgent) && (h[gx.q] = i.userAgent), h["process.runtime.name"] = "browser", h["process.runtime.version"] = null == (b = this.metas.value.browser) ? void 0 : b.userAgent, h["telemetry.distro.name"] = "faro-web-sdk", h["telemetry.distro.version"] = d7, Object.assign(h, g.resourceAttributes);
        let j = new jo({
                resource: h7({
                    [gx.x]: function() {
                        if (void 0 === F) try {
                            let a = globalThis.process.argv0;
                            F = a ? `unknown_service:${a}` : "unknown_service"
                        } catch {
                            F = "unknown_service"
                        }
                        return F
                    }(),
                    [gx.a]: h4[gx.a],
                    [gx.u]: h4[gx.u],
                    [gx.I]: h4[gx.I]
                }).merge(h7(h)),
                sampler: {
                    shouldSample: () => {
                        var a;
                        return (null == (a = this.config.sessionTracking) ? void 0 : a.enabled) && document.prerendering ? {
                            decision: ae.NOT_RECORD
                        } : {
                            decision: function(a = {}) {
                                return hP(a) ? ae.RECORD_AND_SAMPLED : ae.NOT_RECORD
                            }(go(this.metas).session)
                        }
                    }
                },
                spanProcessors: [null != (c = g.spanProcessor) ? c : new gF(new il(new gK({
                    api: this.api
                }), {
                    scheduledDelayMillis: a.SCHEDULED_BATCH_DELAY_MS,
                    maxExportBatchSize: 30
                }), this.metas)]
            }),
            k = !0 === g.omitTraceContextForUnsampledSessions;
        j.register({
            propagator: new gG(null != (d = g.propagator) ? d : new h3, () => this.transports.isPaused() || k && !hP(this.api.getSession())),
            contextManager: g.contextManager
        });
        let {
            propagateTraceHeaderCorsUrls: l,
            fetchInstrumentationOptions: m,
            xhrInstrumentationOptions: n
        } = null != (e = this.options.instrumentationOptions) ? e : {};
        ! function(a) {
            let b = a.tracerProvider || gN.f.getTracerProvider(),
                c = a.meterProvider || g1.getMeterProvider(),
                d = a.loggerProvider || g9.getLoggerProvider(),
                e = a.instrumentations?.flat() ?? [];
            for (let a = 0, f = e.length; a < f; a++) {
                let f = e[a];
                b && f.setTracerProvider(b), c && f.setMeterProvider(c), d && f.setLoggerProvider && f.setLoggerProvider(d), f.getConfig().enabled || f.enable()
            }
        }({
            instrumentations: null != (f = g.instrumentations) ? f : function(a = {}) {
                var b, c, d, e, f;
                let {
                    fetchInstrumentationOptions: g,
                    xhrInstrumentationOptions: h
                } = a, i = function(a, b) {
                    if (null == a) return {};
                    var c, d, e = function(a, b) {
                        if (null == a) return {};
                        var c = {};
                        for (var d in a)
                            if (({}).hasOwnProperty.call(a, d)) {
                                if (b.includes(d)) continue;
                                c[d] = a[d]
                            } return c
                    }(a, b);
                    if (Object.getOwnPropertySymbols) {
                        var f = Object.getOwnPropertySymbols(a);
                        for (d = 0; d < f.length; d++) c = f[d], b.includes(c) || ({}).propertyIsEnumerable.call(a, c) && (e[c] = a[c])
                    }
                    return e
                }(a, hO), j = (b = g, hF(hF(hF({}, i), {}, {
                    ignoreNetworkEvents: !0
                }, b), {}, {
                    applyCustomAttributesOnSpan: (c = null == b ? void 0 : b.applyCustomAttributesOnSpan, (a, b, d) => {
                        hC(a, d instanceof Error ? 0 : d.status), null == c || c(a, b, d)
                    }),
                    requestHook: (d = null == b ? void 0 : b.requestHook, (a, b) => {
                        let c = df.api.getActiveUserAction();
                        c && (null == c ? void 0 : c.getState()) === fD.Started && (a.setAttribute("faro.action.user.name", c.name), a.setAttribute("faro.action.user.parentId", c.parentId)), null == d || d(a, b)
                    })
                })), k = (e = h, hF(hF(hF({}, i), {}, {
                    ignoreNetworkEvents: !0
                }, e), {}, {
                    applyCustomAttributesOnSpan: (f = null == e ? void 0 : e.applyCustomAttributesOnSpan, (a, b) => {
                        hC(a, b.status), null == f || f(a, b)
                    })
                }));
                return [new hN(j), new hB(k)]
            }({
                ignoreUrls: this.getIgnoreUrls(),
                propagateTraceHeaderCorsUrls: l,
                fetchInstrumentationOptions: m,
                xhrInstrumentationOptions: n
            })
        }), this.api.initOTEL(gN.f, gM.f)
    }
    getIgnoreUrls() {
        return this.transports.transports.flatMap(a => a.getIgnoreUrls())
    }
};
jp.SCHEDULED_BATCH_DELAY_MS = 1e3;
var jq = a.i(688745);
let jr = ($ = () => df.api.getOTEL()?.trace.getTracer("hexagon-navigation"), I = a => {
        clearTimeout(a.idle), clearTimeout(a.final), a.span.end(a.pending.size > 0 ? Date.now() : a.lastActivity), H === a && (H = void 0)
    }, J = a => {
        clearTimeout(a.idle), a.idle = setTimeout(() => I(a), 1e3)
    }, K = hS.C, {
        start: (a, b) => {
            let c = $();
            if (!c) return;
            H && I(H);
            let d = c.startSpan("navigation", {
                    attributes: {
                        "url.full": new URL(a, document.baseURI).href,
                        "navigation.from": document.URL,
                        "navigation.type": b
                    }
                }, hS.C),
                e = {
                    span: d,
                    context: gN.f.setSpan(hS.C, d),
                    pending: new Set,
                    lastActivity: Date.now()
                };
            e.final = setTimeout(() => I(e), 3e4), H = e, J(e)
        },
        onRequestStart: a => {
            let b = H;
            b && a.spanContext().traceId === b.span.spanContext().traceId && (b.pending.add(a), clearTimeout(b.idle))
        },
        onRequestEnd: a => {
            let b = H;
            b?.pending.delete(a) && (b.lastActivity = Date.now(), 0 === b.pending.size && J(b))
        },
        contextManager: L = {
            active: () => K === hS.C && H ? H.context : K,
            with: (a, b, c, ...d) => {
                let e = K;
                K = a ?? hS.C;
                try {
                    return b.call(c, ...d)
                } finally {
                    K = e
                }
            },
            bind: (a, b) => "function" != typeof b ? b : function(...c) {
                return L.with(a, () => b.apply(this, c))
            },
            enable: () => L,
            disable: () => (K = hS.C, L)
        }
    }),
    js = jr.start,
    jt = a => `${window.location.origin}/api/otlp/${a}`;
globalThis._sentryRouteManifest = '{"dynamicRoutes":[{"path":"/:locale/410","regex":"^/([^/]+)/410$","paramNames":["locale"],"hasOptionalPrefix":true},{"path":"/:locale/:rest*?","regex":"^/([^/]+)(?:/(.*))?$","paramNames":["locale","rest"],"hasOptionalPrefix":true},{"path":"/:locale/archive/blog/:slug*?","regex":"^/([^/]+)/archive/blog(?:/(.*))?$","paramNames":["locale","slug"],"hasOptionalPrefix":true},{"path":"/:locale/archive/news/:slug*","regex":"^/([^/]+)/archive/news/(.+)$","paramNames":["locale","slug"],"hasOptionalPrefix":true},{"path":"/:locale/archive/resources/:slug*","regex":"^/([^/]+)/archive/resources/(.+)$","paramNames":["locale","slug"],"hasOptionalPrefix":true},{"path":"/:locale/careers","regex":"^/([^/]+)/careers$","paramNames":["locale"],"hasOptionalPrefix":true},{"path":"/:locale/careers/positions","regex":"^/([^/]+)/careers/positions$","paramNames":["locale"],"hasOptionalPrefix":true},{"path":"/:locale/contact-us","regex":"^/([^/]+)/contact-us$","paramNames":["locale"],"hasOptionalPrefix":true},{"path":"/:locale/data-deletion-request","regex":"^/([^/]+)/data-deletion-request$","paramNames":["locale"],"hasOptionalPrefix":true},{"path":"/:locale/data-request","regex":"^/([^/]+)/data-request$","paramNames":["locale"],"hasOptionalPrefix":true},{"path":"/:locale/data-request-v2","regex":"^/([^/]+)/data-request-v2$","paramNames":["locale"],"hasOptionalPrefix":true},{"path":"/:locale/engineering","regex":"^/([^/]+)/engineering$","paramNames":["locale"],"hasOptionalPrefix":true},{"path":"/:locale/glossary","regex":"^/([^/]+)/glossary$","paramNames":["locale"],"hasOptionalPrefix":true},{"path":"/:locale/home-experiment/:slug*","regex":"^/([^/]+)/home-experiment/(.+)$","paramNames":["locale","slug"],"hasOptionalPrefix":true},{"path":"/:locale/oauth","regex":"^/([^/]+)/oauth$","paramNames":["locale"],"hasOptionalPrefix":true},{"path":"/:locale/opt-out-request","regex":"^/([^/]+)/opt-out-request$","paramNames":["locale"],"hasOptionalPrefix":true},{"path":"/:locale/releases/editor","regex":"^/([^/]+)/releases/editor$","paramNames":["locale"],"hasOptionalPrefix":true},{"path":"/:locale/releases/editor/alpha","regex":"^/([^/]+)/releases/editor/alpha$","paramNames":["locale"],"hasOptionalPrefix":true},{"path":"/:locale/releases/editor/alpha/:version","regex":"^/([^/]+)/releases/editor/alpha/([^/]+)$","paramNames":["locale","version"],"hasOptionalPrefix":true},{"path":"/:locale/releases/editor/archive","regex":"^/([^/]+)/releases/editor/archive$","paramNames":["locale"],"hasOptionalPrefix":true},{"path":"/:locale/releases/editor/beta","regex":"^/([^/]+)/releases/editor/beta$","paramNames":["locale"],"hasOptionalPrefix":true},{"path":"/:locale/releases/editor/beta/:version","regex":"^/([^/]+)/releases/editor/beta/([^/]+)$","paramNames":["locale","version"],"hasOptionalPrefix":true},{"path":"/:locale/releases/editor/beta/guide-beta-testing","regex":"^/([^/]+)/releases/editor/beta/guide-beta-testing$","paramNames":["locale"],"hasOptionalPrefix":true},{"path":"/:locale/releases/editor/latest","regex":"^/([^/]+)/releases/editor/latest$","paramNames":["locale"],"hasOptionalPrefix":true},{"path":"/:locale/releases/editor/whats-new","regex":"^/([^/]+)/releases/editor/whats-new$","paramNames":["locale"],"hasOptionalPrefix":true},{"path":"/:locale/releases/editor/whats-new/:version","regex":"^/([^/]+)/releases/editor/whats-new/([^/]+)$","paramNames":["locale","version"],"hasOptionalPrefix":true},{"path":"/:locale/search","regex":"^/([^/]+)/search$","paramNames":["locale"],"hasOptionalPrefix":true},{"path":"/:locale/unity-release/latest","regex":"^/([^/]+)/unity-release/latest$","paramNames":["locale"],"hasOptionalPrefix":true}],"staticRoutes":[],"isrRoutes":["/:locale/:rest*?","/:locale/archive/resources/:slug*","/:locale/home-experiment/:slug*","/:locale/releases/editor/alpha/:version","/:locale/releases/editor/beta/:version","/:locale/releases/editor/whats-new/:version"]}', globalThis._sentryNextJsVersion = "16.5.1", (M = function(a) {
var b, c, d, e, f, g;
let h = [],
i = gj(a.unpatchedConsole, a.internalLoggerLevel);
a.transports ? ((a.url || a.apiKey) && i.error('if "transports" is defined, "url" and "apiKey" should not be defined'), h.push(...a.transports)) : a.url ? h.push(new gi({
url: a.url,
apiKey: a.apiKey,
requestCompression: a.requestCompression
})) : i.error('either "url" or "transports" must be defined');
let {
dedupe: j = !0,
eventDomain: k = "browser",
globalObjectKey: l = "faro",
instrumentations: m = fS(),
internalLoggerLevel: n = 1,
isolate: o = !1,
logArgsSerializer: p = et,
metas: q = function(a) {
    var b, c, d;
    let {
        page: e,
        generatePageId: f
    } = null != (b = null == a ? void 0 : a.pageTracking) ? b : {}, g = [fW, fX, function({
        generatePageId: a,
        initialPageMeta: b
    } = {}) {
        return () => {
            let c = location.href;
            return dj(a, "function") && z !== c && (z = c, A = a(location)), {
                page: di(di({
                    url: c
                }, A ? {
                    id: A
                } : {}), b)
            }
        }
    }({
        generatePageId: f,
        initialPageMeta: e
    }), ...null != (c = a.metas) ? c : [], fY];
    return dn(null == (d = window) ? void 0 : d.k6) ? [...g, fZ] : g
}(a),
paused: r = !1,
preventGlobalExposure: s = !1,
unpatchedConsole: t = d4,
url: u,
experimental: v
} = a, w = f$(a, gl), x = null != (b = null == v ? void 0 : v.trackNavigation) && b, y = {
dataAttributeName: fu(null != (c = null == (d = a.userActionsInstrumentation) ? void 0 : d.dataAttributeName) ? c : ft),
excludeItem: null == (e = a.userActionsInstrumentation) ? void 0 : e.excludeItem,
initialActivityTimeout: fv(null == (f = a.userActionsInstrumentation) ? void 0 : f.initialActivityTimeout, 100, a => i.warn(a))
};
return di(di({}, w), {}, {
batching: di(di({}, gk), a.batching),
dedupe: j,
globalObjectKey: l,
instrumentations: function(a, {
    experimental: b
}) {
    var c;
    let d = null != (c = null == b ? void 0 : b.trackNavigation) && c;
    return a.filter(a => "@grafana/faro-web-sdk:instrumentation-navigation" !== a.name || !!d)
}(m, a),
internalLoggerLevel: n,
isolate: o,
logArgsSerializer: p,
metas: q,
parseStacktrace: fT,
paused: r,
preventGlobalExposure: s,
transports: h,
unpatchedConsole: t,
eventDomain: k,
ignoreUrls: [...null != (g = a.ignoreUrls) ? g : [], ...u ? [u] : [], /\/collect(?:\/[\w]*)?$/],
sessionTracking: di(di(di({}, dH), a.sessionTracking), function({
    trackGeolocation: a,
    sessionTracking: b
}) {
    var c;
    let d = {};
    return (dj(a, "boolean") && (d.geoLocationTrackingEnabled = a), ds(d)) ? {} : {
        session: di(di({}, null != (c = null == b ? void 0 : b.session) ? c : {}), {}, {
            overrides: d
        })
    }
}({
    trackGeolocation: a.trackGeolocation,
    sessionTracking: a.sessionTracking
})),
userActionsInstrumentation: y,
experimental: {
    trackNavigation: x
}
})
}({
app: {
name: "unity-services-hexagon-web-browser",
environment: "prd"
},
instrumentations: [...fS(), new jp({
contextManager: jr.contextManager,
instrumentationOptions: {
    fetchInstrumentationOptions: {
        requestHook: jr.onRequestStart,
        applyCustomAttributesOnSpan: jr.onRequestEnd
    }
}
})],
transports: [new gE({
logsURL: jt("logs"),
tracesURL: jt("traces"),
otlpTransform: {
    createErrorLogBody: ({
        payload: a
    }) => `${a.type}: ${a.value}`,
    createMeasurementLogBody: ({
        payload: a
    }) => `${a.type}: ${Object.entries(a.values).map(([a,b])=>`${a}=${b}`).join(" ")}`
}
})]
})) && function(a) {
var b, c, d, e, f;
let g, h, i, j, k, l, m, n, o, p, q, r, s, t, u, v, w, x, y, z, A, C, D, E = gq = null != (b = a.unpatchedConsole) ? b : gq,
F = gj(E, a.internalLoggerLevel);
if (de in dd && !a.isolate) return F.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
F.debug("Initializing");
let G = (h = [], i = [], j = [], k = 0, l = 0, m = () => h.reduce((a, b) => Object.assign(a, dj(b, "function") ? b() : b), {}), n = () => {
    if (i.length) {
        let a = m();
        i.forEach(b => b(a))
    }
}, {
    add: (...a) => {
        F.debug("Adding metas\n", a), h.push(...a), n()
    },
    remove: (...a) => {
        F.debug("Removing metas\n", a), h = h.filter(b => !a.includes(b)), n()
    },
    addListener: a => {
        F.debug("Adding metas listener\n", a), i.push(a)
    },
    removeListener: a => {
        F.debug("Removing metas listener\n", a), i = i.filter(b => b !== a)
    },
    capture: a => {
        var b;
        let c = void 0 !== g,
            d = null != (b = g) ? b : j;
        c || (g = d, k = 0, l = d.length);
        try {
            for (; k < l;) {
                let a = d[k++];
                null == a || a()
            }
            let b = gn(m());
            return null == a || a(), b
        } finally {
            c || (g = void 0)
        }
    },
    addCaptureListener: a => {
        j.push(a)
    },
    removeCaptureListener: a => {
        j = j.filter(b => b !== a)
    },
    get value() {
        return m()
    }
}),
H = (F.debug("Initializing transports"), p = [], q = [], r = b => {
    let c = b;
    for (let b of q) {
        let d = c.map(b).filter(Boolean);
        if (0 === d.length) return [];
        c = function(a, b) {
            if (b.preserveOriginalError)
                for (let b of a) "exception" === b.type && delete b.payload.originalError;
            return a
        }(d, a)
    }
    return c
}, (null == (c = a.batching) ? void 0 : c.enabled) && (o = new gp(a => {
    let b = r(a);
    if (0 !== b.length)
        for (let a of p) F.debug(`Transporting item using ${a.name}
`, b), a.isBatched() && a.send(b)
}, {
    sendTimeout: a.batching.sendTimeout,
    itemLimit: a.batching.itemLimit,
    paused: a.paused
})), {
    add: (...b) => {
        F.debug("Adding transports"), b.forEach(b => {
            (F.debug(`Adding "${b.name}" transport`), p.some(a => a === b)) ? F.warn(`Transport ${b.name} is already added`): (b.unpatchedConsole = E, b.internalLogger = F, b.config = a, b.metas = G, p.push(b))
        })
    },
    addBeforeSendHooks: (...a) => {
        F.debug("Adding beforeSendHooks\n", q), a.forEach(a => {
            a && q.push(a)
        })
    },
    getBeforeSendHooks: () => [...q],
    execute: b => {
        var c, d, e, f, g;
        if (!a.paused && du(G).shouldCapture()) {
            if (g = b.meta, !gm.has(g)) {
                let c = null == (d = G.value.session) ? void 0 : d.id,
                    g = go(G);
                if (a.paused) return;
                let h = d3({}, b.meta);
                (null == (e = h.session) ? void 0 : e.id) === c && (null == (f = g.session) ? void 0 : f.id) !== c && (void 0 === g.session ? delete h.session : h.session = g.session), b = d3(d3({}, b), {}, {
                    meta: gn(h)
                })
            }(null == (c = a.batching) ? void 0 : c.enabled) && (null == o || o.addItem(b)), (b => {
                var c, d;
                if ((null == (c = a.batching) ? void 0 : c.enabled) && p.every(a => a.isBatched())) return;
                let [e] = r([b]);
                if (void 0 !== e)
                    for (let b of p) F.debug(`Transporting item using ${b.name}
`, e), b.isBatched() ? (null == (d = a.batching) ? void 0 : d.enabled) || b.send([e]) : b.send(e)
            })(b)
        }
    },
    isPaused: () => a.paused,
    pause: () => {
        F.debug("Pausing transports"), null == o || o.pause(), a.paused = !0
    },
    remove: (...a) => {
        F.debug("Removing transports"), a.forEach(a => {
            F.debug(`Removing "${a.name}" transport`);
            let b = p.indexOf(a); - 1 === b ? F.warn(`Transport "${a.name}" is not added`) : p.splice(b, 1)
        })
    },
    removeBeforeSendHooks: (...a) => {
        F.debug("Removing beforeSendHooks"), q = q.filter(b => !a.includes(b))
    },
    get transports() {
        return [...p]
    },
    unpause: () => {
        F.debug("Unpausing transports"), null == o || o.start(), a.paused = !1
    }
}),
I = (F.debug("Initializing API"), s = null, t = function({
    transports: a,
    internalLogger: b,
    config: c,
    pushEvent: d
}) {
    var e;
    let f, g = null == (e = c.userActionsInstrumentation) ? void 0 : e.excludeItem,
        h = () => f;
    return {
        startUserAction: (c, e, i) => {
            if (void 0 !== h()) return void b.error("Attempted to create a new user action while one is already running. This is not possible.");
            {
                let b = new fH({
                    name: c,
                    transports: a,
                    attributes: e,
                    trigger: (null == i ? void 0 : i.triggerName) || "faroApiCall",
                    importance: (null == i ? void 0 : i.importance) || fF,
                    trackUserActionsExcludeItem: g,
                    pushEvent: d
                });
                return b.filter(a => [3, 2].includes(a)).first().subscribe(() => {
                    f = void 0
                }), fI.notify({
                    type: "user_action_start",
                    userAction: b,
                    initialActivityTimeout: null == i ? void 0 : i.initialActivityTimeout
                }), f = b
            }
        },
        getActiveUserAction: h
    }
}({
    transports: H,
    config: a,
    internalLogger: F,
    pushEvent: (a, b, c, d) => {
        s ? s(a, b, c, d) : F.warn("pushEventImpl is not initialized. Event dropped:", {
            name: a,
            attributes: b,
            domain: c,
            options: d
        })
    }
}), F.debug("Initializing traces API"), v = {
    getOTEL: () => u,
    getTraceContext: () => {
        let a = null == u ? void 0 : u.trace.getSpanContext(u.context.active());
        return a ? {
            trace_id: a.traceId,
            span_id: a.spanId
        } : void 0
    },
    initOTEL: (a, b) => {
        F.debug("Initializing OpenTelemetry"), u = {
            trace: a,
            context: b
        }
    },
    isOTELInitialized: () => !!u,
    pushTraces: a => {
        try {
            if (!du(G).shouldCapture()) return;
            let b = {
                type: "trace",
                payload: a,
                meta: go(G)
            };
            F.debug("Pushing trace\n", b), H.execute(b)
        } catch (a) {
            F.error("Error pushing trace\n", a)
        }
    }
}, s = (x = function({
    internalLogger: a,
    config: b,
    metas: c,
    transports: d,
    tracesApi: e,
    userActionsApi: f
}) {
    let g = null;
    return {
        pushEvent: (h, i, j, {
            skipDedupe: k,
            spanContext: l,
            timestampOverwriteMs: m,
            customPayloadTransformer: n = a => a
        } = {}) => {
            try {
                let o;
                if (!du(c).shouldCapture()) return;
                let p = dX(i),
                    q = n({
                        name: h,
                        domain: null != j ? j : b.eventDomain,
                        attributes: ds(p) ? void 0 : p,
                        timestamp: m ? dN(m) : dM(),
                        trace: l ? {
                            trace_id: l.traceId,
                            span_id: l.spanId
                        } : e.getTraceContext()
                    }),
                    r = {
                        name: q.name,
                        attributes: q.attributes,
                        domain: q.domain
                    };
                if (!k && b.dedupe && (o = g, !dj(o, "null")) && dO(r, g)) return void a.debug("Skipping event push because it is the same as the last one\n", q);
                let s = g,
                    t = go(c);
                if (g !== s && !k && b.dedupe && dO(r, g)) return;
                g = r;
                let u = {
                    meta: t,
                    payload: q,
                    type: "event"
                };
                a.debug("Pushing event\n", u), fJ(f.getActiveUserAction(), u) || d.execute(u)
            } catch (b) {
                a.error("Error pushing event", b)
            }
        }
    }
}(w = {
    unpatchedConsole: E,
    internalLogger: F,
    userActionsApi: t,
    config: a,
    metas: G,
    transports: H,
    tracesApi: v
})).pushEvent, d3(d3(d3(d3(d3(d3(d3({}, v), function({
    internalLogger: a,
    config: b,
    metas: c,
    transports: d,
    tracesApi: e,
    userActionsApi: f
}) {
    var g;
    a.debug("Initializing exceptions API");
    let h = null;
    B = null != (g = b.parseStacktrace) ? g : B;
    let i = b => {
            a.debug("Changing stacktrace parser"), B = null != b ? b : B
        },
        {
            ignoreErrors: j = [],
            preserveOriginalError: k
        } = b;
    return i(b.parseStacktrace), {
        changeStacktraceParser: i,
        getStacktraceParser: () => B,
        pushError: (g, {
            skipDedupe: i,
            stackFrames: l,
            type: m,
            context: n,
            spanContext: o,
            timestampOverwriteMs: p,
            originalError: q,
            fingerprint: r,
            fatal: s
        } = {}) => {
            if (! function(a, b) {
                    var c;
                    let {
                        message: d,
                        name: e,
                        stack: f
                    } = b;
                    return c = d + " " + e + " " + f, a.some(a => dj(a, "string") ? c.includes(a) : !!c.match(a))
                }(j, null != q ? q : g)) try {
                var t, u, v;
                let j, w, x;
                if (!du(c).shouldCapture()) return;
                let y = dX(d3(d3({}, ((w = x = (v = null != q ? q : g).cause, dr && dl(w, Error)) ? x = v.cause.toString() : null !== x && (dn(v.cause) || dp(v.cause)) ? x = dW(v.cause) : null != x && (x = v.cause.toString()), null == x ? {} : {
                        cause: x
                    })), null != n ? n : {})),
                    z = d3(d3(d3(d3({
                        type: m || g.name || "Error",
                        value: g.message,
                        timestamp: p ? dN(p) : dM(),
                        trace: o ? {
                            trace_id: o.traceId,
                            span_id: o.spanId
                        } : e.getTraceContext()
                    }, ds(y) ? {} : {
                        context: y
                    }), k ? {
                        originalError: q
                    } : {}), r ? {
                        fingerprint: r
                    } : {}), void 0 !== s ? {
                        fatal: s
                    } : {});
                (null == (l = null != (t = l) ? t : g.stack ? null == B ? void 0 : B(g).frames : void 0) ? void 0 : l.length) && (z.stacktrace = {
                    frames: l
                });
                let A = {
                    type: z.type,
                    value: z.value,
                    stacktrace: z.stacktrace,
                    context: z.context,
                    fingerprint: z.fingerprint,
                    fatal: null != (u = z.fatal) && u
                };
                if (!i && b.dedupe && (j = h, !dj(j, "null")) && dO(A, h)) return void a.debug("Skipping error push because it is the same as the last one\n", z);
                let C = h,
                    D = go(c);
                if (h !== C && !i && b.dedupe && dO(A, h)) return;
                h = A;
                let E = {
                    meta: D,
                    payload: z,
                    type: "exception"
                };
                a.debug("Pushing exception\n", E), fJ(f.getActiveUserAction(), E) || d.execute(E)
            } catch (b) {
                a.error("Error pushing event", b)
            }
        }
    }
}(w)), function({
    internalLogger: a,
    metas: b
}) {
    let c, d, e, f;
    a.debug("Initializing meta API");
    let g = a => {
            d && b.remove(d), d = {
                user: a
            }, b.add(d)
        },
        h = (a, d) => {
            var e;
            let f = null == d ? void 0 : d.overrides,
                g = f ? {
                    overrides: d3(d3({}, null == c || null == (e = c.session) ? void 0 : e.overrides), f)
                } : {};
            c && b.remove(c), c = {
                session: d3(d3({}, ds(a) ? void 0 : a), g)
            }, b.add(c)
        },
        i = (a, c) => {
            du(b).notifySessionUpdate({
                type: "replace",
                session: a,
                overrides: null == c ? void 0 : c.overrides
            }), h(a, c)
        },
        j = () => b.value.session,
        k = () => b.value.page;
    return {
        setUser: g,
        resetUser: g,
        setSession: i,
        resetSession: i,
        getSession: j,
        setView: (a, c) => {
            var d;
            if ((null == c ? void 0 : c.overrides) && (du(b).notifySessionUpdate({
                    type: "overrides",
                    overrides: c.overrides
                }), h(j(), {
                    overrides: c.overrides
                })), (null == e || null == (d = e.view) ? void 0 : d.name) === (null == a ? void 0 : a.name)) return;
            let f = e;
            e = {
                view: a
            }, b.add(e), f && b.remove(f)
        },
        getView: () => b.value.view,
        setPage: a => {
            var c;
            let d = dj(a, "string") ? d3(d3({}, null != (c = null == f ? void 0 : f.page) ? c : k()), {}, {
                id: a
            }) : a;
            f && b.remove(f), f = {
                page: d
            }, b.add(f)
        },
        getPage: k
    }
}(w)), function({
    internalLogger: a,
    config: b,
    metas: c,
    transports: d,
    tracesApi: e,
    userActionsApi: f
}) {
    var g;
    a.debug("Initializing logs API");
    let h = null,
        i = null != (g = b.logArgsSerializer) ? g : et;
    return {
        pushLog: (g, {
            context: j,
            level: k,
            skipDedupe: l,
            spanContext: m,
            timestampOverwriteMs: n
        } = {}) => {
            try {
                let o;
                if (!du(c).shouldCapture()) return;
                let p = dX(j),
                    q = {
                        message: i(g),
                        level: null != k ? k : "log",
                        context: ds(p) ? void 0 : p,
                        timestamp: n ? dN(n) : dM(),
                        trace: m ? {
                            trace_id: m.traceId,
                            span_id: m.spanId
                        } : e.getTraceContext()
                    },
                    r = {
                        message: q.message,
                        level: q.level,
                        context: q.context
                    };
                if (!l && b.dedupe && (o = h, !dj(o, "null")) && dO(r, h)) return void a.debug("Skipping log push because it is the same as the last one\n", q);
                let s = h,
                    t = go(c);
                if (h !== s && !l && b.dedupe && dO(r, h)) return;
                h = r;
                let u = {
                    type: "log",
                    payload: q,
                    meta: t
                };
                a.debug("Pushing log\n", u), fJ(f.getActiveUserAction(), u) || d.execute(u)
            } catch (b) {
                a.error("Error pushing log\n", b)
            }
        }
    }
}(w)), function({
    internalLogger: a,
    config: b,
    metas: c,
    transports: d,
    tracesApi: e,
    userActionsApi: f
}) {
    a.debug("Initializing measurements API");
    let g = null;
    return {
        pushMeasurement: (h, {
            skipDedupe: i,
            context: j,
            spanContext: k,
            timestampOverwriteMs: l
        } = {}) => {
            try {
                let m;
                if (!du(c).shouldCapture()) return;
                let n = dX(j),
                    o = d3(d3({}, h), {}, {
                        trace: k ? {
                            trace_id: k.traceId,
                            span_id: k.spanId
                        } : e.getTraceContext(),
                        timestamp: l ? dN(l) : dM(),
                        context: ds(n) ? void 0 : n
                    }),
                    p = {
                        type: o.type,
                        values: o.values,
                        context: o.context
                    };
                if (!i && b.dedupe && (m = g, !dj(m, "null")) && dO(p, g)) return void a.debug("Skipping measurement push because it is the same as the last one\n", o);
                let q = g,
                    r = go(c);
                if (g !== q && !i && b.dedupe && dO(p, g)) return;
                g = p;
                let s = {
                    type: "measurement",
                    payload: o,
                    meta: r
                };
                a.debug("Pushing measurement\n", s), fJ(f.getActiveUserAction(), s) || d.execute(s)
            } catch (b) {
                a.error("Error pushing measurement\n", b)
            }
        }
    }
}(w)), x), t)),
J = (F.debug("Initializing instrumentations"), y = [], {
    add: (...b) => {
        F.debug("Adding instrumentations"), b.forEach(b => {
            (F.debug(`Adding "${b.name}" instrumentation`), y.some(a => a.name === b.name)) ? F.warn(`Instrumentation ${b.name} is already added`): (b.unpatchedConsole = E, b.internalLogger = F, b.config = a, b.metas = G, b.transports = H, b.api = I, y.push(b), b.initialize())
        })
    },
    get instrumentations() {
        return [...y]
    },
    remove: (...a) => {
        F.debug("Removing instrumentations"), a.forEach(a => {
            var b, c;
            F.debug(`Removing "${a.name}" instrumentation`);
            let d = y.reduce((b, c, d) => null === b && c.name === a.name ? d : null, null);
            null === d ? F.warn(`Instrumentation "${a.name}" is not added`) : (null == (b = (c = y[d]).destroy) || b.call(c), y.splice(d, 1))
        })
    }
}),
K = (F.debug("Initializing Faro"), (d = df = {
    api: I,
    config: a,
    instrumentations: J,
    internalLogger: F,
    metas: G,
    pause: H.pause,
    transports: H,
    unpatchedConsole: E,
    unpause: H.unpause
}).config.isolate ? d.internalLogger.debug("Skipping registering internal Faro instance on global object") : (d.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(dd, de, {
    configurable: !1,
    enumerable: !1,
    writable: !1,
    value: d
})), ! function(a) {
    if (a.config.preventGlobalExposure) a.internalLogger.debug("Skipping registering public Faro instance in the global scope");
    else {
        if (a.internalLogger.debug(`Registering public faro reference in the global scope using "${a.config.globalObjectKey}" key`), a.config.globalObjectKey in dd) return a.internalLogger.warn(`Skipping global registration due to key "${a.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
        Object.defineProperty(dd, a.config.globalObjectKey, {
            configurable: !1,
            writable: !1,
            value: a
        })
    }
}(df), df);
A = (z = K.config.app.name) ? null == dd ? void 0 : dd[`__faroGitHash_${z}`] : void 0, C = {
sdk: {
    version: d7,
    name: "faro"
},
app: d3({
    bundleId: z && function(a) {
        let b = `__faroBundleId_${a}`,
            c = null == dd ? void 0 : dd[b];
        if ("string" == typeof c && "" !== c) return c;
        let d = "u" > typeof window ? window[b] : void 0;
        if ("string" == typeof d && "" !== d) return d
    }(z)
}, void 0 !== A ? {
    gitHash: A
} : {})
}, (D = null == (e = K.config.sessionTracking) ? void 0 : e.session) && K.api.setSession(D), K.config.app && (C.app = d3(d3({}, K.config.app), C.app)), K.config.user && (C.user = K.config.user), K.config.view && (C.view = K.config.view), K.metas.add(C, ...null != (f = K.config.metas) ? f : []), K.transports.add(...K.config.transports), K.transports.addBeforeSendHooks(K.config.beforeSend), K.instrumentations.add(...K.config.instrumentations)
}(M), (async () => {
let [, a] = await Promise.all([new Promise(a => {
let b = () => setTimeout(a, 0);
"complete" === document.readyState ? b() : window.addEventListener("load", b, {
    once: !0
})
}), new Promise(a => {
let b = () => performance.getEntriesByName(jq.c)[0]?.startTime,
    c = new PerformanceObserver(() => {
        let d = b();
        void 0 !== d && (c.disconnect(), a(d))
    });
c.observe({
    type: "mark",
    buffered: !0
}), setTimeout(() => {
    c.disconnect(), a(b())
}, 3e4)
})]), [b] = performance.getEntriesByType("navigation"), c = df.api.getOTEL()?.trace.getTracer("hexagon-document-load");
b && c && (0, jq.n)(c, b, a)
})(), ! function(a) {
let b, c, d, e, f, g, h;
da && (0, ak.D)(() => {
console.warn("[@sentry/nextjs] You are calling `Sentry.init()` more than once on the client. This can happen if you have both a `sentry.client.config.ts` and a `instrumentation-client.ts` file with `Sentry.init()` calls. It is recommended to call `Sentry.init()` once in `instrumentation-client.ts`.")
}), da = !0, a.debug && (0, ak.D)(() => {
console.warn("[@sentry/nextjs] You have enabled `debug: true`, but Sentry debug logging was removed from your bundle (likely via `webpack.treeshake.removeDebugLogging: true`). Set that option to `false` to see Sentry debug output.")
});
let i = {
environment: a.environment || aj.default.env.SENTRY_ENVIRONMENT || aj.default.env.NEXT_PUBLIC_VERCEL_TARGET_ENV || aj.default.env.NEXT_PUBLIC_VERCEL_ENV || "production",
defaultIntegrations: (d = cU(a), e = db._sentryRewriteFramesAssetPrefixPath || "", f = aj.default.env._sentryAssetPrefix || db._sentryAssetPrefix, g = aj.default.env._sentryBasePath || db._sentryBasePath, h = "true" === aj.default.env._experimentalThirdPartyOriginStackFrames || "true" === db._experimentalThirdPartyOriginStackFrames, d.push((({
    assetPrefix: a,
    basePath: b,
    rewriteFramesAssetPrefixPath: c,
    experimentalThirdPartyOriginStackFrames: d
}) => ({
    ...((a = {}) => {
        let b = a.root,
            c = a.prefix || "app:///",
            d = "window" in al.f && !!al.f.window,
            e = a.iteratee || function({
                isBrowser: a,
                root: b,
                prefix: c
            }) {
                return d => {
                    if (!d.filename) return d;
                    let e = /^[a-zA-Z]:\\/.test(d.filename) || d.filename.includes("\\") && !d.filename.includes("/"),
                        f = /^\//.test(d.filename);
                    if (a) {
                        if (b) {
                            let a = d.filename;
                            0 === a.indexOf(b) && (d.filename = a.replace(b, c))
                        }
                    } else if (e || f) {
                        let a, f, g = e ? d.filename.replace(/^[a-zA-Z]:/, "").replace(/\\/g, "/") : d.filename,
                            h = b ? function(a, b) {
                                a = c6(a).slice(1), b = c6(b).slice(1);
                                let c = c7(a.split("/")),
                                    d = c7(b.split("/")),
                                    e = Math.min(c.length, d.length),
                                    f = e;
                                for (let a = 0; a < e; a++)
                                    if (c[a] !== d[a]) {
                                        f = a;
                                        break
                                    } let g = [];
                                for (let a = f; a < c.length; a++) g.push("..");
                                return (g = g.concat(d.slice(f))).join("/")
                            }(b, g) : (a = g.length > 1024 ? `<truncated>${g.slice(-1024)}` : g, (f = c5.exec(a)) ? f.slice(1) : [])[2] || "";
                        d.filename = `${c}${h}`
                    }
                    return d
                }
            }({
                isBrowser: d,
                root: b,
                prefix: c
            });
        return {
            name: "RewriteFrames",
            processEvent(a) {
                let b = a;
                return a.exception && Array.isArray(a.exception.values) && (b = function(a) {
                    try {
                        return {
                            ...a,
                            exception: {
                                ...a.exception,
                                values: a.exception.values.map(a => {
                                    var b;
                                    return {
                                        ...a,
                                        ...a.stacktrace && {
                                            stacktrace: {
                                                ...b = a.stacktrace,
                                                frames: b?.frames?.map(a => e(a))
                                            }
                                        }
                                    }
                                })
                            }
                        }
                    } catch {
                        return a
                    }
                }(b)), b
            }
        }
    })({
        iteratee: e => {
            if (d) {
                let c = "u" > typeof window && window.location ? window.location.origin : "";
                if (e.filename?.startsWith(c) && !e.filename.endsWith(".js")) return e;
                if (a) e.filename?.startsWith(a) && (e.filename = e.filename.replace(a, "app://"));
                else if (b) try {
                    let {
                        origin: a
                    } = new URL(e.filename);
                    a === c && (e.filename = e.filename?.replace(a, "app://").replace(b, ""))
                } catch {}
            } else try {
                let {
                    origin: a
                } = new URL(e.filename);
                e.filename = e.filename?.replace(a, "app://").replace(c, "")
            } catch {}
            return d ? e.filename?.includes("/_next") && (e.filename = decodeURI(e.filename)) : e.filename?.startsWith("app:///_next") && (e.filename = decodeURI(e.filename)), e.filename?.match(c8) && (e.in_app = !1), e
        }
    }),
    name: "NextjsClientStackFrameNormalization"
}))({
    assetPrefix: f,
    basePath: g,
    rewriteFramesAssetPrefixPath: e,
    experimentalThirdPartyOriginStackFrames: h
})), d),
release: "eb6014832fea06a9517293711054f45be69328f3",
...a
};
! function(a) {
let b = aj.default.env._sentryRewritesTunnelPath || c9._sentryRewritesTunnelPath;
if (b && a.dsn) {
    let c = (0, aV.o)(a.dsn);
    if (!c) return;
    let d = c.host.match(/^o(\d+)\.ingest(?:\.([a-z]{2}))?\.sentry\.io$/);
    if (d) {
        let e = d[1],
            f = d[2],
            g = `${b}?o=${e}&p=${c.projectId}`;
        f && (g += `&r=${f}`), a.tunnel = g
    }
}
}(i), an(i, "nextjs", ["nextjs", "react"]), i.ignoreSpans = [...i.ignoreSpans || [], /^\/404$/], an(b = {
...i
}, "react"), (0, ao.g)("react", {
version: cV.version
}), c = function(a = {}) {
var b;
let c, d = !a.skipBrowserExtensionCheck && !! function() {
        if (void 0 === bU.window || bU.nw) return !1;
        let a = bU.chrome || bU.browser;
        if (!a?.runtime?.id) return !1;
        let b = bT();
        return !(bU === bU.top && /^(?:chrome-extension|moz-extension|ms-browser-extension|safari-web-extension):\/\//.test(b))
    }(),
    e = null == a.defaultIntegrations ? cU() : a.defaultIntegrations,
    f = function(a) {
        let b, c, d = a.defaultIntegrations || [],
            e = a.integrations;
        if (d.forEach(a => {
                a.isDefaultInstance = !0
            }), Array.isArray(e)) b = [...d, ...e];
        else if ("function" == typeof e) {
            let a = e(d);
            b = Array.isArray(a) ? a : [a]
        } else b = d;
        return c = {}, b.forEach(a => {
            let {
                name: b
            } = a, d = c[b];
            d && !d.isDefaultInstance && a.isDefaultInstance || (c[b] = a)
        }), Object.values(c)
    }({
        integrations: a.integrations,
        defaultIntegrations: e
    }),
    g = {
        ...a,
        enabled: !d && a.enabled,
        stackParser: (0, aH.E)(a.stackParser || cO),
        integrations: f,
        transport: a.transport || cR
    };
return (0, aU.Q)(cT), !0 === g.debug && (aq.f ? ak.h.enable() : (0, ak.D)(() => {
    console.warn("[Sentry] Cannot initialize SDK with `debug` option using a non-debug bundle.")
})), (0, ap.d)().update(g.initialScope), b = c = new b$(g), (0, ap.d)().setClient(b), c.init(), c
}(b), (0, aU.Q)(cW);
let j = (a, b) => (function a(b, c, d = 0) {
if (!(0, a_.b)(b)) return !1;
let e = b.digest;
return !!("string" == typeof e && c(e)) || d < 5 && "cause" in b && a(b.cause, c, d + 1)
})(b?.originalException, a => a.startsWith("NEXT_REDIRECT;")) || a.exception?.values?.[0]?.value === "NEXT_REDIRECT" ? null : a;
j.id = "NextRedirectErrorFilter", (0, ao.A)(j);
try {
(0, ap.J)().setTag("turbopack", !0)
} catch {}
}({
dsn: aj.default.env.SENTRY_DSN || "https://ce7d682306884c779d3c5d683a430b07@o488710.ingest.sentry.io/4503931302641664",
environment: aj.default.env.NEXT_PUBLIC_SENTRY_ENVIRONMENT || "production",
integrations: a => [...a.filter(a => "BrowserTracing" !== a.name), ((a = {}) => {
let b = a.limit ?? 10;
return {
    name: "ZodErrors",
    processEvent: (c, d) => (function(a, b = !1, c, d) {
        var e;
        if (!c.exception?.values || !d.originalException || (e = d.originalException, !((0, a_.b)(e) && "ZodError" === e.name && Array.isArray(e.issues))) || 0 === d.originalException.issues.length) return c;
        try {
            let e = (b ? d.originalException.issues : d.originalException.issues.slice(0, a)).map(dc);
            return b && (Array.isArray(d.attachments) || (d.attachments = []), d.attachments.push({
                filename: "zod_issues.json",
                data: JSON.stringify({
                    issues: e
                })
            })), {
                ...c,
                exception: {
                    ...c.exception,
                    values: [{
                        ...c.exception.values[0],
                        value: function(a) {
                            let b = new Set;
                            for (let c of a.issues) {
                                let a = c.path.map(a => "number" == typeof a ? "<array>" : a).join(".");
                                a.length > 0 && b.add(a)
                            }
                            let c = Array.from(b);
                            if (0 === c.length) {
                                let b = "variable";
                                if (a.issues.length > 0) {
                                    let c = a.issues[0];
                                    void 0 !== c && "expected" in c && "string" == typeof c.expected && (b = c.expected)
                                }
                                return `Failed to validate ${b}`
                            }
                            return `Failed to validate keys: ${(0,aw.k)(c.join(", "),100)}`
                        }(d.originalException)
                    }, ...c.exception.values.slice(1)]
                },
                extra: {
                    ...c.extra,
                    "zoderror.issues": e.slice(0, a)
                }
            }
        } catch (a) {
            return {
                ...c,
                extra: {
                    ...c.extra,
                    "zoderrors sentry integration parse error": {
                        message: "an exception was thrown while processing ZodError within applyZodErrorsToEvent()",
                        error: a instanceof Error ? `${a.name}: ${a.message}
${a.stack}` : "unknown"
                    }
                }
            }
        }
    })(b, a.saveZodIssuesAsAttachment, c, d)
}
})()],
sampleRate: .9,
denyUrls: [/\/scripttemplates\/otSDKStub\.js/, /\/gtm\.js/],
ignoreErrors: [/reading 'M_ID'/]
}), a.s(["onRouterTransitionStart", 0, (a, b) => {
js(a, b)
}], 427075)
}]);

//# debugId=7024b6b4-504b-3d1b-fed5-deed3782c165