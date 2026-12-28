var window = window || {};
!function() {
    var e = [];
    if (void 0 === window._XMAudioInterface) {
        var t = 0;
        class o extends AudioWorkletProcessor {
            constructor()
            {
                super(),
                this.port.onmessage = function(o) {
                    switch (o.data[0]) {
                    case "load":
                        e[o.data[1]] = o.data[2];
                        break;
                    case "play":
                        t = o.data[2],
                        window.XMPlayer.load(e[o.data[1]]),
                        window.XMPlayer.newPlaying = !0
                    }
                }
            }
            process(e, o)
            {
                return window.XMPlayer.audio_cb(null, t, o[0][0], o[0][1]), !0
            }
        }
        registerProcessor("processor", o)
    }
    !function(t) {
        t.XMPlayer || (t.XMPlayer = {});
        var o,
            n,
            a = t.XMPlayer;
        t.XMView || (t.XMView = {});
        var i = t.XMView;
        a.newPlaying = !1,
        a.periodForNote = c,
        a.prettify_effect = l,
        a.init = w,
        a.load = function e(t) {
            var o,
                n,
                i,
                r = new DataView(t);
            a.xm = {},
            a.xm.songname = s(r, 17, 20);
            var $ = r.getUint32(60, !0) + 60,
                l = r.getUint16(64, !0);
            a.xm.song_looppos = r.getUint16(66, !0),
            a.xm.nchan = r.getUint16(68, !0);
            var f = r.getUint16(70, !0),
                p = r.getUint16(72, !0);
            for (o = 0, a.xm.flags = r.getUint16(74, !0), a.xm.tempo = r.getUint16(76, !0), a.xm.bpm = r.getUint16(78, !0), a.xm.channelinfo = [], a.xm.global_volume = a.max_global_volume; o < a.xm.nchan; o++)
                a.xm.channelinfo.push({
                    number: o,
                    filterstate: new Float32Array(3),
                    vol: 0,
                    pan: 128,
                    period: 1152,
                    vL: 0,
                    vR: 0,
                    vLprev: 0,
                    vRprev: 0,
                    mute: 0,
                    volE: 0,
                    panE: 0,
                    retrig: 0,
                    vibratopos: 0,
                    vibratodepth: 1,
                    vibratospeed: 1,
                    vibratotype: 0
                });
            for (o = 0, a.xm.songpats = []; o < l; o++)
                a.xm.songpats.push(r.getUint8(80 + o));
            var c = $;
            for (o = 0, a.xm.patterns = []; o < f; o++) {
                var v = [],
                    x = r.getUint32(c, !0),
                    d = r.getUint16(c + 5, !0),
                    m = r.getUint16(c + 7, !0);
                for (c += 9, n = 0; m > 0 && n < d; n++) {
                    var g = [];
                    for (i = 0; i < a.xm.nchan; i++) {
                        var _ = r.getUint8(c);
                        c++;
                        var w = -1,
                            k = -1,
                            U = -1,
                            y = 0,
                            P = 0;
                        128 & _ ? (1 & _ && (w = r.getUint8(c) - 1, c++), 2 & _ && (k = r.getUint8(c), c++), 4 & _ && (U = r.getUint8(c), c++), 8 & _ && (y = r.getUint8(c), c++), 16 & _ && (P = r.getUint8(c), c++)) : (w = _ - 1, k = r.getUint8(c), c++, U = r.getUint8(c), c++, y = r.getUint8(c), c++, P = r.getUint8(c), c++);
                        var M = [w, k, U, y, P];
                        g.push(M)
                    }
                    v.push(g)
                }
                a.xm.patterns.push(v)
            }
            for (o = 0, a.xm.instruments = []; o < p; o++) {
                var X = r.getUint32(c, !0),
                    N = s(r, c + 4, 22),
                    C = r.getUint16(c + 27, !0),
                    k = {
                        name: N,
                        number: o
                    };
                if (C > 0) {
                    var E = new Uint8Array(t, c + 33, 96),
                        R = r.getUint8(c + 225),
                        S = r.getUint8(c + 233),
                        L = r.getUint8(c + 227),
                        A = r.getUint8(c + 228),
                        I = r.getUint8(c + 229),
                        B = r.getUint8(c + 226),
                        G = r.getUint8(c + 234),
                        D = r.getUint8(c + 230),
                        F = r.getUint8(c + 231),
                        T = r.getUint8(c + 232),
                        O = r.getUint16(c + 239, !0),
                        V = [];
                    for (n = 0; n < 2 * R; n++)
                        V.push(r.getUint16(c + 129 + 2 * n, !0));
                    var j = [];
                    for (n = 0; n < 2 * B; n++)
                        j.push(r.getUint16(c + 177 + 2 * n, !0));
                    var q = r.getUint32(c + 29, !0);
                    c += X;
                    var J = 0,
                        z = [];
                    for (n = 0; n < C; n++) {
                        var H = r.getUint32(c, !0),
                            K = r.getUint32(c + 4, !0),
                            Q = r.getUint32(c + 8, !0),
                            W = r.getUint8(c + 12),
                            Y = r.getInt8(c + 13),
                            Z = r.getUint8(c + 14),
                            ee = r.getUint8(c + 15),
                            et = r.getInt8(c + 16);
                        s(r, c + 18, 22);
                        var eo = J;
                        0 === Q && (Z &= -4);
                        var en = {
                            len: H,
                            loop: K,
                            looplen: Q,
                            note: et,
                            fine: Y,
                            pan: ee,
                            type: Z,
                            vol: W,
                            fileoffset: eo
                        };
                        z.push(en),
                        c += q,
                        J += H
                    }
                    for (n = 0; n < C; n++) {
                        var en = z[n];
                        en.sampledata = b(new Uint8Array(t, c + en.fileoffset, en.len), 16 & en.type),
                        16 & en.type && (en.len /= 2, en.loop /= 2, en.looplen /= 2),
                        3 & en.type && (en.looplen < 2048 || 2 & en.type) && h(en)
                    }
                    if (c += J, k.samplemap = E, k.samples = z, S) {
                        var ea = V[V.length - 2];
                        if (2 & S || (L = V.length / 2), O > 0) {
                            var ei = 65536 / O;
                            V.push(ea + ei),
                            V.push(0)
                        }
                        k.env_vol = new u(V, S, L, A, I)
                    } else
                        k.env_vol = new u([0, 64, 1, 0], 2, 0, 0, 0);
                    G ? (2 & G || (D = j.length / 2), k.env_pan = new u(j, G, D, F, T)) : k.env_pan = new u([0, 32], 0, 0, 0, 0)
                } else
                    c += X;
                a.xm.instruments.push(k)
            }
            return !0
        },
        a.play = function e() {
            if (!a.playing) {
                o.connect(n);
                var t = a.audioctx.createOscillator();
                t.connect(a.audioctx.destination),
                t.start ? t.start(0) : t.noteOn(0),
                t.stop ? t.stop(0) : t.noteOff(0),
                t.disconnect()
            }
            a.playing = !0
        },
        a.pause = function e() {
            a.playing && (o.disconnect(n), i.pause && i.pause()),
            a.playing = !1
        },
        a.stop = function e() {
            a.playing && (o.disconnect(n), a.playing = !1),
            a.cur_pat = -1,
            a.cur_row = 64,
            a.cur_songpos = -1,
            a.cur_ticksamp = 0,
            a.xm.global_volume = a.max_global_volume,
            i.stop && i.stop(),
            w()
        },
        a.cur_songpos = -1,
        a.cur_pat = -1,
        a.cur_row = 64,
        a.cur_ticksamp = 0,
        a.cur_tick = 6,
        a.xm = {},
        a.xm.global_volume = a.max_global_volume = 128,
        a.trackBuffers = e,
        a.nextTick = d,
        a.nextRow = v,
        a.Envelope = u;
        var r = ["C-", "C#", "D-", "D#", "E-", "F-", "F#", "G-", "G#", "A-", "A#", "B-"],
            $ = 44100;
        function l(e, t) {
            return e >= 10 && (e = String.fromCharCode(55 + e)), e + (t = t < 16 ? "0" + t.toString(16) : t.toString(16))
        }
        function f(e) {
            var t,
                o,
                n;
            return ((t = e[0]) < 0 ? "---" : 96 == t ? "^^^" : r[t % 12] + ~~(t / 12)) + " " + (-1 == (o = e[1]) ? "--" : o < 10 ? "0" + o : o) + " " + ((n = e[2]) < 16 ? "--" : n.toString(16)) + " " + l(e[3], e[4])
        }
        function s(e, t, o) {
            for (var n = [], a = t; a < t + o; a++) {
                var i = e.getUint8(a);
                if (0 === i)
                    break;
                n.push(String.fromCharCode(i))
            }
            return n.join("")
        }
        function p(e, t) {
            var o,
                n,
                a,
                i,
                r = 8363 * Math.pow(2, (1152 - t) / 192);
            if (isNaN(r)) {
                console.log("invalid period!", t);
                return
            }
            e.doff = r / $,
            e.filter = ((o = e.doff / 2) > .5 && (o = .5), [(1 - 2 * (i = (a = Math.exp(-(n = Math.sqrt(2) * Math.PI * o))) * Math.cos(n)) + a * a) / 2, 2 * i, -a * a])
        }
        function c(e, t) {
            return 1920 - (t + e.samp.note) * 16 - e.fine / 8
        }
        function v() {
            void 0 === a.next_row && (a.next_row = a.cur_row + 1),
            a.cur_row = a.next_row,
            a.next_row++,
            (-1 == a.cur_pat || a.cur_row >= a.xm.patterns[a.cur_pat].length) && (a.cur_row = 0, a.next_row = 1, a.cur_songpos++, a.cur_songpos >= a.xm.songpats.length && (a.cur_songpos = a.xm.song_looppos), function e() {
                for (var t = a.xm.songpats[a.cur_songpos]; t >= a.xm.patterns.length;)
                    a.cur_songpos + 1 < a.xm.songpats.length ? a.cur_songpos++ : a.cur_songpos === a.xm.song_looppos && 0 !== a.cur_songpos || a.xm.song_looppos >= a.xm.songpats.length ? a.cur_songpos = 0 : a.cur_songpos = a.xm.song_looppos,
                    t = a.xm.songpats[a.cur_songpos];
                a.cur_pat = t
            }());
            for (var e = a.xm.patterns[a.cur_pat][a.cur_row], t = 0; t < e.length; t++) {
                var o = a.xm.channelinfo[t],
                    n = o.inst,
                    i = !1;
                if (-1 != e[t][1] && (n = a.xm.instruments[e[t][1] - 1]) && n.samplemap && (o.inst = n, i = !0, o.note && n.samplemap && (o.samp = n.samples[n.samplemap[o.note]], o.vol = o.samp.vol, o.pan = o.samp.pan, o.fine = o.samp.fine)), -1 != e[t][0]) {
                    if (96 == e[t][0])
                        o.release = 1,
                        i = !1;
                    else if (n && n.samplemap) {
                        var r = e[t][0];
                        o.note = r,
                        o.samp = n.samples[n.samplemap[o.note]],
                        i && (o.pan = o.samp.pan, o.vol = o.samp.vol, o.fine = o.samp.fine),
                        i = !0
                    }
                }
                if (o.voleffectfn = void 0, -1 != e[t][2]) {
                    var $ = e[t][2];
                    o.voleffectdata = 15 & $,
                    $ < 16 ? console.log("channel", t, "invalid volume", $.toString(16)) : $ <= 80 ? o.vol = $ - 16 : $ >= 96 && $ < 112 ? o.voleffectfn = function(e) {
                        e.vol = Math.max(0, e.vol - e.voleffectdata)
                    } : $ >= 112 && $ < 128 ? o.voleffectfn = function(e) {
                        e.vol = Math.min(64, e.vol + e.voleffectdata)
                    } : $ >= 128 && $ < 144 ? o.vol = Math.max(0, o.vol - (15 & $)) : $ >= 144 && $ < 160 ? o.vol = Math.min(64, o.vol + (15 & $)) : $ >= 160 && $ < 176 ? o.vibratospeed = 15 & $ : $ >= 176 && $ < 192 ? (o.vibratodepth = 15 & $, o.voleffectfn = a.effects_t1[4], a.effects_t1[4](o)) : $ >= 192 && $ < 208 ? o.pan = (15 & $) * 17 : $ >= 240 && $ <= 255 && (15 & $ && (o.portaspeed = (15 & $) << 4), o.voleffectfn = a.effects_t1[3])
                }
                if (o.effect = e[t][3], o.effectdata = e[t][4], o.effect < 36) {
                    o.effectfn = a.effects_t1[o.effect];
                    var l = a.effects_t0[o.effect];
                    l && l(o, o.effectdata) && (i = !1)
                } else
                    console.log("channel", t, "effect > 36", o.effect);
                (3 == o.effect || 5 == o.effect || e[t][2] >= 240) && (-1 != e[t][0] && (o.periodtarget = c(o, o.note)), i = !1, n && n.samplemap && (void 0 == o.env_vol ? i = !0 : o.release && (o.envtick = 0, o.release = 0, o.env_vol = new x(n.env_vol), o.env_pan = new x(n.env_pan)))),
                i && (9 != o.effect && (o.off = 0), o.release = 0, o.envtick = 0, o.env_vol = new x(n.env_vol), o.env_pan = new x(n.env_pan), o.note && (o.period = c(o, o.note)), o.vibratotype < 4 && (o.vibratopos = 0))
            }
        }
        function u(e, t, o, n, a) {
            this.points = e,
            this.type = t,
            this.sustain = o,
            this.loopstart = e[2 * n],
            this.loopend = e[2 * a]
        }
        function x(e) {
            this.env = e,
            this.tick = 0
        }
        function d() {
            for (a.cur_tick++, e = 0; e < a.xm.nchan; e++)
                (t = a.xm.channelinfo[e]).periodoffset = 0;
            for (a.cur_tick >= a.xm.tempo && (a.cur_tick = 0, v()), e = 0; e < a.xm.nchan; e++) {
                var e,
                    t,
                    o = (t = a.xm.channelinfo[e]).inst;
                if (0 !== a.cur_tick && (t.voleffectfn && t.voleffectfn(t), t.effectfn && t.effectfn(t)), isNaN(t.period) && console.log(f(a.xm.patterns[a.cur_pat][a.cur_row][e]), "set channel", e, "period to NaN"), void 0 !== o) {
                    if (void 0 === t.env_vol) {
                        console.log(f(a.xm.patterns[a.cur_pat][a.cur_row][e]), "set channel", e, "env_vol to undefined, but note is playing");
                        continue
                    }
                    t.volE = t.env_vol.Tick(t.release),
                    t.panE = t.env_pan.Tick(t.release),
                    p(t, t.period + t.periodoffset)
                }
            }
        }
        function m(e, t, o, n, a) {
            var i = e.filterstate[1];
            if (isNaN(i)) {
                console.log("NaN filterstate?", e.filterstate, e.filter);
                return
            }
            for (var r = t; r < o; r++) {
                if (1526e-8 > Math.abs(i)) {
                    i = 0;
                    break
                }
                n[r] += i * e.vL,
                a[r] += i * e.vR,
                i *= .9837
            }
            if (e.filterstate[1] = i, e.filterstate[2] = i, isNaN(i)) {
                console.log("NaN filterstate after adding silence?", e.filterstate, e.filter, r);
                return
            }
            return 0
        }
        function g(e, t, o, n, i) {
            var r = e.inst,
                $ = e.samp,
                l = !1,
                f = 0,
                s = 0;
            if (void 0 == $ || void 0 == r || e.mute)
                return m(e, t, o, n, i);
            var p = $.sampledata,
                c = $.len;
            (3 & $.type) == 1 && $.looplen > 0 && (l = !0, c = (s = $.loop) + (f = $.looplen)),
            $.len;
            var v = e.volE / 64,
                u = 4 * (e.panE - 32),
                x = u + e.pan - 128,
                d = a.xm.global_volume * v * (128 - x) * e.vol / 1048576,
                g = a.xm.global_volume * v * (128 + x) * e.vol / 1048576;
            if (d < 0 && (d = 0), g < 0 && (g = 0), 0 !== g || 0 !== d) {
                if (isNaN(g) || isNaN(d)) {
                    console.log("NaN volume!?", e.number, d, g, v, u, e.vol);
                    return
                }
                var _ = e.off,
                    b = e.doff,
                    h = 0,
                    w = e.filter[0],
                    k = e.filter[1],
                    U = e.filter[2],
                    y = e.filterstate[0],
                    P = e.filterstate[1],
                    M = e.filterstate[2],
                    X = .9837 * e.vL + .01629999999999998 * (d + e.vLprev) * .5,
                    N = .9837 * e.vR + .01629999999999998 * (g + e.vRprev) * .5;
                e.vLprev = d,
                e.vRprev = g;
                for (var C = t, E = 100; C < o;) {
                    if (0 == E--) {
                        console.log("failsafe in mixing loop! channel", e.number, _, c, s, f, b);
                        break
                    }
                    if (_ >= c) {
                        if (!l)
                            return e.inst = void 0, h + m(e, C, o, n, i);
                        _ = s + (_ - s) % f
                    }
                    for (var R, S, L = Math.max(1, Math.min(o, C + (c - _) / b)); C + 7 < L; C += 8)
                        S = w * ((R = p[0 | _]) + y) + k * P + U * M,
                        M = P,
                        P = S,
                        y = R,
                        _ += b,
                        n[C] += X * S,
                        i[C] += N * S,
                        h += (X + N) * S * S,
                        S = w * ((R = p[0 | _]) + y) + k * P + U * M,
                        M = P,
                        P = S,
                        y = R,
                        _ += b,
                        n[C + 1] += X * S,
                        i[C + 1] += N * S,
                        h += (X + N) * S * S,
                        S = w * ((R = p[0 | _]) + y) + k * P + U * M,
                        M = P,
                        P = S,
                        y = R,
                        _ += b,
                        n[C + 2] += X * S,
                        i[C + 2] += N * S,
                        h += (X + N) * S * S,
                        S = w * ((R = p[0 | _]) + y) + k * P + U * M,
                        M = P,
                        P = S,
                        y = R,
                        _ += b,
                        n[C + 3] += X * S,
                        i[C + 3] += N * S,
                        h += (X + N) * S * S,
                        S = w * ((R = p[0 | _]) + y) + k * P + U * M,
                        M = P,
                        P = S,
                        y = R,
                        _ += b,
                        n[C + 4] += X * S,
                        i[C + 4] += N * S,
                        h += (X + N) * S * S,
                        S = w * ((R = p[0 | _]) + y) + k * P + U * M,
                        M = P,
                        P = S,
                        y = R,
                        _ += b,
                        n[C + 5] += X * S,
                        i[C + 5] += N * S,
                        h += (X + N) * S * S,
                        S = w * ((R = p[0 | _]) + y) + k * P + U * M,
                        M = P,
                        P = S,
                        y = R,
                        _ += b,
                        n[C + 6] += X * S,
                        i[C + 6] += N * S,
                        h += (X + N) * S * S,
                        S = w * ((R = p[0 | _]) + y) + k * P + U * M,
                        M = P,
                        P = S,
                        y = R,
                        _ += b,
                        n[C + 7] += X * S,
                        i[C + 7] += N * S,
                        h += (X + N) * S * S,
                        X = .8768016756374112 * X + .12319832436258882 * d,
                        N = .8768016756374112 * N + .12319832436258882 * g;
                    for (; C < L; C++)
                        S = w * ((R = p[0 | _]) + y) + k * P + U * M,
                        M = P,
                        P = S,
                        y = R,
                        n[C] += X * S,
                        i[C] += N * S,
                        h += (X + N) * S * S,
                        _ += b
                }
                return e.off = _, e.filterstate[0] = y, e.filterstate[1] = P, e.filterstate[2] = M, e.vL = X, e.vR = N, .5 * h
            }
        }
        function _(e, o, n, r) {
            if (a.newPlaying) {
                for (void 0 === t || void 0 === t._XMAudioInterface ? ($ = o, p = n.length, c = n, v = r) : ($ = a.audioctx.sampleRate, p = e.outputBuffer.length, c = e.outputBuffer.getChannelData(0), v = e.outputBuffer.getChannelData(1)), u = 0; u < p; u++)
                    c[u] = 0,
                    v[u] = 0;
                for (var l = 0, f = 0 | 2.5 * $ / a.xm.bpm, s = i.scope_width; p > 0;) {
                    (-1 == a.cur_pat || a.cur_ticksamp >= f) && (d($), a.cur_ticksamp -= f);
                    var p,
                        c,
                        v,
                        u,
                        x,
                        m,
                        _,
                        b = Math.min(p, f - a.cur_ticksamp),
                        h = new Float32Array(a.xm.nchan),
                        w = void 0;
                    for (x = 0; x < a.xm.nchan; x++) {
                        if (b >= 4 * s)
                            for (m = 0, _ = new Float32Array(s); m < s; m++)
                                _[m] = -c[l + 4 * m] - v[l + 4 * m];
                        if (h[x] = g(a.xm.channelinfo[x], l, l + b, c, v) / b, b >= 4 * s) {
                            for (m = 0; m < s; m++)
                                _[m] += c[l + 4 * m] + v[l + 4 * m];
                            void 0 === w && (w = []),
                            w.push(_)
                        }
                    }
                    l += b,
                    a.cur_ticksamp += b,
                    p -= b
                }
            }
        }
        function b(e, t) {
            var o,
                n,
                a,
                i = e.length,
                r = 0;
            if (0 === t) {
                for (a = 0, o = new Float32Array(i); a < i; a++)
                    r += e[a],
                    128 & (n = 255 & r) && (n -= 256),
                    o[a] = n / 128;
                return o
            }
            for (i /= 2, o = new Float32Array(i), a = 0; a < i; a++)
                32768 & (n = e[2 * a] + (e[2 * a + 1] << 8)) && (n -= 65536),
                r = Math.max(-1, Math.min(1, r + n / 32768)),
                o[a] = r;
            return o
        }
        function h(e) {
            var t,
                o = (2048 + e.looplen - 1) / e.looplen | 0,
                n = 2 & e.type;
            n && (o = o + 1 & -2);
            for (var a = e.loop + o * e.looplen, i = new Float32Array(a), r = 0; r < e.loop; r++)
                i[r] = e.sampledata[r];
            for (var $ = 0; $ < o; $++)
                if (1 & $ && n)
                    for (t = e.looplen - 1; t >= 0; t--)
                        i[r++] = e.sampledata[e.loop + t];
                else
                    for (t = 0; t < e.looplen; t++)
                        i[r++] = e.sampledata[e.loop + t];
            e.sampledata = i,
            e.looplen = o * e.looplen,
            e.type = 1
        }
        function w() {
            if (!a.audioctx) {
                var e = t.AudioContext || t.webkitAudioContext;
                a.audioctx = new e,
                (n = a.audioctx.createGain()).gain.value = .1
            }
            (o = void 0 === a.audioctx.createScriptProcessor ? a.audioctx.createJavaScriptNode(16384, 0, 2) : a.audioctx.createScriptProcessor(16384, 0, 2)).onaudioprocess = _,
            n.connect(a.audioctx.destination)
        }
        u.prototype.Get = function(e) {
            for (var t, o = this.points, n = 0; n < o.length; n += 2)
                if (t = o[n + 1], e < o[n]) {
                    var a = o[n - 2];
                    t = o[n - 1];
                    var i = o[n] - a,
                        r = o[n + 1] - t;
                    return t + (e - a) * r / i
                }
            return t
        },
        x.prototype.Tick = function(e) {
            var t = this.env.Get(this.tick);
            return !e && this.tick >= this.env.points[2 * this.env.sustain] ? this.env.points[2 * this.env.sustain + 1] : (this.tick++, 4 & this.env.type && !e && this.tick >= this.env.loopend && (this.tick -= this.env.loopend - this.env.loopstart), t)
        },
        a.audio_cb = _,
        a.playing = !1
    }(window),
    function(e) {
        e.XMPlayer || (e.XMPlayer = {});
        var t = e.XMPlayer;
        function o(e) {
            if (0 !== e.effectdata && void 0 !== e.inst) {
                var o = [0, e.effectdata >> 4, 15 & e.effectdata],
                    n = e.note + o[t.cur_tick % 3];
                e.period = t.periodForNote(e, n)
            }
        }
        function n(e) {
            void 0 !== e.periodtarget && void 0 !== e.portaspeed && (e.period > e.periodtarget ? e.period = Math.max(e.periodtarget, e.period - e.portaspeed) : e.period = Math.min(e.periodtarget, e.period + e.portaspeed))
        }
        function a(e) {
            e.periodoffset = function e(t, o) {
                var n = 0;
                switch (3 & t) {
                case 1:
                    n = (1 + 2 * o / 64) % 2 - 1;
                    break;
                case 2:
                case 3:
                    n = o < 32 ? 1 : -1;
                    break;
                default:
                    n = Math.sin(o * Math.PI / 32)
                }
                return n
            }(e.vibratotype, e.vibratopos) * e.vibratodepth,
            isNaN(e.periodoffset) && (console.log("vibrato periodoffset NaN?", e.vibratopos, e.vibratospeed, e.vibratodepth), e.periodoffset = 0),
            t.cur_tick > 0 && (e.vibratopos += e.vibratospeed, e.vibratopos &= 63)
        }
        function i(e, t) {
            t && (e.volumeslide = -(15 & t) + (t >> 4))
        }
        function r(e) {
            void 0 !== e.volumeslide && (e.vol = Math.max(0, Math.min(64, e.vol + e.volumeslide)))
        }
        function $() {}
        function l(e, o) {
            console.log("unimplemented effect", t.prettify_effect(e.effect, o))
        }
        t.effects_t0 = [o, function e(t, o) {
            0 !== o && (t.slideupspeed = o)
        }, function e(t, o) {
            0 !== o && (t.slidedownspeed = o)
        }, function e(t, o) {
            0 !== o && (t.portaspeed = o)
        }, function e(t, o) {
            15 & o && (t.vibratodepth = (15 & o) * 2),
            o >> 4 && (t.vibratospeed = o >> 4),
            a(t)
        }, i, i, l, function e(t, o) {
            t.pan = o
        }, function e(t, o) {
            t.off = 256 * o
        }, i, function e(o, n) {
            n < t.xm.songpats.length && (t.cur_songpos = n - 1, t.cur_pat = -1, t.cur_row = -1)
        }, function e(t, o) {
            t.vol = Math.min(64, o)
        }, function e(o, n) {
            t.cur_songpos++,
            t.cur_songpos >= t.xm.songpats.length && (t.cur_songpos = t.xm.song_looppos),
            t.cur_pat = t.xm.songpats[t.cur_songpos],
            t.next_row = (n >> 4) * 10 + (15 & n)
        }, function e(o, n) {
            var a = n >> 4;
            switch (n &= 15, a) {
            case 1:
                o.period -= n;
                break;
            case 2:
                o.period += n;
                break;
            case 4:
                o.vibratotype = 7 & n;
                break;
            case 5:
                o.fine = (n << 4) + n - 128;
                break;
            case 6:
                0 == n ? o.loopstart = t.cur_row : (void 0 === o.loopend && (o.loopend = t.cur_row, o.loopremaining = n), 0 !== o.loopremaining ? (o.loopremaining--, t.next_row = o.loopstart || 0) : (delete o.loopend, delete o.loopstart));
                break;
            case 8:
                o.pan = 17 * n;
                break;
            case 10:
                0 === n && void 0 !== o.finevolup && (n = o.finevolup),
                o.vol = Math.min(64, o.vol + n),
                o.finevolup = n;
                break;
            case 11:
                0 === n && void 0 !== o.finevoldown && (n = o.finevoldown),
                o.vol = Math.max(0, o.vol - n),
                o.finevoldown = n;
                break;
            case 12:
                break;
            default:
                console.log("unimplemented extended effect E", o.effectdata.toString(16))
            }
        }, function e(o, n) {
            if (0 === n) {
                console.log("tempo 0?");
                return
            }
            n < 32 ? t.xm.tempo = n : t.xm.bpm = n
        }, function e(o, n) {
            n <= 64 ? t.xm.global_volume = Math.max(0, 2 * n) : t.xm.global_volume = t.max_global_volume
        }, function e(o, n) {
            n && (t.xm.global_volumeslide = (-(15 & n) + (n >> 4)) * 2)
        }, l, l, l, l, l, l, l, l, l, function e(t, o) {
            switch (15 & o && (t.retrig = (240 & t.retrig) + (15 & o)), 240 & o && (t.retrig = (15 & t.retrig) + (240 & o)), t.retrig >> 4) {
            case 1:
                t.vol -= 1;
                break;
            case 2:
                t.vol -= 2;
                break;
            case 3:
                t.vol -= 4;
                break;
            case 4:
                t.vol -= 8;
                break;
            case 5:
                t.vol -= 16;
                break;
            case 6:
                t.vol *= 2,
                t.vol /= 3;
                break;
            case 7:
                t.vol /= 2;
                break;
            case 9:
                t.vol += 1;
                break;
            case 10:
                t.vol += 2;
                break;
            case 11:
                t.vol += 4;
                break;
            case 12:
                t.vol += 8;
                break;
            case 13:
                t.vol += 16;
                break;
            case 14:
                t.vol *= 3,
                t.vol /= 2;
                break;
            case 15:
                t.vol *= 2
            }
            t.vol = Math.min(64, Math.max(0, t.vol))
        }, l, l, l, l, l, l, l, l],
        t.effects_t1 = [o, function e(t) {
            void 0 !== t.slideupspeed && (t.period -= t.slideupspeed)
        }, function e(t) {
            void 0 !== t.slidedownspeed && (t.period = Math.min(1728, t.period + t.slidedownspeed))
        }, n, a, function e(t) {
            r(t),
            n(t)
        }, function e(t) {
            r(t),
            a(t)
        }, $, null, null, r, null, null, null, function e(o) {
            o.effectdata >> 4 == 12 && t.cur_tick == (15 & o.effectdata) && (o.vol = 0)
        }, null, null, function e(o) {
            void 0 !== t.xm.global_volumeslide && (t.xm.global_volume = Math.max(0, Math.min(t.max_global_volume, t.xm.global_volume + t.xm.global_volumeslide)))
        }, $, $, $, $, $, $, $, $, $, function e(o) {
            t.cur_tick % (15 & o.retrig) == 0 && (o.off = 0)
        }, $, $, $, $, $, $, $, $]
    }(window)
}();
