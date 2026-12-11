;
! function() {
    try {
        var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && ((e._debugIds || (e._debugIds = {}))[n] = "22ba7daa-6612-8bf1-a95c-945b18908b72")
    } catch (e) {}
}();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 566083, a => {
    "use strict";
    var b = a.i(303998),
        c = a.i(309578),
        d = a.i(278582);
    a.s(["default", 0, function({
        error: a
    }) {
        return (0, d.useEffect)(() => {
            c.y(a)
        }, [a]), (0, b.jsx)("html", {
            children: (0, b.jsxs)("body", {
                children: [(0, b.jsx)("h1", {
                    children: "An error occurred"
                }), (0, b.jsx)("p", {
                    children: "Something went wrong. Please try again later."
                })]
            })
        })
    }])
}]);

//# debugId=22ba7daa-6612-8bf1-a95c-945b18908b72