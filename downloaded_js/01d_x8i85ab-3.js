;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "7806830b-713a-9375-f49f-f1a9b3c42268")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 452316, a => {
    "use strict";
    var b = a.i(303998),
        c = a.i(278582),
        d = a.i(309578);
    a.s(["default", 0, function({
        error: a,
        reset: e
    }) {
        return (0, c.useEffect)(() => {
            d.y(a)
        }, [a]), (0, b.jsxs)("div", {
            children: [(0, b.jsx)("h2", {
                children: "Something went wrong!"
            }), (0, b.jsx)("button", {
                onClick: () => e(),
                children: "Try again"
            })]
        })
    }])
}]);

//# debugId=7806830b-713a-9375-f49f-f1a9b3c42268