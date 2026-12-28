window.inputs = [{"name":"Left","key":"a"},{"name":"Right","key":"d"},{"name":"Jump","key":"w"},{"name":"Burst","key":"c"}];
!function(e){e._XMAudioInterface={},e._XMAudioInterface.legacy=!1;var a,o=[];async function t(){if(a=Engine.AudioManager.context,void 0===AudioWorkletNode){e._XMAudioInterface.legacy=!0;var o=!1;async function t(){for(;!o;)await new Promise(e=>setTimeout(e,1e3/60))}document.getElementById("XMPlayer_Legacy").src="XMPlayer/processor.js",document.getElementById("XMPlayer_Legacy").onload=function(){o=!0},await t(),e.XMPlayer.audioctx=Engine.AudioManager.context}else await Engine.AudioManager.context.audioWorklet.addModule("XMPlayer/processor.js");Engine.AudioManager.initFromES2015()}e._XMAudioInterface.init=t,e._XMAudioInterface.newnod=function t(n){return e._XMAudioInterface.legacy?(console.log("JS"),void 0===a.createScriptProcessor?o[n]=a.createJavaScriptNode(16384,0,2):o[n]=a.createScriptProcessor(16384,0,2),o[n].onaudioprocess=function(a){e.XMPlayer.audio_cb(a)}):o[n]=new AudioWorkletNode(a,"processor",{outputChannelCount:[2]}),o[n]},e._XMAudioInterface.fixnod=function e(){var a=Engine.AudioManager.context.createOscillator();a.connect(Engine.AudioManager.context.destination),a.start?a.start(0):a.noteOn(0),a.stop?a.stop(0):a.noteOff(0),a.disconnect()},e._XMAudioInterface.load=function a(t,n){e._XMAudioInterface.legacy?e.XMPlayer.trackBuffers[t]=n:o[t].port.postMessage(["load",t,n])},e._XMAudioInterface.play=function t(n){e._XMAudioInterface.legacy?(e.XMPlayer.load(XMPlayer.trackBuffers[n]),e.XMPlayer.newPlaying=!0):o[n].port.postMessage(["play",n,a.sampleRate])}}(window);

"use strict";
!function(e) {
    var n = function() {
            function e(e, n) {
                this.headerReceived = !1,
                this.size = 0,
                this.downloadedSize = 0,
                this.isOgg = !1,
                this.path = i.root + e,
                this.isOgg = n
            }
            return e
        }(),
        t = function() {
            function e(e, n, t, i, r, o, a) {
                this.xSize = e,
                this.ySize = n,
                this.xSizeSource = t,
                this.ySizeSource = i,
                this.imageData = r,
                this.bytes = o,
                this.filterable = a
            }
            return e
        }();
    e.ImageAssetData = t;
    var i = function() {
        function i() {}
        return i.downloadNextAssetHeader = function() {
            i.currentAsset = i.assets[i.assetHeaderDownloadIndex];
            var e = new XMLHttpRequest;
            e.onloadstart = function() {
                this.responseType = "arraybuffer"
            },
            e.open("GET", i.currentAsset.path, !0),
            e.onreadystatechange = function() {
                this.readyState == this.HEADERS_RECEIVED && (i.currentAsset.headerReceived = !0, null != this.getResponseHeader("Content-Length") ? i.currentAsset.size = +this.getResponseHeader("Content-Length") : i.currentAsset.size = 1, this.abort(), i.assetHeaderDownloadIndex += 1, i.assetHeaderDownloadIndex == i.assets.length ? i.downloadNextAssetBlob() : i.downloadNextAssetHeader())
            },
            e.onerror = function() {
                i.downloadNextAssetHeader()
            },
            e.send()
        }, i.downloadNextAssetBlob = function() {
            i.currentAsset = i.assets[i.assetBlobDownloadIndex];
            var e = new XMLHttpRequest;
            e.onloadstart = function() {
                i.currentAsset.path.indexOf(".json") > 0 || i.currentAsset.path.indexOf(".txt") > 0 || i.currentAsset.path.indexOf(".glsl") > 0 ? e.responseType = "text" : e.responseType = "arraybuffer"
            },
            e.open("GET", i.currentAsset.path, !0),
            e.onprogress = function(e) {
                i.currentAsset.downloadedSize = e.loaded,
                i.currentAsset.downloadedSize > i.currentAsset.size && (i.currentAsset.downloadedSize = i.currentAsset.size)
            },
            e.onreadystatechange = function() {
                if (this.readyState == XMLHttpRequest.DONE) {
                    if (200 == this.status || 304 == this.status || 206 == this.status || 0 == this.status && this.response) {
                        if (i.currentAsset.downloadedSize = i.currentAsset.size, i.currentAsset.path.indexOf(".png") > 0 || i.currentAsset.path.indexOf(".jpg") > 0 || i.currentAsset.path.indexOf(".jpeg") > 0 || i.currentAsset.path.indexOf(".jpe") > 0)
                            i.currentAsset.blob = new Blob([new Uint8Array(this.response)]),
                            i.prepareImageAsset();
                        else if (i.currentAsset.isOgg) {
                            var n = new Uint8Array(this.response),
                                t = FS.open(i.currentAsset.path, "w+");
                            FS.write(t, n, 0, n.length, 0),
                            FS.close(t),
                            i.stepAssetDownloadQueue()
                        } else
                            i.currentAsset.path.indexOf(".m4a") > 0 || i.currentAsset.path.indexOf(".ogg") > 0 || i.currentAsset.path.indexOf(".wav") > 0 ? (i.currentAsset.buffer = this.response, i.prepareSoundAsset()) : i.currentAsset.path.indexOf(".json") > 0 || i.currentAsset.path.indexOf(".txt") > 0 || i.currentAsset.path.indexOf(".glsl") > 0 ? (i.currentAsset.text = e.responseText, i.stepAssetDownloadQueue()) : i.currentAsset.path.indexOf(".xm") > 0 || i.currentAsset.path.indexOf(".mod") > 0 ? (i.currentAsset.buffer = this.response, i.stepAssetDownloadQueue()) : (i.currentAsset.blob = this.response, i.stepAssetDownloadQueue())
                    } else
                        i.downloadNextAssetBlob()
                }
            },
            e.onerror = function() {
                i.downloadNextAssetBlob()
            },
            e.send()
        }, i.stepAssetDownloadQueue = function() {
            i.assetBlobDownloadIndex += 1,
            i.assetBlobDownloadIndex == i.assets.length ? i.downloadingAssets = !1 : i.downloadNextAssetBlob()
        }, i.prepareImageAsset = function() {
            i.currentAsset.image = document.createElement("img"),
            i.currentAsset.image.onload = function() {
                i.currentAsset.blob = null,
                i.stepAssetDownloadQueue()
            },
            i.currentAsset.image.onerror = function() {
                i.prepareImageAsset()
            },
            i.currentAsset.image.src = URL.createObjectURL(i.currentAsset.blob)
        }, i.prepareSoundAsset = function() {
            e.AudioManager.context.decodeAudioData(i.currentAsset.buffer, function(e) {
                i.currentAsset.audio = e,
                i.currentAsset.buffer = null,
                i.stepAssetDownloadQueue()
            }, function() {
                i.prepareSoundAsset()
            })
        }, i.queue = function(e) {
            var t = !1;
            if (i.downloadingAssets)
                console.log("ERROR");
            else {
                if (e.indexOf(".ogg") > 0)
                    t = !0;
                else if (e.indexOf(".m4a") > 0 || e.indexOf(".wav") > 0)
                    console.log("ERROR");
                else if ((e.indexOf(".omw") > 0 || e.indexOf(".owm") > 0 || e.indexOf(".mow") > 0 || e.indexOf(".mwo") > 0 || e.indexOf(".wom") > 0 || e.indexOf(".wmo") > 0) && "" == (e = i.findAudioExtension(e))) {
                    console.log("ERROR");
                    return
                }
                i.assets.push(new n(e, t))
            }
        }, i.download = function() {
            i.downloadingAssets ? console.log("ERROR") : i.assetHeaderDownloadIndex >= i.assets.length ? console.log("ERROR") : (i.assetQueueStart = i.assetHeaderDownloadIndex, i.downloadingAssets = !0, i.downloadNextAssetHeader())
        }, Object.defineProperty(i, "downloadSize", {
            get: function() {
                for (var e = 0, n = i.assetQueueStart; n < i.assets.length; n += 1) {
                    if (!i.assets[n].headerReceived)
                        return 0;
                    e += i.assets[n].size
                }
                return e
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(i, "downloadedSize", {
            get: function() {
                for (var e = 0, n = i.assetQueueStart; n < i.assets.length; n += 1)
                    e += i.assets[n].downloadedSize;
                return e
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(i, "downloadedRatio", {
            get: function() {
                var e = i.downloadSize;
                return 0 == e ? 0 : i.downloadedSize / e
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(i, "downloadComplete", {
            get: function() {
                var e = i.downloadSize;
                return 0 != e && i.downloadedSize == e && !i.downloadingAssets
            },
            enumerable: !1,
            configurable: !0
        }), i.findAsset = function(e) {
            e = i.root + e;
            for (var n = 0; n < i.assets.length; n += 1)
                if (i.assets[n].path == e)
                    return i.assets[n];
            return console.error("Asset not found: " + e), null
        }, i.isPOW2 = function(e) {
            return 0 != e && (e & e - 1) == 0
        }, i.getNextPOW = function(e) {
            for (var n = 2; n < e;)
                n *= 2;
            return n
        }, i.loadImage = function(n) {
            var r = i.findAsset(n);
            if (null == r || null == r.image)
                return console.log("ERROR"), null;
            var o = r.image.width,
                a = r.image.height;
            if (this.isPOW2(o) && this.isPOW2(a)) {
                var s = document.createElement("canvas");
                s.width = r.image.width,
                s.height = r.image.height;
                var l = s.getContext("2d");
                l.drawImage(r.image, 0, 0);
                var c = l.getImageData(0, 0, s.width, s.height);
                return new t(s.width, s.height, s.width, s.height, c, c.data, !0)
            }
            var u = e.Renderer.gl.getParameter(e.Renderer.gl.MAX_TEXTURE_SIZE);
            if (o <= u && a <= u) {
                var d = i.getNextPOW(o),
                    p = i.getNextPOW(a),
                    s = document.createElement("canvas");
                s.width = d,
                s.height = p;
                var l = s.getContext("2d");
                l.drawImage(r.image, 0, 0);
                var c = l.getImageData(0, 0, d, p);
                return new t(s.width, s.height, o, a, c, c.data, !0)
            }
            var s = document.createElement("canvas");
            s.width = r.image.width,
            s.height = r.image.height;
            var l = s.getContext("2d");
            l.drawImage(r.image, 0, 0);
            var c = l.getImageData(0, 0, s.width, s.height);
            return new t(s.width, s.height, s.width, s.height, c, c.data, !1)
        }, i.loadText = function(e) {
            var n = i.findAsset(e);
            return null == n || null == n.text ? (console.log("ERROR"), null) : n.text
        }, i.loadAudio = function(e) {
            var n = i.findAsset(i.findAudioExtension(e));
            return null == n || null == n.audio ? (console.log("ERROR"), null) : n.audio
        }, i.root = "", i.assets = [], i.assetQueueStart = 0, i.assetHeaderDownloadIndex = 0, i.assetBlobDownloadIndex = 0, i.downloadingAssets = !1, i.findAudioExtension = function(n) {
            var t = "",
                i = "";
            if (n.indexOf(".omw") > 0) {
                if (t = ".omw", e.AudioManager.oggSupported)
                    i = ".ogg";
                else if (e.AudioManager.aacSupported)
                    i = ".m4a";
                else {
                    if (!e.AudioManager.wavSupported)
                        return "";
                    i = ".wav"
                }
            } else if (n.indexOf(".owm") > 0) {
                if (t = ".owm", e.AudioManager.oggSupported)
                    i = ".ogg";
                else if (e.AudioManager.wavSupported)
                    i = ".wav";
                else {
                    if (!e.AudioManager.aacSupported)
                        return "";
                    i = ".m4a"
                }
            } else if (n.indexOf(".mow") > 0) {
                if (t = ".mow", e.AudioManager.aacSupported)
                    i = ".m4a";
                else if (e.AudioManager.oggSupported)
                    i = ".ogg";
                else {
                    if (!e.AudioManager.wavSupported)
                        return "";
                    i = ".wav"
                }
            } else if (n.indexOf(".mwo") > 0) {
                if (t = ".mwo", e.AudioManager.aacSupported)
                    i = ".m4a";
                else if (e.AudioManager.wavSupported)
                    i = ".wav";
                else {
                    if (!e.AudioManager.oggSupported)
                        return "";
                    i = ".ogg"
                }
            } else if (n.indexOf(".wom") > 0) {
                if (t = ".wom", e.AudioManager.wavSupported)
                    i = ".wav";
                else if (e.AudioManager.oggSupported)
                    i = ".ogg";
                else {
                    if (!e.AudioManager.aacSupported)
                        return "";
                    i = ".m4a"
                }
            } else if (!(n.indexOf(".wmo") > 0))
                return "";
            else if (t = ".wmo", e.AudioManager.wavSupported)
                i = ".wav";
            else if (e.AudioManager.aacSupported)
                i = ".m4a";
            else {
                if (!e.AudioManager.oggSupported)
                    return "";
                i = ".ogg"
            }
            return n.substr(0, n.indexOf(t)) + i
        }, i
    }();
    e.Assets = i
}(Engine || (Engine = {})),
function(e) {
    var n = function() {
        function n(n, t) {
            void 0 === n && (n = !1),
            void 0 === t && (t = 0),
            this.start = 0,
            this.loopStart = 0,
            this.loopEnd = 0,
            this.restoreVolume = 1,
            this.index = 0,
            this._volume = 1,
            this._muted = !1,
            this.isXM = !1,
            this.isXM = n,
            e.AudioManager.players.push(this),
            this.index = t,
            n && (this.xmGain = e.AudioManager.context.createGain(), this.xmGain.gain.value = .1, this.xmNode = window._XMAudioInterface.newnod(t), this.xmGain.connect(e.AudioManager.context.destination)),
            this.volumeGain = e.AudioManager.context.createGain(),
            n ? this.volumeGain.connect(this.xmGain) : this.volumeGain.connect(e.AudioManager.context.destination),
            this.extraGain = e.AudioManager.context.createGain(),
            this.extraGain.connect(this.volumeGain),
            this.gaingain = e.AudioManager.context.createGain(),
            this.gaingain.connect(this.extraGain),
            this.advgai = e.AudioManager.context.createGain(),
            this.advgai.connect(this.gaingain),
            this.muteGain = e.AudioManager.context.createGain(),
            this.muteGain.connect(this.advgai),
            n && (this.xmNode.connect(this.muteGain), window._XMAudioInterface.fixnod()),
            this.muted = !1
        }
        return Object.defineProperty(n.prototype, "volume", {
            get: function() {
                return this._volume
            },
            set: function(e) {
                this._volume = e,
                this.volumeGain.gain.value = e
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "muted", {
            get: function() {
                return this._muted
            },
            set: function(n) {
                this._muted = n,
                this.muteGain.gain.value = this._muted || e.AudioManager._muted || e.System.pauseCount > 0 ? 0 : 1
            },
            enumerable: !1,
            configurable: !0
        }), n.prototype.setfil = function(n, t) {
            this.path = t,
            this.isXM ? window._XMAudioInterface.load(n, e.Assets.findAsset(t).buffer) : this.buffer = e.Assets.loadAudio(t)
        }, n.prototype.pause = function() {}, n.prototype.resume = function() {}, n.prototype.boxPlay = function(t, i, r, o, a) {
            void 0 === i && (i = 0),
            void 0 === r && (r = 0),
            void 0 === o && (o = !1),
            void 0 === a && (a = 1),
            null == n.viewBox && (n.viewBox = new e.Box),
            n.viewBox.hor = gam.pla.horcam - .5 * e.Renderer.xSizeView - .5 * i,
            n.viewBox.ver = gam.pla.vercam - .5 * e.Renderer.ySizeView - .5 * r,
            n.viewBox.wid = e.Renderer.xSizeView + i,
            n.viewBox.hei = e.Renderer.ySizeView + r,
            n.viewBox.collideAgainst(t, null, !0, 0, !1, e.Box.LAYER_ALL) && (this.play(a), o && gam.LevelShake.instance.start(1))
        }, n.onScreen = function(t, i, r) {
            return void 0 === i && (i = 0), void 0 === r && (r = 0), null == n.viewBox && (n.viewBox = new e.Box), n.viewBox.hor = gam.pla.horcam - .5 * e.Renderer.xSizeView - .5 * i, n.viewBox.ver = gam.pla.vercam - .5 * e.Renderer.ySizeView - .5 * r, n.viewBox.wid = e.Renderer.xSizeView + i, n.viewBox.hei = e.Renderer.ySizeView + r, null != n.viewBox.collideAgainst(t, null, !0, 0, !1, e.Box.LAYER_ALL)
        }, n.prototype.play = function(n) {
            void 0 === n && (n = 1),
            (e.Keyboard.inputDownDetected || e.Mouse.inputDownDetected || e.TouchInput.inputDownDetected) && "running" == e.AudioManager.context.state && this.autoplay(n)
        }, n.prototype.autoplay = function(n) {
            if (void 0 === n && (n = 1), this.played && this.source.stop(), this.gaingain.gain.value = 1, this.played = !0, this.isXM) {
                window._XMAudioInterface.play(this.index);
                return
            }
            this.source = e.AudioManager.context.createBufferSource(),
            this.source.buffer = this.buffer,
            this.source.loop = this.loopEnd > 0,
            this.source.playbackRate.value = n,
            this.source.loop && (this.source.loopStart = this.loopStart, this.source.loopEnd = this.loopEnd),
            this.source.connect(this.muteGain),
            this.source[this.source.start ? "start" : "noteOn"](0, this.start)
        }, n.prototype.stop = function() {
            this.played && this.source.stop()
        }, n.viewBox = null, n
    }();
    e.AudioPlayer = n
}(Engine || (Engine = {})),
function(e) {
    function n() {}
    function t() {}
    function i(e, n, t, i, r, o) {}
    function r(e) {}
    function o(e, n) {}
    function a(e) {}
    function s(e) {}
    function l() {}
    e.iniaud = n,
    e.inimus = t,
    e.loaogg = i,
    e.plaogg = r,
    e.fadogg = o,
    e.mutogg = a,
    e.stoogg = s,
    e.updogg = l;
    var c = function() {
        function i() {}
        return Object.defineProperty(i, "muted", {
            get: function() {
                return i._muted
            },
            set: function(e) {
                i._muted = e;
                for (var n = 0, t = i.players; n < t.length; n++) {
                    var r = t[n];
                    r.muted = r._muted
                }
            },
            enumerable: !1,
            configurable: !0
        }), i.init = function() {
            var e = new Audio;
            i.wavSupported = e.canPlayType("audio/wav; codecs=2").length > 0 || e.canPlayType("audio/wav; codecs=1").length > 0 || e.canPlayType("audio/wav; codecs=0").length > 0 || e.canPlayType("audio/wav").length > 0,
            i.oggSupported = e.canPlayType("audio/ogg; codecs=vorbis").length > 0 || e.canPlayType("audio/ogg").length > 0,
            i.aacSupported = e.canPlayType("audio/aac").length > 0 || e.canPlayType("audio/mp4").length > 0,
            window.AudioContext = window.AudioContext || window.webkitAudioContext,
            i.context = new window.AudioContext,
            i.context.suspend(),
            i.context.createGain = i.context.createGain || i.context.createGainNode,
            i.context.createDelay = i.context.createDelay || i.context.createDelayNode,
            window._XMAudioInterface.init()
        }, i.initFromES2015 = function() {
            i.inited = !0,
            n(),
            t()
        }, i.verify = function() {
            0 == e.System.pauseCount && i.inited && !i.verified && (i.context.resume(), i.verified = !0),
            i.verified && "suspended" == i.context.state && i.context.resume()
        }, i.checkSuspended = function() {
            0 == e.System.pauseCount && i.inited && i.verified && "suspended" == i.context.state && i.context.resume()
        }, i.wavSupported = !1, i.oggSupported = !1, i.aacSupported = !1, i.verified = !1, i.players = [], i._muted = !1, i
    }();
    e.AudioManager = c
}(Engine || (Engine = {})),
function(e) {
    var n = function() {
        function n() {
            this.ena = !1,
            this.pin = !1,
            this.hor = 0,
            this.ver = 0,
            this.wid = 8,
            this.hei = 8,
            this.horoff = 0,
            this.veroff = 0,
            this.xScale = 1,
            this.yScale = 1,
            this.hormir = !1,
            this.vermir = !1,
            this.angle = 0,
            this.useTouchRadius = !0,
            this.data = null,
            this.topleftpin = !1,
            this.topleftx = 3,
            this.toplefty = 3
        }
        return Object.defineProperty(n.prototype, "mouseOver", {
            get: function() {
                if (this.pin)
                    var n = e.Renderer.xViewToWindow(this.hor + this.horoff * this.xScale),
                        t = e.Renderer.yViewToWindow(this.ver + this.veroff * this.yScale),
                        i = e.Renderer.xViewToWindow(this.hor + (this.wid + this.horoff) * this.xScale),
                        r = e.Renderer.yViewToWindow(this.ver + (this.hei + this.veroff) * this.yScale);
                else
                    var n = e.Renderer.xViewToWindow(this.hor + this.horoff * this.xScale - e.Renderer.xCamera),
                        t = e.Renderer.yViewToWindow(this.ver + this.veroff * this.yScale - e.Renderer.yCamera),
                        i = e.Renderer.xViewToWindow(this.hor + (this.wid + this.horoff) * this.xScale - e.Renderer.xCamera),
                        r = e.Renderer.yViewToWindow(this.ver + (this.hei + this.veroff) * this.yScale - e.Renderer.yCamera);
                return this.topleftpin && (n = this.topleftx, t = this.toplefty), e.Mouse.in(n, t, i, r)
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "touched", {
            get: function() {
                if (this.pin)
                    var n = e.Renderer.xViewToWindow(this.hor + this.horoff * this.xScale),
                        t = e.Renderer.yViewToWindow(this.ver + this.veroff * this.yScale),
                        i = e.Renderer.xViewToWindow(this.hor + (this.wid + this.horoff) * this.xScale),
                        r = e.Renderer.yViewToWindow(this.ver + (this.hei + this.veroff) * this.yScale);
                else
                    var n = e.Renderer.xViewToWindow(this.hor + this.horoff * this.xScale - e.Renderer.xCamera),
                        t = e.Renderer.yViewToWindow(this.ver + this.veroff * this.yScale - e.Renderer.yCamera),
                        i = e.Renderer.xViewToWindow(this.hor + (this.wid + this.horoff) * this.xScale - e.Renderer.xCamera),
                        r = e.Renderer.yViewToWindow(this.ver + (this.hei + this.veroff) * this.yScale - e.Renderer.yCamera);
                return this.topleftpin && (n = this.topleftx, t = this.toplefty), e.TouchInput.down(n, t, i, r, this.useTouchRadius)
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "pointed", {
            get: function() {
                if (this.pin)
                    var n = e.Renderer.xViewToWindow(this.hor + this.horoff * this.xScale),
                        t = e.Renderer.yViewToWindow(this.ver + this.veroff * this.yScale),
                        i = e.Renderer.xViewToWindow(this.hor + (this.wid + this.horoff) * this.xScale),
                        r = e.Renderer.yViewToWindow(this.ver + (this.hei + this.veroff) * this.yScale);
                else
                    var n = e.Renderer.xViewToWindow(this.hor + this.horoff * this.xScale - e.Renderer.xCamera),
                        t = e.Renderer.yViewToWindow(this.ver + this.veroff * this.yScale - e.Renderer.yCamera),
                        i = e.Renderer.xViewToWindow(this.hor + (this.wid + this.horoff) * this.xScale - e.Renderer.xCamera),
                        r = e.Renderer.yViewToWindow(this.ver + (this.hei + this.veroff) * this.yScale - e.Renderer.yCamera);
                return this.topleftpin && (n = this.topleftx, t = this.toplefty), e.TouchInput.pressed(n, t, i, r, this.useTouchRadius)
            },
            enumerable: !1,
            configurable: !0
        }), n.prototype.pointInside = function(n, t, i) {
            if (this.pin)
                var r = e.Renderer.xViewToWindow(this.hor + this.horoff * this.xScale),
                    o = e.Renderer.yViewToWindow(this.ver + this.veroff * this.yScale),
                    a = e.Renderer.xViewToWindow(this.hor + (this.wid + this.horoff) * this.xScale),
                    s = e.Renderer.yViewToWindow(this.ver + (this.hei + this.veroff) * this.yScale);
            else
                var r = e.Renderer.xViewToWindow(this.hor + this.horoff * this.xScale - e.Renderer.xCamera),
                    o = e.Renderer.yViewToWindow(this.ver + this.veroff * this.yScale - e.Renderer.yCamera),
                    a = e.Renderer.xViewToWindow(this.hor + (this.wid + this.horoff) * this.xScale - e.Renderer.xCamera),
                    s = e.Renderer.yViewToWindow(this.ver + (this.hei + this.veroff) * this.yScale - e.Renderer.yCamera);
            this.topleftpin && (r = this.topleftx, o = this.toplefty),
            (null == i || void 0 == i) && (i = 1),
            n /= i = 0 == i ? 1 : i,
            t /= i;
            var l = r / i,
                c = o / i,
                u = a / i,
                d = s / i;
            return n >= l && n <= u && t >= c && t <= d
        }, n.prototype.render = function() {}, n.prototype.setRGBA = function(e, n, t, i) {}, n
    }();
    e.InteractableBounds = n
}(Engine || (Engine = {}));
var Engine,
    gam,
    Utils,
    __extends = this && this.__extends || function() {
        var e = function(n, t) {
            return (e = Object.setPrototypeOf || ({
                __proto__: []
            }) instanceof Array && function(e, n) {
                e.__proto__ = n
            } || function(e, n) {
                for (var t in n)
                    Object.prototype.hasOwnProperty.call(n, t) && (e[t] = n[t])
            })(n, t)
        };
        return function(n, t) {
            if ("function" != typeof t && null !== t)
                throw TypeError("Class extends value " + String(t) + " is not a constructor or null");
            function i() {
                this.constructor = n
            }
            e(n, t),
            n.prototype = null === t ? Object.create(t) : (i.prototype = t.prototype, new i)
        }
    }();
function unlockAllLevels() {
    gam.LevelSelection.unllev()
}
!function(e) {
    var n = function(n) {
        function t() {
            var e = null !== n && n.apply(this, arguments) || this;
            return e.red = 1, e.gre = 1, e.blu = 1, e.alp = 1, e.texture = null, e.u0 = 0, e.v0 = 0, e.u1 = 0, e.v1 = 0, e.horrep = 1, e.verrep = 1, e.setHSVA = function(e, n, t, i) {
                console.log("error")
            }, e
        }
        return __extends(t, n), t.prototype.setFull = function(e, n, t, i, r, o, a, s, l, c, u) {
            null == t ? console.log("error") : (this.ena = e, this.pin = n, this.wid = i, this.hei = r, this.horoff = o, this.veroff = a, this.texture = t, this.u0 = s / t.xSize, this.v0 = l / t.ySize, this.u1 = (s + c) / t.xSize, this.v1 = (l + u) / t.ySize)
        }, t.prototype.setRGBA = function(e, n, t, i) {
            this.red = e,
            this.gre = n,
            this.blu = t,
            this.alp = i
        }, t.prototype.render = function() {
            n.prototype.render.call(this),
            e.Renderer._renderSprite(this)
        }, t.prototype.renderAt = function(e, n) {
            var t = this.hor,
                i = this.ver;
            this.hor = e,
            this.ver = n,
            this.render(),
            this.hor = t,
            this.ver = i
        }, t.prototype.renderOff = function(e, n) {
            void 0 === e && (e = 0),
            void 0 === n && (n = 0),
            this.renderAt(this.hor + e, this.ver + n)
        }, t.prototype.renderOffHorRigExt = function(n, t, i, r, o) {
            var a = this.hor,
                s = this.ver;
            this.hor += n * e.System.stepExtrapolation * (gam.SceneFreezer.stoped ? 0 : 1),
            this.hor = this.hor > i ? i : this.hor,
            this.hor += o,
            this.ver += t * e.System.stepExtrapolation * (gam.SceneFreezer.stoped ? 0 : 1),
            this.ver = this.ver > r ? r : this.ver,
            this.render(),
            this.hor = a,
            this.ver = s
        }, t.prototype.renderOffHorLefExtSin = function(n, t) {
            var i = this.hor;
            this.hor += n * e.System.stepExtrapolation * (gam.SceneFreezer.stoped ? 0 : 1),
            this.hor = this.hor < t ? t : this.hor,
            this.render(),
            this.hor = i
        }, t.prototype.renderOffHorRigExtSin = function(n, t) {
            var i = this.hor;
            this.hor += n * e.System.stepExtrapolation * (gam.SceneFreezer.stoped ? 0 : 1),
            this.hor = this.hor > t ? t : this.hor,
            this.render(),
            this.hor = i
        }, t.prototype.onScreenX = function() {
            var n = this.hor + this.horoff,
                t = n + this.wid,
                i = e.Renderer.xCamera - .5 * e.Renderer.xSizeView,
                r = i + e.Renderer.xSizeView;
            return n >= i && n <= r || t >= i && t <= r
        }, t.prototype.onScreenY = function() {
            var n = this.ver + this.veroff,
                t = n + this.hei,
                i = e.Renderer.yCamera - .5 * e.Renderer.ySizeView,
                r = i + e.Renderer.ySizeView;
            return n >= i && n <= r || t >= i && t <= r
        }, t.prototype.cop = function(e) {
            this.wid = e.wid,
            this.hei = e.hei,
            this.horoff = e.horoff,
            this.veroff = e.veroff,
            this.texture = e.texture,
            this.u0 = e.u0,
            this.v0 = e.v0,
            this.u1 = e.u1,
            this.v1 = e.v1
        }, t.prototype.setRGBAFromTexture = function(e, n, t) {
            this.setFull(!0, !0, e, 1, 1, 0, 0, n, t, 1, 1)
        }, t
    }(e.InteractableBounds);
    e.Sprite = n
}(Engine || (Engine = {})),
function(e) {
    var n = new Int32Array([0, 0]),
        t = new Int32Array([0, 0]),
        i = new Int32Array([0, 0]),
        r = new Int32Array([0, 0]),
        o = new Int32Array([1, 0, -1, 0]),
        a = new Int32Array([0, 1, 0, -1]);
    function s(e, n, t) {
        return e * o[t] - n * a[t]
    }
    function l(e, n, t) {
        return e * a[t] + n * o[t]
    }
    e.rothor = s,
    e.rotver = l;
    var c = function() {
        function e(e, n, t, i, r) {
            this.box = e,
            this.other = n,
            this.distance = t,
            this.hor = i,
            this.dir = r
        }
        return e
    }();
    e.Contact = c;
    var u = function() {
        function e(e, n) {
            this.x = e,
            this.y = n
        }
        return e
    }();
    e.Point = u;
    var d = function() {
        function s() {
            this.pos = new Int32Array(2),
            this.offset = new Int32Array(2),
            this.siz = new Int32Array([8e3, 8e3]),
            this.ena = !1,
            this.layer = s.LAYER_NONE,
            this.hormir = !1,
            this.vermir = !1,
            this.ind = null,
            this.dat = null,
            this.lab = null,
            this.dra = !1,
            this.red = 0,
            this.gre = 1,
            this.blu = 0,
            this.alp = .5,
            this.rot = 0
        }
        return Object.defineProperty(s.prototype, "hor", {
            get: function() {
                return this.pos[0] / s.UNIT
            },
            set: function(e) {
                this.pos[0] = e * s.UNIT
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(s.prototype, "ver", {
            get: function() {
                return this.pos[1] / s.UNIT
            },
            set: function(e) {
                this.pos[1] = e * s.UNIT
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(s.prototype, "horoff", {
            get: function() {
                return this.offset[0] / s.UNIT
            },
            set: function(e) {
                this.offset[0] = e * s.UNIT
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(s.prototype, "veroff", {
            get: function() {
                return this.offset[1] / s.UNIT
            },
            set: function(e) {
                this.offset[1] = e * s.UNIT
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(s.prototype, "wid", {
            get: function() {
                return this.siz[0] / s.UNIT
            },
            set: function(e) {
                this.siz[0] = e * s.UNIT
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(s.prototype, "hei", {
            get: function() {
                return this.siz[1] / s.UNIT
            },
            set: function(e) {
                this.siz[1] = e * s.UNIT
            },
            enumerable: !1,
            configurable: !0
        }), s.setInterval = function(e, s, l) {
            n[0] = (e.hormir ? -1 : 1) * e.offset[0],
            n[1] = (e.hormir ? -1 : 1) * (e.offset[0] + e.siz[0]),
            t[0] = (e.vermir ? -1 : 1) * e.offset[1],
            t[1] = (e.vermir ? -1 : 1) * (e.offset[1] + e.siz[1]);
            var c = o[e.rot],
                u = a[e.rot];
            i[0] = e.pos[0] + n[0] * c - t[0] * u,
            i[1] = e.pos[0] + n[1] * c - t[1] * u,
            r[0] = e.pos[1] + n[0] * u + t[0] * c,
            r[1] = e.pos[1] + n[1] * u + t[1] * c,
            n[0] = i[0],
            n[1] = i[1],
            t[0] = r[0],
            t[1] = r[1],
            i[0] > n[1] && (i[0] = n[1], i[1] = n[0]),
            r[0] > t[1] && (r[0] = t[1], r[1] = t[0]),
            l ? (s[0] = i[0], s[1] = i[1], s[2] = r[0], s[3] = r[1]) : (s[0] = r[0], s[1] = r[1], s[2] = i[0], s[3] = i[1])
        }, s.intervalExclusiveCollides = function(e, n, t, i) {
            return e <= t && t < n || t <= e && e < i
        }, s.intervalDifference = function(e, n, t, i) {
            return e < t ? n - t : e - i
        }, s.prototype.castAgainst = function(e, n, t, i, r, o) {
            if (void 0 === r && (r = !0), void 0 === o && (o = s.LAYER_ALL), 0 != i) {
                if (i *= r ? s.UNIT : 1, s.setInterval(this, s.intervalA, t), this == e || !e.ena || o != s.LAYER_ALL && !(o & e.layer) || 0 == this.wid || 0 == this.hei || 0 == e.wid || 0 == e.hei || (s.setInterval(e, s.intervalB, t), s.intervalExclusiveCollides(s.intervalB[0], s.intervalB[1], s.intervalA[0], s.intervalA[1]) || !s.intervalExclusiveCollides(s.intervalB[2], s.intervalB[3], s.intervalA[2], s.intervalA[3])))
                    return n;
                if (s.intervalExclusiveCollides(s.intervalB[0] - (i > 0 ? i : 0), s.intervalB[1] - (i < 0 ? i : 0), s.intervalA[0], s.intervalA[1])) {
                    var a = s.intervalDifference(s.intervalB[0], s.intervalB[1], s.intervalA[0], s.intervalA[1]);
                    if (Math.abs(i) < Math.abs(a))
                        return n;
                    null == n || 0 == n.length || Math.abs(a) < Math.abs(n[0].distance) ? (n = [])[0] = new c(this, e, a, t, 0 == i ? 0 : i < 0 ? -1 : 1) : Math.abs(a) == Math.abs(n[0].distance) && (n = n || []).push(new c(this, e, a, t, 0 == i ? 0 : i < 0 ? -1 : 1))
                }
            }
            return n
        }, s.prototype.cast = function(e, n, t, i, r, o) {
            void 0 === r && (r = !0),
            void 0 === o && (o = s.LAYER_ALL);
            for (var a = 0, l = e; a < l.length; a++) {
                var c = l[a];
                n = this.castAgainst(c, n, t, i, r, o)
            }
            return n
        }, s.prototype.collideAgainst = function(e, n, t, i, r, o) {
            return void 0 === n && (n = null), void 0 === t && (t = !1), void 0 === i && (i = 0), void 0 === r && (r = !0), void 0 === o && (o = s.LAYER_ALL), i *= r ? s.UNIT : 1, this != e && e.ena && (o == s.LAYER_ALL || o & e.layer) && 0 != this.wid && 0 != this.hei && 0 != e.wid && 0 != e.hei && (s.setInterval(this, s.intervalA, t), s.setInterval(e, s.intervalB, t), s.intervalExclusiveCollides(s.intervalB[2], s.intervalB[3], s.intervalA[2], s.intervalA[3]) && s.intervalExclusiveCollides(s.intervalB[0] - (i > 0 ? i : 0), s.intervalB[1] - (i < 0 ? i : 0), s.intervalA[0], s.intervalA[1]) && (n = n || []).push(new c(this, e, 0, t, 0 == i ? 0 : i < 0 ? -1 : 1))), n
        }, s.prototype.collide = function(e, n, t, i, r, o) {
            void 0 === n && (n = null),
            void 0 === t && (t = !1),
            void 0 === i && (i = 0),
            void 0 === r && (r = !0),
            void 0 === o && (o = s.LAYER_ALL);
            for (var a = 0, l = e; a < l.length; a++) {
                var c = l[a];
                n = this.collideAgainst(c, n, t, i, r, o)
            }
            return n
        }, s.prototype.getDist = function(e, n, t) {
            return (s.setInterval(this, s.intervalA, t), s.setInterval(e, s.intervalB, t), n >= 0) ? s.intervalB[0] - s.intervalA[1] : s.intervalB[1] - s.intervalA[0]
        }, s.prototype.translate = function(e, n, t, i) {
            void 0 === i && (i = !0),
            t *= i ? s.UNIT : 1,
            null == e || 0 == e.length ? (this.pos[0] += n ? t : 0, this.pos[1] += n ? 0 : t) : (this.pos[0] += n ? e[0].distance : 0, this.pos[1] += n ? 0 : e[0].distance)
        }, s.prototype.getExtrapolation = function(n, t, i, r, o) {
            void 0 === r && (r = !0),
            void 0 === o && (o = s.LAYER_ALL);
            var a = this.pos[0],
                l = this.pos[1];
            if (t *= e.System.stepExtrapolation, i *= e.System.stepExtrapolation, null == n)
                this.pos[0] += t * (r ? s.UNIT : 1),
                this.pos[1] += i * (r ? s.UNIT : 1);
            else {
                var c = this.cast(n, null, !0, t, r, o);
                this.translate(c, !0, t, r),
                c = this.cast(n, null, !1, i, r, o),
                this.translate(c, !1, i, r)
            }
            var d = new u(this.pos[0] / s.UNIT, this.pos[1] / s.UNIT);
            return this.pos[0] = a, this.pos[1] = l, d
        }, s.renderBoxAt = function(n, t, i) {
            s.debugRender && n.ena && n.dra && (null == s.sprite && (s.sprite = new e.Sprite, s.sprite.ena = !0), s.sprite.hor = t, s.sprite.ver = i, s.sprite.horoff = n.offset[0] / s.UNIT, s.sprite.veroff = n.offset[1] / s.UNIT, s.sprite.wid = n.siz[0] / s.UNIT, s.sprite.hei = n.siz[1] / s.UNIT, s.sprite.hormir = n.hormir, s.sprite.vermir = n.vermir, s.sprite.angle = 90 * n.rot, s.sprite.setRGBA(n.red, n.gre, n.blu, n.alp), s.sprite.render())
        }, s.prototype.render = function() {
            s.renderBoxAt(this, this.hor, this.ver)
        }, s.prototype.renderAt = function(e, n) {
            s.renderBoxAt(this, e, n)
        }, s.prototype.aprint = function(e) {
            var n,
                t = this.hor + this.horoff,
                i = this.ver + this.veroff,
                r = e.hor + e.horoff,
                o = e.ver + e.veroff,
                a = t > r ? t : r,
                s = i > o ? i : o;
            return {
                hor: a,
                ver: s,
                wid: (t + this.wid < r + e.wid ? t + this.wid : r + e.wid) - a,
                hei: (i + this.hei < o + e.hei ? i + this.hei : o + e.hei) - s
            }
        }, s.prototype.renderExtrapolated = function(e, n, t, i, r) {
            void 0 === i && (i = !0),
            void 0 === r && (r = s.LAYER_ALL);
            var o = this.getExtrapolation(e, n, t, i, r);
            s.renderBoxAt(this, o.x, o.y)
        }, s.UNIT = 1e3, s.LAYER_NONE = 0, s.LAYER_ALL = 1, s.debugRender = !0, s.intervalA = new Int32Array(4), s.intervalB = new Int32Array(4), s
    }();
    e.Box = d
}(Engine || (Engine = {})),
function(e) {
    var n = function() {
        function e() {}
        return e.setID = function(n, t, i) {
            e.id = n + "." + t + "." + i,
            e.idToken = e.id + "."
        }, e.validateID = function() {
            "" == e.id && console.error("PLEASE SET A VALID DATA ID")
        }, e.save = function(n, t, i) {
            if (e.externalSave(n, t), e.validateID(), n = e.idToken + n, e.useLocalStorage)
                try {
                    localStorage.setItem(n, t + "")
                } catch (r) {
                    console.log(r)
                }
            else
                try {
                    var o = new Date;
                    o.setTime(o.getTime() + 864e5 * i);
                    var a = "expires=" + o.toUTCString();
                    document.cookie = n + "=" + t + ";" + a + ";path=/; SameSite=None; Secure"
                } catch (s) {
                    console.log(s)
                }
        }, e.load = function(n) {
            var t = e.externalLoad(n);
            if (null != t && void 0 != t)
                return t;
            if (e.validateID(), n = e.idToken + n, e.useLocalStorage)
                try {
                    return localStorage.getItem(n)
                } catch (i) {
                    return console.log(i), null
                }
            else
                try {
                    n += "=";
                    for (var r = document.cookie.split(";"), o = 0; o < r.length; o += 1) {
                        for (var a = r[o]; " " == a.charAt(0);)
                            a = a.substring(1);
                        if (0 == a.indexOf(n))
                            return a.substring(n.length, a.length)
                    }
                    return null
                } catch (s) {
                    return console.log(s), null
                }
        }, e.id = "", e.idToken = "", e.useLocalStorage = !1, e.externalSave = function(e, n) {}, e.externalLoad = function(e) {
            return null
        }, e
    }();
    e.Data = n
}(Engine || (Engine = {})),
function(e) {
    var n = function() {
        function n(n) {
            void 0 === n && (n = !0),
            this.preserved = !1,
            n && e.System.addListenersFrom(this)
        }
        return n
    }();
    e.Entity = n
}(Engine || (Engine = {})),
function(e) {
    var n = function() {
        function e() {}
        return e.hasDown = function(n, t) {
            for (var i = 0; i < (t ? e.oldKeyPressEvents.length : e.keyPressEvents.length); i += 1)
                if (n == (t ? e.oldKeyPressEvents[i] : e.keyPressEvents[i]))
                    return !0;
            return !1
        }, e.down = function(n) {
            return e.hasDown(n, !1)
        }, e.onDown = function(n) {
            if (e.detected = !0, e.inputDownDetected = !0, null == n.key || void 0 == n.key)
                return !1;
            for (var t = n.key.toLowerCase(), i = e.readedKeyPressEvents.length, r = 0; r < e.readedKeyPressEvents.length; r += 1)
                if ("" == e.readedKeyPressEvents[r])
                    i = r;
                else if (e.readedKeyPressEvents[r] == t) {
                    i = -1;
                    break
                }
            switch (i >= 0 && (e.readedKeyPressEvents[i] = t), t) {
            case e.UP:
            case "up":
            case "Up":
            case e.DOWN:
            case "down":
            case "Down":
            case e.LEFT:
            case "left":
            case "Left":
            case e.RIGHT:
            case "right":
            case "Right":
            case e.SPACE:
            case "space":
            case "Space":
            case " ":
            case "spacebar":
            case e.ESC:
            case "esc":
            case "Esc":
            case "ESC":
                return n.preventDefault(), "undefined" !== n.stopPropagation ? n.stopPropagation() : n.cancelBubble = !0, !0
            }
            return !1
        }, e.onUp = function(n) {
            if (e.detected = !0, null == n.key || void 0 == n.key)
                return !1;
            for (var t = n.key.toLowerCase(), i = 0; i < e.readedKeyPressEvents.length; i += 1)
                if (e.readedKeyPressEvents[i] == t) {
                    e.readedKeyPressEvents[i] = "";
                    break
                }
            return !1
        }, e.update = function() {
            for (var n = 0; n < e.keyPressEvents.length; n += 1)
                e.oldKeyPressEvents[n] = e.keyPressEvents[n];
            for (var n = 0; n < e.readedKeyPressEvents.length; n += 1)
                e.keyPressEvents[n] = e.readedKeyPressEvents[n]
        }, e.A = "a", e.B = "b", e.C = "c", e.D = "d", e.E = "e", e.F = "f", e.G = "g", e.H = "h", e.I = "i", e.J = "j", e.K = "k", e.L = "l", e.M = "m", e.N = "n", e.O = "o", e.P = "p", e.Q = "q", e.R = "r", e.S = "s", e.T = "t", e.U = "u", e.V = "v", e.W = "w", e.X = "x", e.Y = "y", e.Z = "z", e.UP = "arrowup", e.DOWN = "arrowdown", e.LEFT = "arrowleft", e.RIGHT = "arrowright", e.SPACE = " ", e.ESC = "escape", e.detected = !1, e.inputDownDetected = !1, e.readedKeyPressEvents = [], e.oldKeyPressEvents = [], e.keyPressEvents = [], e.up = function(n) {
            return !e.hasDown(n, !1)
        }, e.pressed = function(n) {
            return e.hasDown(n, !1) && !e.hasDown(n, !0)
        }, e.released = function(n) {
            return !e.hasDown(n, !1) && e.hasDown(n, !0)
        }, e
    }();
    e.Keyboard = n,
    window.addEventListener("keydown", n.onDown, !1),
    window.addEventListener("keyup", n.onUp, !1)
}(Engine || (Engine = {})),
function(e) {
    var n = function() {
            function e(e, n) {
                this.owner = e,
                this.url = n
            }
            return e
        }(),
        t = function() {
            function e() {}
            return e.add = function(t, i) {
                for (var r = null, o = 0, a = e.links; o < a.length; o++) {
                    var s = a[o];
                    s.owner == t && s.url == i && (r = s)
                }
                null == r && e.links.push(new n(t, i))
            }, e.remove = function(n, t) {
                for (var i = [], r = 0, o = e.links; r < o.length; r++) {
                    var a = o[r];
                    (a.owner != n || a.url != t) && i.push(a)
                }
                e.links = i
            }, e.triggerMouse = function(n) {
                if (null == gam.LevelAdLoader.instance || !gam.LevelAdLoader.blocked)
                    for (var t = 0, i = e.links; t < i.length; t++) {
                        var r = i[t];
                        (null == r.owner.bounds || r.owner.bounds.ena && r.owner.bounds.pointInside(n.clientX, n.clientY, 1) && r.owner.linkCondition()) && r.owner.active && (null != r.owner && null != r.owner.onLinkTrigger ? r.owner.onLinkTrigger(!1, r.owner) : window.open(r.url, "_blank"))
                    }
            }, e.triggerTouch = function(n) {
                if (null == gam.LevelAdLoader.instance || !gam.LevelAdLoader.blocked)
                    for (var t = 0, i = e.links; t < i.length; t++)
                        for (var r = i[t], o = 0; o < n.changedTouches.length; o += 1) {
                            var a = n.changedTouches.item(o),
                                s = a.radiusX < a.radiusY ? a.radiusX : a.radiusY;
                            if (s = 1, null == r.owner.bounds || r.owner.bounds.ena && r.owner.bounds.pointInside(a.clientX, a.clientY, s) && r.owner.linkCondition()) {
                                r.owner.active && (null != r.owner && null != r.owner.onLinkTrigger ? r.owner.onLinkTrigger(!0, r.owner) : window.open(r.url, "_blank"));
                                break
                            }
                        }
            }, e.links = [], e
        }();
    e.LinkManager = t
}(Engine || (Engine = {})),
function(e) {
    var n = function() {
        function e() {}
        return Object.defineProperty(e, "x", {
            get: function() {
                return e._x
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(e, "y", {
            get: function() {
                return e._y
            },
            enumerable: !1,
            configurable: !0
        }), e.hasDown = function(n, t) {
            return n < (t ? e.oldButtonPressEvents.length : e.buttonPressEvents.length) && (t ? e.oldButtonPressEvents[n] : e.buttonPressEvents[n])
        }, e.down = function(n) {
            return e.hasDown(n, !1)
        }, e.up = function(n) {
            return !e.hasDown(n, !1)
        }, e.pressed = function(n) {
            return e.hasDown(n, !1) && !e.hasDown(n, !0)
        }, e.released = function(n) {
            return !e.hasDown(n, !1) && e.hasDown(n, !0)
        }, e.in = function(n, t, i, r) {
            return n <= e._x && i >= e._x && t <= e._y && r >= e._y
        }, e.clickedIn = function(n, t, i, r, o) {
            if (e.released(n)) {
                var a = e.pressPositionsX[n],
                    s = e.pressPositionsY[n],
                    l = t <= a && r >= a && i <= s && o >= s,
                    c = e.in(t, i, r, o);
                return l && c
            }
            return !1
        }, e.onDown = function(n) {
            return e.detected = !0, e.inputDownDetected = !0, e._x = n.clientX, e._y = n.clientY, e.readedButtonPressEvents[n.button] = !0, e.pressPositionsX[n.button] = e._x, e.pressPositionsY[n.button] = e._y, !1
        }, e.onUp = function(n) {
            return e.detected = !0, e._x = n.clientX, e._y = n.clientY, e.readedButtonPressEvents[n.button] = !1, !1
        }, e.onMove = function(n) {
            return e.detected = !0, e._x = n.clientX, e._y = n.clientY, !1
        }, e.update = function() {
            for (var n = 0; n < e.buttonPressEvents.length; n += 1)
                e.oldButtonPressEvents[n] = e.buttonPressEvents[n];
            for (var n = 0; n < e.readedButtonPressEvents.length; n += 1)
                e.buttonPressEvents[n] = e.readedButtonPressEvents[n]
        }, e._x = 0, e._y = 0, e.readedButtonPressEvents = [], e.oldButtonPressEvents = [], e.buttonPressEvents = [], e.pressPositionsX = [], e.pressPositionsY = [], e.detected = !1, e.inputDownDetected = !1, e
    }();
    e.Mouse = n,
    window.addEventListener("mousedown", n.onDown, !1),
    window.addEventListener("mouseup", n.onUp, !1),
    window.addEventListener("mousemove", n.onMove, !1),
    window.addEventListener("wheel", function(e) {
        n.detected = !0,
        e.preventDefault()
    }, {
        passive: !1
    })
}(Engine || (Engine = {})),
function(e) {
    (n = t = e.RendererMode || (e.RendererMode = {}))[n.WEB_GL = 0] = "WEB_GL",
    e.focrenvie = function() {};
    var n,
        t,
        i = function() {
            function n() {}
            return n.xViewToWindow = function(e) {
                return (e + .5 * n.xSizeView) * n.xSizeWindow / n.xSizeView
            }, n.yViewToWindow = function(e) {
                return (e + .5 * n.ySizeView) * n.ySizeWindow / n.ySizeView
            }, n.camera = function(e, t) {
                n.xCamera = e,
                n.yCamera = t,
                n.gl.uniform2f(n.glCameraPosition, e, t)
            }, n.sizeView = function(e, t) {
                n.xSizeViewIdeal = e,
                n.ySizeViewIdeal = t,
                n.fixViewValues(),
                n.gl.uniform2f(n.glSizeView, n.xSizeView, n.xSizeView)
            }, n.scaleView = function(e, t) {
                n.xScaleView = e,
                n.yScaleView = t,
                n.gl.uniform2f(n.glScaleView, e, t)
            }, n.clearColor = function(e, t, i) {
                n.clearRed = e,
                n.clearGreen = t,
                n.clearBlue = i,
                n.gl.clearColor(e, t, i, 1)
            }, n.fixViewValues = function() {
                n.xFitView = n.ySizeWindow > n.xSizeWindow || n.xSizeWindow / n.ySizeWindow < n.xSizeViewIdeal / n.ySizeViewIdeal - .001,
                n.xFitView ? (n.xSizeView = n.xSizeViewIdeal, n.ySizeView = n.ySizeWindow * n.xSizeViewIdeal / n.xSizeWindow) : (n.xSizeView = n.xSizeWindow * n.ySizeViewIdeal / n.ySizeWindow, n.ySizeView = n.ySizeViewIdeal)
            }, n._fixCanvasSize = function() {
                if (n.autoscale) {
                    var t = window.innerWidth,
                        i = window.innerHeight;
                    n.canvas.style.width = "100%",
                    n.canvas.style.height = "100%",
                    n.canvas.width = t * (n.useDPI ? n.dpr : 1),
                    n.canvas.height = i * (n.useDPI ? n.dpr : 1),
                    n.xSizeWindow = t,
                    n.ySizeWindow = i,
                    n.fixViewValues()
                }
                n.gl.viewport(0, 0, n.canvas.width, n.canvas.height),
                n.gl.uniform2f(n.glSizeView, n.xSizeView, n.ySizeView),
                e.focrenvie()
            }, n._clear = function() {
                n.gl.clear(n.gl.COLOR_BUFFER_BIT),
                n.drawCalls = 0
            }, n._renderSprite = function(e) {
                e.ena && (n.drawableCount == n.maxElementsDrawCall && n.update(), n.vertexArray.push(e.pin ? 1 : 0), n.vertexArray.push(e.hor), n.vertexArray.push(e.ver), n.vertexArray.push(e.horoff), n.vertexArray.push(e.veroff), n.vertexArray.push(e.xScale), n.vertexArray.push(e.yScale), n.vertexArray.push(e.hormir ? 1 : 0), n.vertexArray.push(e.vermir ? 1 : 0), n.vertexArray.push(e.angle), n.vertexArray.push(e.u0), n.vertexArray.push(e.v0), n.vertexArray.push(null == e.texture ? -1 : e.texture.getRenderingSlot()), n.vertexArray.push(e.red), n.vertexArray.push(e.gre), n.vertexArray.push(e.blu), n.vertexArray.push(e.alp), n.vertexArray.push(1 == e.horrep ? 0 : 1), n.vertexArray.push(1 == e.verrep ? 0 : 1), n.vertexArray.push(e.horrep), n.vertexArray.push(e.verrep), n.vertexArray.push(e.u0), n.vertexArray.push(e.v0), n.vertexArray.push(e.u1 - e.u0), n.vertexArray.push(e.v1 - e.v0), n.vertexArray.push(e.pin ? 1 : 0), n.vertexArray.push(e.hor), n.vertexArray.push(e.ver), n.vertexArray.push(e.horoff + e.wid), n.vertexArray.push(e.veroff), n.vertexArray.push(e.xScale), n.vertexArray.push(e.yScale), n.vertexArray.push(e.hormir ? 1 : 0), n.vertexArray.push(e.vermir ? 1 : 0), n.vertexArray.push(e.angle), n.vertexArray.push(e.u1), n.vertexArray.push(e.v0), n.vertexArray.push(null == e.texture ? -1 : e.texture.getRenderingSlot()), n.vertexArray.push(e.red), n.vertexArray.push(e.gre), n.vertexArray.push(e.blu), n.vertexArray.push(e.alp), n.vertexArray.push(1 == e.horrep ? 0 : 1), n.vertexArray.push(1 == e.verrep ? 0 : 1), n.vertexArray.push(e.horrep), n.vertexArray.push(e.verrep), n.vertexArray.push(e.u0), n.vertexArray.push(e.v0), n.vertexArray.push(e.u1 - e.u0), n.vertexArray.push(e.v1 - e.v0), n.vertexArray.push(e.pin ? 1 : 0), n.vertexArray.push(e.hor), n.vertexArray.push(e.ver), n.vertexArray.push(e.horoff), n.vertexArray.push(e.veroff + e.hei), n.vertexArray.push(e.xScale), n.vertexArray.push(e.yScale), n.vertexArray.push(e.hormir ? 1 : 0), n.vertexArray.push(e.vermir ? 1 : 0), n.vertexArray.push(e.angle), n.vertexArray.push(e.u0), n.vertexArray.push(e.v1), n.vertexArray.push(null == e.texture ? -1 : e.texture.getRenderingSlot()), n.vertexArray.push(e.red), n.vertexArray.push(e.gre), n.vertexArray.push(e.blu), n.vertexArray.push(e.alp), n.vertexArray.push(1 == e.horrep ? 0 : 1), n.vertexArray.push(1 == e.verrep ? 0 : 1), n.vertexArray.push(e.horrep), n.vertexArray.push(e.verrep), n.vertexArray.push(e.u0), n.vertexArray.push(e.v0), n.vertexArray.push(e.u1 - e.u0), n.vertexArray.push(e.v1 - e.v0), n.vertexArray.push(e.pin ? 1 : 0), n.vertexArray.push(e.hor), n.vertexArray.push(e.ver), n.vertexArray.push(e.horoff + e.wid), n.vertexArray.push(e.veroff + e.hei), n.vertexArray.push(e.xScale), n.vertexArray.push(e.yScale), n.vertexArray.push(e.hormir ? 1 : 0), n.vertexArray.push(e.vermir ? 1 : 0), n.vertexArray.push(e.angle), n.vertexArray.push(e.u1), n.vertexArray.push(e.v1), n.vertexArray.push(null == e.texture ? -1 : e.texture.getRenderingSlot()), n.vertexArray.push(e.red), n.vertexArray.push(e.gre), n.vertexArray.push(e.blu), n.vertexArray.push(e.alp), n.vertexArray.push(1 == e.horrep ? 0 : 1), n.vertexArray.push(1 == e.verrep ? 0 : 1), n.vertexArray.push(e.horrep), n.vertexArray.push(e.verrep), n.vertexArray.push(e.u0), n.vertexArray.push(e.v0), n.vertexArray.push(e.u1 - e.u0), n.vertexArray.push(e.v1 - e.v0), n.faceArray.push(n.SPRITE_RENDERER_VERTICES * n.drawableCount + 0), n.faceArray.push(n.SPRITE_RENDERER_VERTICES * n.drawableCount + 1), n.faceArray.push(n.SPRITE_RENDERER_VERTICES * n.drawableCount + 2), n.faceArray.push(n.SPRITE_RENDERER_VERTICES * n.drawableCount + 1), n.faceArray.push(n.SPRITE_RENDERER_VERTICES * n.drawableCount + 3), n.faceArray.push(n.SPRITE_RENDERER_VERTICES * n.drawableCount + 2), n.drawableCount += 1)
            }, n.update = function() {
                n.drawableCount > 0 && (n.gl.bindBuffer(n.gl.ARRAY_BUFFER, n.vertexBuffer), n.gl.bufferData(n.gl.ARRAY_BUFFER, new Float32Array(n.vertexArray), n.gl.DYNAMIC_DRAW), n.gl.vertexAttribPointer(n.glVertexPinned, 1, n.gl.FLOAT, !1, 100, 0), n.gl.vertexAttribPointer(n.glVertexAnchor, 2, n.gl.FLOAT, !1, 100, 4), n.gl.vertexAttribPointer(n.glVertexPosition, 2, n.gl.FLOAT, !1, 100, 12), n.gl.vertexAttribPointer(n.glVertexScale, 2, n.gl.FLOAT, !1, 100, 20), n.gl.vertexAttribPointer(n.glVertexMirror, 2, n.gl.FLOAT, !1, 100, 28), n.gl.vertexAttribPointer(n.glVertexAngle, 1, n.gl.FLOAT, !1, 100, 36), n.gl.vertexAttribPointer(n.glVertexUV, 2, n.gl.FLOAT, !1, 100, 40), n.gl.vertexAttribPointer(n.glVertexTexture, 1, n.gl.FLOAT, !1, 100, 48), n.gl.vertexAttribPointer(n.glVertexColor, 4, n.gl.FLOAT, !1, 100, 52), n.gl.vertexAttribPointer(n.glVertexRepeatEnabled, 2, n.gl.FLOAT, !1, 100, 68), n.gl.vertexAttribPointer(n.glVertexRepeatCount, 2, n.gl.FLOAT, !1, 100, 76), n.gl.vertexAttribPointer(n.glVertexRepeatStart, 2, n.gl.FLOAT, !1, 100, 84), n.gl.vertexAttribPointer(n.glVertexRepeatEnd, 2, n.gl.FLOAT, !1, 100, 92), n.gl.bindBuffer(n.gl.ELEMENT_ARRAY_BUFFER, n.faceBuffer), n.gl.bufferData(n.gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(n.faceArray), n.gl.DYNAMIC_DRAW), n.gl.drawElements(n.gl.TRIANGLES, 6 * n.drawableCount, n.gl.UNSIGNED_SHORT, 0), n.gl.flush(), n.drawCalls += 1, n.vertexArray = [], n.faceArray = [], n.drawableCount = 0)
            }, n._updateHandCursor = function() {
                n.useHandPointer ? (n.canvas.style.cursor = "pointer", n.useHandPointer = !1) : n.canvas.style.cursor = "default"
            }, n._init = function() {
                if (n.canvas = document.getElementById("gameCanvas"), n.autoscale) {
                    n.canvas.style.display = "block",
                    n.canvas.style.position = "absolute",
                    n.canvas.style.top = "0px",
                    n.canvas.style.left = "0px";
                    var e = window.innerWidth,
                        t = window.innerHeight;
                    n.canvas.style.width = "100%",
                    n.canvas.style.height = "100%",
                    n.canvas.width = e * (n.useDPI ? n.dpr : 1),
                    n.canvas.height = t * (n.useDPI ? n.dpr : 1),
                    n.xSizeWindow = e,
                    n.ySizeWindow = t,
                    n.xSizeView = n.xSizeWindow * n.ySizeViewIdeal / n.ySizeWindow,
                    n.ySizeView = n.ySizeViewIdeal,
                    n.fixViewValues()
                } else
                    n.xSizeWindow = n.canvas.width,
                    n.ySizeWindow = n.canvas.height,
                    n.xSizeView = n.xSizeWindow * n.ySizeViewIdeal / n.ySizeWindow,
                    n.ySizeView = n.ySizeViewIdeal,
                    n.fixViewValues();
                n.gl = n.canvas.getContext("webgl") || n.canvas.getContext("experimental-webgl"),
                n.initGL()
            }, n.getGLTextureUnitIndex = function(e) {
                switch (e) {
                case 0:
                    return n.gl.TEXTURE0;
                case 1:
                    return n.gl.TEXTURE1;
                case 2:
                    return n.gl.TEXTURE2;
                case 3:
                    return n.gl.TEXTURE3;
                case 4:
                    return n.gl.TEXTURE4;
                case 5:
                    return n.gl.TEXTURE5;
                case 6:
                    return n.gl.TEXTURE6;
                case 7:
                    return n.gl.TEXTURE7;
                case 8:
                    return n.gl.TEXTURE8;
                case 9:
                    return n.gl.TEXTURE9;
                case 10:
                    return n.gl.TEXTURE10;
                case 11:
                    return n.gl.TEXTURE11;
                case 12:
                    return n.gl.TEXTURE12;
                case 13:
                    return n.gl.TEXTURE13;
                case 14:
                    return n.gl.TEXTURE14;
                case 15:
                    return n.gl.TEXTURE15;
                case 16:
                    return n.gl.TEXTURE16;
                case 17:
                    return n.gl.TEXTURE17;
                case 18:
                    return n.gl.TEXTURE18;
                case 19:
                    return n.gl.TEXTURE19;
                case 20:
                    return n.gl.TEXTURE20;
                case 21:
                    return n.gl.TEXTURE21;
                case 22:
                    return n.gl.TEXTURE22;
                case 23:
                    return n.gl.TEXTURE23;
                case 24:
                    return n.gl.TEXTURE24;
                case 25:
                    return n.gl.TEXTURE25;
                case 26:
                    return n.gl.TEXTURE26;
                case 27:
                    return n.gl.TEXTURE27;
                case 28:
                    return n.gl.TEXTURE28;
                case 29:
                    return n.gl.TEXTURE29;
                case 30:
                    return n.gl.TEXTURE30;
                case 31:
                    return n.gl.TEXTURE31;
                default:
                    return n.gl.NONE
                }
            }, n.createShader = function(e, t) {
                var i = n.gl.createShader(t);
                if (null == i || i == n.gl.NONE)
                    console.log("Error");
                else {
                    if (n.gl.shaderSource(i, e), n.gl.compileShader(i), !(0 >= n.gl.getShaderParameter(i, n.gl.COMPILE_STATUS)))
                        return i;
                    console.log("Error")
                }
                return n.gl.NONE
            }, n.renderTexture = function(e, t) {
                n.textureSamplerIndices[e.slot] = e.slot,
                n.gl.uniform1iv(n.glTextureSamplers, new Int32Array(n.textureSamplerIndices)),
                n.gl.activeTexture(n.getGLTextureUnitIndex(e.slot)),
                n.gl.bindTexture(n.gl.TEXTURE_2D, n.textureSlots[e.slot]),
                n.gl.texImage2D(n.gl.TEXTURE_2D, 0, n.gl.RGBA, e.xSize, e.ySize, 0, n.gl.RGBA, n.gl.UNSIGNED_BYTE, new Uint8Array(e.bytes)),
                t && e.filterableSource ? (n.gl.generateMipmap(n.gl.TEXTURE_2D), n.gl.texParameteri(n.gl.TEXTURE_2D, n.gl.TEXTURE_MAG_FILTER, n.gl.LINEAR), n.gl.texParameteri(n.gl.TEXTURE_2D, n.gl.TEXTURE_MIN_FILTER, n.gl.LINEAR_MIPMAP_LINEAR)) : (n.gl.texParameteri(n.gl.TEXTURE_2D, n.gl.TEXTURE_MAG_FILTER, n.gl.NEAREST), n.gl.texParameteri(n.gl.TEXTURE_2D, n.gl.TEXTURE_MIN_FILTER, n.gl.NEAREST), n.gl.texParameteri(n.gl.TEXTURE_2D, n.gl.TEXTURE_WRAP_T, n.gl.CLAMP_TO_EDGE), n.gl.texParameteri(n.gl.TEXTURE_2D, n.gl.TEXTURE_WRAP_S, n.gl.CLAMP_TO_EDGE))
            }, n.initGL = function() {
                for (var e = 0; e < n.MAX_TEXTURE_SLOTS; e += 1)
                    n.textureSamplerIndices[e] = 0;
                n.vertexShader = n.createShader(r, n.gl.VERTEX_SHADER);
                var t = "#define MAX_TEXTURE_SLOTS " + n.MAX_TEXTURE_SLOTS + "\nprecision mediump float;\n" + o;
                if (n.fragmentShader = n.createShader(t, n.gl.FRAGMENT_SHADER), n.shaderProgram = n.gl.createProgram(), null == n.shaderProgram || 0 == n.shaderProgram)
                    console.log("Error");
                else {
                    n.gl.attachShader(n.shaderProgram, n.vertexShader),
                    n.gl.attachShader(n.shaderProgram, n.fragmentShader),
                    n.gl.linkProgram(n.shaderProgram),
                    n.glTextureSamplers = n.gl.getUniformLocation(n.shaderProgram, "textures"),
                    n.glSizeView = n.gl.getUniformLocation(n.shaderProgram, "view_size"),
                    n.glScaleView = n.gl.getUniformLocation(n.shaderProgram, "view_scale"),
                    n.glCameraPosition = n.gl.getUniformLocation(n.shaderProgram, "camera_position"),
                    n.glVertexPinned = n.gl.getAttribLocation(n.shaderProgram, "vertex_pinned"),
                    n.glVertexAnchor = n.gl.getAttribLocation(n.shaderProgram, "vertex_anchor"),
                    n.glVertexPosition = n.gl.getAttribLocation(n.shaderProgram, "vertex_position"),
                    n.glVertexScale = n.gl.getAttribLocation(n.shaderProgram, "vertex_scale"),
                    n.glVertexMirror = n.gl.getAttribLocation(n.shaderProgram, "vertex_mirror"),
                    n.glVertexAngle = n.gl.getAttribLocation(n.shaderProgram, "vertex_angle"),
                    n.glVertexUV = n.gl.getAttribLocation(n.shaderProgram, "vertex_uv"),
                    n.glVertexTexture = n.gl.getAttribLocation(n.shaderProgram, "vertex_texture"),
                    n.glVertexColor = n.gl.getAttribLocation(n.shaderProgram, "vertex_color"),
                    n.glVertexRepeatEnabled = n.gl.getAttribLocation(n.shaderProgram, "vertex_repeat_enabled"),
                    n.glVertexRepeatCount = n.gl.getAttribLocation(n.shaderProgram, "vertex_repeat_count"),
                    n.glVertexRepeatStart = n.gl.getAttribLocation(n.shaderProgram, "vertex_repeat_start"),
                    n.glVertexRepeatEnd = n.gl.getAttribLocation(n.shaderProgram, "vertex_repeat_end"),
                    n.gl.useProgram(n.shaderProgram),
                    n.gl.enableVertexAttribArray(n.glVertexPinned),
                    n.gl.enableVertexAttribArray(n.glVertexAnchor),
                    n.gl.enableVertexAttribArray(n.glVertexPosition),
                    n.gl.enableVertexAttribArray(n.glVertexScale),
                    n.gl.enableVertexAttribArray(n.glVertexMirror),
                    n.gl.enableVertexAttribArray(n.glVertexAngle),
                    n.gl.enableVertexAttribArray(n.glVertexUV),
                    n.gl.enableVertexAttribArray(n.glVertexTexture),
                    n.gl.enableVertexAttribArray(n.glVertexColor),
                    n.gl.enableVertexAttribArray(n.glVertexRepeatEnabled),
                    n.gl.enableVertexAttribArray(n.glVertexRepeatCount),
                    n.gl.enableVertexAttribArray(n.glVertexRepeatStart),
                    n.gl.enableVertexAttribArray(n.glVertexRepeatEnd),
                    n.gl.uniform1iv(n.glTextureSamplers, new Int32Array(n.textureSamplerIndices)),
                    n.gl.viewport(0, 0, n.canvas.width, n.canvas.height),
                    n.gl.uniform2f(n.glSizeView, n.xSizeView, n.ySizeView),
                    n.gl.uniform2f(n.glScaleView, n.xScaleView, n.yScaleView),
                    n.vertexBuffer = n.gl.createBuffer(),
                    n.faceBuffer = n.gl.createBuffer(),
                    n.gl.enable(n.gl.BLEND),
                    n.gl.blendFuncSeparate(n.gl.SRC_ALPHA, n.gl.ONE_MINUS_SRC_ALPHA, n.gl.ZERO, n.gl.ONE),
                    n.gl.clearColor(n.clearRed, n.clearGreen, n.clearBlue, 1);
                    for (var e = 0; e < n.MAX_TEXTURE_SLOTS; e += 1)
                        n.textureSlots[e] = n.gl.createTexture(),
                        n.gl.activeTexture(n.getGLTextureUnitIndex(e)),
                        n.gl.bindTexture(n.gl.TEXTURE_2D, n.textureSlots[e]),
                        n.gl.texParameteri(n.gl.TEXTURE_2D, n.gl.TEXTURE_MAG_FILTER, n.gl.NEAREST),
                        n.gl.texParameteri(n.gl.TEXTURE_2D, n.gl.TEXTURE_MIN_FILTER, n.gl.NEAREST),
                        n.gl.texParameteri(n.gl.TEXTURE_2D, n.gl.TEXTURE_WRAP_T, n.gl.CLAMP_TO_EDGE),
                        n.gl.texParameteri(n.gl.TEXTURE_2D, n.gl.TEXTURE_WRAP_S, n.gl.CLAMP_TO_EDGE);
                    n.gl.activeTexture(n.getGLTextureUnitIndex(0)),
                    n.gl.bindTexture(n.gl.TEXTURE_2D, n.textureSlots[0]),
                    n.gl.texImage2D(n.gl.TEXTURE_2D, 0, n.gl.RGBA, 2, 2, 0, n.gl.RGBA, n.gl.UNSIGNED_BYTE, new Uint8Array([255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255]))
                }
                n.gl.clearColor(n.clearRed, n.clearGreen, n.clearBlue, 1),
                n.inited = !0
            }, n.MAX_TEXTURE_SLOTS = 8, n.SPRITE_RENDERER_VERTICES = 4, n.inited = !1, n.glSupported = !1, n.useHandPointer = !1, n.xCamera = 0, n.yCamera = 0, n.xSizeViewIdeal = 160, n.ySizeViewIdeal = 120, n.clearRed = 1, n.clearGreen = 1, n.clearBlue = 1, n.xFitView = !1, n.xScaleView = 1, n.yScaleView = 1, n.drawCalls = 0, n.autoscale = !0, n.maxElementsDrawCall = 8192, n.textureSlots = [], n.drawableCount = 0, n.vertexArray = [], n.faceArray = [], n.textureSamplerIndices = [], n.useDPI = !0, n.dpr = window.devicePixelRatio || 1, n.a = !1, n
        }();
    e.Renderer = i;
    var r = "    uniform vec2 view_size;    uniform vec2 view_scale;    uniform vec2 camera_position;    uniform int top_left_camera;    uniform int pixel_perfect;    attribute float vertex_pinned;    attribute vec2 vertex_anchor;    attribute vec2 vertex_position;    attribute vec2 vertex_scale;    attribute vec2 vertex_mirror;    attribute float vertex_angle;    attribute vec2 vertex_uv;    attribute float vertex_texture;    attribute vec4 vertex_color;        attribute vec2 vertex_repeat_enabled;    attribute vec2 vertex_repeat_count;    attribute vec2 vertex_repeat_start;    attribute vec2 vertex_repeat_end;        varying vec2 varying_vertex_uv;    varying float varying_vertex_texture;    varying vec4 varying_vertex_color;        varying vec2 varying_vertex_repeat_enabled;    varying vec2 varying_vertex_repeat_count;    varying vec2 varying_vertex_repeat_start;    varying vec2 varying_vertex_repeat_end;        void main(void){        gl_Position = vec4(vertex_position, 0.0, 1.0);        gl_Position.x *= vertex_scale.x;        gl_Position.y *= vertex_scale.y;        gl_Position.x = vertex_mirror.x == 0.0 ? gl_Position.x : -gl_Position.x;        gl_Position.y = vertex_mirror.y == 0.0 ? gl_Position.y : -gl_Position.y;        if(vertex_angle != 0.0){            float new_x = gl_Position.x * cos(radians(vertex_angle)) - gl_Position.y * sin(radians(vertex_angle));            float new_y = gl_Position.x * sin(radians(vertex_angle)) + gl_Position.y * cos(radians(vertex_angle));            gl_Position.x = new_x;            gl_Position.y = new_y;        }        gl_Position += vec4(vertex_anchor, 0.0, 0.0);        if(vertex_pinned == 0.0){            gl_Position -= vec4(camera_position, 0.0, 0.0);        }        gl_Position.x /= view_size.x / 2.0;        gl_Position.y /= -view_size.y / 2.0;        if(vertex_pinned == 0.0){            gl_Position.x *= view_scale.x;            gl_Position.y *= view_scale.y;        }        if(top_left_camera != 0){            gl_Position.x -= 1.0;            gl_Position.y += 1.0;        }        varying_vertex_uv = vertex_uv;        varying_vertex_texture = vertex_texture;        varying_vertex_color = vertex_color;            varying_vertex_repeat_enabled = vertex_repeat_enabled;        varying_vertex_repeat_count = vertex_repeat_count;        varying_vertex_repeat_start = vertex_repeat_start;        varying_vertex_repeat_end = vertex_repeat_end;    }",
        o = "\n    uniform sampler2D textures[MAX_TEXTURE_SLOTS];\n    varying vec2 varying_vertex_uv;\n    varying float varying_vertex_texture;\n    varying vec4 varying_vertex_color;\n    \n    varying vec2 varying_vertex_repeat_enabled;\n    varying vec2 varying_vertex_repeat_count;\n    varying vec2 varying_vertex_repeat_start;\n    varying vec2 varying_vertex_repeat_end;\n    \n    void main(void){\n        vec2 pos=vec2(varying_vertex_uv.x,varying_vertex_uv.y);\n        float hor=pos.x-varying_vertex_repeat_start.x;\n        hor=hor/varying_vertex_repeat_end.x;\n        hor=hor*varying_vertex_repeat_count.x;\n        hor=hor-floor(hor);\n        hor=hor*varying_vertex_repeat_end.x;\n        hor=hor+varying_vertex_repeat_start.x;\n        pos.x=pos.x*(1.0-varying_vertex_repeat_enabled.x)+hor*(varying_vertex_repeat_enabled.x);\n        float ver=pos.y-varying_vertex_repeat_start.y;\n        ver=ver/varying_vertex_repeat_end.y;\n        ver=ver*varying_vertex_repeat_count.y;\n        ver=ver-floor(ver);\n        ver=ver*varying_vertex_repeat_end.y;\n        ver=ver+varying_vertex_repeat_start.y;\n        pos.y=pos.y*(1.0-varying_vertex_repeat_enabled.y)+ver*(varying_vertex_repeat_enabled.y);\n        if(varying_vertex_texture == 0.0){\n            gl_FragColor = texture2D(textures[0], pos);\n        }\n        #if MAX_TEXTURE_SLOTS > 1\n            else if(varying_vertex_texture == 1.0){\n                gl_FragColor = texture2D(textures[1], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 2\n            else if(varying_vertex_texture == 2.0){\n                gl_FragColor = texture2D(textures[2], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 3\n            else if(varying_vertex_texture == 3.0){\n                gl_FragColor = texture2D(textures[3], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 4\n            else if(varying_vertex_texture == 4.0){\n                gl_FragColor = texture2D(textures[4], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 5\n            else if(varying_vertex_texture == 5.0){\n                gl_FragColor = texture2D(textures[5], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 6\n            else if(varying_vertex_texture == 6.0){\n                gl_FragColor = texture2D(textures[6], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 7\n            else if(varying_vertex_texture == 7.0){\n                gl_FragColor = texture2D(textures[7], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 8\n            else if(varying_vertex_texture == 8.0){\n                gl_FragColor = texture2D(textures[8], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 9\n            else if(varying_vertex_texture == 9.0){\n                gl_FragColor = texture2D(textures[9], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 10\n            else if(varying_vertex_texture == 10.0){\n                gl_FragColor = texture2D(textures[10], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 11\n            else if(varying_vertex_texture == 11.0){\n                gl_FragColor = texture2D(textures[11], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 12\n            else if(varying_vertex_texture == 12.0){\n                gl_FragColor = texture2D(textures[12], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 13\n            else if(varying_vertex_texture == 13.0){\n                gl_FragColor = texture2D(textures[13], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 14\n            else if(varying_vertex_texture == 14.0){\n                gl_FragColor = texture2D(textures[14], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 15\n            else if(varying_vertex_texture == 15.0){\n                gl_FragColor = texture2D(textures[15], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 16\n            else if(varying_vertex_texture == 16.0){\n                gl_FragColor = texture2D(textures[16], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 17\n            else if(varying_vertex_texture == 17.0){\n                gl_FragColor = texture2D(textures[17], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 18\n            else if(varying_vertex_texture == 18.0){\n                gl_FragColor = texture2D(textures[18], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 19\n            else if(varying_vertex_texture == 19.0){\n                gl_FragColor = texture2D(textures[19], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 20\n            else if(varying_vertex_texture == 20.0){\n                gl_FragColor = texture2D(textures[20], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 21\n            else if(varying_vertex_texture == 21.0){\n                gl_FragColor = texture2D(textures[21], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 22\n            else if(varying_vertex_texture == 22.0){\n                gl_FragColor = texture2D(textures[22], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 23\n            else if(varying_vertex_texture == 23.0){\n                gl_FragColor = texture2D(textures[23], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 24\n            else if(varying_vertex_texture == 24.0){\n                gl_FragColor = texture2D(textures[24], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 25\n            else if(varying_vertex_texture == 25.0){\n                gl_FragColor = texture2D(textures[25], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 26\n            else if(varying_vertex_texture == 26.0){\n                gl_FragColor = texture2D(textures[26], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 27\n            else if(varying_vertex_texture == 27.0){\n                gl_FragColor = texture2D(textures[27], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 28\n            else if(varying_vertex_texture == 28.0){\n                gl_FragColor = texture2D(textures[28], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 29\n            else if(varying_vertex_texture == 29.0){\n                gl_FragColor = texture2D(textures[29], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 30\n            else if(varying_vertex_texture == 30.0){\n                gl_FragColor = texture2D(textures[30], pos);\n            }\n        #endif\n        #if MAX_TEXTURE_SLOTS > 31\n            else if(varying_vertex_texture == 31.0){\n                gl_FragColor = texture2D(textures[31], pos);\n            }\n        #endif\n        else{\n            gl_FragColor = vec4(1.0, 1.0, 1.0, 1.0);\n        }\n        gl_FragColor.r *= varying_vertex_color.r;\n        gl_FragColor.g *= varying_vertex_color.g;\n        gl_FragColor.b *= varying_vertex_color.b;\n        gl_FragColor.a *= varying_vertex_color.a;\n    }\n    "
}(Engine || (Engine = {})),
function(e) {
    var n = function() {
        function n() {
            (!e.System.canCreateScene || e.System.creatingScene) && console.log("error"),
            e.System.creatingScene = !0,
            n.engineReplacementConstructor()
        }
        return Object.defineProperty(n.prototype, "preserved", {
            get: function() {
                return !1
            },
            set: function(e) {
                console.log("ERROR")
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "owner", {
            get: function() {
                return null
            },
            set: function(e) {
                console.log("ERROR")
            },
            enumerable: !1,
            configurable: !0
        }), n.engineReplacementConstructor = function() {}, n
    }();
    e.Scene = n
}(Engine || (Engine = {})),
function(e) {
    (n = t = e.EventType || (e.EventType = {}))[n.CUSTOM = 0] = "CUSTOM",
    n[n.CREATE_SCENE = 1] = "CREATE_SCENE",
    n[n.INIT_SCENE = 2] = "INIT_SCENE",
    n[n.RESET_SCENE = 3] = "RESET_SCENE",
    n[n.VIEW_UPDATE = 4] = "VIEW_UPDATE",
    n[n.STEP_UPDATE = 5] = "STEP_UPDATE",
    n[n.TIME_UPDATE = 6] = "TIME_UPDATE",
    n[n.CLEAR_SCENE = 7] = "CLEAR_SCENE",
    n[n.DESTROY = 8] = "DESTROY",
    n[n.SURVIVE = 9] = "SURVIVE";
    var n,
        t,
        i = function() {
            function e(e) {
                this.name = "",
                this.receptors = [],
                this.name = e
            }
            return e
        }(),
        r = function() {
            function e(e, n) {
                this.chainable = e,
                this.action = n
            }
            return e
        }(),
        o = function() {
            function n() {}
            return n.triggerEventFromGroup = function(e) {
                for (var n = 0, t = e.receptors; n < t.length; n++) {
                    var i = t[n];
                    i.action(i.chainable)
                }
            }, n.triggerEvents = function(e) {
                for (var t = 0, i = n.listenerGroups[e]; t < i.length; t++)
                    for (var r = i[t], o = 0, a = r.receptors; o < a.length; o++) {
                        var s = a[o];
                        s.action(s.chainable)
                    }
            }, n.triggerCustomEvent = function(e) {
                for (var i = 0, r = n.listenerGroups[t.CUSTOM]; i < r.length; i++) {
                    var o = r[i];
                    if (o.name == e) {
                        for (var a = 0, s = o.receptors; a < s.length; a++) {
                            var l = s[a];
                            l.action(l.chainable)
                        }
                        return
                    }
                }
                console.log("error")
            }, n.getDestroyReceptors = function() {
                for (var e = [], i = 0, r = n.listenerGroups[t.DESTROY]; i < r.length; i++)
                    for (var o = r[i], a = 0, s = o.receptors; a < s.length; a++) {
                        for (var l = s[a], c = l.chainable; null != c.owner;)
                            c = c.owner;
                        null != c.preserved && c.preserved || e.push(l)
                    }
                return e
            }, n.onViewChanged = function() {
                n.triggerEvents(t.VIEW_UPDATE)
            }, n.onStepUpdate = function() {
                if (null != n.nextSceneClass) {
                    if (n.needReset = !0, null != n.currentScene) {
                        n.triggerEvents(t.CLEAR_SCENE);
                        for (var e = n.getDestroyReceptors(), i = 0, r = n.listenerGroups; i < r.length; i++)
                            for (var o = r[i], a = 0, s = o; a < s.length; a++) {
                                for (var l = s[a], c = [], u = 0, d = l.receptors; u < d.length; u++) {
                                    for (var p = d[u], f = p.chainable; null != f.owner;)
                                        f = f.owner;
                                    null != f.preserved && f.preserved && c.push(p)
                                }
                                l.receptors = c
                            }
                        for (var h = 0, g = e; h < g.length; h++) {
                            var p = g[h];
                            p.action(p.chainable)
                        }
                        n.triggerEvents(t.SURVIVE)
                    }
                    n.currentSceneClass = n.nextSceneClass,
                    n.nextSceneClass = null,
                    n.canCreateScene = !0,
                    n.currentScene = new n.currentSceneClass,
                    n.triggerEvents(t.CREATE_SCENE),
                    n.addListenersFrom(n.currentScene),
                    n.canCreateScene = !1,
                    n.creatingScene = !1,
                    n.triggerEvents(t.INIT_SCENE)
                }
                n.needReset && (n.needReset = !1, n.triggerEvents(t.RESET_SCENE), n.triggerEvents(t.VIEW_UPDATE)),
                n.triggerEvents(t.STEP_UPDATE)
            }, n.onTimeUpdate = function() {
                e.AudioManager.checkSuspended(),
                n.triggerEvents(t.TIME_UPDATE)
            }, n.requireReset = function() {
                n.needReset = !0
            }, n.update = function() {
                if (0 == n.pauseCount) {
                    for (e.Renderer._clear(); n.stepTimeCount >= n.STEP_DELTA_TIME;)
                        n.stepExtrapolation = 1,
                        n.inputInStepUpdate && (e.Keyboard.update(), e.Mouse.update(), e.TouchInput.update()),
                        n.onStepUpdate(),
                        e.Renderer._updateHandCursor(),
                        n.stepTimeCount -= n.STEP_DELTA_TIME;
                    n.stepExtrapolation = n.stepTimeCount / n.STEP_DELTA_TIME,
                    (e.Renderer.xSizeWindow != window.innerWidth || e.Renderer.ySizeWindow != window.innerHeight) && (e.Renderer._fixCanvasSize(), n.triggerEvents(t.VIEW_UPDATE)),
                    n.inputInStepUpdate || (e.Keyboard.update(), e.Mouse.update(), e.TouchInput.update()),
                    n.onTimeUpdate(),
                    e.updogg(),
                    e.Renderer.update();
                    var i = Date.now() / 1e3;
                    n.deltaTime = i - n.oldTime,
                    n.deltaTime > n.MAX_DELTA_TIME ? n.deltaTime = n.MAX_DELTA_TIME : n.deltaTime < 0 && (n.deltaTime = 0),
                    n.stepTimeCount += n.deltaTime,
                    n.oldTime = i
                }
                window.requestAnimationFrame(n.update)
            }, n.pause = function() {
                n.pauseCount += 1,
                n.pauseCount
            }, n.resume = function() {
                n.pauseCount > 0 ? (n.pauseCount = 0, 0 == n.pauseCount && (n.oldTime = Date.now() - n.STEP_DELTA_TIME)) : console.log("error")
            }, n.start = function() {
                e.Renderer.inited && e.AudioManager.inited ? (gam.triggerActions("inibui"), gam.triggerActions("inicon"), n.canCreateEvents = !0, n.onInit(), n.canCreateEvents = !1, n.started = !0, window.requestAnimationFrame(n.update)) : setTimeout(n.start, 1 / 60)
            }, n.run = function() {
                gam.triggerActions("inidef"),
                n.onRun(),
                n.inited ? console.log("ERROR") : (n.inited = !0, e.Renderer._init(), e.AudioManager.init(), setTimeout(n.start, 1 / 60))
            }, n.STEP_DELTA_TIME = 1 / 60, n.MAX_DELTA_TIME = 4 * n.STEP_DELTA_TIME, n.PI_OVER_180 = Math.PI / 180, n.inited = !1, n.started = !1, n.stepTimeCount = 0, n.stepExtrapolation = 0, n.oldTime = 0, n.deltaTime = 0, n.pauseCount = 0, n.listenerGroups = [[], [], [], [], [], [], [], [], [], []], n.canCreateEvents = !1, n.canCreateScene = !1, n.creatingScene = !1, n.needReset = !1, n.inputInStepUpdate = !0, n.createEvent = function(e, t) {
                var r = null;
                return n.canCreateEvents ? (r = new i(t), n.listenerGroups[e].push(r)) : console.log("error"), r
            }, n.addListenersFrom = function(e) {
                n.creatingScene || console.log("error");
                for (var t = 0, i = n.listenerGroups; t < i.length; t++)
                    for (var o = i[t], a = 0, s = o; a < s.length; a++) {
                        var l = s[a];
                        if (null != e.constructor)
                            for (var c in e.constructor)
                                c == l.name && l.receptors.push(new r(e, e.constructor[c]));
                        for (var c in e)
                            c == l.name && l.receptors.push(new r(e, e[c].bind(e)))
                    }
            }, n.onRun = function() {}, n
        }();
    e.System = o,
    window.requestAnimationFrame || (window.requestAnimationFrame = function() {
        window.requestAnimationFrame = window.requestAnimationFrame || window.mozRequestAnimationFrame || window.webkitRequestAnimationFrame || window.msRequestAnimationFrame || window.oRequestAnimationFrame || function(e, n) {
            window.setTimeout(e, 1e3 / 60)
        }
    }),
    window.onkeydown = function(n) {
        e.AudioManager.verify()
    },
    window.onclick = function(n) {
        e.AudioManager.verify(),
        e.LinkManager.triggerMouse(n)
    },
    window.ontouchstart = function(n) {
        e.AudioManager.verify(),
        e.LinkManager.triggerTouch(n)
    }
}(Engine || (Engine = {})),
function(e) {
    function n(e) {
        return 0 != e && (e & e - 1) == 0
    }
    var t = 0,
        i = function() {
            function i(e, n) {
                this._path = "",
                this.slot = 0,
                this.linkedTexture = null,
                this.hasClearColor = !1,
                this.filterableSource = !1,
                this.linkedTexture = this,
                this.slot = t++,
                this.hasClearColor = e,
                this.filter = n
            }
            return Object.defineProperty(i.prototype, "path", {
                get: function() {
                    return this._path
                },
                enumerable: !1,
                configurable: !0
            }), i.prototype.setfil = function(n) {
                this._path = n;
                var t = e.Assets.loadImage(n);
                this.xSize = t.xSize,
                this.ySize = t.ySize,
                this.bytes = t.bytes,
                this.filterableSource = t.filterable,
                this.hasClearColor && this.applyClearColor(),
                e.Renderer.renderTexture(this, this.filter)
            }, i.prototype.inipix = function(e, t) {
                this.xSize = e,
                this.ySize = t,
                this.filterableSource = n(e) && n(t),
                this.bytes = new Uint8ClampedArray(this.xSize * this.ySize * 4)
            }, i.prototype.getred = function(e, n) {
                return this.bytes[(n * this.xSize + e) * 4]
            }, i.prototype.getgre = function(e, n) {
                return this.bytes[(n * this.xSize + e) * 4 + 1]
            }, i.prototype.getblu = function(e, n) {
                return this.bytes[(n * this.xSize + e) * 4 + 2]
            }, i.prototype.getalp = function(e, n) {
                return this.bytes[(n * this.xSize + e) * 4 + 3]
            }, i.prototype.setRGBA = function(e, n, t, i, r, o) {
                this.bytes[(n * this.xSize + e) * 4 + 0] = t,
                this.bytes[(n * this.xSize + e) * 4 + 1] = i,
                this.bytes[(n * this.xSize + e) * 4 + 2] = r,
                this.bytes[(n * this.xSize + e) * 4 + 3] = o
            }, i.prototype.applyClearColor = function() {
                var e = {};
                e.r = this.getred(0, 0),
                e.g = this.getgre(0, 0),
                e.b = this.getblu(0, 0),
                e.a = this.getalp(0, 0);
                for (var n = e.r - 10, t = e.r + 10, i = e.g - 10, r = e.g + 10, o = e.b - 10, a = e.b + 10, s = 0; s < this.ySize; s += 1)
                    for (var l = 0; l < this.xSize; l += 1)
                        e.r = this.getred(l, s),
                        e.g = this.getgre(l, s),
                        e.b = this.getblu(l, s),
                        e.a = this.getalp(l, s),
                        e.r > n && e.r < t && e.g > i && e.g < r && e.b > o && e.b < a && (this.bytes[(s * this.xSize + l) * 4 + 0] = 0, this.bytes[(s * this.xSize + l) * 4 + 1] = 0, this.bytes[(s * this.xSize + l) * 4 + 2] = 0, this.bytes[(s * this.xSize + l) * 4 + 3] = 0)
            }, i.prototype.clear = function() {
                for (var e = 0; e < this.ySize; e += 1)
                    for (var n = 0; n < this.xSize; n += 1)
                        this.bytes[(e * this.xSize + n) * 4 + 0] = 0,
                        this.bytes[(e * this.xSize + n) * 4 + 1] = 0,
                        this.bytes[(e * this.xSize + n) * 4 + 2] = 0,
                        this.bytes[(e * this.xSize + n) * 4 + 3] = 0
            }, i.prototype.copy = function(e) {
                for (var n = 0; n < this.ySize; n += 1)
                    for (var t = 0; t < this.xSize; t += 1)
                        this.bytes[(n * this.xSize + t) * 4 + 0] = e.bytes[(n * e.xSize + t) * 4 + 0],
                        this.bytes[(n * this.xSize + t) * 4 + 1] = e.bytes[(n * e.xSize + t) * 4 + 1],
                        this.bytes[(n * this.xSize + t) * 4 + 2] = e.bytes[(n * e.xSize + t) * 4 + 2],
                        this.bytes[(n * this.xSize + t) * 4 + 3] = e.bytes[(n * e.xSize + t) * 4 + 3]
            }, i.prototype.clearColor = function(e, n) {
                for (var t = this.getred(e, n), i = this.getred(e, n), r = this.getred(e, n), o = this.getred(e, n), a = 0; a < this.ySize; a += 1)
                    for (var s = 0; s < this.xSize; s += 1)
                        t == this.getred(s, a) && i == this.getgre(s, a) && r == this.getblu(s, a) && o == this.getalp(s, a) && (this.bytes[(a * this.xSize + s) * 4 + 0] = 0, this.bytes[(a * this.xSize + s) * 4 + 1] = 0, this.bytes[(a * this.xSize + s) * 4 + 2] = 0, this.bytes[(a * this.xSize + s) * 4 + 3] = 0)
            }, i.prototype.getRenderingSlot = function() {
                return this.linkedTexture.slot
            }, i.prototype.link = function(e) {
                this.linkedTexture = null == e ? this : e
            }, i.prototype.renderAgain = function() {
                e.Renderer.renderTexture(this, this.filter)
            }, i
        }();
    e.Texture = i
}(Engine || (Engine = {})),
function(e) {
    (n = t || (t = {}))[n.New = 0] = "New",
    n[n.Pressed = 1] = "Pressed",
    n[n.Down = 2] = "Down",
    n[n.Canceled = 3] = "Canceled",
    n[n.Released = 4] = "Released";
    var n,
        t,
        i = function() {
            function e(e, n) {
                this.start = e,
                this.previous = e,
                this.current = e,
                this.next = null,
                this.state = n
            }
            return e
        }(),
        r = [],
        o = function(e) {
            c.detected = !0,
            c.inputDownDetected = !0,
            e.preventDefault();
            for (var n = 0; n < e.changedTouches.length; n += 1) {
                for (var o = e.changedTouches.item(n), a = !0, s = 0; s < r.length; s += 1) {
                    var l = r[s];
                    if (null == l) {
                        r[s] = new i(o, t.New),
                        a = !1;
                        break
                    }
                    if (o.identifier == l.current.identifier) {
                        l.state == t.Canceled || l.state == t.Released ? r[s] = new i(o, t.New) : r[s].next = o,
                        a = !1;
                        break
                    }
                }
                a && r.push(new i(o, t.New))
            }
        },
        a = function(e) {
            c.detected = !0,
            e.preventDefault();
            for (var n = 0; n < e.changedTouches.length; n += 1)
                for (var t = e.changedTouches.item(n), i = 0; i < r.length; i += 1) {
                    var o = r[i];
                    if (null != o && o.start.identifier == t.identifier) {
                        o.next = t;
                        break
                    }
                }
        },
        s = function(e) {
            c.detected = !0,
            e.preventDefault();
            for (var n = 0; n < e.changedTouches.length; n += 1)
                for (var i = e.changedTouches.item(n), o = 0; o < r.length; o += 1) {
                    var a = r[o];
                    if (null != a && a.start.identifier == i.identifier) {
                        a.next = i,
                        (a.state == t.New || a.state == t.Pressed || a.state == t.Down) && (a.state = t.Canceled);
                        break
                    }
                }
        },
        l = function(e) {
            c.detected = !0,
            s(e)
        };
    window.addEventListener("touchstart", o, {
        passive: !1
    }),
    window.addEventListener("touchmove", a, {
        passive: !1
    }),
    window.addEventListener("touchcancel", s, {
        passive: !1
    }),
    window.addEventListener("touchend", l, {
        passive: !1
    });
    var c = function() {
        function e() {}
        return e.findDown = function(e, n, i, o, a, s) {
            for (var l = 0, c = r; l < c.length; l++) {
                var u = c[l];
                if (null != u) {
                    var d = u.current;
                    if (u.state == t.Pressed || !s && u.state == t.Down) {
                        var p = d.radiusX < d.radiusY ? d.radiusX : d.radiusY;
                        p = 1,
                        a || (p = 1),
                        p = 0 == p ? 1 : p;
                        var f = d.clientX / p,
                            h = d.clientY / p;
                        if (0 != f && 0 != h) {
                            var g = e / p,
                                $ = n / p,
                                v = i / p,
                                m = o / p;
                            if (f >= g && f <= v && h >= $ && h <= m)
                                return !0
                        }
                    }
                }
            }
            return !1
        }, e.down = function(n, t, i, r, o) {
            return e.findDown(n, t, i, r, o, !1)
        }, e.pressed = function(n, t, i, r, o) {
            return e.findDown(n, t, i, r, o, !0)
        }, e.update = function() {
            for (var e = 0; e < r.length; e += 1) {
                var n = r[e];
                if (null != n)
                    switch (null != n.next && (n.previous = n.current, n.current = n.next, n.next = null), n.state) {
                    case t.New:
                        n.state = t.Pressed;
                        break;
                    case t.Pressed:
                        n.state = t.Down;
                        break;
                    case t.Canceled:
                        n.state = t.Released;
                        break;
                    case t.Released:
                        r[e] = null
                    }
            }
        }, e.detected = !1, e.inputDownDetected = !1, e
    }();
    e.TouchInput = c
}(Engine || (Engine = {})),
function(e) {
    function n(e, n, t) {
        var i = [],
            r = Engine.Data.load(e);
        r = null == r ? "" : r;
        for (var o = 0; o < r.length; o++)
            i[o] = r[o];
        for (var o = r.length; o < n; o++)
            i[o] = t;
        return i
    }
    function t(e, t, i) {
        for (var r = n(e, t, i + ""), o = [], a = 0; a < t; a++)
            o[a] = +r[a];
        return o
    }
    function i(e, n, i) {
        for (var r = t(e, n, i ? 1 : 0), o = [], a = 0; a < n; a++)
            o[a] = 1 == r[a];
        return o
    }
    function r(e, n) {
        for (var t = "", i = 0; i < n.length; i++)
            t += n[i];
        Engine.Data.save(e, t, 300)
    }
    function o(e, n) {
        for (var t = "", i = 0; i < n.length; i++)
            t += n[i] + "";
        Engine.Data.save(e, t, 300)
    }
    function a(e, n) {
        for (var t = "", i = 0; i < n.length; i++)
            t += (n[i] ? 1 : 0) + "";
        Engine.Data.save(e, t, 300)
    }
    function s(e, n) {
        var t = Engine.Data.load(e);
        return null == t ? n : +t
    }
    e.loachaarr = n,
    e.loanumarr = t,
    e.loabooarr = i,
    e.savchaarr = r,
    e.savnumarr = o,
    e.savbooarr = a,
    e.loanum = s
}(gam || (gam = {})),
function(e) {
    function n() {
        for (var n = 0, t = e.bgms; n < t.length; n++)
            t[n].volume = 0;
        for (var i = 0, r = e.sfxs; i < r.length; i++)
            r[i].volume = 0
    }
    e.GAME_VERSION = "1.0",
    e.HAS_PRELOADER = !0,
    e.HAS_LINKS = !1,
    e.IS_EDGE = /Edge/.test(navigator.userAgent),
    e.STEPS_CHANGE_SCENE = 10,
    e.STEPS_CHANGE_SCENE_AD = 40,
    e.X_BUTTONS_LEFT = 6,
    e.X_BUTTONS_RIGHT = -6,
    e.Y_BUTTONS_TOP = 2,
    e.Y_BUTTONS_BOTTOM = -1.4,
    e.Y_ARROWS_GAME_BUTTONS = 4,
    e.X_SEPARATION_BUTTONS_LEFT = 6,
    e.MUSIC_MUTED = !1,
    e.SOUND_MUTED = !1,
    e.TOUCH_INPUT_DETECTED = !1,
    e.DESKTOP_INPUT_DETECTED = !1,
    e.TOUCH_PREFERRED = !0,
    e.SKIP_PRELOADER = !1,
    e.FORCE_TOUCH = !1,
    e.DIRECT_PRELOADER = !1,
    e.TRACK_ORIENTATION = !1,
    e.URL_MORE_GAMES = "https://kezarts.com/games",
    e.URL_KEZARTS = "https://kezarts.com/games",
    e.TEXT_MORE_GAMES = "MORE GAMES",
    e.TEXT_KEZARTS = "KEZARTS.COM",
    e.IS_APP = !1,
    e.OPTIMIZE_TRANSPARENCY = !1,
    e.fixViewHandler = function() {},
    e.HAS_STARTED = !1,
    e.STRONG_TOUCH_MUTE_CHECK = !1,
    e.enabra = !1,
    e.muteAll = n;
    var t = !1;
    function i() {
        t = !0,
        setTimeout(function() {
            if (t) {
                for (var n, i, r = 0, o = e.Resources.bgms; r < o.length; r++)
                    o[r].advgai.gain.value = 0;
                for (var a = 0, s = e.sfxs; a < s.length; a++)
                    s[a].advgai.gain.value = 0
            }
        }, 1e3 * e.advmuttim)
    }
    function r() {
        t = !1;
        for (var n = 0, i = e.Resources.bgms; n < i.length; n++)
            i[n].advgai.gain.value = 1;
        for (var r = 0, o = e.sfxs; r < o.length; r++)
            o[r].advgai.gain.value = 1
    }
    e.advmuttim = .8,
    e.advmut = i,
    e.advunm = r,
    e.unmute = function() {
        if (e.Resources.bgmVolumeTracker < 1) {
            e.Resources.bgmVolumeTracker = 1;
            for (var n = 0, t = e.bgms; n < t.length; n++) {
                var i = t[n];
                i.volume = 1 == e.Resources.bgmVolumeTracker ? i.restoreVolume : 0
            }
            if (1 == e.Resources.bgmVolumeTracker)
                for (var r = 0, o = e.sfxs; r < o.length; r++) {
                    var a = o[r];
                    a.volume = a.restoreVolume
                }
        }
        return 1 == e.Resources.bgmVolumeTracker
    },
    e.mute = function() {
        return e.Resources.bgmVolumeTracker -= 1, n(), e.Resources.bgmVolumeTracker < 1
    },
    Engine.System.onRun = function() {
        e.IS_APP || (window.onfocus = function() {
            e.fixViewHandler()
        }, window.onblur = function() {
            e.fixViewHandler()
        }, document.addEventListener("visibilitychange", function() {
            e.fixViewHandler(),
            "visible" == document.visibilityState ? (e.STRONG_TOUCH_MUTE_CHECK ? e.HAS_STARTED && !e.TOUCH_PREFERRED && e.unmute() : e.unmute(), Engine.System.resume()) : "hidden" == document.visibilityState && (e.STRONG_TOUCH_MUTE_CHECK ? e.HAS_STARTED && !e.TOUCH_PREFERRED && e.mute() : e.mute(), Engine.System.pause())
        }))
    };
    var o = [],
        a = [];
    function s() {
        e.MUSIC_MUTED = !e.MUSIC_MUTED;
        for (var n = 0, t = e.bgms; n < t.length; n++)
            t[n].muted = e.MUSIC_MUTED
    }
    function l() {
        e.SOUND_MUTED = !e.SOUND_MUTED;
        for (var n = 0, t = e.sfxs; n < t.length; n++)
            t[n].muted = e.SOUND_MUTED
    }
    function c(e, n) {
        if (null != e.find && void 0 != e.find)
            return e.find(n);
        for (var t = 0, i = e; t < i.length; t++) {
            var r = i[t];
            if (n(r))
                return r
        }
    }
    function u(e, n, t) {
        for (var i = 0, r = e; i < r.length; i++) {
            var o = r[i];
            if (o.type == n) {
                o.elements.push(t);
                return
            }
        }
        var o = {};
        o.type = n,
        o.elements = [t],
        e.push(o)
    }
    function d(e, n) {
        u(o, e, n)
    }
    function p(e, n) {
        u(a, e, n)
    }
    function f(e, n) {
        for (var t = 0, i = o; t < i.length; t++) {
            var r = i[t];
            if (r.type == e) {
                for (var a = 0, s = r.elements; a < s.length; a++)
                    n(s[a]);
                return
            }
        }
    }
    function h(e) {
        for (var n = 0, t = a; n < t.length; n++) {
            var i = t[n];
            if (i.type == e) {
                for (var r = 0, o = i.elements; r < o.length; r++)
                    (0, o[r])();
                return
            }
        }
    }
    e.dataLevels = [],
    e.dattip = [],
    e.levelSpeedrun = 1,
    e.defRecordSpeedrun = 60,
    e.datpro = [!1, !1, !1, !1, !1, !1, !1],
    e.MAICOM = 0,
    e.TIMCOM = 1,
    e.SPECOM = 2,
    e.REWCOM = 3,
    e.GAMCOM = 4,
    e.REWACT = 5,
    e.REWRUN = 6,
    e.bgms = [],
    e.sfxs = [],
    e.switchMusicMute = s,
    e.switchSoundMute = l,
    e.findInJSON = c,
    e.addPath = d,
    e.addAction = p,
    e.forEachPath = f,
    e.triggerActions = h
}(gam || (gam = {})),
function(e) {
    e.fulscrwid = !1,
    e.fulscrhei = !1,
    e.chefulscr = function() {
        return !1
    };
    var n = 0,
        t = 0;
    e.posloaact = !1,
    e.posloaall = [],
    e.posloaarr = null,
    e.posloanex = null,
    e.posloache = null;
    var i = [];
    function r() {
        if (!(++t < n)) {
            if (t = 0, e.posloaarr[0]++, e.posloaarr[0] == e.posloaarr.length) {
                if (e.posloaall.splice(e.posloaall.indexOf(e.posloaarr), 1), 0 == e.posloaall.length) {
                    e.posloaact = !1;
                    return
                }
                e.posloaarr = e.posloaall[0]
            }
            e.posloanex[0] < e.posloanex.length && (e.posloaarr = e.posloanex);
            var o = e.posloaarr[e.posloaarr[0]];
            if (o.indexOf("sfx") >= 0) {
                if (i.indexOf(o) >= 0) {
                    r();
                    return
                }
                i.push(o)
            }
            Engine.Assets.queue(e.posloaarr[e.posloaarr[0]]),
            Engine.Assets.download()
        }
    }
    e.addAction("onpreloadcomplete", function() {
        0 != e.posloaall.length && (e.posloaact = !0, e.posloaarr = e.posloanex, Engine.Assets.queue(e.posloaarr[1]), Engine.Assets.download())
    }),
    e.posloaupd = r;
    var o = function(n) {
        function t() {
            var i = n.call(this) || this;
            return i.countStepsWait = 0, i.stepsWait = 0, i.holnex = !1, t.instance = i, e.SceneFreezer.init(), e.SceneFade.init(), e.SceneOrientator.init(), e.scecal.mak(), e.meddia.mak(), i
        }
        return __extends(t, n), Object.defineProperty(t, "nextSceneClass", {
            get: function() {
                return t.instance.nextSceneClass
            },
            set: function(e) {
                t.instance.nextSceneClass = e
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t, "waiting", {
            get: function() {
                return t.instance.waiting
            },
            enumerable: !1,
            configurable: !0
        }), t.prototype.onReset = function() {
            this.nextSceneClass = null,
            this.waiting = !1,
            this.countStepsWait = 0
        }, t.prototype.onStepUpdate = function() {
            e.fulscrwid = window.innerWidth == screen.width,
            e.fulscrhei = innerHeight == screen.height,
            e.posloaact && Engine.Assets.downloadComplete && r(),
            this.waiting ? (this.countStepsWait += 1 * Utils.Fade.scale, this.countStepsWait >= this.stepsWait && ("reset" == this.nextSceneClass ? Engine.System.requireReset() : this.nextSceneClass == e.Level ? Engine.System.nextSceneClass = e.finloalev() : Engine.System.nextSceneClass = this.nextSceneClass, this.onEndWaiting())) : !this.waiting && null != this.nextSceneClass && e.SceneFade.filled && (this.waiting = !0, this.onStartWaiting())
        }, t.prototype.onStartWaiting = function() {}, t.prototype.onEndWaiting = function() {}, t.prototype.onFadeLinStart = function() {}, t
    }(Engine.Scene);
    e.Scene = o
}(gam || (gam = {})),
function(gam) {
    var FLIPPED_HORIZONTALLY_FLAG = 2147483648,
        FLIPPED_VERTICALLY_FLAG = 1073741824,
        FLIPPED_DIAGONALLY_FLAG = 536870912,
        SceneMap = function(_super) {
            function SceneMap() {
                var e = _super.call(this) || this;
                return e.offsetTiles = 0, e.xSizeMap = 0, e.ySizeMap = 0, e.xSizeTile = 0, e.ySizeTile = 0, SceneMap.instance = e, e.boxesSolids = [], e.noOneWaySolids = [], e.newOneWaySolids = [], e.boxesEnemies = [], e.dataTiles = [], e
            }
            return __extends(SceneMap, _super), SceneMap.prototype.loadMap = function(e, n) {
                void 0 === n && (n = null),
                this.boxesEnemies = [],
                this.loadDefTerrain(e),
                this.loadDefSky(null),
                this.createMapBoxes(this.defMapSky),
                this.createMapBoxes(this.defMapTerrain),
                this.createEntities(this.defMapSky),
                this.createEntities(this.defMapTerrain),
                gam.Resources.texmap.clear(),
                this.buildTexture(this.defMapSky),
                this.buildTexture(this.defMapTerrain),
                this.spriteTerrain = new Engine.Sprite,
                this.spriteTerrain.setFull(!0, !1, gam.Resources.texmap, this.xSizeMap, this.ySizeMap, 0, 0, 1, 1, this.xSizeMap, this.ySizeMap);
                for (var t = 0, i = this.boxesSolids; t < i.length; t++) {
                    var r = i[t];
                    this.noOneWaySolids.push(r)
                }
                for (var o = 0, a = this.newOneWaySolids; o < a.length; o++)
                    var r = a[o];
                gam.triggerActions("maploaded"),
                this.onViewUpdate(),
                gam.scebac.mak()
            }, SceneMap.prototype.onViewUpdate = function() {}, SceneMap.prototype.loadDefTerrain = function(e) {
                var n = JSON.parse(Engine.Assets.loadText(gam.Resources.PATH_TILESET));
                this.tiles = n.tiles,
                this.xSizeTile = n.tilewidth,
                this.ySizeTile = n.tileheight,
                this.tileColumns = n.columns,
                this.offsetTiles = n.margin,
                this.defMapTerrain = JSON.parse(Engine.Assets.loadText(e)),
                this.xCountTiles = this.defMapTerrain.width,
                this.yCountTiles = this.defMapTerrain.height,
                this.xSizeMap = this.defMapTerrain.width * this.xSizeTile,
                this.ySizeMap = this.defMapTerrain.height * this.ySizeTile,
                this.boxesSolids = [],
                this.noOneWaySolids = [],
                this.newOneWaySolids = []
            }, SceneMap.prototype.loadDefSky = function(e) {
                if (null == e) {
                    this.defMapSky = null;
                    return
                }
                var n = Math.floor(this.xSizeMap / Engine.Renderer.xSizeView),
                    t = Math.floor(this.ySizeMap / Engine.Renderer.ySizeView);
                this.defMapSky = JSON.parse(Engine.Assets.loadText(e + n + "x" + t + ".json"))
            }, SceneMap.prototype.createMapBoxes = function(def) {
                if (null != def)
                    for (var _i = 0, _a = def.layers; _i < _a.length; _i++) {
                        var layer = _a[_i];
                        if (0 > layer.name.indexOf("Entities") && 0 > layer.name.indexOf("Repeat") && 0 > layer.name.indexOf("Ignore")) {
                            for (var indexTile = 0, tileDefMatrix = [], yIndex = 0; yIndex < this.yCountTiles; yIndex += 1)
                                for (var xIndex = 0; xIndex < this.xCountTiles; xIndex += 1) {
                                    if (tileDefMatrix[xIndex + yIndex * this.xCountTiles] = !1, 0 != layer.data[indexTile]) {
                                        var tiltyp = this.getTileType(layer.data[indexTile]);
                                        if ("Terrain" == tiltyp)
                                            tileDefMatrix[xIndex + yIndex * this.xCountTiles] = !0;
                                        else if ("OneWay" != tiltyp) {
                                            var def = this.getTileDef(layer.data[indexTile]);
                                            if (null != def) {
                                                var inshor = xIndex * this.xSizeTile;
                                                gam.mirlev && (inshor = -inshor - SceneMap.instance.xSizeTile + SceneMap.instance.xSizeMap),
                                                eval(def.type + ".mak({tileDef : def, instance : {x : inshor, y : (yIndex+1)*this.ySizeTile, indexTile : layer.data[indexTile]}})")
                                            }
                                        }
                                    }
                                    indexTile += 1
                                }
                            for (var yIndex = 0; yIndex < this.yCountTiles; yIndex += 1)
                                for (var xIndex = 0; xIndex < this.xCountTiles; xIndex += 1)
                                    tileDefMatrix[xIndex + yIndex * this.xCountTiles] && this.boxesSolids.push(this.generateBox(tileDefMatrix, null, xIndex, yIndex, this.xCountTiles, this.yCountTiles, this.xCountTiles));
                            for (var indexTile = 0, tileDefMatrix = [], yIndex = 0; yIndex < this.yCountTiles; yIndex += 1)
                                for (var xIndex = 0; xIndex < this.xCountTiles; xIndex += 1)
                                    tileDefMatrix[xIndex + yIndex * this.xCountTiles] = !1,
                                    0 != layer.data[indexTile] && "OneWay" == this.getTileType(layer.data[indexTile]) && (tileDefMatrix[xIndex + yIndex * this.xCountTiles] = !0),
                                    indexTile += 1;
                            for (var yIndex = 0; yIndex < this.yCountTiles; yIndex += 1)
                                for (var xIndex = 0; xIndex < this.xCountTiles; xIndex += 1)
                                    tileDefMatrix[xIndex + yIndex * this.xCountTiles] && this.newOneWaySolids.push(this.generateBox(tileDefMatrix, null, xIndex, yIndex, xIndex + 1, yIndex + 1, this.xCountTiles))
                        }
                    }
            }, SceneMap.prototype.generateBox = function(e, n, t, i, r, o, a) {
                for (var s = i; s < o; s += 1) {
                    for (var l = t; l < r; l += 1)
                        if (!e[l + s * a]) {
                            r = l;
                            break
                        }
                    if (s < o - 1 && !e[t + (s + 1) * a]) {
                        o = s + 1;
                        break
                    }
                }
                for (var s = i; s < o; s += 1)
                    for (var l = t; l < r; l += 1)
                        e[l + s * a] = !1;
                var c = new Engine.Box;
                if (c.ena = !0, c.dra = !0, c.dat = n, c.layer = Engine.Box.LAYER_ALL, c.hor = t * this.xSizeTile, c.ver = i * this.ySizeTile, c.wid = (r - t) * this.xSizeTile, c.hei = (o - i) * this.ySizeTile, gam.mirlev && (c.hor = -c.hor - c.wid + SceneMap.instance.xSizeMap), c.red = 1 * Math.random(), c.gre = 1 * Math.random(), c.blu = 1 * Math.random(), c.alp = .9, "sti" == n) {
                    var u = 4.6;
                    c.wid > c.hei ? (c.wid -= u, c.hor += .5 * u) : c.hei > c.wid && (c.hei -= u, c.ver += .5 * u)
                }
                return c
            }, SceneMap.prototype.createEntities = function(e) {
                if (null != e)
                    for (var n = 0, t = e.layers; n < t.length; n++) {
                        var i = t[n];
                        if (i.name.indexOf("Entities") >= 0)
                            for (var r = i.objects, o = 0, a = r; o < a.length; o++) {
                                var s = a[o],
                                    l = this.getEntitydef(s);
                                gam.Entity.create(l)
                            }
                    }
            }, SceneMap.prototype.getEntitydef = function(e) {
                var n = gam.findInJSON(this.tiles, function(n) {
                        var t = e.gid & ~(FLIPPED_HORIZONTALLY_FLAG | FLIPPED_VERTICALLY_FLAG | FLIPPED_DIAGONALLY_FLAG);
                        return n.id == t - 1
                    }),
                    t = {};
                return t.type = n, t.instance = e, t.flip = {}, t.flip.x = (e.gid & (e.gid & FLIPPED_HORIZONTALLY_FLAG)) != 0, t.flip.y = (e.gid & (e.gid & FLIPPED_VERTICALLY_FLAG)) != 0, t
            }, SceneMap.prototype.getTileType = function(e) {
                var n = gam.findInJSON(this.tiles, function(n) {
                    return n.id == e - 1
                });
                return null != n ? n.type : null
            }, SceneMap.prototype.getTileDef = function(e) {
                return gam.findInJSON(this.tiles, function(n) {
                    return n.id == e - 1
                })
            }, SceneMap.prototype.onDrawSceneSky = function() {
                gam.scebac.dra()
            }, SceneMap.prototype.onDrawSceneMap = function() {
                this.spriteTerrain.render();
                for (var e = 0, n = this.boxesSolids; e < n.length; e++) {
                    var t = n[e];
                    t.render()
                }
                for (var i = 0, r = this.newOneWaySolids; i < r.length; i++) {
                    var t = r[i];
                    t.render()
                }
            }, SceneMap.prototype.buildTexture = function(e) {
                if (null != e) {
                    for (var n = gam.Resources.texmap, t = gam.Resources.tex[0].linkedTexture, i = 0, r = e.layers; i < r.length; i++) {
                        var o = r[i];
                        if (!(!(gam.Level.practice || gam.Level.speedrun) && o.name.indexOf("Speedrun") >= 0) && !(o.name.indexOf("Entities") >= 0 || o.name.indexOf("Ignore") >= 0))
                            for (var a = o.name.indexOf("Sky") >= 0, s = 0; s < this.yCountTiles; s += 1)
                                for (var l = 0; l < this.xCountTiles; l += 1) {
                                    var c = l + s * this.xCountTiles,
                                        u = o.data[c];
                                    if (0 != u && (null == this.getTileDef(o.data[c]) || "Terrain" == this.getTileType(o.data[c]) || "OneWay" == this.getTileType(o.data[c])))
                                        for (var d = Math.floor(--u / Math.floor(t.xSize / (this.xSizeTile + this.offsetTiles))), p = u - d * Math.floor(t.ySize / (this.xSizeTile + this.offsetTiles)), f = this.offsetTiles + (a ? gam.horoffsky : gam.horofftil) + p * (this.xSizeTile + this.offsetTiles) + (gam.mirlev && !a ? gam.levflioff : 0), h = this.offsetTiles + (a ? gam.veroffsky : gam.verofftil) + d * (this.xSizeTile + this.offsetTiles), g = 0; g < this.xSizeTile; g += 1)
                                            for (var $ = 0; $ < this.ySizeTile; $ += 1) {
                                                var v = t.getalp(f + g, h + $);
                                                if (0 != v) {
                                                    var m = t.getred(f + g, h + $),
                                                        _ = t.getgre(f + g, h + $),
                                                        x = t.getblu(f + g, h + $),
                                                        S = l * this.xSizeTile + g + 1;
                                                    gam.mirlev && !a && (S = -S + SceneMap.instance.xSizeMap + 1);
                                                    var A = s * this.xSizeTile + $ + 1;
                                                    n.setRGBA(S, A, m, _, x, v)
                                                }
                                            }
                                }
                    }
                    for (var g = 0; g < this.xSizeMap + 1; g += 1) {
                        var m = n.getred(g, 1),
                            _ = n.getgre(g, 1),
                            x = n.getblu(g, 1),
                            v = n.getalp(g, 1);
                        n.setRGBA(g, 0, m, _, x, v),
                        m = n.getred(g, this.ySizeMap),
                        _ = n.getgre(g, this.ySizeMap),
                        x = n.getblu(g, this.ySizeMap),
                        v = n.getalp(g, this.ySizeMap),
                        n.setRGBA(g, this.ySizeMap + 1, m, _, x, v)
                    }
                    for (var $ = 0; $ < this.ySizeMap + 1; $ += 1) {
                        var m = n.getred(1, $),
                            _ = n.getgre(1, $),
                            x = n.getblu(1, $),
                            v = n.getalp(1, $);
                        n.setRGBA(0, $, m, _, x, v),
                        m = n.getred(this.xSizeMap, $),
                        _ = n.getgre(this.xSizeMap, $),
                        x = n.getblu(this.xSizeMap, $),
                        v = n.getalp(this.xSizeMap, $),
                        n.setRGBA(this.xSizeMap + 1, $, m, _, x, v)
                    }
                    n.renderAgain()
                }
            }, SceneMap.maxRepetitionsX = 1 / 0, SceneMap.maxRepetitionsY = 1 / 0, SceneMap.instance = null, SceneMap
        }(gam.Scene);
    gam.SceneMap = SceneMap
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.loa = [];
        var t = 1;
        function i(i) {
            for (var r = 0; r <= e.maxlev; r++)
                n.loa[r] = !1;
            for (r = i; r <= e.maxlev && r < i + 3;)
                Engine.Assets.queue(e.getPathLevel(r)),
                n.loa[r++] = !0;
            t = r <= e.maxlev ? r : 1
        }
        function r(i) {
            for (t = i; n.loa[t];)
                if (!(++t <= e.maxlev)) {
                    for (t = 1; n.loa[t];)
                        if (!(++t < i))
                            return !1
                }
            return !0
        }
        function o(n) {
            t = n,
            Engine.Assets.queue(e.getPathLevel(n)),
            Engine.Assets.download(),
            setTimeout(a, 1e3 / 60)
        }
        function a() {
            if (!Engine.Assets.downloadComplete) {
                setTimeout(a, 1e3 / 60);
                return
            }
            n.loa[t] = !0,
            t = (t = -1 == n.nex ? t + 1 : n.nex) <= e.maxlev ? t : 1,
            n.nex = -1,
            r(t) && o(t)
        }
        n.nex = -1,
        n.quefir = i,
        e.addAction("onpreloadcomplete", function() {
            o(t)
        }),
        n.dow = o
    }(n = e.levpreloa || (e.levpreloa = {}))
}(gam || (gam = {})),
function(e) {
    function n() {
        return e.levpreloa.loa[e.Level.nextIndex] ? e.Level : u
    }
    e.finloalev = n;
    var t,
        i = .125,
        r = .125,
        o = -1.5,
        a = 20,
        s = 0,
        l = 0,
        c = d,
        u = function(n) {
            function r() {
                var r = n.call(this) || this;
                return e.SceneFade.speed = 0, r.stepsWait = 0, (t = new Utils.Text).font = e.FontManager.ena, t.scale = .25, t.enabled = !0, t.pinned = !0, t.str = "   LOADING LEVEL - PLEASE WAIT   ", t.xAlignBounds = Utils.AnchorAlignment.MIDDLE, t.xAlignView = Utils.AnchorAlignment.MIDDLE, t.yAlignBounds = Utils.AnchorAlignment.MIDDLE, t.yAlignView = Utils.AnchorAlignment.MIDDLE, t.xAligned = i, t.yAligned = o, t.front = !1, new e.TerrainFill(40), e.titlab.mak(0, 7), r.loadMap(e.Resources.PATH_MAP_PRELOADER), e.skyfil.mak(), s = 0, l = 0, c = function() {}, Engine.Renderer.camera(.5 * e.SceneMap.instance.xSizeMap, .5 * e.SceneMap.instance.ySizeMap + 4), r
            }
            return __extends(r, n), r.prototype.onStepUpdate = function() {
                n.prototype.onStepUpdate.call(this),
                120 == ++l && (e.SceneFade.speed = e.SceneFade.DEFAULT, c = d),
                c()
            }, r.prototype.onTimeUpdate = function() {
                Engine.Assets.downloadComplete && this.nextSceneClass != e.Level && e.levpreloa.loa[e.Level.nextIndex] && (e.SceneFade.speed = e.SceneFade.DEFAULT, this.nextSceneClass = e.Level)
            }, r.prototype.onDrawSceneMap = function() {
                e.skyfil.drafil(),
                e.skyfil.drabac(),
                n.prototype.onDrawSceneMap.call(this)
            }, r
        }(e.SceneMap);
    e.wailoalev = u;
    var d = function() {
        ++s == a && (s = 0, "   LOADING LEVEL - PLEASE WAIT   " == t.str ? t.str = "  .LOADING LEVEL - PLEASE WAIT.  " : "  .LOADING LEVEL - PLEASE WAIT.  " == t.str ? t.str = " ..LOADING LEVEL - PLEASE WAIT.. " : " ..LOADING LEVEL - PLEASE WAIT.. " == t.str ? t.str = "...LOADING LEVEL - PLEASE WAIT..." : "...LOADING LEVEL - PLEASE WAIT..." == t.str && (t.str = "   LOADING LEVEL - PLEASE WAIT   ")),
        e.Scene.instance.nextSceneClass == e.Level && (t.str = "LOAD COMPLETE!", t.xAligned = r, c = function() {})
    }
}(gam || (gam = {})),
function(e) {
    var n = function() {
        function e() {
            this.len = 0
        }
        return e.prototype.inispr = function() {}, e.prototype.setena = function(e) {
            for (var n = 0; n < this.len; n++)
                e.arr[n].ena = e.ena
        }, e.prototype.setwid = function() {}, e.prototype.sethei = function() {}, e.prototype.sethoroff = function(e) {
            for (var n = 0; n < this.len; n++)
                e.arr[n].horoff = e.horoff
        }, e.prototype.setveroff = function(e) {
            for (var n = 0; n < this.len; n++)
                e.arr[n].veroff = e.veroff
        }, e.prototype.setalp = function(e) {
            for (var n = 0; n < this.len; n++)
                e.arr[n].setRGBA(1, 1, 1, e.alp)
        }, e.prototype.dra = function(e) {
            for (var n = 0; n < this.len; n++)
                e.arr[n].render()
        }, e
    }();
    e.nonrul = n;
    var t = function() {
        function e() {
            this.arr = [],
            this.rul = new n,
            this.ena = !0,
            this.pin = !0,
            this.hor = 0,
            this.ver = 0,
            this.wid = 0,
            this.hei = 0,
            this.horoff = 0,
            this.veroff = 0,
            this.alp = 1
        }
        return e.prototype.setrul = function(e) {
            this.rul = e;
            for (var n = this.arr.length; n < this.rul.len; n++)
                this.arr.push(new Engine.Sprite);
            e.inispr(this),
            this.setena(this.ena),
            this.setpin(this.pin),
            this.sethor(this.hor),
            this.setver(this.ver),
            e.setwid(this),
            e.sethei(this),
            e.sethoroff(this),
            e.setveroff(this),
            this.setalp(this.alp)
        }, e.prototype.setena = function(e) {
            this.ena = e,
            this.rul.setena(this)
        }, e.prototype.setpin = function(e) {
            this.pin = e;
            for (var n = 0; n < this.rul.len; n++)
                this.arr[n].pin = e
        }, e.prototype.sethor = function(e) {
            this.hor = e;
            for (var n = 0; n < this.rul.len; n++)
                this.arr[n].hor = e
        }, e.prototype.setver = function(e) {
            this.ver = e;
            for (var n = 0; n < this.rul.len; n++)
                this.arr[n].ver = e
        }, e.prototype.setwid = function(e) {
            this.wid = e,
            this.rul.setwid(this)
        }, e.prototype.sethei = function(e) {
            this.hei = e,
            this.rul.sethei(this)
        }, e.prototype.sethoroff = function(e) {
            this.horoff = e,
            this.rul.sethoroff(this)
        }, e.prototype.setveroff = function(e) {
            this.veroff = e,
            this.rul.setveroff(this)
        }, e.prototype.setalp = function(e) {
            this.alp = e,
            this.rul.setalp(this)
        }, e.prototype.dra = function() {
            this.rul.dra(this)
        }, e
    }();
    e.diaspr = t;
    var i = function() {
        function e() {
            this.len = 10,
            this.bacred = .5,
            this.bacgre = .5,
            this.bacblu = .5,
            this.higred = 1,
            this.higgre = 1,
            this.higblu = 1,
            this.outred = 0,
            this.outgre = 0,
            this.outblu = 0,
            this.cuthig = !0,
            this.cutout = !0
        }
        return e.prototype.cop = function(e) {
            this.bacred = e.bacred,
            this.bacgre = e.bacgre,
            this.bacblu = e.bacblu,
            this.higred = e.higred,
            this.higgre = e.higgre,
            this.higblu = e.higblu,
            this.outred = e.outred,
            this.outgre = e.outgre,
            this.outblu = e.outblu,
            this.cuthig = e.cuthig,
            this.cutout = e.cutout
        }, e.prototype.inispr = function(e) {
            e.arr[0].red = 1,
            e.arr[0].gre = 0,
            e.arr[0].blu = 0,
            e.arr[1].red = this.bacred,
            e.arr[1].gre = this.bacgre,
            e.arr[1].blu = this.bacblu,
            e.arr[2].red = e.arr[3].red = e.arr[4].red = e.arr[5].red = this.higred,
            e.arr[2].gre = e.arr[3].gre = e.arr[4].gre = e.arr[5].gre = this.higgre,
            e.arr[2].blu = e.arr[3].blu = e.arr[4].blu = e.arr[5].blu = this.higblu,
            e.arr[6].red = e.arr[7].red = e.arr[8].red = e.arr[9].red = this.outred,
            e.arr[6].gre = e.arr[7].gre = e.arr[8].gre = e.arr[9].gre = this.outgre,
            e.arr[6].blu = e.arr[7].blu = e.arr[8].blu = e.arr[9].blu = this.outblu,
            e.arr[2].hei = 1,
            e.arr[3].hei = 1,
            e.arr[4].wid = 1,
            e.arr[5].wid = 1,
            e.arr[6].hei = 1,
            e.arr[7].hei = 1,
            e.arr[8].wid = 1,
            e.arr[9].wid = 1
        }, e.prototype.setena = function(e) {
            for (var n = 0; n < this.len; n++)
                e.arr[n].ena = e.ena
        }, e.prototype.setwid = function(e) {
            e.arr[0].wid = e.wid,
            e.arr[1].wid = e.wid - 2,
            e.arr[2].wid = e.wid - (this.cuthig ? 4 : 2),
            e.arr[3].wid = e.wid - (this.cuthig ? 4 : 2),
            e.arr[6].wid = e.wid - (this.cutout ? 2 : 0),
            e.arr[7].wid = e.wid - (this.cutout ? 2 : 0),
            e.arr[0].horoff = 0,
            e.arr[1].horoff = 1,
            e.arr[2].horoff = this.cuthig ? 2 : 1,
            e.arr[3].horoff = this.cuthig ? 2 : 1,
            e.arr[4].horoff = 1,
            e.arr[5].horoff = e.wid - 2,
            e.arr[6].horoff = this.cutout ? 1 : 0,
            e.arr[7].horoff = this.cutout ? 1 : 0,
            e.arr[8].horoff = 0,
            e.arr[9].horoff = e.wid - 1;
            for (var n = 0; n < this.len; n++)
                e.arr[n].horoff += e.horoff
        }, e.prototype.sethei = function(e) {
            e.arr[0].hei = e.hei,
            e.arr[1].hei = e.hei - 2,
            e.arr[4].hei = e.hei - 4,
            e.arr[5].hei = e.hei - 4,
            e.arr[8].hei = e.hei - 2,
            e.arr[9].hei = e.hei - 2,
            e.arr[0].veroff = 0,
            e.arr[1].veroff = 1,
            e.arr[2].veroff = 1,
            e.arr[3].veroff = e.hei - 2,
            e.arr[4].veroff = 2,
            e.arr[5].veroff = 2,
            e.arr[6].veroff = 0,
            e.arr[7].veroff = e.hei - 1,
            e.arr[8].veroff = 1,
            e.arr[9].veroff = 1;
            for (var n = 0; n < this.len; n++)
                e.arr[n].veroff += e.veroff
        }, e.prototype.sethoroff = function(e) {
            this.setwid(e)
        }, e.prototype.setveroff = function(e) {
            this.sethei(e)
        }, e.prototype.setalp = function(e) {
            for (var n = 0; n < this.len; n++)
                e.arr[n].alp = e.alp
        }, e.prototype.dra = function(e) {
            e.arr[1].render(),
            e.arr[2].render(),
            e.arr[3].render(),
            e.arr[4].render(),
            e.arr[5].render(),
            e.arr[6].render(),
            e.arr[7].render(),
            e.arr[8].render(),
            e.arr[9].render()
        }, e
    }();
    e.diarul = i;
    var r = function() {
        function e() {}
        return e
    }();
    e.diarulund = r,
    e.diaruldef = new i,
    e.diarulloc = new i,
    e.diarulunl = new i,
    e.diarulcle = new i,
    e.diarulatt = new i,
    e.diarulcom = new i,
    e.diarulend = new i,
    e.diarulpra = new i
}(gam || (gam = {})),
function(e) {
    e.levpagsiz = 9,
    e.levpag = 3,
    e.maxlev = e.levpagsiz * e.levpag
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.preserved = !1,
        n.norpag = 0,
        n.spepag = 0,
        n.prapag = 0;
        var t,
            i,
            r,
            o,
            a = 4,
            s = 4,
            l = 34,
            c = 14,
            u = 39.5,
            d = 4,
            p = -.5 * u * (a - 1),
            f = -26,
            h = 39,
            g = -6,
            $ = [],
            v = new e.diaspr;
        v.wid = 34,
        v.hei = 14,
        v.horoff = -(.5 * v.wid),
        v.veroff = -(.5 * v.hei);
        var m = new e.diaspr;
        m.wid = 34,
        m.hei = 14,
        m.horoff = -(.5 * m.wid),
        m.veroff = -(.5 * m.hei);
        var _ = new e.diaspr;
        _.wid = 34,
        _.hei = 14,
        _.horoff = -(.5 * _.wid),
        _.veroff = -(.5 * _.hei),
        e.addAction("init", function() {
            v.hor -= 0,
            v.ver += 4 + f + (c + d) * s + 2 + g,
            v.setrul(e.diaruldef),
            m.hor -= h,
            m.ver += 4 + f + (c + d) * s + 2 + g,
            m.setrul(e.diaruldef),
            _.hor += h,
            _.ver += 4 + f + (c + d) * s + 2 + g,
            _.setrul(e.diaruldef)
        });
        var x = function(t) {
            function i() {
                var i = t.call(this) || this;
                return Engine.System.addListenersFrom(e.LevelSelection), e.maimen.bgmpla || (e.Resources.bgms[0].extraGain.gain.value = 1, e.Resources.bgms[0].autoplay(), e.maimen.bgmpla = !0), n.ins = i, e.Level.speedrunRestCount = 0, e.Level.glawasact = !1, A(), new e.AudioFrame, new e.MusicButton, new e.SoundButton, e.makrewbut(), y(), b(), w(), T(), D(), R(), n.ins.loadMap(e.Resources.PATH_MAP_LEVEL_SELECTION), e.skyfil.mak(), Engine.Renderer.camera(.5 * e.SceneMap.instance.xSizeMap, .5 * e.SceneMap.instance.ySizeMap), e.triggerActions("levelselectionmenu"), e.triggerActions("levelselection"), i
            }
            return __extends(i, t), i.prototype.onTimeUpdate = function() {}, i.prototype.onDrawBubblesDialog = function() {
                m.dra(),
                _.dra(),
                v.dra(),
                $.forEach(function(e) {
                    return e.dia.dra()
                })
            }, i.prototype.onDrawSceneMap = function() {
                e.skyfil.drafil(),
                e.skyfil.drabac(),
                t.prototype.onDrawSceneMap.call(this)
            }, i
        }(e.SceneMap);
        function S() {
            e.DESKTOP_INPUT_DETECTED = !e.FORCE_TOUCH && (Engine.Mouse.detected || Engine.Keyboard.detected),
            e.TOUCH_INPUT_DETECTED = e.FORCE_TOUCH || Engine.TouchInput.detected,
            e.TOUCH_PREFERRED = e.FORCE_TOUCH || e.TOUCH_INPUT_DETECTED || !e.DESKTOP_INPUT_DETECTED,
            n.ins = null
        }
        function A() {
            if (!e.Level.practice) {
                for (var n = 0, t = 1; t <= e.maxlev; t += 1)
                    if (!e.levcom(t)) {
                        n = t;
                        break
                    }
                0 != n && U(Math.ceil(n / e.levpagsiz) - 1)
            }
        }
        function y() {
            (o = new Utils.Text).font = e.FontManager.fla,
            o.scale = .25,
            o.enabled = !0,
            o.pinned = !0,
            o.str = e.Level.practice ? e.Level.timatt ? "TIME ATTACK" : "PRACTICE" + (e.meddat.glaunl() ? " - " + e.meddat.medstr(3, !1) : "") : "SELECT LEVEL",
            o.str += e.Level.practice && !e.Level.timatt ? "" : " - ^ " + (10 > e.levflacoua() ? 0 : "") + e.levflacoua() + "/" + e.maxlev * (e.Level.practice && e.Level.timatt ? 3 : 1),
            o.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            o.xAlignView = Utils.AnchorAlignment.MIDDLE,
            o.yAlignBounds = Utils.AnchorAlignment.START,
            o.yAlignView = Utils.AnchorAlignment.MIDDLE,
            o.xAligned = .125
        }
        function E() {
            var n = null != e.RewardButton.instance || null != e.RewardLockedButton.instance;
            n = (n = Engine.Renderer.xSizeView > Engine.Renderer.ySizeView) && e.chetouasp(1.6),
            o.yAligned = -42
        }
        function b() {
            for (var o = 0, h = 0; h < s; h += 1)
                for (var g = 0; g < a; g += 1) {
                    var v = p + u * g,
                        m = f + (c + d) * h,
                        _ = new e.diaspr;
                    _.hor = v,
                    _.ver = m,
                    _.wid = l,
                    _.hei = c,
                    _.horoff = -(.5 * _.wid),
                    _.veroff = -(.5 * _.hei),
                    _.setrul(e.diarulunl),
                    $[o] = new e.diabut(_),
                    $[o].owner = n,
                    $[o].control.listener = $[o],
                    $[o].text.font = e.FontManager.ena,
                    $[o].text.scale = .25,
                    $[o].text.enabled = !0,
                    $[o].text.pinned = !0,
                    $[o].text.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
                    $[o].text.xAlignView = Utils.AnchorAlignment.MIDDLE,
                    $[o].text.yAlignBounds = Utils.AnchorAlignment.START,
                    $[o].text.yAlignView = Utils.AnchorAlignment.MIDDLE,
                    $[o].text.xAligned = $[o].dia.hor,
                    $[o].text.yAligned = $[o].dia.ver,
                    $[o].text.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
                    $[o].control.onPressedDelegate = function() {
                        if (null == n.ins.nextSceneClass) {
                            var o = +this.text.str;
                            e.Level.speedrun = !1,
                            e.Level.nextIndex = o,
                            e.levpreloa.nex = e.Level.nextIndex,
                            n.ins.stepsWait = e.STEPS_CHANGE_SCENE,
                            n.ins.nextSceneClass = e.Level;
                            for (var a = 0, s = $; a < s.length; a++) {
                                var l = s[a];
                                l.text.str != o + "" && (l.control.enabled = !1)
                            }
                            t.control.enabled = !1,
                            r.control.enabled = !1,
                            i.control.enabled = !1,
                            e.savedat(),
                            e.triggerActions("playlevelbutton"),
                            e.triggerActions("play")
                        }
                    },
                    o += 1
                }
        }
        function w() {
            for (var n = 1 + M() * e.levpagsiz, t = 0, i = $; t < i.length; t++) {
                var r = i[t];
                if (n <= e.maxlev) {
                    switch (r.enabled = !0, r.text.str = n + "", e.dataLevels[n]) {
                    case "0":
                        r.control.enabled = !1,
                        r.dia.setrul(e.diarulloc),
                        r.dia.setalp(.1),
                        r.text.font = e.FontManager.inc,
                        r.text.setRGBA(1, 1, 1, .5);
                        break;
                    case "1":
                        r.enabled = !0,
                        r.control.enabled = !0,
                        r.dia.setrul(e.diarulunl),
                        r.dia.setalp(1),
                        r.text.font = e.FontManager.ena,
                        r.arrows.font = e.FontManager.arr,
                        r.text.setRGBA(1, 1, 1, 1);
                        break;
                    case "2":
                        r.enabled = !0,
                        r.control.enabled = !0,
                        r.dia.setrul(e.Level.practice && !e.Level.timatt ? e.diarulpra : e.Level.timatt ? e.diarulatt : e.diarulcle),
                        r.dia.setalp(1),
                        r.text.font = e.FontManager.ena,
                        r.arrows.font = e.FontManager.arr,
                        r.text.setRGBA(1, 1, 1, 1);
                        break;
                    case "3":
                        r.enabled = !0,
                        r.control.enabled = !0,
                        r.dia.setrul(e.Level.practice && !e.Level.timatt ? e.diarulpra : e.Level.timatt ? e.diarulcom : e.diarulcle),
                        r.dia.setalp(1),
                        r.text.font = e.FontManager.ena,
                        r.arrows.font = e.FontManager.arr,
                        r.text.setRGBA(1, 1, 1, 1);
                        break;
                    case "4":
                        r.enabled = !0,
                        r.control.enabled = !0,
                        r.dia.setrul(e.Level.practice && !e.Level.timatt ? e.diarulpra : e.Level.timatt ? e.diarulend : e.diarulcle),
                        r.dia.setalp(1),
                        r.text.font = e.FontManager.ena,
                        r.arrows.font = e.FontManager.arr,
                        r.text.setRGBA(1, 1, 1, 1)
                    }
                    n += 1
                } else
                    r.enabled = !1
            }
        }
        function T() {
            (t = new e.diabut(v)).control.listener = n,
            t.text.font = e.FontManager.ena,
            t.text.scale = .25,
            t.text.enabled = !0,
            t.text.pinned = !0,
            t.text.str = "BACK",
            t.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            t.text.xAlignView = Utils.AnchorAlignment.MIDDLE,
            t.text.yAlignBounds = Utils.AnchorAlignment.START,
            t.text.yAlignView = Utils.AnchorAlignment.MIDDLE,
            t.text.xAligned = t.dia.hor,
            t.text.yAligned = t.dia.ver,
            t.text.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            t.control.useKeyboard = !0,
            t.control.keys = [Engine.Keyboard.ESC, "esc", "Esc", "ESC"],
            t.control.onPressedDelegate = function() {
                if (null == n.ins.nextSceneClass) {
                    n.ins.stepsWait = 0,
                    n.ins.nextSceneClass = e.Level.practice ? e.Level.timatt ? e.maimen.cla : e.SpeedrunMenu.cla : e.maimen.cla;
                    for (var t = 0, o = $; t < o.length; t++)
                        o[t].control.enabled = !1;
                    r.control.enabled = !1,
                    i.control.enabled = !1,
                    L()
                }
            }
        }
        function L() {
            for (var n = 0, t = 1; t <= e.maxlev; t += 1)
                if (!e.levcom(t)) {
                    n = t;
                    break
                }
            if (0 != n) {
                var i = Math.ceil(n / e.levpagsiz) - 1;
                M() > i && U(i)
            }
            e.Level.practice = !1,
            e.savedat()
        }
        function R() {
            (r = new e.diabut(_)).control.listener = n,
            r.text.font = e.FontManager.ena,
            r.text.scale = .25,
            r.text.enabled = !0,
            r.text.pinned = !0,
            r.text.str = "<",
            r.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            r.text.xAlignView = Utils.AnchorAlignment.MIDDLE,
            r.text.yAlignBounds = Utils.AnchorAlignment.START,
            r.text.yAlignView = Utils.AnchorAlignment.MIDDLE,
            r.text.xAligned = r.dia.hor + .125,
            r.text.yAligned = r.dia.ver,
            r.text.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            r.arrows.yOffset -= .5,
            r.arrows.enabled = !1,
            r.control.onSelectionStartDelegate = function() {
                r.text.str = "<<<"
            },
            r.control.onSelectionEndDelegate = function() {
                r.text.str = "<"
            },
            r.control.onPressedDelegate = function() {
                C(),
                w(),
                r.text.str = "<<<"
            }
        }
        function D() {
            (i = new e.diabut(m)).control.listener = n,
            i.text.font = e.FontManager.ena,
            i.text.scale = .25,
            i.text.enabled = !0,
            i.text.pinned = !0,
            i.text.str = ">",
            i.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            i.text.xAlignView = Utils.AnchorAlignment.MIDDLE,
            i.text.yAlignBounds = Utils.AnchorAlignment.START,
            i.text.yAlignView = Utils.AnchorAlignment.MIDDLE,
            i.text.xAligned = i.dia.hor - .125,
            i.text.yAligned = i.dia.ver,
            i.text.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            i.arrows.yOffset -= .5,
            i.arrows.enabled = !1,
            i.control.onSelectionStartDelegate = function() {
                i.text.str = ">>>"
            },
            i.control.onSelectionEndDelegate = function() {
                i.text.str = ">"
            },
            i.control.onPressedDelegate = function() {
                P(),
                w(),
                i.text.str = ">>>"
            }
        }
        function U(t) {
            e.Level.speedrun ? n.spepag = t : e.Level.practice ? n.prapag = t : n.norpag = t,
            e.savnumarr("norpag", [n.norpag]),
            e.savnumarr("prapag", [n.prapag])
        }
        function M() {
            return e.Level.speedrun ? n.spepag : e.Level.practice ? n.prapag : n.norpag
        }
        function C() {
            U(M() + 1),
            M() >= e.levpag && U(0)
        }
        function P() {
            U(M() - 1),
            0 > M() && U(e.levpag - 1)
        }
        function B() {
            for (var t = 1; t <= e.maxlev; t += 1)
                "0" == e.dataLevels[t] && (e.dataLevels[t] = "1");
            e.savedat(),
            null != n.ins && w()
        }
        function F() {
            for (var t = 1; t <= e.maxlev; t += 1)
                e.levcom(t) || (e.dataLevels[t] = "2");
            e.savedat(),
            null != n.ins && w()
        }
        n.cla = x,
        n.onClearScene = S,
        n.onViewUpdate = E,
        n.setPage = U,
        n.getPage = M,
        n.nexpag = C,
        n.bacpag = P,
        n.unllev = B,
        n.clelev = F
    }(n = e.LevelSelection || (e.LevelSelection = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t) {
            t != n.sui && (n.sui = t, n.ani.off = n.sui * n.suioff + (e.datpro[e.REWACT] ? .5 * n.suioff : 0), n.ani.setCurrentFrame(), n.anilos.animator.off = n.sui * n.suioff, n.anilos.animator.setCurrentFrame(), i(), e.savnumarr("sui", [n.sui]))
        }
        function i() {}
        function r(e) {
            t(e),
            o(e)
        }
        function o(t) {
            n.suiunl[t] = !0,
            e.savbooarr("suiunl", n.suiunl)
        }
        function a() {
            e.datpro[e.REWCOM] = !0,
            e.datpro[e.REWACT] = !e.datpro[e.REWACT],
            e.savbooarr("datpro", e.datpro),
            null == e.LevelSelection.ins && null != n.ani && (n.ani.off = n.sui * n.suioff + (e.datpro[e.REWACT] ? .5 * n.suioff : 0), n.ani.setCurrentFrame())
        }
        n.maxsui = 1,
        n.sui = 0,
        n.suioff = 0,
        n.suiunl = [!0],
        n.suicos = [0],
        n.setsuilev = t,
        n.setextsuilev = i,
        n.unlsuiadvlev = r,
        n.unlsuiflalev = o,
        n.offgla = 0,
        n.swigla = a
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n = function(n) {
        function t(t) {
            void 0 === t && (t = new Engine.Sprite);
            var i = n.call(this) || this;
            return i.arrows = new e.Arrows, i.control = new e.Control, i.anchor = new Utils.Anchor, i.control.bounds = t, i.anchor.bounds = t, i.control.enabled = !0, i.control.useMouse = !0, i.control.mouseButtons = [0], i.control.useTouch = !0, i.control.blockOthersSelection = !0, i.control.newInteractionRequired = !0, i.control.listener = i, i.arrows.control = i.control, i.arrows.bounds = i.control.bounds, i
        }
        return __extends(t, n), Object.defineProperty(t.prototype, "bounds", {
            get: function() {
                return this.control.bounds
            },
            enumerable: !1,
            configurable: !0
        }), t.prototype.onDrawButtons = function() {
            this.control.bounds.render()
        }, t
    }(Engine.Entity);
    e.Button = n;
    var t = function(e) {
        function n(n, t, i) {
            var r = e.call(this, new Engine.Sprite) || this;
            return r.fra = n, r.spr = r.bounds, r.spe = t, r.dow = i, r.arrows.enabled = !1, r
        }
        return __extends(n, e), n.prototype.onReset = function() {
            this.ind = 0,
            this.ste = 0,
            this.fra[0].applyToSprite(this.spr)
        }, n.prototype.onStepUpdate = function() {
            this.control.pressed ? this.stedow() : this.control.selected ? this.steove() : this.steidl()
        }, n.prototype.steidl = function() {
            if (0 != this.ind)
                1 == this.ind && (this.ste = 1),
                this.ste--,
                !(this.ste > 0) && (this.ind--, 1 == this.ind && (this.ind = 0), this.fra[this.ind].applyToSprite(this.spr), 0 != this.ind && (this.ste = this.spe))
        }, n.prototype.steove = function() {
            if (1 != this.ind) {
                if (0 == this.ind) {
                    this.ind = 1,
                    this.fra[1].applyToSprite(this.spr);
                    return
                }
                this.ste--,
                !(this.ste > 0) && (this.ind--, this.fra[this.ind].applyToSprite(this.spr), this.ind > 1 && (this.ste = this.spe))
            }
        }, n.prototype.stedow = function() {
            if (this.ind != this.dow) {
                if (this.ind < 2) {
                    if (this.ind = 2, this.fra[2].applyToSprite(this.spr), 2 == this.dow)
                        return;
                    this.ste = this.spe;
                    return
                }
                this.ste--,
                !(this.ste > 0) && (this.ind++, this.fra[this.ind].applyToSprite(this.spr), this.ind < this.dow && (this.spe = this.spe))
            }
        }, n
    }(n);
    e.but = t;
    var i = function(n) {
        function t() {
            var t = n.call(this) || this;
            return t.arrows = new e.Arrows, t.control = new e.Control, t.text = new Utils.Text, t.control.bounds = t.text.bounds, t.control.enabled = !0, t.control.useMouse = !0, t.control.mouseButtons = [0], t.control.useTouch = !0, t.control.blockOthersSelection = !0, t.control.newInteractionRequired = !0, t.control.listener = t, t.arrows.control = t.control, t.arrows.bounds = t.text.bounds, t
        }
        return __extends(t, n), t
    }(Engine.Entity);
    e.TextButton = i;
    var r = function(n) {
        function t(t) {
            var i = n.call(this) || this;
            return i.arrows = new e.Arrows, i.control = new e.Control, i.text = new Utils.Text, i.dia = t, i.control.bounds = i.dia.arr[0], i.control.enabled = !0, i.control.useMouse = !0, i.control.mouseButtons = [0], i.control.useTouch = !0, i.control.blockOthersSelection = !0, i.control.newInteractionRequired = !0, i.control.listener = i, i.arrows.control = i.control, i.arrows.bounds = i.text.bounds, i
        }
        return __extends(t, n), Object.defineProperty(t.prototype, "enabled", {
            set: function(e) {
                this.control.enabled = e,
                this.dia.setena(e),
                this.text.enabled = e
            },
            enumerable: !1,
            configurable: !0
        }), t
    }(Engine.Entity);
    e.diabut = r
}(gam || (gam = {})),
function(e) {
    var n,
        t = function(t) {
            function i() {
                var n = t.call(this, new Engine.Sprite) || this;
                return n.baseSprite = n.bounds, i.instance = n, n.bounds.ena = !0, n.bounds.pin = !0, n.fix(), n.anchor.xAlignBounds = Utils.AnchorAlignment.END, n.anchor.xAlignView = Utils.AnchorAlignment.END, n.anchor.yAlignBounds = Utils.AnchorAlignment.START, n.anchor.yAlignView = Utils.AnchorAlignment.START, n.anchor.xAligned = -e.X_BUTTONS_LEFT + .5, n.anchor.yAligned = e.Y_BUTTONS_TOP, n.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS, n.control.useKeyboard = !0, n.control.keys = [Engine.Keyboard.T], n.control.onPressedDelegate = n.onPressed, n
            }
            return __extends(i, t), i.prototype.onPressed = function() {
                null == e.Scene.nextSceneClass && (i.on = !i.on, this.fix(), e.savedat())
            }, i.prototype.onStepUpdate = function() {
                null != e.PauseButton.instance && (!e.SceneFreezer.paused && this.bounds.ena ? (this.control.useMouse = !1, this.control.useTouch = !1, this.bounds.ena = !1) : e.SceneFreezer.paused && !this.bounds.ena && (this.control.useMouse = !0, this.control.useTouch = !0, this.bounds.ena = !0))
            }, i.prototype.fix = function() {
                i.on ? n[e.TOUCH_PREFERRED ? 3 : 2].applyToSprite(this.baseSprite) : n[e.TOUCH_PREFERRED ? 1 : 0].applyToSprite(this.baseSprite)
            }, i.prototype.onDrawButtons = function() {
                this.baseSprite.render()
            }, i.prototype.onClearScene = function() {
                i.instance = null
            }, i.on = !1, i
        }(e.Button);
    e.TimerButton = t
}(gam || (gam = {})),
function(e) {
    function n(n) {
        if (!e.TOUCH_PREFERRED)
            return !1;
        var t = Engine.Renderer.xSizeView,
            i = Engine.Renderer.ySizeView;
        return i > t && (t = Engine.Renderer.ySizeView, i = Engine.Renderer.xSizeView), t / i < n
    }
    e.speresind = [-1],
    e.conlevtil = function() {},
    e.conlevcam = function() {},
    e.mirlev = !1,
    e.levflioff = 0,
    e.camoff = 0,
    e.extcamoff = 0,
    e.horofftil = 0,
    e.verofftil = 0,
    e.horoffsky = 0,
    e.veroffsky = 0,
    e.chetouasp = n;
    var t = function(n) {
        function t() {
            var i = n.call(this) || this;
            return i.exiting = !1, i.fadeSound = !1, i.fadeSoudSpeed = 1, e.maimen.bgmpla || (e.Resources.bgms[0].extraGain.gain.value = 1, e.Resources.bgms[0].autoplay(), e.maimen.bgmpla = !0), Engine.Renderer.clearColor(e.Resources.tex[2].getred(20, 20) / 255, e.Resources.tex[2].getgre(20, 20) / 255, e.Resources.tex[2].getblu(20, 20) / 255), t.practiceFinished = !1, t.speedrunRestCount++, t.instance = i, t.index = t.nextIndex, t.nextIndex = t.index + 1, new e.LevelFrame, new e.tipbut, new e.PauseButton, new e.ResetButton, new e.ResumeButtonPaused, new e.ResetButtonPaused, new e.SoundButtonLevel, new e.MusicButtonLevel, new e.ExitButtonLevel, e.makrewbutlev(), new e.LevelText, e.LevelShake.init(), e.LevelShake2.init(), e.LevelPauseUI.init(), e.LevelAds.init(), e.LevelSaveManager.init(), e.triggerActions("level"), e.LevelUnpausedText.mak(), new e.SpeedrunTimer, e.LevelRealTimer.mak(), t.practice ? e.LevelTimer.mak() : t.speedrun && e.LevelTimer.mak(), e.suipaugui.mak(), e.suiunlgui.mak(), e.mirlev = t.index % 2 == 0, e.horofftil = 0, e.verofftil = 0, e.horoffsky = 0, e.veroffsky = 0, e.conlevtil(), e.triggerActions("cfglev"), e.camoff = 0, i.loadMap(e.getlev(t.index)), e.horofftil = 0, e.verofftil = 0, e.horoffsky = 0, e.veroffsky = 0, e.mirlev = !1, e.Background.mak(), new e.LevelAdLoader, i
        }
        return __extends(t, n), t.flaval = function() {
            return "3"
        }, t.prototype.onReset = function() {
            n.prototype.onReset.call(this),
            this.fadeSoudSpeed = 1,
            Engine.Renderer.scaleView(1, 1),
            e.extcamoff = 0,
            e.LastScene.toMain = !1,
            e.stagameve()
        }, t.prototype.alimap = function() {
            e.camoff = 0,
            e.conlevcam()
        }, t.prototype.onStart = function() {
            t.practice && t.practiceFinished && (t.practiceFinished = !1, e.SceneFreezer.paused && e.PauseButton.instance.onPressed(), e.LevelTimer.fixOnReset()),
            t.practiceFinished = !1
        }, t.prototype.onViewUpdate = function() {
            this.alimap(),
            n.prototype.onViewUpdate.call(this)
        }, t.prototype.onStepUpdate = function() {
            n.prototype.onStepUpdate.call(this),
            t.glawasact = t.glawasact || e.datpro[e.REWACT] && !e.SceneFreezer.stoped,
            this.holnex = null != this.nextSceneClass && e.suiunlgui.ulngoa();
            var i = null == this.nextSceneClass;
            if (this.holnex) {
                e.chestoeve();
                return
            }
            if ((!e.datpro[e.TIMCOM] && e.levflacoua() >= 3 * e.maxlev || !e.datpro[e.REWCOM] && e.meddat.glaunl() || !e.datpro[e.GAMCOM] && e.meddat.comall()) && null != this.nextSceneClass && "reset" != this.nextSceneClass && this.nextSceneClass != e.maimen.cla && (!t.speedrun || this.nextSceneClass != t && this.nextSceneClass != e.SpeedrunRestMenu && this.nextSceneClass != e.LastScene) && (this.stepsWait = e.STEPS_CHANGE_SCENE, !e.datpro[e.GAMCOM] && e.meddat.comall() ? (e.LastScene.toMain, this.nextSceneClass = e.LastScene) : this.nextSceneClass = e.maimen.cla), null == this.nextSceneClass && (e.goa.haswon || e.pla.tas.req && e.pla.tas.non)) {
                if (e.pla.tas.act && !e.pla.tas.ski)
                    this.nextSceneClass = "reset",
                    this.stepsWait = 0;
                else if (t.practice)
                    t.practiceFinished ? e.SceneFreezer.stoped || (t.index == e.maxlev && (t.nextIndex = 1), this.nextSceneClass = t, e.triggerActions("playlevelbutton"), e.triggerActions("winlevel")) : (e.SceneFreezer.paused || e.PauseButton.instance.onPressed(), t.practiceFinished = !0, e.LevelTimer.goalReached());
                else {
                    for (var r = !1, o = 0; o < e.speresind.length; o++)
                        if (t.nextIndex == e.speresind[o]) {
                            r = !0;
                            break
                        }
                    t.index == e.maxlev ? (this.stepsWait = e.STEPS_CHANGE_SCENE, this.nextSceneClass = t.speedrun || t.practice || t.timatt ? e.LastScene : e.maimen.cla, t.speedrun && (this.nextSceneClass = e.SpeedrunMenu.cla, !e.datpro[e.SPECOM] && 0 != e.recordSpeedrun && e.recordSpeedrun <= e.defRecordSpeedrun && (this.nextSceneClass = e.maimen.cla)), e.triggerActions("winlastlevel")) : t.speedrun && r ? (this.nextSceneClass = e.SpeedrunRestMenu, e.triggerActions("winlevel")) : (this.nextSceneClass = t, e.triggerActions("playlevelbutton"), e.triggerActions("winlevel")),
                    e.triggerActions("lose")
                }
            }
            !t.practiceFinished && null == this.nextSceneClass && e.pla.haslos && (this.nextSceneClass = "reset", this.stepsWait = 0, e.triggerActions("loselevel"), e.triggerActions("lose")),
            !e.pla.tas.req || e.pla.tas.non || null != e.Scene.nextSceneClass || this.exiting || (this.nextSceneClass = "reset", this.stepsWait = 0);
            var a = null != e.ResetButton.instance && e.ResetButton.instance.control.pressed;
            (a = a || null != e.ResetButtonPaused.instance && e.ResetButtonPaused.instance.control.pressed) && "reset" != e.Scene.nextSceneClass && !this.exiting && (t.practice && t.practiceFinished && (e.SceneFade.speed = e.SceneFade.DEFAULT), this.nextSceneClass = "reset", this.stepsWait = 0, e.triggerActions("resetlevelbutton"), e.triggerActions("resetlevel"), e.triggerActions("lose")),
            e.ExitButtonLevel.instance.control.pressed && !this.exiting && (e.SceneFade.speed = e.SceneFade.DEFAULT, this.stepsWait = e.STEPS_CHANGE_SCENE, t.speedrun ? this.nextSceneClass = e.SpeedrunMenu.cla : "0" == e.dataLevels[2] ? (t.speedrunRestCount = 0, this.nextSceneClass = e.maimen.cla) : this.nextSceneClass = e.LevelSelection.cla, this.stepsWait = e.STEPS_CHANGE_SCENE, this.exiting = !0, e.triggerActions("exitlevel"), e.triggerActions("lose")),
            i && null != this.nextSceneClass && e.meddia.cheawa(),
            e.chestoeve()
        }, t.prototype.onTimeUpdateSceneBeforeDrawFixed = function() {
            (e.Scene.nextSceneClass == e.maimen.cla || e.Scene.nextSceneClass == e.LevelSelection.cla || e.Scene.nextSceneClass == e.SpeedrunMenu.cla) && (this.fadeSound = !0);
            var n = e.pla.horcam,
                t = e.pla.vercam;
            e.pla.limhorcam && (this.xSizeMap < Engine.Renderer.xSizeView + 2 * e.SceneMap.instance.xSizeTile ? n = .5 * this.xSizeMap : n > this.xSizeMap - .5 * Engine.Renderer.xSizeView - e.SceneMap.instance.xSizeTile ? n = this.xSizeMap - .5 * Engine.Renderer.xSizeView - e.SceneMap.instance.xSizeTile : n < .5 * Engine.Renderer.xSizeView + e.SceneMap.instance.xSizeTile && (n = .5 * Engine.Renderer.xSizeView + e.SceneMap.instance.xSizeTile)),
            e.pla.limvercam && (this.ySizeMap < Engine.Renderer.ySizeView + 2 * e.SceneMap.instance.ySizeTile ? t = .5 * this.ySizeMap : t > this.ySizeMap - .5 * Engine.Renderer.ySizeView - e.SceneMap.instance.ySizeTile ? t = this.ySizeMap - .5 * Engine.Renderer.ySizeView - e.SceneMap.instance.ySizeTile : t < .5 * Engine.Renderer.ySizeView + e.SceneMap.instance.ySizeTile && (t = .5 * Engine.Renderer.ySizeView + e.SceneMap.instance.ySizeTile)),
            Engine.Renderer.camera(n + e.LevelShake.position + e.LevelShake2.position, t + e.camoff)
        }, t.prototype.onDrawSceneMap = function() {
            if (n.prototype.onDrawSceneMap.call(this), Engine.Box.debugRender)
                for (var e = 0, t = this.boxesEnemies; e < t.length; e++) {
                    var i = t[e];
                    null != i.dat && void 0 != i.dat && null != i.dat.spikeAngle && void 0 != i.dat.spikeAngle && i.render()
                }
        }, t.prototype.onStartWaiting = function() {
            n.prototype.onStartWaiting.call(this),
            e.maxsfx > 11 && e.Resources.bgmVolumeTracker,
            e.Scene.nextSceneClass == e.maimen.cla || e.Scene.nextSceneClass == e.LevelSelection.cla || (e.Scene.nextSceneClass, e.SpeedrunMenu.cla),
            e.LevelAds.tryTriggerTimeAd()
        }, t.prototype.onFadeLinStart = function() {}, t.prototype.onClearScene = function() {
            Engine.Renderer.scaleView(1, 1),
            t.instance = null,
            e.camoff = 0,
            e.extcamoff = 0,
            e.DESKTOP_INPUT_DETECTED = !e.FORCE_TOUCH && (Engine.Mouse.detected || Engine.Keyboard.detected),
            e.TOUCH_INPUT_DETECTED = e.FORCE_TOUCH || Engine.TouchInput.detected,
            e.TOUCH_PREFERRED = e.FORCE_TOUCH || e.TOUCH_INPUT_DETECTED || !e.DESKTOP_INPUT_DETECTED
        }, t.GRAVITY = 0, t.Y_VEL_MAX = 6, t.instance = null, t.nextIndex = 1, t.practice = !1, t.practiceFinished = !1, t.speedrunRestCount = 0, t.SPEEDRUN_REST_INTERVAL = 16, t.MIN_SPEEDRUN_REST = 5, t.glawasact = !1, t.timatt = !1, t
    }(e.SceneMap);
    e.Level = t
}(gam || (gam = {})),
function(e) {
    function n(n) {
        return "2" == e.dataLevels[n] || "3" == e.dataLevels[n] || "4" == e.dataLevels[n]
    }
    function t(n) {
        return "3" == e.dataLevels[n] || "4" == e.dataLevels[n]
    }
    function i() {
        for (var n = 0, t = 1; t <= e.maxlev; t++)
            n += "4" == e.dataLevels[t] ? 3 : "3" == e.dataLevels[t] ? 2 : "2" == e.dataLevels[t] ? 1 : 0;
        return n
    }
    function r() {
        e.savchaarr("datlev", e.dataLevels),
        e.savnumarr("dattip", e.dattip),
        e.savnumarr("spedat", [e.dataSpeedrun]),
        e.savnumarr("sperec", [e.recordSpeedrun]),
        e.savnumarr("spercg", [e.recordSpeedrunGlasses]),
        e.savnumarr("spelev", [e.levelSpeedrun]),
        e.datpro[e.REWRUN] = e.Level.speedrun ? e.Level.glawasact : e.datpro[e.REWRUN],
        e.savbooarr("datpro", e.datpro),
        e.savbooarr("medobt", e.meddat.obt),
        e.savbooarr("medawa", e.meddat.awa),
        e.triggerActions("savegame")
    }
    e.savidd = "",
    Engine.System.onInit = function() {
        Engine.Data.useLocalStorage ? Engine.Data.setID("savedgame", "kez", e.savidd) : Engine.Data.setID("savedgame", "k", e.savidd),
        e.datpro = e.loabooarr("datpro", e.datpro.length, !1),
        e.dataLevels = e.loachaarr("datlev", e.maxlev + 1, "0"),
        e.dataLevels[1] = "0" == e.dataLevels[1] ? "1" : e.dataLevels[1],
        e.dattip = e.loanumarr("dattip", e.maxlev + 1, 0);
        for (var i = 0, r = 1; r <= e.maxlev; r += 1)
            if (!n(r)) {
                i = r;
                break
            }
        e.LevelSelection.norpag = 0 == i ? e.loanum("norpag", 0) : Math.ceil(i / e.levpagsiz) - 1;
        for (var i = 0, r = 1; r <= e.maxlev; r += 1)
            if (!t(r)) {
                i = r;
                break
            }
        e.LevelSelection.prapag = 0 == i ? e.loanum("prapag", 0) : Math.ceil(i / e.levpagsiz) - 1,
        e.pla.suiunl = e.loabooarr("suiunl", e.pla.maxsui, !1),
        e.pla.suiunl[0] = !0,
        e.pla.sui = e.loanum("sui", 0),
        e.maxlev != e.loanum("maxlev", 0) && (e.savnumarr("maxlev", [e.maxlev]), e.savnumarr("spedat", [0]), e.savnumarr("sperec", [0]), e.savnumarr("spelev", [1])),
        e.dataSpeedrun = e.loanum("spedat", 0),
        e.recordSpeedrun = e.loanum("sperec", 0),
        e.recordSpeedrunGlasses = e.loanum("spercg", 0),
        e.levelSpeedrun = e.loanum("spelev", 1),
        e.defRecordSpeedrun = e.datpro[e.SPECOM] ? 1296e4 : e.defRecordSpeedrun;
        for (var r = 1; r <= e.maxlev && "1" != e.dataLevels[r]; r++)
            if ("0" == e.dataLevels[r]) {
                e.dataLevels[r] = "1";
                break
            }
        e.meddat.obt = e.loabooarr("medobt", e.meddat.val.length, !1),
        e.meddat.awa = e.loabooarr("medawa", e.meddat.val.length, !1),
        e.triggerActions("loadgame"),
        e.TimerButton.on = !0,
        e.startingSceneClass = e.maimen.cla;
        for (var o = 1, r = 2; r <= e.maxlev; r++)
            if ("1" == e.dataLevels[r]) {
                o = r;
                break
            }
        n(e.maxlev) ? (e.levpreloa.quefir(1), e.startingSceneClass = e.maimen.cla) : (e.Level.speedrunRestCount = 0, e.Level.speedrun = !1, e.Level.nextIndex = o, e.levpreloa.quefir(e.Level.nextIndex), e.startingSceneClass = e.Level, e.triggerActions("playlevelbutton"), e.triggerActions("play"))
    },
    e.levcom = n,
    e.levend = t,
    e.levflacoua = i,
    e.savedat = r
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i,
        r,
        o;
    (t = n = e.Flow || (e.Flow = {})).LENGTH_STATE_CHANGE_CHAIN = 10,
    i = function() {
        function e(e, n, t) {
            this.priority = 0,
            this.state = e,
            this.condition = n,
            this.priority = t
        }
        return e
    }(),
    t.StateLink = i,
    r = function() {
        function e(e, n) {
            void 0 === n && (n = ""),
            this.name = "",
            this.recursive = !1,
            this.links = [],
            this.owner = e,
            this.name = n
        }
        return Object.defineProperty(e.prototype, "onEnter", {
            set: function(e) {
                this._onEnter = e.bind(this.owner)
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(e.prototype, "onReady", {
            set: function(e) {
                this._onReady = e.bind(this.owner)
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(e.prototype, "onMoveUpdate", {
            set: function(e) {
                this._onMoveUpdate = e.bind(this.owner)
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(e.prototype, "onOverlapUpdate", {
            set: function(e) {
                this._onOverlapUpdate = e.bind(this.owner)
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(e.prototype, "onStepUpdate", {
            set: function(e) {
                this._onStepUpdate = e.bind(this.owner)
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(e.prototype, "onTimeUpdate", {
            set: function(e) {
                this._onTimeUpdate = e.bind(this.owner)
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(e.prototype, "onExit", {
            set: function(e) {
                this._onExit = e.bind(this.owner)
            },
            enumerable: !1,
            configurable: !0
        }), e.prototype.addLink = function(e, n, t) {
            void 0 === t && (t = -1),
            this.links.push(new i(e, n.bind(this.owner), t)),
            -1 != t && this.links.sort(function(e, n) {
                return e.priority < 0 && n.priority < 0 ? 0 : e.priority < 0 || n.priority < 0 ? -1 : e.priority - n.priority
            })
        }, e.prototype.checkLinks = function(e) {
            for (var n = 0, t = this.links; n < t.length; n++) {
                var i = t[n];
                if (i.condition(e))
                    return i.state
            }
            return null
        }, e
    }(),
    t.State = r,
    function(e) {
        function n() {
            return null !== e && e.apply(this, arguments) || this
        }
        __extends(n, e)
    }(r),
    o = function(n) {
        function i(e) {
            var t = n.call(this) || this;
            return t.recursive = !0, t.stoppable = !0, t.owner = e, t._anyState = new r(e), t
        }
        return __extends(i, n), Object.defineProperty(i.prototype, "anyState", {
            get: function() {
                return this._anyState
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(i.prototype, "startState", {
            get: function() {
                return this._startState
            },
            set: function(e) {
                this._startState = e
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(i.prototype, "oldState", {
            get: function() {
                return this._oldState
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(i.prototype, "currentState", {
            get: function() {
                return this._currentState
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(i.prototype, "nextState", {
            get: function() {
                return this._nextState
            },
            enumerable: !1,
            configurable: !0
        }), i.prototype.triggerListener = function(e) {
            null != e && e(this.owner)
        }, i.prototype.onReset = function() {
            this._nextState = null,
            this._oldState = null,
            this._currentState = this._startState,
            this.triggerListener(this._anyState._onEnter),
            this.triggerListener(this._currentState._onEnter),
            this.triggerListener(this._anyState._onReady),
            this.triggerListener(this._currentState._onReady)
        }, i.prototype.onMoveUpdate = function() {
            this.stoppable && e.SceneFreezer.stoped || (this.triggerListener(this._anyState._onMoveUpdate), this.triggerListener(this._currentState._onMoveUpdate))
        }, i.prototype.onOverlapUpdate = function() {
            this.stoppable && e.SceneFreezer.stoped || (this.triggerListener(this._anyState._onOverlapUpdate), this.triggerListener(this._currentState._onOverlapUpdate))
        }, i.prototype.onStepUpdate = function() {
            if (!this.stoppable || !e.SceneFreezer.stoped) {
                this.triggerListener(this._anyState._onStepUpdate),
                this.triggerListener(this._currentState._onStepUpdate);
                var n = null,
                    i = 0;
                do null != (n = this._currentState.checkLinks(this.owner)) && (this._nextState = n, this.triggerListener(this._anyState._onExit), this.triggerListener(this._currentState._onExit), this._oldState = this._currentState, this._currentState = n, this._nextState = null, this.triggerListener(this._anyState._onEnter), this.triggerListener(this._currentState._onEnter), i += 1);
                while (null != n && (this.recursive || n.recursive) && i < t.LENGTH_STATE_CHANGE_CHAIN);
                i > 0 && (this.triggerListener(this._anyState._onReady), this.triggerListener(this._currentState._onReady), i >= t.LENGTH_STATE_CHANGE_CHAIN && console.warn("Warning: state change chain was broken because there was too much recursion. Please check your state links"))
            }
        }, i.prototype.onTimeUpdate = function() {
            this.stoppable && e.SceneFreezer.stoped || (this.triggerListener(this._anyState._onTimeUpdate), this.triggerListener(this._currentState._onTimeUpdate))
        }, i
    }(Engine.Entity),
    t.StateMachine = o
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i,
        r,
        o,
        a,
        s;
    a = o = (r = i = (t = n = e.Interaction || (e.Interaction = {})).Controls || (t.Controls = {})).Platformer || (r.Platformer = {}),
    s = function(n) {
        function t() {
            var t = n.call(this) || this;
            return t.countStepsDelayAction = 0, t.stepsDelayAction = 5, t.controlAction = new e.Control, t.controlAction.enabled = !0, t.controlAction.freezeable = !0, t.controlAction.listener = t, t.controlAction.useKeyboard = !0, t.controlAction.newInteractionRequired = !0, t.controlAction.useMouse = !0, t.controlAction.mouseButtons = [0], t.controlAction.keys = [Engine.Keyboard.C, Engine.Keyboard.W, Engine.Keyboard.UP, "up", "Up", Engine.Keyboard.SPACE, "Space", "space", " "], t.controlAction.useTouch = !0, t.controlAction.listener = t, e.TOUCH_PREFERRED && (t.controlAction.useTouch = !0, t.controlAction.bounds = new Engine.Sprite, t.controlAction.bounds.ena = !0, t.controlAction.bounds.pin = !0, t.tryFixTouchControls()), t
        }
        return __extends(t, n), Object.defineProperty(t.prototype, "pressedDelayedAction", {
            get: function() {
                return this.countStepsDelayAction > 0
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "pressedAction", {
            get: function() {
                return this.controlAction.pressed
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "downAction", {
            get: function() {
                return this.controlAction.down
            },
            enumerable: !1,
            configurable: !0
        }), t.prototype.onReset = function() {
            this.countStepsDelayAction = 0,
            this.tryFixTouchControls()
        }, t.prototype.onViewUpdate = function() {
            this.tryFixTouchControls()
        }, t.prototype.tryFixTouchControls = function() {
            e.TOUCH_PREFERRED && (this.controlAction.bounds.hor = -(.5 * Engine.Renderer.xSizeView), this.controlAction.bounds.ver = -(.5 * Engine.Renderer.ySizeView), this.controlAction.bounds.wid = Engine.Renderer.xSizeView, this.controlAction.bounds.hei = Engine.Renderer.ySizeView)
        }, t.prototype.onStepUpdate = function() {
            !e.SceneFreezer.stoped && (this.countStepsDelayAction -= this.countStepsDelayAction > 0 ? 1 : 0, this.controlAction.pressed && (this.countStepsDelayAction = this.stepsDelayAction))
        }, t.prototype.consumeDelayedAction = function() {
            this.countStepsDelayAction = 0
        }, t
    }(Engine.Entity),
    a.BasicJumperControls = s
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i,
        r,
        o,
        a,
        s;
    a = o = (r = i = (t = n = e.Interaction || (e.Interaction = {})).Controls || (t.Controls = {})).Platformer || (r.Platformer = {}),
    s = function(n) {
        function t() {
            var t = n.call(this) || this;
            return t.countStepsDelayAction = 0, t.stepsDelayAction = 5, t.controlAction = new e.Control, t.controlAction.enabled = !0, t.controlAction.freezeable = !0, t.controlAction.listener = t, t.controlAction.useKeyboard = !0, t.controlAction.newInteractionRequired = !0, t.controlAction.useMouse = !1, t.controlAction.mouseButtons = [0], e.IS_EDGE ? t.controlAction.keys = [Engine.Keyboard.H, Engine.Keyboard.UP, "up", "Up", Engine.Keyboard.SPACE, "spacebar", "Space", "space", " "] : t.controlAction.keys = [Engine.Keyboard.W, Engine.Keyboard.H, Engine.Keyboard.UP, "up", "Up", Engine.Keyboard.SPACE, "spacebar", "Space", "space", " "], t.controlAction.useTouch = !0, t
        }
        return __extends(t, n), Object.defineProperty(t.prototype, "pressedDelayedAction", {
            get: function() {
                return this.countStepsDelayAction > 0
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "pressedAction", {
            get: function() {
                return this.controlAction.pressed
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "downAction", {
            get: function() {
                return this.controlAction.down
            },
            enumerable: !1,
            configurable: !0
        }), t.prototype.onReset = function() {
            this.countStepsDelayAction = 0
        }, t.prototype.onStepUpdate = function() {
            !e.SceneFreezer.stoped && (this.countStepsDelayAction -= this.countStepsDelayAction > 0 ? 1 : 0, this.controlAction.pressed && (this.countStepsDelayAction = this.stepsDelayAction))
        }, t
    }(Engine.Entity),
    a.BasicRunnerControls = s
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i,
        r,
        o,
        a,
        s;
    a = o = (r = i = (t = n = e.Interaction || (e.Interaction = {})).Controls || (t.Controls = {})).Platformer || (r.Platformer = {}),
    s = function(n) {
        function t() {
            var t = n.call(this) || this;
            return t.countStepsDelayA = 0, t.stepsDelayA = 5, t.countStepsDelayB = 0, t.stepsDelayB = 5, t.controlA = new e.Control, t.controlA.enabled = !0, t.controlA.freezeable = !0, t.controlA.listener = t, t.controlA.useKeyboard = !0, t.controlA.newInteractionRequired = !0, t.controlA.useMouse = !0, t.controlA.mouseButtons = [0], t.controlA.keys = [Engine.Keyboard.C, Engine.Keyboard.UP, "up", "Up"], t.controlB = new e.Control, t.controlB.enabled = !0, t.controlB.freezeable = !0, t.controlB.listener = t, t.controlB.useKeyboard = !0, t.controlB.newInteractionRequired = !0, t.controlB.useMouse = !0, t.controlB.mouseButtons = [2], t.controlB.keys = [Engine.Keyboard.SPACE, Engine.Keyboard.X, "spacebar", "Spacebar", "SPACEBAR", "space", "Space", " "], e.TOUCH_PREFERRED && (t.controlA.useTouch = !0, t.controlA.bounds = new Engine.Sprite, t.controlA.bounds.ena = !0, t.controlA.bounds.pin = !0, t.controlB.useTouch = !0, t.controlB.bounds = new Engine.Sprite, t.controlB.bounds.ena = !0, t.controlB.bounds.pin = !0, t.tryFixTouchControls()), t.tryFixTouchControls(), t
        }
        return __extends(t, n), Object.defineProperty(t.prototype, "pressedDelayedA", {
            get: function() {
                return this.countStepsDelayA > 0
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "pressedA", {
            get: function() {
                return this.controlA.pressed
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "downA", {
            get: function() {
                return this.controlA.down
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "pressedDelayedB", {
            get: function() {
                return this.countStepsDelayB > 0
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "pressedB", {
            get: function() {
                return this.controlB.pressed
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "downB", {
            get: function() {
                return this.controlB.down
            },
            enumerable: !1,
            configurable: !0
        }), t.prototype.onReset = function() {
            this.countStepsDelayA = 0,
            this.countStepsDelayB = 0
        }, t.prototype.onViewUpdate = function() {
            this.tryFixTouchControls()
        }, t.prototype.tryFixTouchControls = function() {
            e.TOUCH_PREFERRED && (this.controlA.bounds.hor = 0, this.controlA.bounds.ver = -(.5 * Engine.Renderer.ySizeView), this.controlA.bounds.wid = .5 * Engine.Renderer.xSizeView, this.controlA.bounds.hei = Engine.Renderer.ySizeView, this.controlB.bounds.hor = -(.5 * Engine.Renderer.xSizeView), this.controlB.bounds.ver = -(.5 * Engine.Renderer.ySizeView), this.controlB.bounds.wid = .5 * Engine.Renderer.xSizeView, this.controlB.bounds.hei = Engine.Renderer.ySizeView)
        }, t.prototype.onStepUpdate = function() {
            !e.SceneFreezer.stoped && (this.countStepsDelayA -= this.countStepsDelayA > 0 ? 1 : 0, this.controlA.pressed && (this.countStepsDelayA = this.stepsDelayA), this.countStepsDelayB -= this.countStepsDelayB > 0 ? 1 : 0, this.controlB.pressed && (this.countStepsDelayB = this.stepsDelayB))
        }, t
    }(Engine.Entity),
    a.TwoActionsControl = s
}(gam || (gam = {})),
function(e) {
    var n = function(e) {
        function n() {
            return null !== e && e.apply(this, arguments) || this
        }
        return __extends(n, e), n
    }(e.SceneMap);
    e.BaseBackScene = n
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        var t = 7,
            i = 11;
        n.big = !1;
        var r = function(t) {
            function i() {
                var i = t.call(this) || this;
                return n.ins = i, new e.MusicButton, new e.SoundButton, new e.CreditsFrame, o(), a(), n.ins.loadMap(e.Resources.PATH_MAP_LEVEL_SELECTION), e.skyfil.mak(), Engine.Renderer.camera(.5 * e.SceneMap.instance.xSizeMap, .5 * e.SceneMap.instance.ySizeMap), e.triggerActions("credits"), i
            }
            return __extends(i, t), i.prototype.onDrawSceneMap = function() {
                e.skyfil.drafil(),
                e.skyfil.drabac(),
                t.prototype.onDrawSceneMap.call(this)
            }, i
        }(e.SceneMap);
        function o() {
            var n = new Utils.Text;
            n.font = e.FontManager.ena,
            n.scale = .25,
            n.enabled = !0,
            n.pinned = !0,
            n.str = "CREATED BY:",
            n.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            n.xAlignView = Utils.AnchorAlignment.MIDDLE,
            n.yAlignBounds = Utils.AnchorAlignment.START,
            n.yAlignView = Utils.AnchorAlignment.MIDDLE,
            n.xAligned = .125,
            n.yAligned = e.CreditsFrame.spr.ver + 1 + 5 - 2;
            var r = new Utils.Text;
            r.font = e.FontManager.ena,
            r.scale = .25,
            r.enabled = !0,
            r.pinned = !0,
            r.str = "NOA",
            r.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            r.xAlignView = Utils.AnchorAlignment.MIDDLE,
            r.yAlignBounds = Utils.AnchorAlignment.START,
            r.yAlignView = Utils.AnchorAlignment.MIDDLE,
            r.xAligned = .125,
            r.yAligned = n.y + t + 1;
            var o = new Utils.Text;
            o.font = e.FontManager.ena,
            o.scale = .25,
            o.enabled = !0,
            o.pinned = !0,
            o.str = "THUMBNAIL:",
            o.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            o.xAlignView = Utils.AnchorAlignment.MIDDLE,
            o.yAlignBounds = Utils.AnchorAlignment.START,
            o.yAlignView = Utils.AnchorAlignment.MIDDLE,
            o.xAligned = .125,
            o.yAligned = r.y + i;
            var a = new Utils.Text;
            a.font = e.FontManager.ena,
            a.scale = .25,
            a.enabled = !0,
            a.pinned = !0,
            a.str = "NIELDACAN",
            a.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            a.xAlignView = Utils.AnchorAlignment.MIDDLE,
            a.yAlignBounds = Utils.AnchorAlignment.START,
            a.yAlignView = Utils.AnchorAlignment.MIDDLE,
            a.xAligned = .125,
            a.yAligned = o.y + t + 1;
            var s = new Utils.Text;
            s.font = e.FontManager.ena,
            s.scale = .25,
            s.enabled = !0,
            s.pinned = !0,
            s.str = "MUSIC:",
            s.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            s.xAlignView = Utils.AnchorAlignment.MIDDLE,
            s.yAlignBounds = Utils.AnchorAlignment.START,
            s.yAlignView = Utils.AnchorAlignment.MIDDLE,
            s.xAligned = .125,
            s.yAligned = a.y + i;
            var l = new Utils.Text;
            l.font = e.FontManager.ena,
            l.scale = .25,
            l.enabled = !0,
            l.pinned = !0,
            l.str = "ZANE LITTLE",
            l.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            l.xAlignView = Utils.AnchorAlignment.MIDDLE,
            l.yAlignBounds = Utils.AnchorAlignment.START,
            l.yAlignView = Utils.AnchorAlignment.MIDDLE,
            l.xAligned = .125,
            l.yAligned = s.y + t + 1;
            var c = new Utils.Text;
            c.font = e.FontManager.ena,
            c.scale = .25,
            c.enabled = !0,
            c.pinned = !0,
            c.str = (e.enabra ? "" : "BY KEZARTS - ") + "VER: " + e.GAME_VERSION,
            c.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            c.xAlignView = Utils.AnchorAlignment.MIDDLE,
            c.yAlignBounds = Utils.AnchorAlignment.END,
            c.yAlignView = Utils.AnchorAlignment.END,
            c.xAligned = .125,
            c.yAligned = -2
        }
        function a() {}
        n.cla = r
    }(n = e.Credits || (e.Credits = {}))
}(gam || (gam = {})),
function(e) {
    e.TEXT_DESKTOP_CONTINUE_EXIT = "ESC OR CLICK HERE TO EXIT",
    e.addAction("configure", function() {
        n = e.FrameSelector.complex("lastscene", e.Resources.tex[2], 241, 728),
        t = e.FrameSelector.complex("lastscene2", e.Resources.tex[2], 589, 360)
    }),
    e.HAS_LINKS_KEZARTS = !0;
    var n,
        t,
        i = 4,
        r = function(r) {
            function o() {
                var a = r.call(this) || this;
                Engine.Renderer.clearColor(e.Resources.tex[2].getred(20, 20) / 255, e.Resources.tex[2].getgre(20, 20) / 255, e.Resources.tex[2].getblu(20, 20) / 255),
                o.instance = a,
                new e.MusicButton,
                new e.SoundButton,
                new e.ExitButton,
                new e.LastSceneAdUI;
                var s = e.HAS_LINKS && e.HAS_LINKS_KEZARTS,
                    l = new e.Button;
                l.bounds.ena = l.bounds.pin = !0,
                l.anchor.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
                l.anchor.xAlignView = Utils.AnchorAlignment.MIDDLE,
                l.anchor.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
                l.anchor.yAlignView = Utils.AnchorAlignment.MIDDLE;
                var c = -30 - (s ? 0 : 1.5) + 1 + i;
                if (e.Level.speedrun || !e.enabra) {
                    c -= s ? 1.5 : 0,
                    n[2].applyToSprite(l.bounds),
                    l.control.enabled = !1;
                    var u = new e.TextButton;
                    u.control.listener = a,
                    u.text.font = e.FontManager.ena,
                    u.text.scale = .25,
                    u.text.enabled = !0,
                    u.text.pinned = !0,
                    u.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
                    u.text.xAlignView = Utils.AnchorAlignment.MIDDLE,
                    u.text.yAlignBounds = Utils.AnchorAlignment.START,
                    u.text.yAlignView = Utils.AnchorAlignment.MIDDLE,
                    u.text.xAligned = 0,
                    u.text.yAligned = -6.5 + c + 8 - 2 + 1,
                    u.control.enabled = !1,
                    e.Level.glawasact ? (u.text.str = e.LevelSaveManager.hasSpeedrunRecord ? "NEW RECORD! " + e.SpeedrunTimer.getTextValue(e.recordSpeedrunGlasses) : "YOUR TIME! " + e.SpeedrunTimer.getTextValue(e.Level.countStepsSpeedrun), e.Level.speedrun || (u.text.str = e.enabra ? u.text.str : e.levflacoua() < 3 * e.maxlev ? "EXTRA MODES UNLOCKED!" : "YOU ARE THE BEST!")) : (u.text.str = e.LevelSaveManager.hasSpeedrunRecord ? "NEW RECORD! " + e.SpeedrunTimer.getTextValue(e.recordSpeedrun) : "YOUR TIME! " + e.SpeedrunTimer.getTextValue(e.Level.countStepsSpeedrun), e.Level.speedrun || (u.text.str = e.enabra ? u.text.str : e.levflacoua() < 3 * e.maxlev || 0 == e.recordSpeedrun || e.recordSpeedrun > e.defRecordSpeedrun ? "EXTRA MODES UNLOCKED!" : "YOU ARE THE BEST!")),
                    u.text.str = "YOU ARE THE BEST!"
                } else
                    s ? (n[3].applyToSprite(l.bounds), l.anchor.yAligned = -8, l.arrows.xOffset = -8, l.arrows.xOffset2 = -1, l.arrows.yOffset = 11, l.control.url = e.URL_KEZARTS, l.control.onSelectionStayDelegate = function() {
                        Engine.Renderer.useHandPointer = s
                    }) : (n[0].applyToSprite(l.bounds), l.control.enabled = !1);
                u.text.str = "YOU ARE THE BEST!",
                l.anchor.xAligned = 0,
                l.anchor.yAligned = c;
                var d = new e.Button;
                return d.bounds.ena = d.bounds.pin = !0, t[e.TOUCH_PREFERRED ? 1 : 0].applyToSprite(d.bounds), d.anchor.xAlignBounds = Utils.AnchorAlignment.MIDDLE, d.anchor.xAlignView = Utils.AnchorAlignment.MIDDLE, d.anchor.yAlignBounds = Utils.AnchorAlignment.MIDDLE, d.anchor.yAlignView = Utils.AnchorAlignment.MIDDLE, d.anchor.xAligned = 0, d.anchor.yAligned = c + 1 + 12 + 12 - 6 + 1 - .5 + 2 - 1 - .5 + 1 - 2 + 1 + (e.TOUCH_PREFERRED, 1) - (s ? 0 : 1.5) - (e.Level.speedrun && s ? 1.5 : 0) + 1.5, d.arrows.xOffset = e.TOUCH_PREFERRED ? -10 : -11, d.arrows.xOffset2 = 0, d.arrows.yOffset = e.TOUCH_PREFERRED ? 5 : 4, a.con = d.control, a.loadMap(e.Resources.PATH_MAP_LAST), e.triggerActions("endscreen"), e.triggerActions("happytime"), e.LevelShake.init(), e.LevelShake2.init(), new e.LastButtonFrames, new e.LevelAdLoader, a
            }
            return __extends(o, r), o.prototype.onReset = function() {
                r.prototype.onReset.call(this)
            }, o.prototype.onStepUpdate = function() {
                r.prototype.onStepUpdate.call(this),
                null == e.Scene.nextSceneClass && (e.ExitButton.instance.control.pressed || this.con.pressed) && (e.triggerActions("exitlastlevel"), this.nextSceneClass = e.Level.speedrun && !o.toMain ? e.SpeedrunMenu.cla : e.maimen.cla, !e.datpro[e.REWCOM] && e.meddat.glaunl() && (this.nextSceneClass = e.maimen.cla), !e.datpro[e.GAMCOM] && e.meddat.comall() && (this.nextSceneClass = e.maimen.cla), this.stepsWait = e.STEPS_CHANGE_SCENE)
            }, o.prototype.onStartWaiting = function() {
                r.prototype.onStartWaiting.call(this),
                e.Scene.nextSceneClass == e.maimen.cla || e.Scene.nextSceneClass == e.LevelSelection.cla || (e.Scene.nextSceneClass, e.SpeedrunMenu.cla)
            }, o.prototype.alimap = function() {
                e.camoff = -i
            }, o.prototype.onViewUpdate = function() {
                this.alimap(),
                r.prototype.onViewUpdate.call(this)
            }, o.prototype.onTimeUpdateSceneBeforeDrawFixed = function() {
                var n = .5 * this.xSizeMap,
                    t = .5 * this.ySizeMap;
                Engine.Renderer.camera(n + e.LevelShake.position + e.LevelShake2.position, t + e.camoff)
            }, o.prototype.onClearScene = function() {
                o.toMain = !1,
                o.instance = null
            }, o.instance = null, o.toMain = !1, o
        }(e.SceneMap);
    e.LastScene = r
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.preserved = !1,
        n.blomorlin = !1,
        n.bgmpla = !1;
        var t,
            i,
            r,
            o,
            a,
            s,
            l,
            c,
            u,
            d,
            p,
            f,
            h = function(n) {
                function i() {
                    var e = n.call(this) || this;
                    return t = e, g(), e
                }
                return __extends(i, n), i.prototype.onStepUpdate = function() {
                    n.prototype.onStepUpdate.call(this)
                }, i.prototype.onTimeUpdate = function() {}, i.prototype.onStartWaiting = function() {
                    n.prototype.onStartWaiting.call(this),
                    e.Scene.nextSceneClass,
                    e.Level,
                    e.LevelAds.tryTriggerSpeedrunAd() && (t.stepsWait = e.STEPS_CHANGE_SCENE_AD)
                }, i.prototype.onDrawSceneSky = function() {
                    n.prototype.onDrawSceneSky.call(this)
                }, i.prototype.onDrawSceneMap = function() {
                    e.skyfil.drafil(),
                    e.skyfil.drabac(),
                    n.prototype.onDrawSceneMap.call(this)
                }, i.prototype.onDrawBubblesDialog = function() {
                    c.dra(),
                    u.dra(),
                    d.dra(),
                    p.dra()
                }, i.prototype.onClearScene = function() {
                    e.DESKTOP_INPUT_DETECTED = !e.FORCE_TOUCH && (Engine.Mouse.detected || Engine.Keyboard.detected),
                    e.TOUCH_INPUT_DETECTED = e.FORCE_TOUCH || Engine.TouchInput.detected,
                    e.TOUCH_PREFERRED = e.FORCE_TOUCH || e.TOUCH_INPUT_DETECTED || !e.DESKTOP_INPUT_DETECTED
                }, i
            }(e.SceneMap);
        function g() {
            Engine.System.addListenersFrom(e.maimen),
            n.bgmpla || (e.Resources.bgms[0].extraGain.gain.value = 1, e.Resources.bgms[0].autoplay(), n.bgmpla = !0),
            new e.AudioFrame,
            new e.MusicButton,
            new e.SoundButton,
            e.glaunlgui.mak(),
            !e.datpro[e.MAICOM] && e.levflacoua() >= e.maxlev && (e.datpro[e.MAICOM] = !0),
            !e.datpro[e.TIMCOM] && e.levflacoua() >= 3 * e.maxlev && (e.datpro[e.TIMCOM] = !0),
            !e.datpro[e.SPECOM] && 0 != e.recordSpeedrun && e.recordSpeedrun <= e.defRecordSpeedrun && (e.datpro[e.SPECOM] = !0),
            !e.datpro[e.GAMCOM] && e.meddat.comall() && (e.datpro[e.GAMCOM] = !0),
            e.savbooarr("datpro", e.datpro),
            e.makrewbut(),
            $(),
            e.LevelShake.init(),
            e.LevelShake2.init(),
            x(),
            S(),
            e.Level.timatt = !1,
            e.Level.practice = !1,
            e.Level.speedrun = !1,
            e.Level.glawasact = !1;
            var i = .5 * t.xSizeMap,
                r = .5 * t.ySizeMap;
            Engine.Renderer.camera(i, r),
            e.titlab.mak(0, 0),
            e.triggerActions("mainmenu"),
            new e.TerrainFill(44),
            e.skyfil.mak()
        }
        function $() {
            (f = new Utils.Text).font = e.FontManager.fla,
            f.scale = .25,
            f.enabled = !0,
            f.pinned = !0,
            f.str = 100 == e.meddat.comval() ? "YOU ARE 100% A HERO!!" : "COMPLETION: " + e.meddat.comval() + "%",
            f.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            f.xAlignView = Utils.AnchorAlignment.MIDDLE,
            f.yAlignBounds = Utils.AnchorAlignment.START,
            f.yAlignView = Utils.AnchorAlignment.MIDDLE,
            f.xAligned = .125,
            f.yAligned = -25
        }
        n.cla = h;
        var v = !1,
            m = 0;
        function _() {
            Engine.Renderer.camera(.5 * e.SceneMap.instance.xSizeMap + e.LevelShake.position + e.LevelShake2.position, .5 * e.SceneMap.instance.ySizeMap),
            !n.blomorlin || (v && m < .25 && (m += Engine.System.deltaTime) >= .25 && e.HAS_LINKS && (l.control.url = e.URL_MORE_GAMES), v || Engine.Mouse.down(0) || Engine.TouchInput.down(0, 0, Engine.Renderer.xSizeWindow, Engine.Renderer.ySizeWindow, !1) || (v = !0))
        }
        function x() {
            (i = new e.TextButton).control.listener = n,
            i.text.font = e.FontManager.ena,
            i.text.scale = .25,
            i.text.enabled = !0,
            i.text.pinned = !0,
            i.text.str = "NORMAL",
            i.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            i.text.xAlignView = Utils.AnchorAlignment.MIDDLE,
            i.text.yAlignBounds = Utils.AnchorAlignment.START,
            i.text.yAlignView = Utils.AnchorAlignment.MIDDLE,
            i.control.url = "",
            i.control.onLinkTrigger = function(n) {
                null == t.nextSceneClass && (e.Level.practice = !1, r.control.enabled = !1, o.control.enabled = !1, a.control.enabled = !1, s.control.enabled = !1, e.SceneFade.fixMe(), e.HAS_LINKS && (l.control.enabled = !1), "0" == e.dataLevels[2] ? (e.Level.speedrunRestCount = 0, e.Level.speedrun = !1, e.Level.nextIndex = 1, t.stepsWait = e.STEPS_CHANGE_SCENE, t.nextSceneClass = e.Level, e.savedat(), e.triggerActions("playlevelbutton"), e.triggerActions("play")) : (t.stepsWait = 0, t.nextSceneClass = e.LevelSelection.cla, e.triggerActions("playbutton")))
            },
            (r = new e.TextButton).control.listener = n,
            r.text.font = e.FontManager.ena,
            r.text.scale = .25,
            r.text.enabled = !0,
            r.text.pinned = !0,
            r.text.str = "SPEEDRUN",
            r.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            r.text.xAlignView = Utils.AnchorAlignment.MIDDLE,
            r.text.yAlignBounds = Utils.AnchorAlignment.START,
            r.text.yAlignView = Utils.AnchorAlignment.MIDDLE,
            r.control.url = "",
            r.control.onLinkTrigger = function(n) {
                r.control.enabled && null == t.nextSceneClass && (i.control.enabled = !1, r.control.enabled = !1, a.control.enabled = !1, e.HAS_LINKS && (l.control.enabled = !1), t.stepsWait = 0, t.nextSceneClass = e.SpeedrunMenu.cla, e.SceneFade.fixMe(), e.triggerActions("playbutton"))
            },
            (o = new e.TextButton).control.listener = n,
            o.text.font = e.FontManager.ena,
            o.text.scale = .25,
            o.text.enabled = !0,
            o.text.pinned = !0,
            o.text.str = "TIME ATTACK",
            o.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            o.text.xAlignView = Utils.AnchorAlignment.MIDDLE,
            o.text.yAlignBounds = Utils.AnchorAlignment.START,
            o.text.yAlignView = Utils.AnchorAlignment.MIDDLE,
            o.control.url = "",
            o.control.onLinkTrigger = function(n) {
                o.control.enabled && (e.Level.practice = !0, e.Level.timatt = !0, r.control.enabled = !1, o.control.enabled = !1, a.control.enabled = !1, s.control.enabled = !1, e.SceneFade.fixMe(), e.HAS_LINKS && (l.control.enabled = !1), t.stepsWait = 0, t.nextSceneClass = e.LevelSelection.cla, e.triggerActions("playbutton"))
            },
            (a = new e.TextButton).control.listener = n,
            a.text.font = e.FontManager.ena,
            a.text.scale = .25,
            a.text.enabled = !0,
            a.text.pinned = !0,
            a.text.str = "MEDALS",
            a.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            a.text.xAlignView = Utils.AnchorAlignment.MIDDLE,
            a.text.yAlignBounds = Utils.AnchorAlignment.START,
            a.text.yAlignView = Utils.AnchorAlignment.MIDDLE,
            a.control.url = "",
            a.control.onLinkTrigger = function(n) {
                a.control.enabled && null == t.nextSceneClass && (i.control.enabled = !1, r.control.enabled = !1, o.control.enabled = !1, a.control.enabled = !1, e.HAS_LINKS && (l.control.enabled = !1), t.stepsWait = 0, t.nextSceneClass = e.medsce.cla, e.SceneFade.fixMe())
            },
            (s = new e.TextButton).control.listener = n,
            s.text.font = e.FontManager.ena,
            s.text.scale = .25,
            s.text.enabled = !0,
            s.text.pinned = !0,
            s.text.str = "CREDITS",
            s.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            s.text.xAlignView = Utils.AnchorAlignment.MIDDLE,
            s.text.yAlignBounds = Utils.AnchorAlignment.START,
            s.text.yAlignView = Utils.AnchorAlignment.MIDDLE,
            s.control.onPressedDelegate = function() {
                null == t.nextSceneClass && (i.control.enabled = !1, r.control.enabled = !1, o.control.enabled = !1, a.control.enabled = !1, e.HAS_LINKS && (l.control.enabled = !1), t.stepsWait = 0, t.nextSceneClass = e.Credits.cla, e.SceneFade.fixMe())
            },
            e.HAS_LINKS && ((l = new e.TextButton).control.listener = n, l.control.url = n.blomorlin ? null : e.URL_MORE_GAMES, l.control.onSelectionStayDelegate = function() {
                return Engine.Renderer.useHandPointer = !0
            }, l.text.font = e.FontManager.ena, l.text.scale = .25, l.text.enabled = !0, l.text.pinned = !0, l.text.str = e.TEXT_MORE_GAMES, l.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE, l.text.xAlignView = Utils.AnchorAlignment.MIDDLE, l.text.yAlignBounds = Utils.AnchorAlignment.START, l.text.yAlignView = Utils.AnchorAlignment.MIDDLE, l.arrows.enabled = !e.TOUCH_PREFERRED);
            var f = -6.5,
                h = 22,
                g = 34,
                $ = .5;
            e.HAS_LINKS || ((c = new e.diaspr).setrul(e.diaruldef), c.sethor(-g), c.setver(f), c.setwid(61), c.sethei(15), c.sethoroff(-(.5 * c.wid)), c.setveroff(-(.5 * c.hei)), (p = new e.diaspr).setrul(e.diaruldef), p.sethor(g), p.setver(f), p.setwid(61), p.sethei(15), p.sethoroff(-(.5 * p.wid)), p.setveroff(-(.5 * p.hei)), (d = new e.diaspr).setrul(e.diaruldef), d.sethor(-g), d.setver(f + h), d.setwid(61), d.sethei(15), d.sethoroff(-(.5 * d.wid)), d.setveroff(-(.5 * d.hei)), (u = new e.diaspr).setrul(e.diaruldef), u.sethor(g), u.setver(f + h), u.setwid(61), u.sethei(15), u.sethoroff(-(.5 * u.wid)), u.setveroff(-(.5 * u.hei))),
            i.text.xAligned = c.hor,
            i.text.yAligned = c.ver + .5 - 1 + $,
            i.text.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            i.control.bounds = c.arr[0],
            r.text.xAligned = u.hor,
            r.text.yAligned = u.ver + .5 - 1 + $,
            r.text.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            r.control.bounds = u.arr[0],
            a.text.xAligned = p.hor,
            a.text.yAligned = p.ver + .5 - 1 + $,
            a.text.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            a.control.bounds = p.arr[0],
            o.text.xAligned = d.hor,
            o.text.yAligned = d.ver + .5 - 1 + $,
            o.text.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            o.control.bounds = d.arr[0],
            e.HAS_LINKS || t.loadMap(e.Resources.PATH_MAP_MAIN_MENU),
            s.text.enabled = !1,
            s.arrows.enabled = !1,
            s.control.enabled = !1
        }
        function S() {
            for (var n = !0, t = 1; t <= e.maxlev && n; t++)
                "2" != e.dataLevels[t] && "3" != e.dataLevels[t] && "4" != e.dataLevels[t] && (n = !1);
            if (!n) {
                for (var a = 0, t = 1; t <= e.maxlev; t++)
                    a += e.levcom(t) ? 1 : 0;
                i.text.str = "PLAY",
                r.text.str = "?? ^ " + (a < 10 ? "0" : "") + a + "/" + e.maxlev + " ??",
                r.text.font = e.FontManager.inc,
                r.control.enabled = !1,
                u.setalp(.25),
                o.text.str = "?? ^ " + (a < 10 ? "0" : "") + a + "/" + e.maxlev + " ??",
                o.text.font = e.FontManager.inc,
                o.control.enabled = !1,
                d.setalp(.25),
                e.maibuthig[0].anc = c.arr[0],
                Engine.System.addListenersFrom(e.maibuthig[0]);
                return
            }
            var s = !0;
            e.levflacoua() < 3 * e.maxlev && (e.maibuthig[0].anc = d.arr[0], Engine.System.addListenersFrom(e.maibuthig[0]), s = !1);
            var l = !0;
            (0 == e.recordSpeedrun || e.recordSpeedrun > e.defRecordSpeedrun) && (e.maibuthig[1].anc = u.arr[1], Engine.System.addListenersFrom(e.maibuthig[1]), l = !1),
            !(!s || !l || e.meddat.comall()) && (e.maibuthig[0].anc = p.arr[0], Engine.System.addListenersFrom(e.maibuthig[0]), e.datpro[e.REWCOM] && (e.maibuthig[1].anc = u.arr[1], Engine.System.addListenersFrom(e.maibuthig[1])))
        }
        n.onTimeUpdate = _
    }(n = e.maimen || (e.maimen = {}))
}(gam || (gam = {})),
function(e) {
    e.lastFullSpeedrunTime = 0,
    e.lastFullSpeedrunGlasses = !1
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        var t,
            i,
            r,
            o,
            a = 53.5,
            s = -33,
            l = -17,
            c = 7,
            u = 10,
            d = new e.diaspr;
        d.wid = 47,
        d.hei = 14,
        d.horoff = -(.5 * d.wid),
        d.veroff = -(.5 * d.hei);
        var p = new e.diaspr;
        p.wid = 40,
        p.hei = 14,
        p.horoff = -(.5 * p.wid),
        p.veroff = -(.5 * p.hei);
        var f = new e.diaspr;
        f.wid = 40,
        f.hei = 14,
        f.horoff = -(.5 * f.wid),
        f.veroff = -(.5 * f.hei);
        var h = new e.diaspr;
        h.wid = 55,
        h.hei = 14,
        h.horoff = -(.5 * h.wid),
        h.veroff = -(.5 * h.hei);
        var g = new e.diaspr;
        g.wid = 108.5,
        g.hei = 59,
        g.horoff = -(.5 * g.wid),
        e.addAction("init", function() {
            d.hor += 0,
            d.ver += l,
            d.setrul(e.diaruldef),
            p.hor -= a,
            p.ver += s,
            p.setrul(e.diaruldef),
            f.hor += a,
            f.ver += s,
            f.setrul(e.diaruldef),
            h.hor += 0,
            h.ver += s,
            h.setrul(e.diaruldef),
            g.ver += -8,
            g.setrul(e.diaruldef)
        });
        var $ = function(t) {
            function i() {
                var i = t.call(this) || this;
                return n.ins = i, e.Level.speedrun = !1, e.Level.glawasact = !1, e.Level.speedrunRestCount = 0, e.dataSpeedrun = 1 == e.levelSpeedrun ? 0 : e.dataSpeedrun, e.LastScene.toMain = !1, new e.MusicButton, new e.SoundButton, new e.AudioFrame, e.makrewbut(), v(), m(), _(), x(), S(), n.ins.loadMap(e.Resources.PATH_MAP_LEVEL_SELECTION), e.skyfil.mak(), Engine.Renderer.camera(.5 * e.SceneMap.instance.xSizeMap, .5 * e.SceneMap.instance.ySizeMap), e.triggerActions("speedrummenu"), e.triggerActions("levelselection"), i
            }
            return __extends(i, t), i.prototype.onTimeUpdate = function() {}, i.prototype.onDrawSceneMap = function() {
                e.skyfil.drafil(),
                e.skyfil.drabac(),
                t.prototype.onDrawSceneMap.call(this)
            }, i.prototype.onDrawBubblesDialog = function() {
                g.dra(),
                p.dra(),
                h.dra(),
                f.dra(),
                d.dra()
            }, i
        }(e.SceneMap);
        function v() {
            var n = new Utils.Text;
            if (n.font = e.FontManager.ena, n.scale = .25, n.enabled = !0, n.pinned = !0, e.datpro[e.REWCOM]) {
                var t = "BEST TIMES:";
                n.str = t
            } else
                n.str = 0 == e.recordSpeedrun ? "TIME TO BEAT:" : e.recordSpeedrun <= e.defRecordSpeedrun ? "BEST TIME:" : "TIME TO BEAT:";
            n.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            n.xAlignView = Utils.AnchorAlignment.MIDDLE,
            n.yAlignBounds = Utils.AnchorAlignment.START,
            n.yAlignView = Utils.AnchorAlignment.MIDDLE,
            n.xAligned = .125,
            n.yAligned = g.ver + 5 + 1 - 2;
            var i = new Utils.Text;
            if (i.font = e.FontManager.ena, i.scale = .25, i.enabled = !0, i.pinned = !0, e.datpro[e.REWCOM]) {
                var t = 0 == e.recordSpeedrunGlasses ? "---:--" : e.SpeedrunTimer.getTextValue(e.recordSpeedrunGlasses);
                i.str = "[ " + e.SpeedrunTimer.getTextValue(e.recordSpeedrun) + " - " + t + " ]"
            } else
                i.str = e.SpeedrunTimer.getTextValue(0 == e.recordSpeedrun ? e.defRecordSpeedrun : e.recordSpeedrun <= e.defRecordSpeedrun ? e.recordSpeedrun : e.defRecordSpeedrun);
            i.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            i.xAlignView = Utils.AnchorAlignment.MIDDLE,
            i.yAlignBounds = Utils.AnchorAlignment.START,
            i.yAlignView = Utils.AnchorAlignment.MIDDLE,
            i.xAligned = .125,
            i.yAligned = n.y + c + 1;
            var r = new Utils.Text;
            r.font = e.FontManager.ena,
            r.scale = .25,
            r.enabled = !0,
            r.pinned = !0,
            r.str = "LAST TIME:",
            r.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            r.xAlignView = Utils.AnchorAlignment.MIDDLE,
            r.yAlignBounds = Utils.AnchorAlignment.START,
            r.yAlignView = Utils.AnchorAlignment.MIDDLE,
            r.xAligned = .125,
            r.yAligned = i.y + u;
            var o = new Utils.Text;
            o.font = e.FontManager.ena,
            o.scale = .25,
            o.enabled = !0,
            o.pinned = !0,
            o.str = 0 == e.lastFullSpeedrunTime ? "-" : e.SpeedrunTimer.getTextValue(e.lastFullSpeedrunTime) + (e.datpro[e.REWCOM] ? " " + (e.lastFullSpeedrunGlasses ? "]" : "[") : ""),
            o.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            o.xAlignView = Utils.AnchorAlignment.MIDDLE,
            o.yAlignBounds = Utils.AnchorAlignment.START,
            o.yAlignView = Utils.AnchorAlignment.MIDDLE,
            o.xAligned = .125,
            o.yAligned = r.y + c + 1;
            var a = new Utils.Text;
            a.font = e.FontManager.ena,
            a.scale = .25,
            a.enabled = !0,
            a.pinned = !0,
            a.str = "SAVED RUN:",
            a.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            a.xAlignView = Utils.AnchorAlignment.MIDDLE,
            a.yAlignBounds = Utils.AnchorAlignment.START,
            a.yAlignView = Utils.AnchorAlignment.MIDDLE,
            a.xAligned = .125,
            a.yAligned = o.y + u;
            var s = new Utils.Text;
            s.font = e.FontManager.ena,
            s.scale = .25,
            s.enabled = !0,
            s.pinned = !0,
            s.str = 0 == e.dataSpeedrun ? "-" : "LEVEL: " + e.levelSpeedrun + " - TIME: " + e.SpeedrunTimer.getTextValue(e.dataSpeedrun) + (e.datpro[e.REWCOM] ? " " + (e.datpro[e.REWRUN] ? "]" : "[") : ""),
            s.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            s.xAlignView = Utils.AnchorAlignment.MIDDLE,
            s.yAlignBounds = Utils.AnchorAlignment.START,
            s.yAlignView = Utils.AnchorAlignment.MIDDLE,
            s.xAligned = .125,
            s.yAligned = a.y + c + 1
        }
        function m() {
            (i = new e.diabut(d)).control.enabled = e.dataSpeedrun > 0,
            i.dia.setalp(e.dataSpeedrun > 0 ? 1 : .25),
            i.control.listener = n,
            i.text.font = e.dataSpeedrun > 0 ? e.FontManager.ena : e.FontManager.inc,
            i.arrows.font = (e.dataSpeedrun, e.FontManager.arr),
            i.text.scale = .25,
            i.text.enabled = !0,
            i.text.pinned = !0,
            i.text.str = "RESUME",
            i.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            i.text.xAlignView = Utils.AnchorAlignment.MIDDLE,
            i.text.yAlignBounds = Utils.AnchorAlignment.START,
            i.text.yAlignView = Utils.AnchorAlignment.MIDDLE,
            i.text.xAligned = i.dia.hor,
            i.text.yAligned = i.dia.ver,
            i.control.onPressedDelegate = function() {
                null == e.Scene.nextSceneClass && (A(!1), t.control.enabled = !1, r.control.enabled = !1, o.control.enabled = !1)
            },
            i.text.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            0 == e.dataSpeedrun && i.dia.setalp(.3)
        }
        function _() {
            (t = new e.diabut(p)).control.listener = n,
            t.text.font = e.FontManager.ena,
            t.text.scale = .25,
            t.text.enabled = !0,
            t.text.pinned = !0,
            t.text.str = "START",
            t.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            t.text.xAlignView = Utils.AnchorAlignment.MIDDLE,
            t.text.yAlignBounds = Utils.AnchorAlignment.START,
            t.text.yAlignView = Utils.AnchorAlignment.MIDDLE,
            t.text.xAligned = t.dia.hor,
            t.text.yAligned = t.dia.ver,
            t.control.onPressedDelegate = function() {
                null == e.Scene.nextSceneClass && (A(!0), i.control.enabled = !1, r.control.enabled = !1, o.control.enabled = !1)
            },
            t.text.yAlignBounds = Utils.AnchorAlignment.MIDDLE
        }
        function x() {
            (o = new e.diabut(h)).control.enabled = !0,
            o.control.listener = n,
            o.text.font = e.FontManager.ena,
            o.text.scale = .25,
            o.text.enabled = !0,
            o.text.pinned = !0,
            o.text.str = "PRACTICE",
            o.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            o.text.xAlignView = Utils.AnchorAlignment.MIDDLE,
            o.text.yAlignBounds = Utils.AnchorAlignment.START,
            o.text.yAlignView = Utils.AnchorAlignment.MIDDLE,
            o.text.xAligned = o.dia.hor + .125,
            o.text.yAligned = o.dia.ver + .125,
            o.control.onPressedDelegate = function() {
                null == e.Scene.nextSceneClass && (n.ins.stepsWait = 0, e.Level.practice = !0, n.ins.nextSceneClass = e.LevelSelection.cla, t.control.enabled = !1, i.control.enabled = !1, r.control.enabled = !1)
            },
            o.text.yAlignBounds = Utils.AnchorAlignment.MIDDLE
        }
        function S() {
            (r = new e.diabut(f)).control.listener = n,
            r.text.font = e.FontManager.ena,
            r.text.scale = .25,
            r.text.enabled = !0,
            r.text.pinned = !0,
            r.text.str = "BACK",
            r.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            r.text.xAlignView = Utils.AnchorAlignment.MIDDLE,
            r.text.yAlignBounds = Utils.AnchorAlignment.START,
            r.text.yAlignView = Utils.AnchorAlignment.MIDDLE,
            r.text.xAligned = r.dia.hor,
            r.text.yAligned = r.dia.ver,
            r.control.useKeyboard = !0,
            r.control.keys = [Engine.Keyboard.ESC, "esc", "Esc", "ESC"],
            r.control.onPressedDelegate = function() {
                null == e.Scene.nextSceneClass && (n.ins.stepsWait = 0, n.ins.nextSceneClass = e.maimen.cla, t.control.enabled = !1, i.control.enabled = !1, o.control.enabled = !1)
            },
            r.text.yAlignBounds = Utils.AnchorAlignment.MIDDLE
        }
        function A(t) {
            e.Level.speedrun = !0,
            e.Level.countStepsSpeedrun = t ? 0 : e.dataSpeedrun,
            e.Level.glawasact = !t && e.datpro[e.REWRUN],
            e.LevelSaveManager.hasSpeedrunRecord = !1,
            e.Level.nextIndex = t ? 1 : e.levelSpeedrun,
            n.ins.stepsWait = e.STEPS_CHANGE_SCENE,
            n.ins.nextSceneClass = e.Level,
            e.SceneFade.fixMe(),
            e.triggerActions("playlevelbutton"),
            e.triggerActions("play")
        }
        n.cla = $
    }(n = e.SpeedrunMenu || (e.SpeedrunMenu = {}))
}(gam || (gam = {})),
function(e) {
    var n = 4,
        t = 14,
        i = 4,
        r = 7,
        o = 10,
        a = new e.diaspr;
    a.wid = 98,
    a.hei = 59,
    a.horoff = -(.5 * a.wid);
    var s = new e.diaspr;
    s.wid = 61,
    s.hei = 15,
    s.horoff = -(.5 * s.wid),
    s.veroff = -(.5 * s.hei),
    e.addAction("init", function() {
        a.ver += -35,
        a.setrul(e.diaruldef),
        s.hor += 0,
        s.ver += -20.5 + (t + i) * n + 2 - 7 - 4 - 0 - 3,
        s.setrul(e.diaruldef)
    });
    var l = function(n) {
        function t() {
            var i = n.call(this) || this;
            t.instance = i,
            e.Level.speedrunRestCount = 0,
            i.stepsWait = e.STEPS_CHANGE_SCENE,
            e.SceneFade.speed = e.SceneFade.DEFAULT,
            new e.MusicButton,
            new e.SoundButton,
            new e.ExitButton,
            e.ExitButton.instance.control.onPressedDelegate = function() {
                t.instance.nextSceneClass = e.SpeedrunMenu.cla,
                t.instance.stepsWait = e.STEPS_CHANGE_SCENE,
                t.instance.continueButton.control.enabled = !1,
                !e.datpro[e.REWCOM] && e.meddat.glaunl() && (t.instance.nextSceneClass = e.maimen.cla),
                !e.datpro[e.GAMCOM] && e.meddat.comall() && (t.instance.nextSceneClass = e.maimen.cla)
            };
            var l = new Utils.Text;
            l.font = e.FontManager.ena,
            l.scale = .25,
            l.enabled = !0,
            l.pinned = !0,
            l.str = "REST POINT",
            l.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            l.xAlignView = Utils.AnchorAlignment.MIDDLE,
            l.yAlignBounds = Utils.AnchorAlignment.START,
            l.yAlignView = Utils.AnchorAlignment.MIDDLE,
            l.xAligned = .125,
            l.yAligned = a.ver + 5 - 2 + 1;
            var c = new Utils.Text;
            c.font = e.FontManager.ena,
            c.scale = .25,
            c.enabled = !0,
            c.pinned = !0,
            c.str = Math.floor((e.Level.nextIndex - 1) * 100 / e.maxlev) + "% DONE!",
            c.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            c.xAlignView = Utils.AnchorAlignment.MIDDLE,
            c.yAlignBounds = Utils.AnchorAlignment.START,
            c.yAlignView = Utils.AnchorAlignment.MIDDLE,
            c.xAligned = .125,
            c.yAligned = l.y + r + 1;
            var u = new Utils.Text;
            u.font = e.FontManager.ena,
            u.scale = .25,
            u.enabled = !0,
            u.pinned = !0,
            u.str = "CURRENT TIME:",
            u.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            u.xAlignView = Utils.AnchorAlignment.MIDDLE,
            u.yAlignBounds = Utils.AnchorAlignment.START,
            u.yAlignView = Utils.AnchorAlignment.MIDDLE,
            u.xAligned = .125,
            u.yAligned = c.y + o;
            var d = new Utils.Text;
            d.font = e.FontManager.ena,
            d.scale = .25,
            d.enabled = !0,
            d.pinned = !0,
            d.str = 0 == e.dataSpeedrun ? "0.000" : e.SpeedrunTimer.getTextValue(e.dataSpeedrun),
            d.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            d.xAlignView = Utils.AnchorAlignment.MIDDLE,
            d.yAlignBounds = Utils.AnchorAlignment.START,
            d.yAlignView = Utils.AnchorAlignment.MIDDLE,
            d.xAligned = .125,
            d.yAligned = u.y + r + 1;
            var p = new Utils.Text;
            p.font = e.FontManager.ena,
            p.scale = .25,
            p.enabled = !0,
            p.pinned = !0,
            p.str = "NEXT LEVEL:",
            p.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            p.xAlignView = Utils.AnchorAlignment.MIDDLE,
            p.yAlignBounds = Utils.AnchorAlignment.START,
            p.yAlignView = Utils.AnchorAlignment.MIDDLE,
            p.xAligned = .125,
            p.yAligned = d.y + o;
            var f = new Utils.Text;
            return f.font = e.FontManager.ena, f.scale = .25, f.enabled = !0, f.pinned = !0, f.str = e.levelSpeedrun + "", f.xAlignBounds = Utils.AnchorAlignment.MIDDLE, f.xAlignView = Utils.AnchorAlignment.MIDDLE, f.yAlignBounds = Utils.AnchorAlignment.START, f.yAlignView = Utils.AnchorAlignment.MIDDLE, f.xAligned = .125, f.yAligned = p.y + r + 1, i.continueButton = new e.diabut(s), i.continueButton.control.enabled = !0, i.continueButton.control.listener = i, i.continueButton.text.font = e.FontManager.ena, i.continueButton.text.scale = .25, i.continueButton.text.enabled = !0, i.continueButton.text.pinned = !0, i.continueButton.text.str = "CONTINUE", i.continueButton.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE, i.continueButton.text.xAlignView = Utils.AnchorAlignment.MIDDLE, i.continueButton.text.yAlignBounds = Utils.AnchorAlignment.START, i.continueButton.text.yAlignView = Utils.AnchorAlignment.MIDDLE, i.continueButton.text.xAligned = i.continueButton.dia.hor, i.continueButton.text.yAligned = i.continueButton.dia.ver, i.continueButton.control.onPressedDelegate = i.continuePressed, i.continueButton.control.onReleasedDelegate = i.continueReleased, i.continueButton.text.yAlignBounds = Utils.AnchorAlignment.MIDDLE, e.dataSpeedrun, i.loadMap(e.Resources.PATH_MAP_LEVEL_SELECTION), e.skyfil.mak(), new e.AudioFrame, e.triggerActions("speedrunrestmenu"), i
        }
        return __extends(t, n), t.prototype.onStartWaiting = function() {
            n.prototype.onStartWaiting.call(this),
            e.Scene.nextSceneClass,
            e.Level
        }, t.prototype.startSpeedrun = function(n) {
            e.Level.speedrun = !0,
            e.Level.countStepsSpeedrun = n ? 0 : e.dataSpeedrun,
            e.LevelSaveManager.hasSpeedrunRecord = !1,
            e.Level.nextIndex = n ? 1 : e.levelSpeedrun,
            this.stepsWait = e.STEPS_CHANGE_SCENE,
            this.nextSceneClass = e.Level,
            e.SceneFade.fixMe(),
            e.triggerActions("playlevelbutton"),
            e.triggerActions("play")
        }, t.prototype.onDrawSceneSky = function() {
            n.prototype.onDrawSceneSky.call(this)
        }, t.prototype.onDrawSceneMap = function() {
            e.skyfil.drafil(),
            e.skyfil.drabac(),
            n.prototype.onDrawSceneMap.call(this)
        }, t.prototype.onDrawBubblesDialog = function() {
            a.dra(),
            s.dra()
        }, t.prototype.continuePressed = function() {
            null == e.Scene.nextSceneClass && this.startSpeedrun(!1)
        }, t.prototype.continueReleased = function() {}, t.prototype.onTimeUpdate = function() {
            Engine.Renderer.camera(.5 * e.SceneMap.instance.xSizeMap, .5 * e.SceneMap.instance.ySizeMap)
        }, t
    }(e.SceneMap);
    e.SpeedrunRestMenu = l
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.preserved = !1;
        var t = new Engine.Sprite;
        t.ena = !0,
        t.wid = 8,
        t.hei = 8;
        var i = 0,
            r = 0,
            o = 0,
            a = 0,
            s = 0,
            l = 0,
            c = 1,
            u = 1;
        function d() {
            Engine.System.addListenersFrom(n),
            o = e.SceneMap.instance.xSizeTile,
            i = Math.ceil(Engine.Renderer.xSizeViewIdeal / o) + 4,
            i *= o,
            s = (i = i <= e.Resources.texbac.xSize - 2 ? i : e.Resources.texbac.xSize - o) / o,
            a = e.SceneMap.instance.ySizeTile,
            r = Math.ceil(Engine.Renderer.ySizeViewIdeal / a) + 4,
            r *= a,
            l = (r = r <= e.Resources.texbac.ySize - 2 ? r : e.Resources.texbac.ySize - a) / a,
            p(),
            t.setFull(!0, !0, e.Resources.texbac, i, r, 0, 0, 1, 1, i, r)
        }
        function p() {
            for (var n = 0; n < l; n++)
                for (var t = 0; t < s; t++)
                    for (var c = 1, u = 1 + e.SceneMap.instance.ySizeMap - a, d = 0; d < o; d++)
                        for (var p = 0; p < a; p++) {
                            var f = e.Resources.texmap.getalp(c + d, u + p);
                            if (0 != f) {
                                var h = e.Resources.texmap.getred(c + d, u + p),
                                    g = e.Resources.texmap.getgre(c + d, u + p),
                                    $ = e.Resources.texmap.getblu(c + d, u + p),
                                    v = t * o + d + 1,
                                    m = n * a + p + 1;
                                e.Resources.texbac.setRGBA(v, m, h, g, $, f)
                            }
                        }
            for (var d = 0; d < i + 1; d++) {
                var h = e.Resources.texbac.getred(d, 1),
                    g = e.Resources.texbac.getgre(d, 1),
                    $ = e.Resources.texbac.getblu(d, 1),
                    f = e.Resources.texbac.getalp(d, 1);
                e.Resources.texbac.setRGBA(d, 0, h, g, $, f),
                h = e.Resources.texbac.getred(d, r),
                g = e.Resources.texbac.getgre(d, r),
                $ = e.Resources.texbac.getblu(d, r),
                f = e.Resources.texbac.getalp(d, r),
                e.Resources.texbac.setRGBA(d, r + 1, h, g, $, f)
            }
            for (var p = 0; p < r + 1; p++) {
                var h = e.Resources.texbac.getred(1, p),
                    g = e.Resources.texbac.getgre(1, p),
                    $ = e.Resources.texbac.getblu(1, p),
                    f = e.Resources.texbac.getalp(1, p);
                e.Resources.texbac.setRGBA(0, p, h, g, $, f),
                h = e.Resources.texbac.getred(i, p),
                g = e.Resources.texbac.getgre(i, p),
                $ = e.Resources.texbac.getblu(i, p),
                f = e.Resources.texbac.getalp(i, p),
                e.Resources.texbac.setRGBA(i + 1, p, h, g, $, f)
            }
            e.Resources.texbac.renderAgain()
        }
        function f() {
            var n = -(4 * e.SceneMap.instance.xSizeTile);
            n -= Math.ceil(.5 * Engine.Renderer.xSizeView / e.SceneMap.instance.xSizeTile) * e.SceneMap.instance.xSizeTile,
            n += Math.ceil(.5 * e.SceneMap.instance.xSizeMap / e.SceneMap.instance.xSizeTile) * e.SceneMap.instance.xSizeTile,
            t.hor = n;
            var i = -(4 * e.SceneMap.instance.ySizeTile);
            i -= Math.ceil(.5 * Engine.Renderer.ySizeView / e.SceneMap.instance.ySizeTile) * e.SceneMap.instance.ySizeTile,
            i += Math.ceil(.5 * e.SceneMap.instance.ySizeMap / e.SceneMap.instance.ySizeTile) * e.SceneMap.instance.ySizeTile,
            t.ver = i
        }
        function h() {
            var e = t.hor,
                n = t.ver;
            for (t.hor = e - Engine.Renderer.xCamera; t.hor < .5 * Engine.Renderer.xSizeView + 2; t.hor += t.wid - o * c)
                for (t.ver = n - Engine.Renderer.yCamera; t.ver < .5 * Engine.Renderer.ySizeView + 2; t.ver += t.hei - a * u)
                    t.render();
            t.render(),
            t.hor = e,
            t.ver = n
        }
        n.mak = d,
        n.onViewUpdate = f,
        n.dra = h
    }(n = e.scebac || (e.scebac = {}))
}(gam || (gam = {})),
function(e) {
    var n = 6e4,
        t = 1800,
        i = 6600,
        r = function(r) {
            function o() {
                return r.call(this) || this
            }
            return __extends(o, r), o.init = function() {
                new o
            }, o.prototype.onStepUpdate = function() {
                !e.Level.speedrun && o.countStepsAdTime > 0 && (o.countStepsAdTime -= 1)
            }, o.tryTriggerTimeAd = function() {
                return !e.Level.speedrun && o.countStepsAdTime <= 0 && (null != o.listenerAdTime && o.listenerAdTime(), o.clearSpeedrunCounter(), o.countStepsAdTime = i, null != o.listenerAdTime)
            }, o.tryTriggerSpeedrunAd = function() {
                return !!(e.Scene.nextSceneClass == e.Level && e.Level.speedrun && (0 == o.dateSpeedrun || Date.now() - o.dateSpeedrun >= n)) && (null != o.listenerAdSpeedrun && o.listenerAdSpeedrun(), o.clearTimeCounter(), o.dateSpeedrun = Date.now(), null != o.listenerAdSpeedrun)
            }, o.clearTimeCounter = function() {
                o.countStepsAdTime = i
            }, o.clearSpeedrunCounter = function() {
                o.dateSpeedrun = Date.now()
            }, o.listenerAdTime = null, o.listenerAdSpeedrun = null, o.countStepsAdTime = t, o.dateSpeedrun = 0, o
        }(Engine.Entity);
    e.LevelAds = r
}(gam || (gam = {})),
function(e) {
    var n = .7;
    e.pauguiver = -20,
    e.pauheaver = -10,
    e.paulabver = .5,
    e.paumenver = 41,
    e.paubutver = 6.5,
    e.pauinvver = 18,
    e.pauitever = 0,
    e.pausuiver = .5,
    e.paureqver = 7,
    e.paunavver = 7.5;
    var t = function(t) {
        function i() {
            var r = t.call(this) || this;
            return i.instance = r, r.fill = new Engine.Sprite, r.fill.ena = !0, r.fill.pin = !0, r.fill.setRGBA(e.SceneFade.instance.red, e.SceneFade.instance.green, e.SceneFade.instance.blue, n), r.onViewUpdate(), r.text = new Utils.Text, r.text.font = e.FontManager.fla, r.text.scale = .25, r.text.enabled = !1, r.text.pinned = !0, i.fixStr(), r.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE, r.text.xAlignView = Utils.AnchorAlignment.MIDDLE, r.text.yAlignBounds = Utils.AnchorAlignment.MIDDLE, r.text.yAlignView = Utils.AnchorAlignment.MIDDLE, r.text.xAligned = 0, r.text.yAligned = e.pauguiver + e.pauheaver + e.paulabver, r.text.front = !0, r
        }
        return __extends(i, t), i.fixStr = function() {
            this.instance.text.str = "",
            this.instance.text.str = 0 == e.meddat.medcou(1) || 0 == e.meddat.medcou(2) ? i.STR + " - " : "",
            this.instance.text.str += "^ " + (10 > e.levflacoua() ? 0 : "") + e.levflacoua() + "/" + e.maxlev * (e.levflacoua() >= e.maxlev ? 3 : 1),
            this.instance.text.str += e.meddat.medcou(0) > 0 ? " " + e.meddat.medstr(0, !1) : "",
            this.instance.text.str += e.meddat.medcou(1) > 0 ? " " + e.meddat.medstr(1, !1) : "",
            this.instance.text.str += e.meddat.medcou(2) > 0 ? " " + e.meddat.medstr(2, !1) : "",
            this.instance.text.str += e.meddat.medcou(3) > 0 ? " " + e.meddat.medstr(3, !1) : ""
        }, i.init = function() {
            new i
        }, i.prototype.onViewUpdate = function() {
            this.fill.hor = -(.5 * Engine.Renderer.xSizeView),
            this.fill.ver = -(.5 * Engine.Renderer.ySizeView),
            this.fill.wid = Engine.Renderer.xSizeView,
            this.fill.hei = Engine.Renderer.ySizeView
        }, i.prototype.onDrawPause = function() {
            e.SceneFreezer.paused || e.Level.practice && e.Level.practiceFinished ? (this.text.enabled || (this.text.enabled = !0), this.fill.render()) : this.text.enabled && (this.text.enabled = !1)
        }, i.STR = "PAUSED", i
    }(Engine.Entity);
    e.LevelPauseUI = t
}(gam || (gam = {})),
function(e) {
    var n = function(n) {
        function t() {
            var e = null !== n && n.apply(this, arguments) || this;
            return e.winSaved = !1, e.exiting = !1, e
        }
        return __extends(t, n), t.init = function() {
            new t
        }, t.prototype.onReset = function() {
            this.winSaved = !1
        }, t.skipRewardSave = function() {
            t.checkTimeAttackComplete(),
            e.levcom(e.Level.index) || (e.dataLevels[e.Level.index] = "2"),
            "0" == e.dataLevels[e.Level.nextIndex] && (e.dataLevels[e.Level.nextIndex] = "1"),
            e.Level.speedrun || e.Level.index != e.levpagsiz * (e.LevelSelection.getPage() + 1) || e.LevelSelection.nexpag()
        }, t.checkTimeAttackComplete = function() {
            e.Level.practice && e.Level.timatt && (e.dataLevels[e.Level.index] = e.LevelTimer.flaval())
        }, t.prototype.onStepUpdate = function() {
            if (!this.winSaved && e.goa.win && !(e.pla.tas.act && !e.pla.tas.ski)) {
                t.checkTimeAttackComplete(),
                e.levcom(e.Level.index) || (e.dataLevels[e.Level.index] = "2"),
                "0" == e.dataLevels[e.Level.nextIndex] && (e.dataLevels[e.Level.nextIndex] = "1"),
                e.meddia.cheunl();
                var n = e.Level.glawasact && (0 == e.recordSpeedrunGlasses || e.Level.countStepsSpeedrun < e.recordSpeedrunGlasses);
                n = n || e.Level.countStepsSpeedrun <= e.defRecordSpeedrun && (0 == e.recordSpeedrun || e.Level.countStepsSpeedrun < e.recordSpeedrun),
                e.Level.speedrun && e.Level.nextIndex > e.maxlev && n ? (t.hasSpeedrunRecord = !0, e.LastScene.toMain = e.LastScene.toMain || 0 == e.recordSpeedrun, e.recordSpeedrun = e.Level.glawasact ? e.recordSpeedrun : e.Level.countStepsSpeedrun, e.recordSpeedrunGlasses = e.Level.glawasact ? e.Level.countStepsSpeedrun : e.recordSpeedrunGlasses, e.levelSpeedrun = 1, e.dataSpeedrun = 0, e.lastFullSpeedrunTime = e.Level.countStepsSpeedrun, e.lastFullSpeedrunGlasses = e.Level.glawasact) : e.Level.speedrun && e.Level.nextIndex > e.maxlev ? (t.hasSpeedrunRecord = !1, e.levelSpeedrun = 1, e.dataSpeedrun = 0, e.lastFullSpeedrunTime = e.Level.countStepsSpeedrun, e.lastFullSpeedrunGlasses = e.Level.glawasact) : e.Level.speedrun && (e.levelSpeedrun = e.Level.nextIndex, e.dataSpeedrun = e.Level.countStepsSpeedrun),
                e.Level.speedrun || e.Level.index != e.levpagsiz * (e.LevelSelection.getPage() + 1) || e.LevelSelection.nexpag(),
                e.savedat(),
                this.winSaved = !0
            }
            e.Level.speedrun && !this.winSaved && !this.exiting && e.ExitButtonLevel.instance.control.pressed && (e.levelSpeedrun = e.Level.index, e.dataSpeedrun = e.Level.countStepsSpeedrun, e.savedat(), this.exiting = !0),
            !this.winSaved && (e.pla.los || "reset" == e.Level.nextSceneClass || e.ExitButtonLevel.instance.control.pressed) && (e.savedat(), this.winSaved = !0)
        }, t
    }(Engine.Entity);
    e.LevelSaveManager = n
}(gam || (gam = {})),
function(e) {
    var n = function(e) {
        function n() {
            var n = null !== e && e.apply(this, arguments) || this;
            return n._triggered = !1, n
        }
        return __extends(n, e), Object.defineProperty(n.prototype, "triggered", {
            get: function() {
                return this._triggered
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "inactive", {
            get: function() {
                return 0 == this.position && 0 == this.direction
            },
            enumerable: !1,
            configurable: !0
        }), n.prototype.start = function(e) {
            this.position = 0,
            this.countDistance = this.distance,
            this.direction = e,
            this._triggered = !0
        }, n.prototype.stop = function() {
            this.position = 0,
            this.direction = 0,
            this._triggered = !1
        }, n.prototype.onReset = function() {
            this.position = 0,
            this.direction = 0,
            this._triggered = !1
        }, n.prototype.onStepUpdate = function() {
            if (0 != this.direction && !gam.SceneFreezer.stoped) {
                this.position += this.velocity * this.direction;
                var e = !1;
                (this.direction > 0 && this.position > this.countDistance || this.direction < 0 && this.position < -this.countDistance) && (e = !0),
                e && (this.position = this.countDistance * this.direction, this.direction *= -1, this.countDistance *= this.reduction, this.countDistance <= this.minDistance && (this.position = 0, this.direction = 0))
            }
        }, n
    }(Engine.Entity);
    e.Shake = n
}(Utils || (Utils = {})),
function(e) {
    var n = 2,
        t = 2,
        i = .01,
        r = .8,
        o = 1,
        a = function(a) {
            function s() {
                var e = a.call(this) || this;
                return e.velocity = n, e.distance = t, e.minDistance = i, e.reduction = r, e
            }
            return __extends(s, a), Object.defineProperty(s, "triggered", {
                get: function() {
                    return s.instance.triggered
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(s, "position", {
                get: function() {
                    return s.instance.position
                },
                enumerable: !1,
                configurable: !0
            }), s.init = function() {
                s.instance = new s
            }, s.prototype.onStepUpdate = function() {
                a.prototype.onStepUpdate.call(this),
                !this.triggered && e.pla.los && this.start(o)
            }, s.prototype.onClearScene = function() {
                s.instance = null
            }, s.instance = null, s
        }(Utils.Shake);
    e.LevelShake = a
}(gam || (gam = {})),
function(e) {
    var n = 2,
        t = 2,
        i = .01,
        r = .8,
        o = function(o) {
            function a() {
                var e = o.call(this) || this;
                return e.velocity = n, e.distance = t, e.minDistance = i, e.reduction = r, e
            }
            return __extends(a, o), Object.defineProperty(a, "triggered", {
                get: function() {
                    return a.instance.triggered
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(a, "position", {
                get: function() {
                    return a.instance.position
                },
                enumerable: !1,
                configurable: !0
            }), a.sca = function(e) {
                a.instance.countDistance *= e
            }, a.init = function() {
                a.instance = new a
            }, a.prototype.onStepUpdate = function() {
                o.prototype.onStepUpdate.call(this),
                this.triggered || e.pla.los
            }, a.prototype.onClearScene = function() {
                a.instance = null
            }, a.instance = null, a
        }(Utils.Shake);
    e.LevelShake2 = o
}(gam || (gam = {})),
function(e) {
    var n = 2,
        t = 2,
        i = .01,
        r = .8,
        o = function(o) {
            function a() {
                var e = o.call(this) || this;
                return e.velocity = n, e.distance = t, e.minDistance = i, e.reduction = r, e
            }
            return __extends(a, o), Object.defineProperty(a, "triggered", {
                get: function() {
                    return a.instance.triggered
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(a, "position", {
                get: function() {
                    return a.instance.position
                },
                enumerable: !1,
                configurable: !0
            }), a.sca = function(e) {
                a.instance.countDistance *= e
            }, a.init = function() {
                a.instance = new a
            }, a.prototype.onStepUpdate = function() {
                o.prototype.onStepUpdate.call(this),
                this.triggered || e.pla.los
            }, a.prototype.onClearScene = function() {
                a.instance = null
            }, a.instance = null, a
        }(Utils.Shake);
    e.LevelShake3 = o
}(gam || (gam = {})),
function(e) {
    (n = t = e.AnchorAlignment || (e.AnchorAlignment = {}))[n.START = 0] = "START",
    n[n.MIDDLE = 1] = "MIDDLE",
    n[n.END = 2] = "END";
    var n,
        t,
        i = function(e) {
            function n() {
                var n = null !== e && e.apply(this, arguments) || this;
                return n._bounds = null, n._xAlignView = t.MIDDLE, n._yAlignView = t.MIDDLE, n._xAlignBounds = t.MIDDLE, n._yAlignBounds = t.MIDDLE, n._xAligned = 0, n._yAligned = 0, n
            }
            return __extends(n, e), Object.defineProperty(n.prototype, "bounds", {
                get: function() {
                    return this._bounds
                },
                set: function(e) {
                    this._bounds = e,
                    this.fix()
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(n.prototype, "xAlignView", {
                get: function() {
                    return this._xAlignView
                },
                set: function(e) {
                    this._xAlignView = e,
                    this.fix()
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(n.prototype, "yAlignView", {
                get: function() {
                    return this._yAlignView
                },
                set: function(e) {
                    this._yAlignView = e,
                    this.fix()
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(n.prototype, "xAlignBounds", {
                get: function() {
                    return this._xAlignBounds
                },
                set: function(e) {
                    this._xAlignBounds = e,
                    this.fix()
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(n.prototype, "yAlignBounds", {
                get: function() {
                    return this._yAlignBounds
                },
                set: function(e) {
                    this._yAlignBounds = e,
                    this.fix()
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(n.prototype, "xAligned", {
                get: function() {
                    return this._xAligned
                },
                set: function(e) {
                    this._xAligned = e,
                    this.fix()
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(n.prototype, "yAligned", {
                get: function() {
                    return this._yAligned
                },
                set: function(e) {
                    this._yAligned = e,
                    this.fix()
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(n.prototype, "x", {
                get: function() {
                    return this._bounds.hor
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(n.prototype, "y", {
                get: function() {
                    return this._bounds.ver
                },
                enumerable: !1,
                configurable: !0
            }), n.prototype.fix = function() {
                this.xFix(),
                this.yFix()
            }, n.prototype.xFix = function() {
                var e = null == this.bounds ? 0 : this.bounds.wid,
                    n = null == this.bounds ? 1 : this.bounds.xScale,
                    i = 0;
                switch (this._xAlignView) {
                case t.START:
                    switch (i = -(.5 * Engine.Renderer.xSizeView) + this._xAligned, this._xAlignBounds) {
                    case t.START:
                        break;
                    case t.MIDDLE:
                        i -= e * n * .5;
                        break;
                    case t.END:
                        i -= e * n
                    }
                    break;
                case t.MIDDLE:
                    switch (i = this._xAligned, this._xAlignBounds) {
                    case t.START:
                        break;
                    case t.MIDDLE:
                        i -= e * n * .5;
                        break;
                    case t.END:
                        i -= e * n
                    }
                    break;
                case t.END:
                    switch (i = .5 * Engine.Renderer.xSizeView + this._xAligned - e * n, this._xAlignBounds) {
                    case t.START:
                        i += e * n;
                        break;
                    case t.MIDDLE:
                        i += e * n * .5;
                    case t.END:
                    }
                }
                this._bounds.hor = i
            }, n.prototype.yFix = function() {
                var e = null == this.bounds ? 0 : this.bounds.hei,
                    n = null == this.bounds ? 1 : this.bounds.yScale,
                    i = 0;
                switch (this._yAlignView) {
                case t.START:
                    switch (i = -(.5 * Engine.Renderer.ySizeView) + this._yAligned, this._yAlignBounds) {
                    case t.START:
                        break;
                    case t.MIDDLE:
                        i -= e * n * .5;
                        break;
                    case t.END:
                        i -= e * n
                    }
                    break;
                case t.MIDDLE:
                    switch (i = this._yAligned, this._yAlignBounds) {
                    case t.START:
                        break;
                    case t.MIDDLE:
                        i -= e * n * .5;
                        break;
                    case t.END:
                        i -= e * n
                    }
                    break;
                case t.END:
                    switch (i = .5 * Engine.Renderer.ySizeView + this._yAligned - e * n, this._yAlignBounds) {
                    case t.START:
                        i += e * n;
                        break;
                    case t.MIDDLE:
                        i += e * n * .5;
                    case t.END:
                    }
                }
                this._bounds.ver = i
            }, n.prototype.setFullPosition = function(e, n, t, i, r, o) {
                return this._xAlignView = e, this._yAlignView = n, this._xAlignBounds = t, this._yAlignBounds = i, this._xAligned = r, this._yAligned = o, this.fix(), this
            }, n.prototype.onViewUpdateAnchor = function() {
                this.fix()
            }, n
        }(Engine.Entity);
    e.Anchor = i
}(Utils || (Utils = {})),
function(e) {
    var n = function(e) {
        function n(n) {
            void 0 === n && (n = !0);
            var t = e.call(this, n) || this;
            return t.sprites = [], t.front = !1, t.superFront = !1, t.aut = !0, t._enabled = !1, t._pinned = !1, t._str = null, t._font = null, t._underlined = !1, t._scale = 1, t.superback = !1, t._bounds = new Engine.Sprite, t.underline = new Engine.Sprite, t.underline2 = new Engine.Sprite, t._bounds.setRGBA(1, 1, 1, .2), t
        }
        return __extends(n, e), n.prototype.setEnabled = function(e) {
            this._enabled = e,
            this._bounds.ena = e;
            for (var n = 0, t = this.sprites; n < t.length; n++)
                t[n].ena = !1;
            if (null != this._str)
                for (var i = 0; i < this._str.length; i += 1)
                    this.sprites[i].ena = e;
            this._underlined && (this.underline.ena = e, this.underline2.ena = e)
        }, Object.defineProperty(n.prototype, "enabled", {
            get: function() {
                return this._enabled
            },
            set: function(e) {
                this.setEnabled(e)
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "pinned", {
            get: function() {
                return this._pinned
            },
            set: function(e) {
                this._pinned = e,
                this._bounds.pin = e;
                for (var n = 0, t = this.sprites; n < t.length; n++)
                    t[n].pin = e;
                this._underlined && (this.underline.pin = e, this.underline2.pin = e)
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "str", {
            get: function() {
                return this._str
            },
            set: function(e) {
                this._str = e,
                this.fixStr()
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "font", {
            get: function() {
                return this._font
            },
            set: function(e) {
                this._font = e,
                this.fixStr()
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "underlined", {
            get: function() {
                return this._underlined
            },
            set: function(e) {
                this._underlined = e,
                this.fixStr()
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "scale", {
            get: function() {
                return this._scale
            },
            set: function(e) {
                this._scale = e,
                this.fixStr()
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "a", {
            get: function() {
                return this.sprites[0].alp
            },
            enumerable: !1,
            configurable: !0
        }), n.prototype.setRGBA = function(e, n, t, i) {
            for (var r = 0, o = this.sprites; r < o.length; r++)
                o[r].setRGBA(e, n, t, i);
            this._underlined
        }, n.prototype.fixStr = function() {
            if (null != this._str && null != this._font) {
                for (var e = this.sprites.length; e < this._str.length; e += 1)
                    this.sprites.push(new Engine.Sprite);
                for (var n = 0, t = this.sprites; n < t.length; n++) {
                    var i = t[n];
                    i.ena = !1
                }
                for (var r = 0, o = 0; o < this._str.length; o += 1) {
                    var i = this.sprites[o];
                    i.ena = this._enabled,
                    i.pin = this._pinned;
                    var a = this._font.frames[this._str.charCodeAt(o) - 32];
                    i.setFull(this._enabled, this._pinned, this._font.texture, (a.xSize + this._font.hormar) * this._scale, a.ySize * this._scale, a.xOffset * this._scale, a.yOffset * this._scale, a.xTexture, a.yTexture, a.xSize, a.ySize),
                    r += i.wid + this._font.xOffset * this._scale
                }
                this._bounds.ena = this._enabled,
                this._bounds.pin = this._pinned,
                this._bounds.wid = r - this._font.xOffset * this._scale,
                this._bounds.hei = this._font.ySize * this._scale,
                this._underlined && (this.underline.ena = this._enabled, this.underline.pin = this._pinned, this.underline.wid = this._bounds.wid, this.underline.hei = this._scale, this.underline2.ena = this._enabled, this.underline2.pin = this._pinned, this.underline2.wid = this._bounds.wid, this.underline2.hei = this._scale, this._bounds.hei += 2 * this._scale),
                this.fix()
            }
        }, n.prototype.fix = function() {
            if (e.prototype.fix.call(this), null != this._str && null != this._font) {
                for (var n = this._bounds.hor - this._font.hormar, t = 0; t < this._str.length; t += 1) {
                    var i = this.sprites[t];
                    i.hor = n,
                    i.ver = this._bounds.ver,
                    n += i.wid + (this._font.xOffset - this._font.hormar) * this._scale
                }
                this._underlined && (this.underline.hor = this._bounds.hor, this.underline.ver = this._bounds.ver + this._bounds.hei - this.scale, this.underline2.hor = this._bounds.hor + this.scale - 2, this.underline2.ver = this._bounds.ver + this._bounds.hei)
            }
        }, n.prototype.onViewUpdateText = function() {
            this.fix()
        }, n.prototype.onDrawTextSuperBack = function() {
            if (this.aut && !this.superFront && this.superback) {
                for (var e = 0; e < this.sprites.length; e += 1)
                    this.sprites[e].render();
                this._underlined && (this.underline.render(), this.underline2.render())
            }
        }, n.prototype.onDrawText = function() {
            if (this.aut && !this.superFront && !this.front && !this.superback) {
                for (var e = 0; e < this.sprites.length; e += 1)
                    this.sprites[e].render();
                this._underlined && (this.underline.render(), this.underline2.render())
            }
        }, n.prototype.onDrawTextFront = function() {
            if (this.aut && !this.superFront && this.front && !this.superback) {
                for (var e = 0; e < this.sprites.length; e += 1)
                    this.sprites[e].render();
                this._underlined && (this.underline.render(), this.underline2.render())
            }
        }, n.prototype.onDrawTextSuperFront = function() {
            if (this.aut && this.superFront) {
                for (var e = 0; e < this.sprites.length; e += 1)
                    this.sprites[e].render();
                this._underlined && (this.underline.render(), this.underline2.render())
            }
        }, n.prototype.dra = function() {
            for (var e = 0; e < this.sprites.length; e += 1)
                this.sprites[e].render();
            this._underlined && (this.underline.render(), this.underline2.render())
        }, n
    }(e.Anchor);
    e.Text = n
}(Utils || (Utils = {})),
function(e) {
    var n = function(n) {
        function t() {
            var e = null !== n && n.apply(this, arguments) || this;
            return e.blockable = !0, e._enabled = !1, e._selected = !1, e._url = null, e.linkCondition = function() {
                return !0
            }, e.onLinkTrigger = null, e.useMouse = !1, e.useKeyboard = !1, e.useTouch = !1, e.newInteractionRequired = !1, e.blockOthersSelection = !1, e.freezeable = !1, e._firstDown = !1, e._firstUp = !1, e.firstUpdate = !1, e._downSteps = 0, e._stepsSincePressed = 0, e._upSteps = 0, e._stepsSinceReleased = 0, e._touchDown = !1, e
        }
        return __extends(t, n), Object.defineProperty(t.prototype, "active", {
            get: function() {
                return this.enabled && (!t.blockAll || !this.blockable)
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "enabled", {
            get: function() {
                return this._enabled
            },
            set: function(e) {
                this.setEnabled(e)
            },
            enumerable: !1,
            configurable: !0
        }), t.prototype.setEnabled = function(e) {
            var n = this.enabled;
            this._enabled = e,
            e != n && (e ? this.onEnable() : (this._selected && (this._selected = !1, null != this._url && Engine.LinkManager.remove(this, this._url), this.onSelectionEnd()), this.onDisable()))
        }, Object.defineProperty(t.prototype, "selected", {
            get: function() {
                return this._selected
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "url", {
            get: function() {
                return this._url
            },
            set: function(e) {
                null != this._url && Engine.LinkManager.remove(this, this._url),
                this._url = e,
                null != this._url && Engine.LinkManager.add(this, this._url)
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "downSteps", {
            get: function() {
                return this._downSteps
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "stepsSincePressed", {
            get: function() {
                return this._stepsSincePressed
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "pressed", {
            get: function() {
                return 1 == this._downSteps
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "down", {
            get: function() {
                return this._downSteps > 0
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "upSteps", {
            get: function() {
                return this._upSteps
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "stepsSinceReleased", {
            get: function() {
                return this._stepsSinceReleased
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "released", {
            get: function() {
                return 1 == this._upSteps
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "up", {
            get: function() {
                return !this.down
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "touchDown", {
            get: function() {
                return this._touchDown
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "touchPressed", {
            get: function() {
                return this._touchDown && this.pressed
            },
            enumerable: !1,
            configurable: !0
        }), t.prototype.onEnable = function() {
            null != this.onEnableDelegate && this.onEnableDelegate.call(this.listener, this.listener)
        }, t.prototype.onDisable = function() {
            null != this.onDisableDelegate && this.onDisableDelegate.call(this.listener, this.listener)
        }, t.prototype.onSelectionStart = function() {
            null != this.onSelectionStartDelegate && this.onSelectionStartDelegate.call(this.listener, this.listener)
        }, t.prototype.onSelectionStay = function() {
            null != this.onSelectionStayDelegate && this.onSelectionStayDelegate.call(this.listener, this.listener)
        }, t.prototype.onSelectionEnd = function() {
            null != this.onSelectionEndDelegate && this.onSelectionEndDelegate.call(this.listener, this.listener)
        }, t.prototype.onPressed = function() {
            null != this.onPressedDelegate && this.onPressedDelegate.call(this.listener, this.listener)
        }, t.prototype.onReleased = function() {
            null != this.onReleasedDelegate && this.onReleasedDelegate.call(this.listener, this.listener)
        }, t.prototype.onClearScene = function() {
            null != this.url && Engine.LinkManager.remove(this, this._url)
        }, t.prototype.onControlPreUpdate = function() {
            t.selectionBlocker = null
        }, t.prototype.onControlUpdate = function() {
            if (null == e.LevelAdLoader.instance || !e.LevelAdLoader.blocked) {
                var n = this._selected;
                this.mouseSelected = !1,
                this.touchSelected = !1;
                var i = !1,
                    r = !1;
                if (this.active) {
                    this.mouseSelected = this.useMouse && (null == this.bounds || this.bounds.mouseOver),
                    this.touchSelected = this.useTouch && (null == this.bounds || this.bounds.touched),
                    (this.freezeable && e.SceneFreezer.stoped || null != t.selectionBlocker) && (this.mouseSelected = !1, this.touchSelected = !1),
                    !this._selected && (this.mouseSelected || this.touchSelected) ? (this._selected = !0, this.onSelectionStart(), i = !0) : this._selected && !(this.mouseSelected || this.touchSelected) && (this._selected = !1, this.onSelectionEnd()),
                    this._selected && this.blockOthersSelection && (t.selectionBlocker = this);
                    var o = !1;
                    if (this.mouseSelected && null != this.mouseButtons)
                        for (var a = 0, s = this.mouseButtons; a < s.length; a++) {
                            var l = s[a];
                            if (o = this.newInteractionRequired && 0 == this._downSteps ? Engine.Mouse.pressed(l) : Engine.Mouse.down(l))
                                break
                        }
                    var c = !1;
                    if (this.touchSelected && (c = this.newInteractionRequired ? null != this.bounds ? 0 == this._downSteps ? this.bounds.pointed : this.bounds.touched : 0 == this._downSteps ? Engine.TouchInput.pressed(0, 0, Engine.Renderer.xSizeWindow, Engine.Renderer.ySizeWindow, !0) : Engine.TouchInput.down(0, 0, Engine.Renderer.xSizeWindow, Engine.Renderer.ySizeWindow, !0) : null != this.bounds ? this.bounds.touched : Engine.TouchInput.down(0, 0, Engine.Renderer.xSizeWindow, Engine.Renderer.ySizeWindow, !0), o = o || c), !o && this.useKeyboard && !(this.freezeable && e.SceneFreezer.stoped))
                        for (var u = 0, d = this.keys; u < d.length; u++) {
                            var p = d[u];
                            if (o = this.newInteractionRequired && 0 == this._downSteps ? Engine.Keyboard.pressed(p) : Engine.Keyboard.down(p))
                                break
                        }
                    o ? (this._firstDown = !0, this._downSteps += 1, this._upSteps = 0, this._touchDown = c, this.pressed && (this._stepsSincePressed = 0, this.onPressed(), r = !0)) : this._firstDown && (this._firstUp = !0, this._downSteps = 0, this._upSteps += 1, this._touchDown = !1, this.released && (this._stepsSinceReleased = 0, this.onReleased())),
                    this._firstDown && (this._stepsSincePressed += 1),
                    this._firstUp && (this._stepsSinceReleased += 1)
                }
                this._selected && n && this.onSelectionStay(),
                r ? null != this.audioPressed && this.audioPressed.play() : i && null != this.audioSelected && this.firstUpdate && !this.touchSelected && this.audioSelected.play(),
                this.firstUpdate = !0
            }
        }, t.selectionBlocker = null, t.blockAll = !1, t
    }(Engine.Entity);
    e.Control = n
}(gam || (gam = {})),
function(e) {
    var n = function() {
        function e() {
            this.ySize = 0,
            this.xOffset = 0,
            this.hormar = 0
        }
        return e.prototype.setFull = function(e, n, t, i, r) {
            return void 0 === r && (r = 0), this.texture = e, this.frames = gam.FrameSelector.complex("font", e, n, t), this.xOffset = i, this.ySize = this.frames[0].ySize, this.hormar = r, this
        }, e
    }();
    e.Font = n
}(Utils || (Utils = {})),
function(e) {
    var n = function() {
        function n() {}
        return n.createFonts = function() {
            n.ena = new Utils.Font,
            n.ena.setFull(e.Resources.tex[5], 0, 8, -4),
            n.fla = new Utils.Font,
            n.fla.setFull(e.Resources.tex[4], 0, 926, -4),
            n.dis = new Utils.Font,
            n.dis.setFull(e.Resources.tex[5], 0, 80, -4),
            n.tim = new Utils.Font,
            n.tim.setFull(e.Resources.tex[5], 0, 152, -4),
            n.arr = new Utils.Font,
            n.arr.setFull(e.Resources.tex[2], 55, 118, -1),
            n.inc = new Utils.Font,
            n.inc.setFull(e.Resources.tex[5], 0, 224, -4),
            n.unl = new Utils.Font,
            n.unl.setFull(e.Resources.tex[5], 0, 484, -4)
        }, n.unl = null, n
    }();
    e.FontManager = n
}(gam || (gam = {})),
function(e) {
    var n = function(e) {
        function n() {
            var n = e.call(this) || this;
            return n.speed = .0666666666666668, n.direction = -1, n.alpha = 1, n.red = 1, n.green = 1, n.blue = 1, n.maxAlpha = 1, n.sprite = new Engine.Sprite, n.sprite.ena = !0, n.sprite.pin = !0, n.sprite.setRGBA(n.red, n.green, n.blue, n.maxAlpha), n.onViewUpdate(), n
        }
        return __extends(n, e), n.prototype.endnow = function(e) {
            this.direction = 0,
            this.alpha = e,
            this.sprite.setRGBA(this.red, this.green, this.blue, e)
        }, n.prototype.onViewUpdate = function() {
            this.sprite.wid = Engine.Renderer.xSizeView,
            this.sprite.hei = Engine.Renderer.ySizeView,
            this.sprite.hor = -(.5 * Engine.Renderer.xSizeView),
            this.sprite.ver = -(.5 * Engine.Renderer.ySizeView)
        }, n.prototype.onStepUpdateFade = function() {
            0 != this.direction && (this.alpha += this.speed * this.direction * n.scale, this.direction < 0 && this.alpha <= 0 ? (this.direction = 0, this.alpha = 0, this.sprite.setRGBA(this.red, this.green, this.blue, 0)) : this.direction > 0 && this.alpha >= this.maxAlpha && (this.direction = 0, this.alpha = this.maxAlpha, this.sprite.setRGBA(this.red, this.green, this.blue, this.maxAlpha)))
        }, n.prototype.onTimeUpdate = function() {
            if (0 != this.direction) {
                var e = this.alpha + this.speed * this.direction * n.scale * Engine.System.stepExtrapolation;
                this.direction < 0 && e < 0 ? e = 0 : this.direction > 0 && e > this.maxAlpha && (e = this.maxAlpha),
                this.sprite.setRGBA(this.red, this.green, this.blue, e)
            }
        }, n.prototype.onDrawFade = function() {
            this.sprite.render()
        }, n.scale = 1, n
    }(Engine.Entity);
    e.Fade = n
}(Utils || (Utils = {})),
function(e) {
    var n = null,
        t = function(t) {
            function i() {
                return t.call(this) || this
            }
            return __extends(i, t), Object.defineProperty(i, "instance", {
                get: function() {
                    return n
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(i, "speed", {
                set: function(e) {
                    n.speed = e
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(i, "filled", {
                get: function() {
                    return 1 == n.alpha
                },
                enumerable: !1,
                configurable: !0
            }), i.init = function() {
                (n = n || new i).preserved = !0,
                n.speed = i.DEFAULT
            }, i.fixMe = function() {
                null != e.Resources.tex[2] && (n.red = 248 / 255, n.green = 248 / 255, n.blue = 248 / 255)
            }, i.setBlack = function() {
                n.red = 0,
                n.green = 0,
                n.blue = 0
            }, i.setCodlor = function(e, t, i) {
                n.red = e / 255,
                n.green = t / 255,
                n.blue = i / 255
            }, i.isBlack = function() {
                return 0 == n.red && 0 == n.blue && 0 == n.green
            }, i.trigger = function() {
                n.direction = 1
            }, i.prototype.onReset = function() {
                this.direction = -1
            }, i.prototype.onStepUpdate = function() {
                this.direction > 0 && e.Scene.instance.holnex && (this.alpha = this.alpha > i.holalp ? i.holalp : this.alpha),
                e.Scene.waiting || null == e.Scene.nextSceneClass || 1 == this.direction || null != e.LevelAdLoader.instance && e.LevelAdLoader.blocked || (e.Scene.instance.onFadeLinStart(), this.direction = 1)
            }, i.prototype.onTimeUpdate = function() {
                t.prototype.onTimeUpdate.call(this),
                this.direction > 0 && e.Scene.instance.holnex && (this.sprite.alp = this.sprite.alp > i.holalp ? i.holalp : this.sprite.alp)
            }, i.DEFAULT = .04165, i.holalp = 1e-4, i
        }(Utils.Fade);
    e.SceneFade = t
}(gam || (gam = {})),
function(e) {
    function n(e) {
        e < 0 || a.sfx[e].play()
    }
    e.plasfx = n;
    var t = "Package/Audio/bgm000.xm";
    function i(n, t) {
        e.sfxs[n].volume = e.sfxs[n].restoreVolume = t,
        e.sfxs[n].play()
    }
    function r(n, t) {
        e.bgms[n].volume = e.bgms[n].restoreVolume = t
    }
    function o() {
        console.log("bgm");
        for (var n = 0; n < e.bgms.length; n++)
            console.log("bgms[" + n + "].volume=bgms[" + n + "].restoreVolume=" + e.bgms[n].volume + ";");
        console.log("sfx");
        for (var n = 0; n < e.sfxs.length; n++)
            console.log("sfxs[" + n + "].volume=sfxs[" + n + "].restoreVolume=" + e.sfxs[n].volume + ";")
    }
    e.maxbgm = 1,
    e.maxsfx = 6,
    e.maxtex = 1,
    e.loatex = 1,
    e.bgmvol = [],
    e.bgmbeg = [],
    e.bgmend = [],
    e.bgmloo = [],
    e.sfxvol = [],
    e.debsfxvol = i,
    e.debbgmvol = r,
    e.logvol = o;
    var a = function() {
        function e() {}
        return e.audsca = .95, e.bgmsca = .42, e.sfxsca = 1.12, e.PATH_TILESET = "Package/Maps/TilesetGame.json", e.PATH_MAPS = "Package/Maps/", e.PATH_MAP_PRELOADER = e.PATH_MAPS + "Preloader.json", e.PATH_MAP_MAIN_MENU = e.PATH_MAPS + "MainMenu.json", e.PATH_MAP_LEVEL_SELECTION = e.PATH_MAPS + "Credits.json", e.PATH_MAP_LAST = e.PATH_MAPS + "LastScene.json", e.PATH_LEVEL = e.PATH_MAPS + "Level", e.PATH_FRAMES = "Package/Graphics/frames.json", e.bgms = [], e.sfx = [], e.tex = [], e.bgmVolumeTracker = 1, e
    }();
    function s(e) {
        return a.PATH_LEVEL + "" + (e < 10 ? "0" : "") + e + ".json"
    }
    function l() {
        for (var n = 0; n < e.loatex; n++)
            a.tex[n].setfil("Package/Graphics/0" + (n < 10 ? "0" : "") + n + ".png");
        for (var n = e.loatex; n < e.maxtex; n++)
            e.addPath("run", "Package/Graphics/0" + (n < 10 ? "0" : "") + n + ".png")
    }
    function c() {
        for (var n = e.loatex; n < e.maxtex; n++)
            a.tex[n].setfil("Package/Graphics/0" + (n < 10 ? "0" : "") + n + ".png");
        e.FontManager.createFonts()
    }
    e.Resources = a,
    e.getPathLevel = s,
    e.addPath("loa", a.PATH_FRAMES),
    e.addPath("loa", a.PATH_TILESET),
    e.addPath("loa", a.PATH_MAP_PRELOADER),
    e.addPath("run", t),
    e.addPath("run", a.PATH_MAP_MAIN_MENU),
    e.addPath("run", a.PATH_MAP_LEVEL_SELECTION),
    e.addPath("run", a.PATH_MAP_LAST),
    e.builoares = l,
    e.buirunres = c,
    e.addAction("inibui", function() {
        for (var n = 0; n < e.loatex; n++)
            e.addPath("loa", "Package/Graphics/0" + (n < 10 ? "0" : "") + n + ".png");
        for (var n = 0; n < e.maxtex; n++)
            a.tex[n] = new Engine.Texture(!1, !1);
        a.texmap = new Engine.Texture(!1, !1),
        a.texmap.inipix(1024, 1024),
        a.texbac = new Engine.Texture(!1, !1),
        a.texbac.inipix(1024, 1024),
        a.bgms[0] = new Engine.AudioPlayer(!0, 0),
        e.bgms.push(a.bgms[0]);
        for (var n = 0; n < e.maxsfx; n++)
            e.addPath("run", "Package/Audio/sfx0" + (n < 10 ? "0" : "") + n + ".omw"),
            a.sfx[n] = new Engine.AudioPlayer(null),
            e.sfxs.push(a.sfx[n])
    }),
    e.addAction("configure", function() {
        a.bgms[0].setfil(0, t),
        a.bgms[0].volume = a.bgms[0].restoreVolume = e.bgmvol[0] * a.audsca * a.bgmsca;
        for (var n = 0; n < e.maxsfx; n++)
            a.sfx[n].setfil(n, "Package/Audio/sfx0" + (n < 10 ? "0" : "") + n + ".omw");
        for (var n = 0; n < e.maxsfx; n++)
            a.sfx[n].volume = a.sfx[n].restoreVolume = e.sfxvol[n] * a.audsca * a.sfxsca;
        a.bgmVolumeTracker < 1 && e.muteAll()
    }),
    e.posloamap = null
}(gam || (gam = {})),
function(e) {
    var n,
        t = new Engine.Sprite,
        i = function(i) {
            function r(r) {
                var o = i.call(this) || this;
                return t.setFull(!0, !0, e.Resources.tex[0], 232, 120, 0, 0, 8, 96, 232, 120), t.ver = n = r, o
            }
            return __extends(r, i), r.prototype.onDrawControlsUnpaused = function() {
                t.ver = n;
                do {
                    for (t.hor = -(.5 * t.wid), t.render(); t.hor >= -(.5 * Engine.Renderer.xSizeView);)
                        t.hor -= t.wid,
                        t.hor += 8,
                        t.render();
                    for (t.hor = -(.5 * t.wid); t.hor + t.wid - 8 <= .5 * Engine.Renderer.xSizeView;)
                        t.hor += t.wid - 8,
                        t.render();
                    t.ver += t.hei - 8
                } while (t.ver - t.hei - 8 <= .5 * Engine.Renderer.ySizeView)
            }, r
        }(Engine.Entity);
    e.TerrainFill = i
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.preserved = !1,
        n.ena = !0;
        var t,
            i = -6,
            r = new Engine.Sprite;
        r.ena = r.pin = !0;
        var o = new Engine.Sprite;
        o.ena = o.pin = !0;
        var a = new Engine.Sprite;
        function s(n) {
            t = n,
            Engine.System.addListenersFrom(e.loabar),
            t[2].applyToSprite(r),
            r.ver = i,
            o.ver = i + 8,
            t[0].applyToSprite(o),
            a.ver = o.ver,
            t[1].applyToSprite(a)
        }
        function l() {
            $(),
            t[Math.floor(100 * g) + 2].applyToSprite(r)
        }
        function c() {
            n.ena && (r.render(), o.hor = -(.5 * r.wid), o.wid = r.wid, o.render(), a.hor = o.hor + 1, a.wid = o.wid - 2, a.wid *= g, a.wid = a.wid < 1 ? 1 : a.wid, a.render())
        }
        a.ena = a.pin = !0,
        n.mak = s,
        n.onStepUpdate = l,
        n.onDrawDialogs = c;
        var u = 0,
            d = 3,
            p = .01,
            f = .25 + .5 * Math.random(),
            h = .85 + .1 * Math.random(),
            g = 0;
        function $() {
            (u += 1) > d && (p > f ? p += .005 * Math.random() : p += .05 * Math.random(), p > h && (p = h), u = 0),
            (g = p) < Engine.Assets.downloadedRatio && (g = Engine.Assets.downloadedRatio)
        }
    }(n = e.loabar || (e.loabar = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.preserved = !1;
        var t = [];
        n.maxlab = 1,
        n.texind = [],
        n.frahor = [],
        n.fraver = [],
        n.labhor = [],
        n.labver = [],
        n.labhorali = [],
        n.labverali = [],
        n.labhorsca = [],
        n.labversca = [];
        var i = 0,
            r = 0;
        function o(e, n, t) {
            for (var i = 0; i < e.length; i++)
                e[i] = null == e[i] || void 0 == e[i] ? t : e[i];
            if (e.length >= n)
                return e;
            for (var i = e.length; i < n; i++)
                e.push(t);
            return e
        }
        function a() {
            for (var e = 0; e < n.maxlab; e++)
                t[e].hor = n.labhor[e] + i + n.labhorali[e] * Engine.Renderer.xSizeView * .5,
                t[e].ver = n.labver[e] + r + n.labverali[e] * Engine.Renderer.ySizeView * .5
        }
        function s(e, t) {
            i = e,
            r = t,
            Engine.System.addListenersFrom(n),
            a()
        }
        function l() {
            for (var e = 0; e < n.maxlab; e++)
                t[e].render()
        }
        e.addAction("init", function() {
            o(n.texind, n.maxlab, 0),
            o(n.frahor, n.maxlab, 0),
            o(n.fraver, n.maxlab, 0),
            o(n.labhor, n.maxlab, 0),
            o(n.labver, n.maxlab, 0),
            o(n.labhorali, n.maxlab, 0),
            o(n.labverali, n.maxlab, 0),
            o(n.labhorsca, n.maxlab, 1),
            o(n.labversca, n.maxlab, 1);
            for (var i = 0; i < n.maxlab; i++)
                t[i] = new Engine.Sprite,
                t[i].ena = t[i].pin = !0,
                t[i].xScale = n.labhorsca[i],
                t[i].yScale = n.labversca[i],
                e.FrameSelector.complex("tit" + i, e.Resources.tex[n.texind[i]], n.frahor[i], n.fraver[i])[0].applyToSprite(t[i])
        }),
        n.onViewUpdate = a,
        n.mak = s,
        n.onDrawBubblesDialog = l
    }(n = e.titlab || (e.titlab = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.preserved = !1;
        var t = new Engine.Sprite;
        t.ena = t.pin = !0;
        var i = new Engine.Sprite;
        function r() {
            Engine.System.addListenersFrom(n),
            t.setRGBA(e.Resources.texmap.linkedTexture.getred(1, 1) / 255, e.Resources.texmap.linkedTexture.getgre(1, 1) / 255, e.Resources.texmap.linkedTexture.getblu(1, 1) / 255, e.Resources.texmap.linkedTexture.getalp(1, 1) / 255),
            (i = new Engine.Sprite).wid = e.SceneMap.instance.spriteTerrain.wid + 2,
            i.hei = e.SceneMap.instance.spriteTerrain.hei,
            i.setFull(!0, !1, e.Resources.texmap, i.wid, i.hei, 0, 0, 0, 1, i.wid, i.hei),
            i.ver = e.SceneMap.instance.spriteTerrain.ver
        }
        function o() {
            i.hor = 0,
            i.horoff = -e.SceneMap.instance.spriteTerrain.wid - 1;
            for (var n = -(.5 * e.SceneMap.instance.xSizeMap); n >= -(.5 * Engine.Renderer.xSizeView) - e.SceneMap.instance.xSizeTile; i.hor -= i.wid - 2, n -= i.wid - 2)
                i.render();
            i.hor = e.SceneMap.instance.spriteTerrain.wid,
            i.horoff = -1;
            for (var n = .5 * e.SceneMap.instance.xSizeMap; n <= .5 * Engine.Renderer.xSizeView + e.SceneMap.instance.xSizeTile; i.hor += i.wid - 2, n += i.wid - 2)
                i.render()
        }
        function a() {
            t.wid = Engine.Renderer.xSizeView + 32,
            t.hei = Engine.Renderer.ySizeView + 32,
            t.horoff = -(.5 * t.wid),
            t.veroff = -t.hei - 88,
            t.render()
        }
        n.mak = r,
        n.drabac = o,
        n.drafil = a
    }(n = e.skyfil || (e.skyfil = {}))
}(gam || (gam = {})),
function(e) {
    var n = function(n) {
        function i() {
            var t = n.call(this) || this;
            return e.forEachPath("loa", function(e) {
                Engine.Assets.queue(e)
            }), Engine.Assets.download(), t
        }
        return __extends(i, n), i.prototype.onStepUpdate = function() {
            Engine.Assets.downloadComplete && (Engine.System.nextSceneClass = t)
        }, i
    }(Engine.Scene);
    e.PreloadStart = n;
    var t = function(n) {
        function t() {
            var t = n.call(this) || this;
            return e.builoares(), e.triggerActions("loadef"), e.triggerActions("loabui"), e.triggerActions("loacon"), e.triggerActions("preinit"), e.triggerActions("init"), e.forEachPath("run", function(e) {
                Engine.Assets.queue(e)
            }), Engine.Assets.download(), Engine.System.nextSceneClass = e.SKIP_PRELOADER ? i : e.preloa.cla, t
        }
        return __extends(t, n), t
    }(Engine.Scene);
    e.PreloadMiddle = t;
    var i = function(n) {
        function t() {
            var t = n.call(this) || this;
            return e.SceneFade.speed = 16.6666666666667, e.triggerActions("preloader"), e.TOUCH_PREFERRED = e.FORCE_TOUCH, e.triggerActions("postinit"), t
        }
        return __extends(t, n), t.prototype.onStepUpdate = function() {
            Engine.Assets.downloadComplete && (Engine.System.nextSceneClass = r)
        }, t
    }(e.Scene);
    e.SimplePreloader = i;
    var r = function(n) {
        function t() {
            var t = n.call(this) || this;
            return e.triggerActions("configure"), e.triggerActions("prepare"), e.triggerActions("start"), Engine.System.nextSceneClass = e.startingSceneClass, t
        }
        return __extends(t, n), t
    }(Engine.Scene);
    e.PreloadEnd = r
}(gam || (gam = {})),
Engine.System.nextSceneClass = gam.PreloadStart,
function(gam) {
    var Entity = function(_super) {
        function Entity(e) {
            var n = _super.call(this) || this;
            return n.def = e, n
        }
        return __extends(Entity, _super), Entity.create = function(def) {
            gam.mirlev && (def.instance.x = -def.instance.x - gam.SceneMap.instance.xSizeTile + gam.SceneMap.instance.xSizeMap),
            eval(def.type.type + ".mak(def)")
        }, Entity.getDefProperty = function(e, n) {
            var t = null;
            return (void 0 != e.properties && (t = gam.findInJSON(e.properties, function(e) {
                return e.name == n
            })), void 0 != e.instance.properties && (t = gam.findInJSON(e.instance.properties, function(e) {
                return e.name == n
            })), null == t && void 0 != e.type && void 0 != e.type.properties && (t = gam.findInJSON(e.type.properties, function(e) {
                return e.name == n
            })), null == t && void 0 != e.tileDef && void 0 != e.tileDef.properties && (t = gam.findInJSON(e.tileDef.properties, function(e) {
                return e.name == n
            })), null != t) ? t.value : null
        }, Entity.prototype.getProperty = function(e) {
            return Entity.getDefProperty(this.def, e)
        }, Entity
    }(Engine.Entity);
    gam.Entity = Entity
}(gam || (gam = {})),
function(e) {
    var n = function() {
        function n() {
            this.sprite = new Engine.Sprite,
            this.animator = new Utils.Animator,
            this.animator.listener = this,
            Engine.System.addListenersFrom(this)
        }
        return n.prototype.onReset = function() {
            this.sprite.ena = !1,
            this.animator.setcli(null)
        }, n.prototype.trigger = function(e, n, t) {
            void 0 === n && (n = 0),
            void 0 === t && (t = 0),
            this.sprite.ena = !0,
            this.sprite.hor = n,
            this.sprite.ver = t,
            this.animator.setcli(e)
        }, n.prototype.timeMove = function(n, t) {
            e.SceneFreezer.stoped || (this.sprite.hor += n * Engine.System.deltaTime, this.sprite.ver += t * Engine.System.deltaTime)
        }, n.prototype.timeMoveTo = function(n, t, i, r) {
            if (!e.SceneFreezer.stoped) {
                i *= Engine.System.deltaTime;
                var o = n - this.sprite.hor,
                    a = t - this.sprite.ver,
                    s = Math.sqrt(o * o + a * a);
                s < i ? (this.sprite.hor = n, this.sprite.ver = t, this.sprite.ena = this.sprite.ena && !r) : (this.sprite.hor += o * i / s, this.sprite.ver += a * i / s)
            }
        }, n.prototype.onSetFrame = function(e, n, t) {
            t.applyToSprite(this.sprite)
        }, n.prototype.render = function() {
            (!this.animator.don || null != this.animator.animation && this.animator.animation.loop) && this.sprite.render()
        }, n
    }();
    e.SimpleAnimator = n
}(gam || (gam = {})),
function(e) {
    var n = 0,
        t = null,
        i = null;
    e.DEBUG_FRAME_SELECTOR = !1,
    e.addAction("start", function() {
        e.DEBUG_FRAME_SELECTOR && (console.log(t), console.log(JSON.stringify(t)))
    });
    var r = {
            r: 0,
            g: 0,
            b: 0,
            a: 255
        },
        o = {
            r: 0,
            g: 0,
            b: 0,
            a: 255
        },
        a = function() {
            function a() {}
            return a.complex = function(a, l, c, u, d) {
                void 0 === d && (d = 0);
                var p = [];
                if (e.DEBUG_FRAME_SELECTOR) {
                    if (r.r = l.getred(c, u), r.g = l.getgre(c, u), r.b = l.getblu(c, u), r.a = l.getalp(c, u), o.r = l.getred(c + 1, u + 1), o.g = l.getgre(c + 1, u + 1), o.b = l.getblu(c + 1, u + 1), o.a = l.getalp(c + 1, u + 1), null == t && (console.error("DEBUG_FRAME_SELECTOR ONLY FOR TESTING"), t = {}), console.log(a), h(r, o))
                        return console.error("unable to find"), [];
                    n = d;
                    var f = null == p ? 0 : p.length;
                    s(p, l, c, u);
                    for (var g = [], $ = f; $ < p.length; $ += 1)
                        p[$].addToArray(g);
                    for (var v = 0; v < e.maxtex; v++)
                        if (e.Resources.tex[v].path == l.path) {
                            t[v + "," + c + "," + u] = g;
                            break
                        }
                } else {
                    null == i && (i = JSON.parse(Engine.Assets.loadText(e.Resources.PATH_FRAMES)));
                    for (var m, v = 0; v < e.maxtex; v++)
                        if (e.Resources.tex[v].path == l.path) {
                            m = i[v + "," + c + "," + u];
                            break
                        }
                    for (var v = 0; v < m.length;) {
                        var _ = new Utils.AnimationFrame(l);
                        _.xTexture = m[v++],
                        _.yTexture = m[v++],
                        _.xSize = m[v++],
                        _.ySize = m[v++],
                        _.xOffset = m[v++],
                        _.yOffset = m[v++],
                        _.hasBox = 1 == m[v++],
                        _.hasBox && (_.xSizeBox = m[v++], _.ySizeBox = m[v++], _.xOffsetBox = m[v++], _.yOffsetBox = m[v++]),
                        p.push(_)
                    }
                }
                return p
            }, a
        }();
    function s(e, n, t, i) {
        var o = {};
        if (f(o, n, t, i), !h(o, r)) {
            console.error("unable to find");
            return
        }
        for (var a = d(n, t, i), c = p(n, t, i), u = t + 2, g = i + 2; u < a - 3;) {
            var $ = new Utils.AnimationFrame;
            e.push($),
            u = l($, n, u, g) + 1
        }
        f(o = {}, n, t, c),
        h(o, r) && s(e, n, t, c - 1)
    }
    function l(e, t, i, a) {
        for (var s = c(t, i, a), l = u(t, i, a), d = {}, p = 0, g = 0, $ = 0, v = 0, m = i + 1; m < s - 1; m += 1)
            f(d, t, m, a),
            h(d, r) || h(d, o) || (0 == $ && ($ = m), v = m + 1),
            f(d, t, m, l - 1),
            h(d, r) || h(d, o) || (0 == p && (p = m), g = m + 1);
        for (var _ = 0, x = 0, S = 0, A = 0, y = a + 1; y < l - 1; y += 1)
            f(d, t, i, y),
            h(d, r) || h(d, o) || (0 == S && (S = y), A = y + 1),
            f(d, t, s - 1, y),
            h(d, r) || h(d, o) || (0 == _ && (_ = y), x = y + 1);
        return e.texture = t, e.xSize = s - 2 - (i + 2) - 2 * n, e.ySize = l - 2 - (a + 2) - 2 * n, e.xTexture = i + 2 + n, e.yTexture = a + 2 + n, p > 0 && (e.xOffset = e.xTexture - p - (g - p) * .5), _ > 0 && (e.yOffset = e.yTexture - _ - (x - _) * .5), $ > 0 ? (e.hasBox = !0, e.xSizeBox = v - $, p > 0 && (e.xOffsetBox = $ - p - (g - p) * .5)) : S > 0 && (e.hasBox = !0, e.xSizeBox = e.xSize, p > 0 && (e.xOffsetBox = e.xTexture - p - (g - p) * .5)), S > 0 ? (e.hasBox = !0, e.ySizeBox = A - S, _ > 0 && (e.yOffsetBox = S - _ - (x - _) * .5)) : $ > 0 && (e.hasBox = !0, e.ySizeBox = e.ySize, _ > 0 && (e.yOffsetBox = e.yTexture - _ - (x - _) * .5)), s
    }
    function c(e, n, t) {
        var i = {};
        do {
            if (n >= e.xSize)
                return console.error("unable to find"), 0;
            f(i, e, n, t),
            n += 1
        } while (!h(i, o));
        return n - 1
    }
    function u(e, n, t) {
        var i = {};
        do {
            if (t >= e.xSize)
                return console.error("unable to find"), 0;
            f(i, e, n, t),
            t += 1
        } while (!h(i, o));
        return t - 1
    }
    function d(e, n, t) {
        var i = {};
        t += 1;
        do {
            if ((n += 1) >= e.xSize)
                return console.error("unable to find"), 0;
            f(i, e, n, t)
        } while (!h(i, r));
        return n + 1
    }
    function p(e, n, t) {
        var i = {};
        n += 1;
        do {
            if ((t += 1) >= e.xSize)
                return console.error("unable to find"), 0;
            f(i, e, n, t)
        } while (!h(i, r));
        return t + 1
    }
    function f(e, n, t, i) {
        e.r = n.getred(t, i),
        e.g = n.getgre(t, i),
        e.b = n.getblu(t, i),
        e.a = n.getalp(t, i)
    }
    function h(e, n) {
        return e.r == n.r && e.g == n.g && e.b == n.b && e.a == n.a
    }
    e.FrameSelector = a
}(gam || (gam = {})),
function(e) {
    e.FRAME_EXTRUSION = .5;
    var n = function() {
        function n(e, n, t, i, r, o, a, s, l, c, u, d, p) {
            void 0 === e && (e = null),
            void 0 === n && (n = 0),
            void 0 === t && (t = 0),
            void 0 === i && (i = 0),
            void 0 === r && (r = 0),
            void 0 === o && (o = 0),
            void 0 === a && (a = 0),
            void 0 === s && (s = null),
            void 0 === l && (l = !1),
            void 0 === c && (c = 0),
            void 0 === u && (u = 0),
            void 0 === d && (d = 0),
            void 0 === p && (p = 0),
            this.xTexture = 0,
            this.yTexture = 0,
            this.xSize = 0,
            this.ySize = 0,
            this.xOffset = 0,
            this.yOffset = 0,
            this.hasBox = !1,
            this.xSizeBox = 0,
            this.ySizeBox = 0,
            this.xOffsetBox = 0,
            this.yOffsetBox = 0,
            this.extrude = !1,
            this.texture = e,
            this.xTexture = n,
            this.yTexture = t,
            this.xSize = i,
            this.ySize = r,
            this.xOffset = o,
            this.yOffset = a,
            this.data = s,
            this.hasBox = l,
            this.xSizeBox = c,
            this.ySizeBox = u,
            this.xOffsetBox = d,
            this.yOffsetBox = p
        }
        return n.prototype.applyToSprite = function(n) {
            this.extrude ? n.setFull(n.ena, n.pin, this.texture, this.xSize + e.FRAME_EXTRUSION, this.ySize + e.FRAME_EXTRUSION, this.xOffset - .5 * e.FRAME_EXTRUSION, this.yOffset - .5 * e.FRAME_EXTRUSION, this.xTexture - .5 * e.FRAME_EXTRUSION, this.yTexture - .5 * e.FRAME_EXTRUSION, this.xSize + e.FRAME_EXTRUSION, this.ySize + e.FRAME_EXTRUSION) : n.setFull(n.ena, n.pin, this.texture, this.xSize, this.ySize, this.xOffset, this.yOffset, this.xTexture, this.yTexture, this.xSize, this.ySize)
        }, n.prototype.applyToBox = function(e) {
            if (!this.hasBox) {
                e.wid = 0,
                e.hei = 0,
                e.horoff = 0,
                e.veroff = 0;
                return
            }
            e.wid = this.xSizeBox,
            e.hei = this.ySizeBox,
            e.horoff = this.xOffsetBox,
            e.veroff = this.yOffsetBox
        }, n.prototype.applyToBoxEx = function(e) {
            this.hasBox ? (e.wid = this.xSizeBox, e.hei = this.ySizeBox, e.horoff = this.xOffsetBox, e.veroff = this.yOffsetBox) : e.ena = !1
        }, n.prototype.getGeneric = function() {
            var e = {};
            return e.xTexture = this.xTexture, e.yTexture = this.yTexture, e.xSize = this.xSize, e.ySize = this.ySize, e.xOffset = this.xOffset, e.yOffset = this.yOffset, e.hasBox = this.hasBox, e.xSizeBox = this.xSizeBox, e.ySizeBox = this.ySizeBox, e.xOffsetBox = this.xOffsetBox, e.yOffsetBox = this.yOffsetBox, e
        }, n.prototype.getStringArray = function() {
            var e = this.xTexture + "," + this.yTexture + "," + this.xSize + "," + this.ySize + "," + this.xOffset + "," + this.yOffset + "," + (this.hasBox ? 1 : 0);
            return this.hasBox && (e += "," + this.xSizeBox + "," + this.ySizeBox + "," + this.xOffsetBox + "," + this.yOffsetBox), e
        }, n.prototype.addToArray = function(e) {
            e.push(this.xTexture),
            e.push(this.yTexture),
            e.push(this.xSize),
            e.push(this.ySize),
            e.push(this.xOffset),
            e.push(this.yOffset),
            e.push(this.hasBox ? 1 : 0),
            this.hasBox && (e.push(this.xSizeBox), e.push(this.ySizeBox), e.push(this.xOffsetBox), e.push(this.yOffsetBox))
        }, n.framesFromGrid = function(e, t, i, r, o, a, s, l, c, u, d, p, f, h, g, $) {
            var v = [],
                m = 0,
                _ = 0;
            do {
                for (var x = 0; x < r && m < o; x += 1) {
                    var S = new n;
                    S.texture = e,
                    S.xTexture = t + a + p * (u + l) + x * (u + l),
                    S.yTexture = i + s + f * (d + c) + _ * (d + c),
                    S.xSize = u,
                    S.ySize = d,
                    S.xOffset = h,
                    S.yOffset = g,
                    S.data = $,
                    v.push(S),
                    m += 1
                }
                _ += 1
            } while (m < o);
            return v
        }, n
    }();
    e.AnimationFrame = n
}(Utils || (Utils = {})),
function(e) {
    var n = function() {
        function e(e, n, t, i, r, o) {
            void 0 === e && (e = ""),
            void 0 === n && (n = !1),
            void 0 === t && (t = null),
            void 0 === i && (i = 0),
            void 0 === r && (r = null),
            void 0 === o && (o = null),
            this.loop = !1,
            this.looind = 0,
            this.name = e,
            this.loop = n,
            this.frames = t,
            this.steps = i,
            this.indexArray = r,
            this.stepArray = o
        }
        return e.mak = function(n, t, i) {
            return void 0 === n && (n = !1), void 0 === t && (t = 0), void 0 === i && (i = null), new e("", n, null, t, i)
        }, e
    }();
    e.Animation = n
}(Utils || (Utils = {})),
function(e) {
    function n(e, n) {
        void 0 === e && (e = 0);
        for (var t = [], i = 2; i < arguments.length; i++)
            t[i - 2] = arguments[i];
        for (var r = [], o = 0; o < t.length; o++)
            r.push(t[o]);
        return Utils.Animation.mak(n, e, r)
    }
    e.newani = n
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.texind = 0,
        n.frahor = 0,
        n.fraver = 1004,
        n.labhor = 0,
        n.labver = -8,
        n.titena = !1,
        n.tithor = 0,
        n.titver = 7;
        var t,
            i,
            r,
            o,
            a = new Engine.Sprite;
        a.ena = a.pin = !0;
        var s = 6;
        e.addAction("init", function() {
            (t = e.FrameSelector.complex("preloa", e.Resources.tex[n.texind], n.frahor, n.fraver))[s].applyToSprite(a),
            a.hor = n.labhor,
            a.ver = n.labver
        }),
        n.preserved = !1,
        n.ski = !1,
        n.canend = !0,
        function(e) {
            function n() {}
            function t() {
                n()
            }
            function i() {}
            e.preserved = !1,
            e.onStepUpdate = n,
            e.onTimeUpdate = t,
            e.onDrawObjects = i
        }(o || (o = {}));
        var l = function(e) {
            function n() {
                var n = e.call(this) || this;
                return i = n, c(), n
            }
            return __extends(n, e), n.prototype.onDrawSceneMap = function() {}, n.prototype.onDrawSceneSky = function() {}, n
        }(e.SceneMap);
        function c() {
            Engine.System.addListenersFrom(n),
            Engine.System.addListenersFrom(o),
            e.SceneFade.speed = .0166666666666667,
            e.SceneFade.instance.sprite.ena = !1,
            (r = new e.Control).enabled = !0,
            r.freezeable = !0,
            r.newInteractionRequired = !0,
            r.useMouse = !0,
            r.mouseButtons = [0],
            r.useTouch = !0,
            i.stepsWait = 0,
            e.loabar.mak(t),
            Engine.Renderer.clearColor(1, 1, 1),
            e.triggerActions("preloader")
        }
        n.cla = l;
        var u = 0,
            d = function() {
                e.triggerActions("endpreloader"),
                Engine.System.nextSceneClass = e.PreloadEnd,
                p = function() {}
            },
            p = function() {
                e.triggerActions("onpreloading"),
                240 == ++u && (e.loabar.ena = !0),
                Engine.Assets.downloadComplete && (e.SceneFade.instance.sprite.ena = !0, e.SceneFade.speed = .0166666666666667, e.SceneFade.instance.endnow(1), e.triggerActions("onpreloadcomplete"), u = 0, t[10].applyToSprite(a), e.HAS_STARTED = !0, e.SceneFade.trigger(), e.buirunres(), e.triggerActions("postinit"), p = d)
            };
        function f() {
            p()
        }
        n.onStepUpdate = f
    }(n = e.preloa || (e.preloa = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.preserved = !1;
        var t,
            i,
            r = .125,
            o = .125,
            a = -4.5,
            s = 20,
            l = 60;
        n.canend = !0;
        var c = function(n) {
            function i() {
                var e = n.call(this) || this;
                return t = e, u(), e
            }
            return __extends(i, n), i.prototype.onDrawSceneMap = function() {
                e.skyfil.drafil(),
                e.skyfil.drabac(),
                n.prototype.onDrawSceneMap.call(this)
            }, i
        }(e.SceneMap);
        function u() {
            Engine.System.addListenersFrom(n),
            (i = new Utils.Text).font = e.FontManager.ena,
            i.scale = .25,
            i.enabled = !0,
            i.pinned = !0,
            i.str = "   LOADING LEVELS   ",
            i.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            i.xAlignView = Utils.AnchorAlignment.MIDDLE,
            i.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            i.yAlignView = Utils.AnchorAlignment.MIDDLE,
            i.xAligned = r,
            i.yAligned = a,
            i.front = !1,
            e.posloabar.mak(-1),
            t.loadMap(e.Resources.PATH_MAP_LEVEL_SELECTION),
            e.skyfil.mak(),
            p = 0,
            v = f,
            d()
        }
        function d() {
            Engine.Renderer.camera(.5 * e.SceneMap.instance.xSizeMap, .5 * e.SceneMap.instance.ySizeMap + 4)
        }
        n.cla = c;
        var p = 0,
            f = function() {
                ++p == s && (p = 0, "   LOADING LEVELS   " == i.str ? i.str = "  .LOADING LEVELS.  " : "  .LOADING LEVELS.  " == i.str ? i.str = " ..LOADING LEVELS.. " : " ..LOADING LEVELS.. " == i.str ? i.str = "...LOADING LEVELS..." : "...LOADING LEVELS..." == i.str && (i.str = "   LOADING LEVELS   ")),
                e.posloabar.ful() && (i.str = "LOAD COMPLETE!", i.xAligned = o, h())
            };
        function h() {
            i.enabled = !0,
            e.SceneFade.trigger(),
            v = g
        }
        var g = function() {
                e.SceneFade.filled && n.canend && (p = 0, v = $)
            },
            $ = function() {
                (p += 1 * Utils.Fade.scale) >= l && (Engine.System.nextSceneClass = e.finloalev(), v = function() {})
            },
            v = f;
        function m() {
            v()
        }
        n.onStepUpdate = m
    }(n = e.posloa || (e.posloa = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.preserved = !1;
        var t = 50,
            i = 1,
            r = 118,
            o = 1,
            a = .3,
            s = 0,
            l = 0,
            c = 120,
            u = [];
        function d(n) {
            void 0 === n && (n = 0),
            Engine.System.addListenersFrom(e.posloabar),
            o *= Utils.Fade.scale,
            u[0].hor,
            u[0].ver = 1,
            u[0].setFull(!0, !0, e.Resources.tex[0], 53, 6, -26.5, 0, i, r, 53, 6),
            u[0].ver += n,
            l = 0,
            s = 0,
            a = .3
        }
        function p() {
            (l += 1) > c && ((a += .05 * Math.random()) > .9 && (a = .9), l = 0);
            var n = a;
            e.posloanex[0] == e.posloanex.length && (n = 1),
            n *= t,
            (s += o) > n && (s = n)
        }
        function f() {
            return Math.floor(s) == t
        }
        function h() {
            u[0].setFull(!0, !0, e.Resources.tex[0], 53, 6, -26.5, 0, i, r + 7 * Math.floor(s), 53, 6),
            u[0].render()
        }
        e.addAction("init", function() {
            u[0] = new Engine.Sprite
        }),
        n.mak = d,
        n.onStepUpdate = p,
        n.ful = f,
        n.onDrawDialogs = h
    }(n = e.posloabar || (e.posloabar = {}))
}(gam || (gam = {})),
function(e) {
    e.addAction("configure", function() {
        n = e.FrameSelector.complex("exit button", e.Resources.tex[2], 254, 462)
    });
    var n,
        t = new Engine.Sprite;
    t.ena = t.pin = !0;
    var i = function(i) {
        function r() {
            var n = i.call(this, new Engine.Sprite) || this;
            return r.instance = n, n.bounds.ena = !0, n.bounds.pin = !0, n.fix(), n.anchor.xAlignBounds = Utils.AnchorAlignment.START, n.anchor.xAlignView = Utils.AnchorAlignment.START, n.anchor.yAlignBounds = Utils.AnchorAlignment.START, n.anchor.yAlignView = Utils.AnchorAlignment.START, n.anchor.xAligned = e.X_BUTTONS_LEFT - 1, n.anchor.yAligned = e.Y_BUTTONS_TOP, n.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS - (e.TOUCH_INPUT_DETECTED ? 2 : 0), n.control.useKeyboard = !0, n.control.keys = [Engine.Keyboard.ESC, "esc", "Esc", "ESC"], n
        }
        return __extends(r, i), r.prototype.onViewUpdate = function() {
            if (!e.TOUCH_PREFERRED) {
                n[0].applyToSprite(this.bounds),
                this.anchor.xAlignBounds = Utils.AnchorAlignment.START,
                this.anchor.xAlignView = Utils.AnchorAlignment.START,
                this.anchor.yAlignBounds = Utils.AnchorAlignment.START,
                this.anchor.yAlignView = Utils.AnchorAlignment.START,
                this.anchor.xAligned = 0,
                this.anchor.yAligned = 0,
                this.arrows.xOffset = -6,
                this.arrows.xOffset2 = -1,
                this.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS - 2 + 4 + 1,
                n[1].applyToSprite(t);
                return
            }
            if (Engine.Renderer.ySizeView < Engine.Renderer.xSizeView) {
                n[2].applyToSprite(this.bounds),
                this.anchor.xAlignBounds = Utils.AnchorAlignment.END,
                this.anchor.xAlignView = Utils.AnchorAlignment.END,
                this.anchor.yAlignBounds = Utils.AnchorAlignment.START,
                this.anchor.yAlignView = Utils.AnchorAlignment.START,
                this.anchor.xAligned = -47,
                this.anchor.yAligned = -1,
                this.arrows.xOffset = 0,
                this.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS - 2 + 4 - 1,
                n[3].applyToSprite(t),
                t.hor = .5 * Engine.Renderer.xSizeView - 42,
                t.ver = -(.5 * Engine.Renderer.ySizeView);
                return
            }
            n[4].applyToSprite(this.bounds),
            this.anchor.xAlignBounds = Utils.AnchorAlignment.END,
            this.anchor.xAlignView = Utils.AnchorAlignment.END,
            this.anchor.yAlignBounds = Utils.AnchorAlignment.START,
            this.anchor.yAlignView = Utils.AnchorAlignment.START,
            this.anchor.xAligned = 0,
            this.anchor.yAligned = 30,
            this.arrows.xOffset = -14,
            this.arrows.xOffset2 = 2,
            this.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS - 2 + 4,
            n[1].applyToSprite(t)
        }, r.prototype.onStepUpdate = function() {
            this.control.useKeyboard = !e.chefulscr(),
            this.fix()
        }, r.prototype.fix = function() {
            this.onViewUpdate()
        }, r.prototype.onDrawButtons = function() {
            t.render(),
            this.bounds.render()
        }, r.prototype.onClearScene = function() {
            r.instance = null
        }, r
    }(e.Button);
    e.ExitButton = i
}(gam || (gam = {})),
function(e) {
    e.addAction("configure", function() {
        n = e.FrameSelector.complex("exit button", e.Resources.tex[2], 0, 524)
    });
    var n,
        t = function(t) {
            function i() {
                var n = t.call(this, new Engine.Sprite) || this;
                return n.baseSprite = n.bounds, i.instance = n, n.bounds.ena = !0, n.bounds.pin = !0, n.fix(), n.anchor.xAlignBounds = Utils.AnchorAlignment.MIDDLE, n.anchor.xAlignView = Utils.AnchorAlignment.MIDDLE, n.anchor.yAlignBounds = Utils.AnchorAlignment.MIDDLE, n.anchor.yAlignView = Utils.AnchorAlignment.MIDDLE, n.anchor.xAligned = e.MusicButtonLevel.instance.anchor.xAligned - e.MusicButtonLevel.instance.bounds.wid - e.X_SEPARATION_BUTTONS_LEFT - i.separation, n.anchor.yAligned = e.pauguiver + e.paumenver + e.paubutver, n.arrows.yOffset = 7 - (e.TOUCH_INPUT_DETECTED ? 2 : 0), n.control.useKeyboard = !0, n.control.keys = [Engine.Keyboard.ESC, "esc", "Esc", "ESC"], n.control.onPressedDelegate = n.onPressed, n
            }
            return __extends(i, t), i.prototype.onReset = function() {
                this.baseSprite.ena = e.SceneFreezer.paused,
                this.control.useMouse = this.control.useTouch = e.SceneFreezer.paused
            }, i.prototype.swi = function() {
                this.baseSprite.ena = !this.bounds.ena,
                this.control.useMouse = this.control.useTouch = !this.control.useTouch
            }, i.prototype.onPressed = function() {
                e.Scene.nextSceneClass
            }, i.prototype.onStepUpdate = function() {
                this.control.useKeyboard = !e.chefulscr(),
                this.fix()
            }, i.prototype.fix = function() {
                n[e.TOUCH_INPUT_DETECTED || e.chefulscr() ? 1 : 0].applyToSprite(this.baseSprite)
            }, i.prototype.onDrawButtons = function() {
                this.baseSprite.render()
            }, i.prototype.onClearScene = function() {
                i.instance = null
            }, i.separation = 4, i
        }(e.Button);
    e.ExitButtonLevel = t
}(gam || (gam = {})),
function(e) {
    e.addAction("configure", function() {
        n = e.FrameSelector.complex("music button", e.Resources.tex[2], 583, 270)
    });
    var n,
        t = function(t) {
            function i() {
                var n = t.call(this) || this;
                return i.instance = n, n.bounds.ena = !0, n.bounds.pin = !0, n.fix(), n.anchor.xAlignBounds = Utils.AnchorAlignment.END, n.anchor.xAlignView = Utils.AnchorAlignment.END, n.anchor.yAlignBounds = Utils.AnchorAlignment.START, n.anchor.yAlignView = Utils.AnchorAlignment.START, n.anchor.xAligned = -e.X_BUTTONS_LEFT + 1 - (null != e.PauseButton.instance ? e.PauseButton.instance.bounds.wid + e.X_SEPARATION_BUTTONS_LEFT : 0) - (null != e.ResetButton.instance ? e.ResetButton.instance.bounds.wid + e.X_SEPARATION_BUTTONS_LEFT : 0), n.anchor.yAligned = e.Y_BUTTONS_TOP, n.arrows.xOffset -= e.TOUCH_INPUT_DETECTED ? 2 : 0, n.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS - (e.TOUCH_INPUT_DETECTED ? 2 : 0), n.control.useKeyboard = !0, n.control.keys = [Engine.Keyboard.M], n.control.onPressedDelegate = n.onPressed, n
            }
            return __extends(i, t), i.prototype.onStepUpdate = function() {
                null != e.PauseButton.instance && (!(e.SceneFreezer.paused || e.Level.practice && e.Level.practiceFinished) && this.bounds.ena ? (this.control.useMouse = !1, this.control.useTouch = !1, this.bounds.ena = !1) : (e.SceneFreezer.paused || e.Level.practice && e.Level.practiceFinished) && !this.bounds.ena && (this.control.useMouse = !0, this.control.useTouch = !0, this.bounds.ena = !0))
            }, i.prototype.onPressed = function() {
                e.switchMusicMute(),
                this.fix()
            }, i.prototype.fix = function() {
                e.MUSIC_MUTED ? n[2 + (e.TOUCH_INPUT_DETECTED ? 1 : 0)].applyToSprite(this.bounds) : n[0 + (e.TOUCH_INPUT_DETECTED ? 1 : 0)].applyToSprite(this.bounds)
            }, i.prototype.onClearScene = function() {
                i.instance = null
            }, i
        }(e.Button);
    e.MusicButton = t
}(gam || (gam = {})),
function(e) {
    e.addAction("configure", function() {
        n = e.FrameSelector.complex("music button", e.Resources.tex[2], 160, 501)
    });
    var n,
        t = function(t) {
            function i() {
                var n = t.call(this) || this;
                return i.instance = n, n.bounds.ena = !0, n.bounds.pin = !0, n.fix(), n.anchor.xAlignBounds = Utils.AnchorAlignment.MIDDLE, n.anchor.xAlignView = Utils.AnchorAlignment.MIDDLE, n.anchor.yAlignBounds = Utils.AnchorAlignment.MIDDLE, n.anchor.yAlignView = Utils.AnchorAlignment.MIDDLE, n.anchor.xAligned = e.SoundButtonLevel.instance.anchor.xAligned - e.SoundButtonLevel.instance.bounds.wid - e.X_SEPARATION_BUTTONS_LEFT, n.anchor.yAligned = e.pauguiver + e.paumenver + e.paubutver, n.arrows.xOffset -= e.TOUCH_INPUT_DETECTED ? 2 : 0, n.arrows.yOffset = 7 - (e.TOUCH_INPUT_DETECTED ? 2 : 0), n.control.useKeyboard = !0, n.control.keys = [Engine.Keyboard.M], n.control.onPressedDelegate = n.onPressed, n
            }
            return __extends(i, t), i.prototype.onStepUpdate = function() {}, i.prototype.onReset = function() {
                this.bounds.ena = e.SceneFreezer.paused,
                this.control.useMouse = this.control.useTouch = e.SceneFreezer.paused
            }, i.prototype.swi = function() {
                this.bounds.ena = !this.bounds.ena,
                this.control.useMouse = this.control.useTouch = !this.control.useTouch
            }, i.prototype.onPressed = function() {
                e.switchMusicMute(),
                this.fix()
            }, i.prototype.fix = function() {
                e.MUSIC_MUTED ? n[2 + (e.TOUCH_INPUT_DETECTED ? 1 : 0)].applyToSprite(this.bounds) : n[0 + (e.TOUCH_INPUT_DETECTED ? 1 : 0)].applyToSprite(this.bounds)
            }, i.prototype.onClearScene = function() {
                i.instance = null
            }, i
        }(e.Button);
    e.MusicButtonLevel = t
}(gam || (gam = {})),
function(e) {
    e.addAction("configure", function() {
        n = e.FrameSelector.complex("pause button", e.Resources.tex[2], 0, 475)
    });
    var n,
        t = function(t) {
            function i() {
                var r = t.call(this) || this;
                return i.instance = r, r.bounds.ena = !0, r.control.enabled = !0, r.bounds.pin = !0, n[e.TOUCH_INPUT_DETECTED ? 1 : 0].applyToSprite(r.bounds), r.anchor.xAlignBounds = Utils.AnchorAlignment.END, r.anchor.xAlignView = Utils.AnchorAlignment.END, r.anchor.yAlignBounds = Utils.AnchorAlignment.START, r.anchor.yAlignView = Utils.AnchorAlignment.START, r.anchor.xAligned = -e.X_BUTTONS_LEFT + 1, r.anchor.yAligned = e.Y_BUTTONS_TOP, r.arrows.xOffset -= e.TOUCH_INPUT_DETECTED ? 2 : 0, r.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS - (e.TOUCH_INPUT_DETECTED ? 2 : 0), r.control.useKeyboard = !0, r.control.keys = [Engine.Keyboard.P], r.control.onPressedDelegate = r.onPressed, r
            }
            return __extends(i, t), i.prototype.onReset = function() {
                this.bounds.ena = !e.SceneFreezer.paused,
                this.control.enabled = !e.SceneFreezer.paused
            }, i.prototype.onPressed = function() {
                !e.SceneFreezer.stoped && (e.tipbut.instance.act || (e.SceneFreezer.switchPause(), this.bounds.ena = !1, this.control.enabled = !1, e.ResumeButtonPaused.instance.swi(), e.ResetButton.instance.swi(), e.ResetButtonPaused.instance.swi(), e.SoundButtonLevel.instance.swi(), e.MusicButtonLevel.instance.swi(), e.ExitButtonLevel.instance.swi()))
            }, i.prototype.swi = function() {
                this.bounds.ena = !this.bounds.ena
            }, i.prototype.onStepUpdate = function() {
                this.bounds.ena && !this.control.enabled && (this.control.enabled = !0)
            }, i.prototype.onDrawTextSuperBack = function() {
                e.SceneFreezer.paused || e.Level.practiceFinished || this.bounds.render()
            }, i.prototype.onDrawButtons = function() {
                (e.SceneFreezer.paused || e.Level.practiceFinished) && this.bounds.render()
            }, i.prototype.onClearScene = function() {
                i.instance = null
            }, i.instance = null, i
        }(e.Button);
    e.PauseButton = t
}(gam || (gam = {})),
function(e) {
    e.addAction("configure", function() {
        n = e.FrameSelector.complex("reset button", e.Resources.tex[2], 759, 305)
    });
    var n,
        t = function(t) {
            function i() {
                var n = t.call(this) || this;
                if (i.instance = n, n.bounds.ena = !0, n.bounds.pin = !0, n.fix(), n.anchor.xAlignBounds = Utils.AnchorAlignment.END, n.anchor.xAlignView = Utils.AnchorAlignment.END, n.anchor.yAlignBounds = Utils.AnchorAlignment.START, n.anchor.yAlignView = Utils.AnchorAlignment.START, n.anchor.xAligned = -e.X_BUTTONS_LEFT + 1 - e.PauseButton.instance.bounds.wid - e.X_SEPARATION_BUTTONS_LEFT, n.anchor.yAligned = e.Y_BUTTONS_TOP, n.arrows.xOffset -= e.TOUCH_INPUT_DETECTED ? 2 : 0, n.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS - (e.TOUCH_INPUT_DETECTED ? 2 : 0), n.control.useKeyboard = !0, n.control.keys = [Engine.Keyboard.R], e.Level.practice || e.Level.speedrun)
                    return n;
                for (var r = !0, o = 0; o < e.higtutres.indlev.length && r; o++)
                    r = r && e.Level.index != e.higtutres.indlev[o];
                return r || (e.higtutres.anc = n.bounds, Engine.System.addListenersFrom(e.higtutres)), n
            }
            return __extends(i, t), i.prototype.onReset = function() {
                this.bounds.ena = !e.SceneFreezer.paused,
                this.control.enabled = !e.SceneFreezer.paused
            }, i.prototype.onStepUpdate = function() {}, i.prototype.swi = function() {
                this.bounds.ena = !this.bounds.ena,
                this.control.enabled = !this.control.enabled
            }, i.prototype.onTimeUpdate = function() {
                this.arrows.arrowLeft.superback = !e.SceneFreezer.paused,
                this.arrows.arrowRight.superback = !e.SceneFreezer.paused
            }, i.prototype.onDrawTextSuperBack = function() {
                e.SceneFreezer.paused || e.Level.practiceFinished || this.bounds.render()
            }, i.prototype.onDrawButtons = function() {
                (e.SceneFreezer.paused || e.Level.practiceFinished) && this.bounds.render()
            }, i.prototype.fix = function() {
                n[e.TOUCH_INPUT_DETECTED ? 1 : 0].applyToSprite(this.bounds)
            }, i.prototype.onClearScene = function() {
                i.instance = null
            }, i
        }(e.Button);
    e.ResetButton = t
}(gam || (gam = {})),
function(e) {
    e.addAction("configure", function() {
        n = e.FrameSelector.complex("reset button", e.Resources.tex[2], 128, 475)
    });
    var n,
        t = function(t) {
            function i() {
                var n = t.call(this) || this;
                return i.instance = n, n.bounds.ena = !0, n.bounds.pin = !0, n.fix(), n.anchor.xAlignBounds = Utils.AnchorAlignment.MIDDLE, n.anchor.xAlignView = Utils.AnchorAlignment.MIDDLE, n.anchor.yAlignBounds = Utils.AnchorAlignment.MIDDLE, n.anchor.yAlignView = Utils.AnchorAlignment.MIDDLE, n.anchor.xAligned = e.ResumeButtonPaused.instance.anchor.xAligned - e.ResumeButtonPaused.instance.bounds.wid - e.X_SEPARATION_BUTTONS_LEFT, n.anchor.yAligned = e.pauguiver + e.paumenver + e.paubutver, n.arrows.xOffset -= e.TOUCH_INPUT_DETECTED ? 2 : 0, n.arrows.yOffset = 7 - (e.TOUCH_INPUT_DETECTED ? 2 : 0), n.control.useKeyboard = !0, n.control.keys = [Engine.Keyboard.R], n
            }
            return __extends(i, t), i.prototype.onReset = function() {
                this.bounds.ena = e.SceneFreezer.paused,
                this.control.enabled = e.SceneFreezer.paused
            }, i.prototype.onStepUpdate = function() {}, i.prototype.swi = function() {
                this.bounds.ena = !this.bounds.ena,
                this.control.enabled = !this.control.enabled
            }, i.prototype.onTimeUpdate = function() {
                this.arrows.arrowLeft.superback = !e.SceneFreezer.paused,
                this.arrows.arrowRight.superback = !e.SceneFreezer.paused
            }, i.prototype.onDrawTextSuperBack = function() {
                e.SceneFreezer.paused || e.Level.practiceFinished || this.bounds.render()
            }, i.prototype.onDrawButtons = function() {
                (e.SceneFreezer.paused || e.Level.practiceFinished) && this.bounds.render()
            }, i.prototype.fix = function() {
                n[e.TOUCH_INPUT_DETECTED ? 1 : 0].applyToSprite(this.bounds)
            }, i.prototype.onClearScene = function() {
                i.instance = null
            }, i
        }(e.Button);
    e.ResetButtonPaused = t
}(gam || (gam = {})),
function(e) {
    e.addAction("configure", function() {
        n = e.FrameSelector.complex("pause button", e.Resources.tex[2], 0, 550)
    });
    var n,
        t = new Engine.Sprite;
    t.ena = t.pin = !0;
    var i = 0,
        r = 1,
        o = 6,
        a = 2,
        s = function(s) {
            function l() {
                var i = s.call(this) || this;
                return l.instance = i, i.bounds.pin = !0, n[e.TOUCH_INPUT_DETECTED ? 1 : 0].applyToSprite(i.bounds), i.anchor.xAlignBounds = Utils.AnchorAlignment.MIDDLE, i.anchor.xAlignView = Utils.AnchorAlignment.MIDDLE, i.anchor.yAlignBounds = Utils.AnchorAlignment.MIDDLE, i.anchor.yAlignView = Utils.AnchorAlignment.MIDDLE, i.anchor.xAligned = 45.5 - (e.TOUCH_INPUT_DETECTED ? 1 : 0), i.anchor.yAligned = e.pauguiver + e.paumenver + e.paubutver, i.arrows.xOffset -= e.TOUCH_INPUT_DETECTED ? 1 : 0, i.arrows.yOffset = 7 - (e.TOUCH_INPUT_DETECTED ? 2 : 0), i.control.useKeyboard = !0, i.control.keys = [Engine.Keyboard.P], i.control.onPressedDelegate = i.onPressed, n[e.TOUCH_INPUT_DETECTED ? 3 : 2].applyToSprite(t), i
            }
            return __extends(l, s), l.prototype.onReset = function() {
                this.bounds.ena = e.SceneFreezer.paused,
                this.control.enabled = e.SceneFreezer.paused,
                i = 0,
                r = 1
            }, l.prototype.onPressed = function() {
                e.SceneFreezer.paused && !e.tipbut.instance.act && (e.SceneFreezer.switchPause(), e.Level.practice && e.Level.practiceFinished || (this.bounds.ena = !1, this.control.enabled = !1, e.PauseButton.instance.swi(), e.ResetButton.instance.swi(), e.ResetButtonPaused.instance.swi(), e.SoundButtonLevel.instance.swi(), e.MusicButtonLevel.instance.swi(), e.ExitButtonLevel.instance.swi()))
            }, l.prototype.swi = function() {
                this.bounds.ena = !this.bounds.ena,
                i = 0,
                r = 1
            }, l.prototype.onStepUpdate = function() {
                this.bounds.ena && !this.control.enabled && (this.control.enabled = !0)
            }, l.prototype.dra = function() {
                this.bounds.render(),
                this.bounds.ena && (i += r * o * Engine.System.deltaTime, r > 0 ? i >= a && (i = a, r *= -1) : i <= 0 && (i = 0, r *= -1), t.hor = this.bounds.hor + i, t.ver = this.bounds.ver, t.render())
            }, l.prototype.onDrawTextSuperBack = function() {
                e.SceneFreezer.paused || e.Level.practiceFinished || this.dra()
            }, l.prototype.onDrawButtons = function() {
                (e.SceneFreezer.paused || e.Level.practiceFinished) && this.dra()
            }, l.prototype.onClearScene = function() {
                l.instance = null
            }, l.instance = null, l
        }(e.Button);
    e.ResumeButtonPaused = s
}(gam || (gam = {})),
function(e) {
    e.addAction("configure", function() {
        n = e.FrameSelector.complex("reward button", e.Resources.tex[2], 254, 490)
    });
    var n,
        t = new Engine.Sprite;
    t.ena = t.pin = !0;
    var i = !1;
    function r() {
        if (e.datpro[e.REWCOM])
            new s;
        else {
            for (var n = 1; n < e.maxlev; n++)
                if (!e.levcom(n))
                    return;
            new e.RewardLockedButton
        }
    }
    e.makrewbut = r;
    var o = new Engine.Sprite;
    o.ena = o.pin = !0;
    var a = 0,
        s = function(r) {
            function s() {
                var n = r.call(this, new Engine.Sprite) || this;
                return s.instance = n, n.bounds.ena = !0, n.bounds.pin = !0, n.fix(), n.anchor.xAlignBounds = Utils.AnchorAlignment.START, n.anchor.xAlignView = Utils.AnchorAlignment.START, n.anchor.yAlignBounds = Utils.AnchorAlignment.START, n.anchor.yAlignView = Utils.AnchorAlignment.START, n.anchor.xAligned = e.X_BUTTONS_LEFT - 1, n.anchor.yAligned = e.Y_BUTTONS_TOP, n.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS - (e.TOUCH_INPUT_DETECTED ? 2 : 0), n.control.useKeyboard = !1, n.control.onPressedDelegate = n.onPressed, i = !e.TOUCH_PREFERRED, n
            }
            return __extends(s, r), s.prototype.onPressed = function() {
                e.pla.swigla(),
                this.fix()
            }, s.prototype.onViewUpdate = function() {
                if (i) {
                    n[e.datpro[e.REWACT] ? 1 : 0].applyToSprite(this.bounds),
                    this.anchor.xAlignBounds = Utils.AnchorAlignment.START,
                    this.anchor.xAlignView = Utils.AnchorAlignment.START,
                    this.anchor.yAlignBounds = Utils.AnchorAlignment.START,
                    this.anchor.yAlignView = Utils.AnchorAlignment.START,
                    this.anchor.xAligned = 0,
                    this.anchor.yAligned = 0,
                    this.arrows.xOffset = -7,
                    this.arrows.xOffset2 = -2,
                    this.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS - 2 + 4 + 1 - 2,
                    n[2].applyToSprite(t),
                    o.hor = this.bounds.hor + 14,
                    o.ver = this.bounds.ver + 12,
                    a = 0;
                    return
                }
                if (Engine.Renderer.ySizeView < Engine.Renderer.xSizeView) {
                    n[e.datpro[e.REWACT] ? 4 : 3].applyToSprite(this.bounds),
                    this.anchor.xAlignBounds = Utils.AnchorAlignment.END,
                    this.anchor.xAlignView = Utils.AnchorAlignment.END,
                    this.anchor.yAlignBounds = Utils.AnchorAlignment.START,
                    this.anchor.yAlignView = Utils.AnchorAlignment.START,
                    this.anchor.xAligned = -46,
                    this.anchor.yAligned = -1,
                    this.arrows.xOffset = -1,
                    this.arrows.xOffset2 = 0,
                    this.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS - 2 + 4 - 1,
                    n[5].applyToSprite(t),
                    t.hor = .5 * Engine.Renderer.xSizeView - 42,
                    t.ver = -(.5 * Engine.Renderer.ySizeView),
                    o.hor = this.bounds.hor + 7,
                    o.ver = this.bounds.ver + 12,
                    a = 1;
                    return
                }
                n[e.datpro[e.REWACT] ? 7 : 6].applyToSprite(this.bounds),
                this.anchor.xAlignBounds = Utils.AnchorAlignment.END,
                this.anchor.xAlignView = Utils.AnchorAlignment.END,
                this.anchor.yAlignBounds = Utils.AnchorAlignment.START,
                this.anchor.yAlignView = Utils.AnchorAlignment.START,
                this.anchor.xAligned = 0,
                this.anchor.yAligned = 30,
                this.arrows.xOffset = -18,
                this.arrows.xOffset2 = 2,
                this.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS - 2 + 4,
                n[2].applyToSprite(t),
                o.hor = this.bounds.hor + 24,
                o.ver = this.bounds.ver + 13,
                a = 2
            }, s.prototype.onStepUpdate = function() {
                this.fix()
            }, s.prototype.fix = function() {
                this.onViewUpdate()
            }, s.prototype.onDrawButtons = function() {
                t.render(),
                this.bounds.render(),
                e.pla.fra[42 + e.pla.sui * e.pla.suioff + .5 * e.pla.suioff + a].applyToSprite(o),
                o.setRGBA(1, 1, 1, e.datpro[e.REWACT] ? 1 : .4),
                o.render()
            }, s.prototype.onClearScene = function() {
                s.instance = null
            }, s
        }(e.Button);
    e.RewardButton = s
}(gam || (gam = {})),
function(e) {
    e.addAction("configure", function() {
        n = e.FrameSelector.complex("rewbutlev", e.Resources.tex[2], 509, 490)
    });
    var n,
        t = new Engine.Sprite;
    function i() {
        e.datpro[e.REWCOM] ? new a : new e.RewardButtonLevelLocked
    }
    t.ena = t.pin = !0,
    e.makrewbutlev = i;
    var r = new Engine.Sprite;
    r.ena = r.pin = !0;
    var o = !1,
        a = function(i) {
            function a() {
                var n = i.call(this, new Engine.Sprite) || this;
                return a.instance = n, n.bounds.ena = !0, n.bounds.pin = !0, n.fix(), n.anchor.xAlignBounds = Utils.AnchorAlignment.END, n.anchor.xAlignView = Utils.AnchorAlignment.END, n.anchor.yAlignBounds = Utils.AnchorAlignment.START, n.anchor.yAlignView = Utils.AnchorAlignment.START, n.anchor.xAligned = e.X_BUTTONS_LEFT - 1, n.anchor.yAligned = e.Y_BUTTONS_TOP, n.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS - (e.TOUCH_INPUT_DETECTED ? 2 : 0), n.control.useKeyboard = !1, n.control.onPressedDelegate = n.onPressed, o = !e.TOUCH_PREFERRED, n
            }
            return __extends(a, i), a.prototype.onPressed = function() {
                e.pla.swigla(),
                this.fix()
            }, a.prototype.onViewUpdate = function() {
                var i = Engine.Renderer.ySizeView < Engine.Renderer.xSizeView;
                if (!o && !i) {
                    n[5].applyToSprite(this.bounds),
                    this.anchor.xAlignBounds = Utils.AnchorAlignment.END,
                    this.anchor.xAlignView = Utils.AnchorAlignment.END,
                    this.anchor.yAlignBounds = Utils.AnchorAlignment.START,
                    this.anchor.yAlignView = Utils.AnchorAlignment.START,
                    this.anchor.xAligned = 1,
                    this.anchor.yAligned = 0,
                    this.arrows.xOffset = -18.5,
                    this.arrows.xOffset2 = 2,
                    this.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS - 2 + 4 + 1 - 2,
                    n[2].applyToSprite(t),
                    r.hor = this.bounds.hor + 14 + 8 + 2.5,
                    r.ver = this.bounds.ver + 12 - .5;
                    return
                }
                n[e.datpro[e.REWACT] ? 1 : 0].applyToSprite(this.bounds),
                this.anchor.xAlignBounds = Utils.AnchorAlignment.END,
                this.anchor.xAlignView = Utils.AnchorAlignment.END,
                this.anchor.yAlignBounds = Utils.AnchorAlignment.START,
                this.anchor.yAlignView = Utils.AnchorAlignment.START,
                this.anchor.xAligned = 1,
                this.anchor.yAligned = 0,
                this.arrows.xOffset = -8,
                this.arrows.xOffset2 = 1,
                this.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS - 2 + 4 + 1 - 2,
                n[2].applyToSprite(t),
                r.hor = this.bounds.hor + 14 + 1,
                r.ver = this.bounds.ver + 12
            }, a.prototype.onStepUpdate = function() {
                this.control.enabled = e.SceneFreezer.paused || e.Level.practice && e.Level.practiceFinished,
                this.fix()
            }, a.prototype.fix = function() {
                this.onViewUpdate()
            }, a.prototype.onDrawButtons = function() {
                (e.SceneFreezer.paused || e.Level.practice && e.Level.practiceFinished) && (t.render(), this.bounds.render(), e.pla.fra[48 + e.pla.sui * e.pla.suioff + .5 * e.pla.suioff].applyToSprite(r), r.setRGBA(1, 1, 1, e.datpro[e.REWACT] ? 1 : .4), r.render())
            }, a.prototype.onClearScene = function() {
                a.instance = null
            }, a
        }(e.Button);
    e.RewardButtonLevel = a
}(gam || (gam = {})),
function(e) {
    e.addAction("configure", function() {
        n = e.FrameSelector.complex("rewbutlevloc", e.Resources.tex[2], 509, 518)
    });
    var n,
        t = new Engine.Sprite;
    t.ena = t.pin = !0;
    var i = !1,
        r = function(r) {
            function o() {
                var n = r.call(this, new Engine.Sprite) || this;
                return o.instance = n, n.bounds.ena = !0, n.bounds.pin = !0, n.fix(), n.anchor.xAlignBounds = Utils.AnchorAlignment.END, n.anchor.xAlignView = Utils.AnchorAlignment.END, n.anchor.yAlignBounds = Utils.AnchorAlignment.START, n.anchor.yAlignView = Utils.AnchorAlignment.START, n.anchor.xAligned = e.X_BUTTONS_LEFT - 1, n.anchor.yAligned = e.Y_BUTTONS_TOP, n.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS - (e.TOUCH_INPUT_DETECTED ? 2 : 0), n.control.useKeyboard = !1, n.arrows.enabled = !1, i = !e.TOUCH_PREFERRED, n
            }
            return __extends(o, r), o.prototype.onViewUpdate = function() {
                var r = Engine.Renderer.ySizeView < Engine.Renderer.xSizeView;
                if (!i && !r) {
                    n[5].applyToSprite(this.bounds),
                    this.anchor.xAlignBounds = Utils.AnchorAlignment.END,
                    this.anchor.xAlignView = Utils.AnchorAlignment.END,
                    this.anchor.yAlignBounds = Utils.AnchorAlignment.START,
                    this.anchor.yAlignView = Utils.AnchorAlignment.START,
                    this.anchor.xAligned = 1,
                    this.anchor.yAligned = 0,
                    this.arrows.xOffset = -18.5,
                    this.arrows.xOffset2 = 2,
                    this.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS - 2 + 4 + 1 - 2,
                    n[2].applyToSprite(t);
                    return
                }
                n[e.datpro[e.REWACT] ? 1 : 0].applyToSprite(this.bounds),
                this.anchor.xAlignBounds = Utils.AnchorAlignment.END,
                this.anchor.xAlignView = Utils.AnchorAlignment.END,
                this.anchor.yAlignBounds = Utils.AnchorAlignment.START,
                this.anchor.yAlignView = Utils.AnchorAlignment.START,
                this.anchor.xAligned = 1,
                this.anchor.yAligned = 0,
                this.arrows.xOffset = -8,
                this.arrows.xOffset2 = 1,
                this.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS - 2 + 4 + 1 - 2,
                n[2].applyToSprite(t)
            }, o.prototype.onStepUpdate = function() {
                this.control.enabled = e.SceneFreezer.paused || e.Level.practice && e.Level.practiceFinished,
                this.fix()
            }, o.prototype.fix = function() {
                this.onViewUpdate()
            }, o.prototype.onDrawButtons = function() {
                (e.SceneFreezer.paused || e.Level.practice && e.Level.practiceFinished) && (t.render(), this.bounds.render())
            }, o.prototype.onClearScene = function() {
                o.instance = null
            }, o
        }(e.Button);
    e.RewardButtonLevelLocked = r
}(gam || (gam = {})),
function(e) {
    e.addAction("configure", function() {
        n = e.FrameSelector.complex("reward locked button", e.Resources.tex[2], 254, 518)
    });
    var n,
        t = new Engine.Sprite;
    t.ena = t.pin = !0;
    var i = !1,
        r = function(r) {
            function o() {
                var n = r.call(this, new Engine.Sprite) || this;
                return o.instance = n, n.bounds.ena = !0, n.bounds.pin = !0, n.control.enabled = !1, n.fix(), n.anchor.xAlignBounds = Utils.AnchorAlignment.START, n.anchor.xAlignView = Utils.AnchorAlignment.START, n.anchor.yAlignBounds = Utils.AnchorAlignment.START, n.anchor.yAlignView = Utils.AnchorAlignment.START, n.anchor.xAligned = e.X_BUTTONS_LEFT - 1, n.anchor.yAligned = e.Y_BUTTONS_TOP, n.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS - (e.TOUCH_INPUT_DETECTED ? 2 : 0), n.control.useKeyboard = !1, i = !e.TOUCH_PREFERRED, n
            }
            return __extends(o, r), o.prototype.onViewUpdate = function() {
                if (i) {
                    n[e.datpro[e.REWACT] ? 1 : 0].applyToSprite(this.bounds),
                    this.anchor.xAlignBounds = Utils.AnchorAlignment.START,
                    this.anchor.xAlignView = Utils.AnchorAlignment.START,
                    this.anchor.yAlignBounds = Utils.AnchorAlignment.START,
                    this.anchor.yAlignView = Utils.AnchorAlignment.START,
                    this.anchor.xAligned = 0,
                    this.anchor.yAligned = 0,
                    this.arrows.xOffset = -8,
                    this.arrows.xOffset2 = -1,
                    this.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS - 2 + 4 + 1 - 2,
                    n[2].applyToSprite(t);
                    return
                }
                if (Engine.Renderer.ySizeView < Engine.Renderer.xSizeView) {
                    n[e.datpro[e.REWACT] ? 4 : 3].applyToSprite(this.bounds),
                    this.anchor.xAlignBounds = Utils.AnchorAlignment.END,
                    this.anchor.xAlignView = Utils.AnchorAlignment.END,
                    this.anchor.yAlignBounds = Utils.AnchorAlignment.START,
                    this.anchor.yAlignView = Utils.AnchorAlignment.START,
                    this.anchor.xAligned = -46,
                    this.anchor.yAligned = -1,
                    this.arrows.xOffset = -1,
                    this.arrows.xOffset2 = 0,
                    this.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS - 2 + 4 - 1,
                    n[5].applyToSprite(t),
                    t.hor = .5 * Engine.Renderer.xSizeView - 42,
                    t.ver = -(.5 * Engine.Renderer.ySizeView);
                    return
                }
                n[e.datpro[e.REWACT] ? 7 : 6].applyToSprite(this.bounds),
                this.anchor.xAlignBounds = Utils.AnchorAlignment.END,
                this.anchor.xAlignView = Utils.AnchorAlignment.END,
                this.anchor.yAlignBounds = Utils.AnchorAlignment.START,
                this.anchor.yAlignView = Utils.AnchorAlignment.START,
                this.anchor.xAligned = 0,
                this.anchor.yAligned = 30,
                this.arrows.xOffset = -18,
                this.arrows.xOffset2 = 2,
                this.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS - 2 + 4,
                n[2].applyToSprite(t)
            }, o.prototype.onStepUpdate = function() {
                this.fix()
            }, o.prototype.fix = function() {
                this.onViewUpdate()
            }, o.prototype.onDrawButtons = function() {
                t.render(),
                this.bounds.render()
            }, o.prototype.onClearScene = function() {
                o.instance = null
            }, o
        }(e.Button);
    e.RewardLockedButton = r
}(gam || (gam = {})),
function(e) {
    e.addAction("configure", function() {
        n = e.FrameSelector.complex("sound button", e.Resources.tex[2], 850, 118)
    });
    var n,
        t = function(t) {
            function i() {
                var n = t.call(this) || this;
                return i.instance = n, n.bounds.ena = !0, n.bounds.pin = !0, n.fix(), n.anchor.xAlignBounds = Utils.AnchorAlignment.END, n.anchor.xAlignView = Utils.AnchorAlignment.END, n.anchor.yAlignBounds = Utils.AnchorAlignment.START, n.anchor.yAlignView = Utils.AnchorAlignment.START, n.anchor.xAligned = -e.X_BUTTONS_LEFT + 1 - e.MusicButton.instance.bounds.wid - e.X_SEPARATION_BUTTONS_LEFT - (null != e.PauseButton.instance ? e.PauseButton.instance.bounds.wid + e.X_SEPARATION_BUTTONS_LEFT : 0) - (null != e.ResetButton.instance ? e.ResetButton.instance.bounds.wid + e.X_SEPARATION_BUTTONS_LEFT : 0) - (e.TOUCH_INPUT_DETECTED ? 1 : 0), n.anchor.yAligned = e.Y_BUTTONS_TOP, n.arrows.xOffset -= e.TOUCH_INPUT_DETECTED ? 2 : 0, n.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS - (e.TOUCH_INPUT_DETECTED ? 2 : 0), n.control.useKeyboard = !0, n.control.keys = [Engine.Keyboard.N], n.control.onPressedDelegate = n.onPressed, n
            }
            return __extends(i, t), i.prototype.onStepUpdate = function() {
                null != e.PauseButton.instance && (!(e.SceneFreezer.paused || e.Level.practice && e.Level.practiceFinished) && this.bounds.ena ? (this.control.useMouse = !1, this.control.useTouch = !1, this.bounds.ena = !1) : (e.SceneFreezer.paused || e.Level.practice && e.Level.practiceFinished) && !this.bounds.ena && (this.control.useMouse = !0, this.control.useTouch = !0, this.bounds.ena = !0))
            }, i.prototype.onPressed = function() {
                e.switchSoundMute(),
                this.fix()
            }, i.prototype.fix = function() {
                e.SOUND_MUTED ? n[2 + (e.TOUCH_INPUT_DETECTED ? 1 : 0)].applyToSprite(this.bounds) : n[0 + (e.TOUCH_INPUT_DETECTED ? 1 : 0)].applyToSprite(this.bounds)
            }, i.prototype.onClearScene = function() {
                i.instance = null
            }, i
        }(e.Button);
    e.SoundButton = t
}(gam || (gam = {})),
function(e) {
    e.addAction("configure", function() {
        n = e.FrameSelector.complex("sound button", e.Resources.tex[2], 80, 501)
    });
    var n,
        t = function(t) {
            function i() {
                var n = t.call(this) || this;
                return i.instance = n, n.bounds.ena = !0, n.bounds.pin = !0, n.fix(), n.anchor.xAlignBounds = Utils.AnchorAlignment.MIDDLE, n.anchor.xAlignView = Utils.AnchorAlignment.MIDDLE, n.anchor.yAlignBounds = Utils.AnchorAlignment.MIDDLE, n.anchor.yAlignView = Utils.AnchorAlignment.MIDDLE, n.anchor.xAligned = e.ResetButtonPaused.instance.anchor.xAligned - e.ResetButtonPaused.instance.bounds.wid - e.X_SEPARATION_BUTTONS_LEFT, n.anchor.yAligned = e.pauguiver + e.paumenver + e.paubutver, n.arrows.xOffset -= e.TOUCH_INPUT_DETECTED ? 2 : 0, n.arrows.yOffset = 7 - (e.TOUCH_INPUT_DETECTED ? 2 : 0), n.control.useKeyboard = !0, n.control.keys = [Engine.Keyboard.N], n.control.onPressedDelegate = n.onPressed, n
            }
            return __extends(i, t), i.prototype.onStepUpdate = function() {}, i.prototype.onReset = function() {
                this.bounds.ena = e.SceneFreezer.paused,
                this.control.useMouse = this.control.useTouch = e.SceneFreezer.paused
            }, i.prototype.swi = function() {
                this.bounds.ena = !this.bounds.ena,
                this.control.useMouse = this.control.useTouch = !this.control.useTouch
            }, i.prototype.onPressed = function() {
                e.switchSoundMute(),
                this.fix()
            }, i.prototype.fix = function() {
                e.SOUND_MUTED ? n[2 + (e.TOUCH_INPUT_DETECTED ? 1 : 0)].applyToSprite(this.bounds) : n[0 + (e.TOUCH_INPUT_DETECTED ? 1 : 0)].applyToSprite(this.bounds)
            }, i.prototype.onClearScene = function() {
                i.instance = null
            }, i
        }(e.Button);
    e.SoundButtonLevel = t
}(gam || (gam = {})),
function(e) {
    var n,
        t = 1,
        i = 0;
    function r() {
        e.LevelAdLoader.hide(),
        null != a.instance && (a.instance.unl = !0, e.dattip[e.Level.index] = 1, e.pla.tas.ski && e.LevelSaveManager.skipRewardSave(), e.savedat(), a.instance.fix(), a.instance.onViewUpdate(), a.instance.arrows.enabled = !1, e.pla.tas.req = !0)
    }
    function o() {
        e.LevelAdLoader.hide(!0),
        a.instance.advtri = !1
    }
    e.addAction("configure", function() {
        n = e.FrameSelector.complex("tipbut", e.Resources.tex[2], 55, 434)
    }),
    e.begtipadv = function() {
        setTimeout(r, 2e3)
    },
    e.endtipadv = r,
    e.faitipadv = o;
    var a = function(r) {
        function o() {
            var n = r.call(this, new Engine.Sprite) || this;
            return n.unl = !1, n.act = !1, n.dis = !1, n.advtri = !1, o.instance = n, n.unl = e.pla.tas.rec || 1 == e.dattip[e.Level.index], n.bounds.ena = !0, n.bounds.pin = !0, n.fix(), n.control.onPressedDelegate = n.onPressed, n.control.url = "", n.control.onLinkTrigger = n.onAd, i = 0, n
        }
        return __extends(o, r), o.prototype.chedis = function() {
            if (e.Level.speedrun || e.Level.practice) {
                this.dis = !0;
                return
            }
            !this.unl && !e.pla.tas.rec && (this.dis = i < t, i++)
        }, o.prototype.onReset = function() {
            o.instance.advtri = !1
        }, o.prototype.onStart = function() {
            this.arrows.enabled = !0,
            this.chedis(),
            this.fix()
        }, o.prototype.onViewUpdate = function() {
            var t = Engine.Renderer.ySizeView < Engine.Renderer.xSizeView;
            if (!e.TOUCH_PREFERRED || t) {
                this.anchor.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
                this.anchor.xAlignView = Utils.AnchorAlignment.MIDDLE,
                this.anchor.yAlignBounds = Utils.AnchorAlignment.START,
                this.anchor.yAlignView = Utils.AnchorAlignment.START,
                this.anchor.xAligned = 0,
                this.anchor.yAligned = 0,
                this.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS,
                n[(this.unl ? 1 : 0) + (e.pla.tas.ski ? 2 : 0)].applyToSprite(this.bounds),
                this.arrows.xOffset = -7 - (this.unl, 0),
                this.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS + 2 - (this.unl, 2);
                return
            }
            this.anchor.xAlignBounds = Utils.AnchorAlignment.END,
            this.anchor.xAlignView = Utils.AnchorAlignment.END,
            this.anchor.yAlignBounds = Utils.AnchorAlignment.START,
            this.anchor.yAlignView = Utils.AnchorAlignment.START,
            this.anchor.xAligned = 1,
            this.anchor.yAligned = 36 - (this.unl ? 1 : 0),
            this.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS,
            n[(this.unl ? 1 : 0) + (e.pla.tas.ski ? 2 : 0) + 4].applyToSprite(this.bounds),
            this.arrows.xOffset = -7 - (this.unl ? 5 : 0),
            this.arrows.xOffset2 = 1,
            this.arrows.yOffset = e.Y_ARROWS_GAME_BUTTONS + 2 - (this.unl, 2) + 2 - (this.unl ? 1 : 0)
        }, o.prototype.onPressed = function() {
            this.unl && (e.pla.tas.req = !0, o.instance.arrows.enabled = !1)
        }, o.prototype.onAd = function() {
            !o.instance.unl && !e.pla.tas.req && null == e.Scene.nextSceneClass && (e.LevelAdLoader.show(!1), o.instance.advtri = !0, e.begtipadv())
        }, o.prototype.onStepUpdate = function() {
            e.Level.speedrun || e.Level.practice || e.pla.tas.act || this.dis ? !this.bounds.ena || (this.control.useMouse = !1, this.control.useTouch = !1, this.bounds.ena = !1) : this.bounds.ena || (this.control.useMouse = !0, this.control.useTouch = !0, this.bounds.ena = !0)
        }, o.prototype.fix = function() {
            this.onViewUpdate(),
            this.onStepUpdate()
        }, o.prototype.onDrawButtons = function() {
            e.pla.tas.req || (this.fix(), this.bounds.render())
        }, o.prototype.onClearScene = function() {
            o.instance = null
        }, o
    }(e.Button);
    e.tipbut = a
}(gam || (gam = {})),
function(e) {
    e.LEVEL_TEXT_UNPAUSED_ALPHA = .5,
    e.LEVEL_TEXT_UNPAUSED_OFFSET = -24;
    var n = function(n) {
        function t() {
            var t = n.call(this) || this;
            return t.text = new Utils.Text, t.text.font = e.FontManager.ena, t.text.scale = .25, t.text.pinned = !0, t.text.str = "LEVEL " + e.Level.index, t.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE, t.text.xAlignView = Utils.AnchorAlignment.MIDDLE, t.text.yAlignBounds = Utils.AnchorAlignment.START, t.text.yAlignView = Utils.AnchorAlignment.START, t.text.xAligned = e.Level.index < 100 ? 0 : -2, t.text.yAligned = e.Y_BUTTONS_TOP + 2.5, e.TOUCH_PREFERRED, t.fix(), t.onStepUpdate(), t
        }
        return __extends(t, n), t.prototype.fix = function() {}, t.prototype.onStepUpdate = function() {
            !(e.SceneFreezer.paused || e.Level.practice && e.Level.practiceFinished) && this.text.enabled ? this.text.enabled = !1 : (e.SceneFreezer.paused || e.Level.practice && e.Level.practiceFinished) && !this.text.enabled && (this.text.enabled = !1, this.fix())
        }, t.prototype.onViewUpdate = function() {
            this.fix()
        }, t.prototype.onDrawUIDialogs = function() {}, t
    }(Engine.Entity);
    e.LevelText = n
}(gam || (gam = {})),
function(e) {
    e.LEVEL_TEXT_UNPAUSED_ALPHA = .5,
    e.LEVEL_TEXT_UNPAUSED_OFFSET = -24;
    var n = function(n) {
        function t() {
            var t = n.call(this) || this;
            return t.text = new Utils.Text, t.text.font = e.FontManager.ena, t.text.scale = .25, t.text.enabled = !0, t.text.pinned = !0, t.text.str = "LEVEL " + e.Level.index, t.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE, t.text.xAlignView = Utils.AnchorAlignment.MIDDLE, t.text.yAlignBounds = Utils.AnchorAlignment.START, t.text.yAlignView = Utils.AnchorAlignment.START, t.text.xAligned = e.Level.index < 100 ? 0 : -2, t.text.yAligned = e.Y_BUTTONS_TOP + 2.5, e.TOUCH_PREFERRED, t.fix(), t.onStepUpdate(), t
        }
        return __extends(t, n), t.prototype.fix = function() {
            if (Engine.Renderer.xSizeView > 360)
                this.text.xAlignView = Utils.AnchorAlignment.MIDDLE,
                this.text.xAligned = e.Level.index < 100 ? 0 : -2;
            else {
                this.text.xAlignView = Utils.AnchorAlignment.START;
                var n = e.X_BUTTONS_LEFT + e.MusicButton.instance.bounds.wid + e.X_SEPARATION_BUTTONS_LEFT + e.SoundButton.instance.bounds.wid + e.X_SEPARATION_BUTTONS_LEFT + e.PauseButton.instance.bounds.wid + e.X_SEPARATION_BUTTONS_LEFT + e.ResetButton.instance.bounds.wid,
                    t = Engine.Renderer.xSizeView - e.X_BUTTONS_LEFT - e.ExitButtonLevel.instance.bounds.wid;
                this.text.xAligned = n + (t - n) * .5
            }
        }, t.prototype.onStepUpdate = function() {
            !e.SceneFreezer.paused && this.text.enabled ? this.text.enabled = !1 : e.SceneFreezer.paused && !this.text.enabled && (this.text.enabled = !0, this.fix())
        }, t.prototype.onViewUpdate = function() {
            this.fix()
        }, t.prototype.onDrawUIDialogs = function() {}, t
    }(Engine.Entity);
    e.SpeedrunLevelText = n
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            Engine.System.addListenersFrom(e.LevelRealTimer)
        }
        function i() {
            n.ste = 0
        }
        function r() {
            !e.goa.win && !e.pla.los && !e.SceneFreezer.stopedWitoutPause && ++n.ste
        }
        n.preserved = !1,
        n.mak = t,
        n.onReset = i,
        n.onStepUpdate = r
    }(n = e.LevelRealTimer || (e.LevelRealTimer = {}))
}(gam || (gam = {})),
function(e) {
    var n = null,
        t = function(t) {
            function i() {
                var n = t.call(this) || this;
                return n.requirePauseSwitch = !1, n.paused = !1, e.Scene.instance instanceof e.Level || (n.paused = !1, n.requirePauseSwitch = !1), n
            }
            return __extends(i, t), Object.defineProperty(i, "instance", {
                get: function() {
                    return n
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(i, "paused", {
                get: function() {
                    return n.paused
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(i, "stoped", {
                get: function() {
                    return null != e.Scene.nextSceneClass || n.paused || e.SceneOrientator.blocked || null != e.LevelAdLoader.instance && e.LevelAdLoader.blocked
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(i, "stopedWitoutPause", {
                get: function() {
                    return null != e.Scene.nextSceneClass || e.SceneOrientator.blocked || null != e.LevelAdLoader.instance && e.LevelAdLoader.blocked
                },
                enumerable: !1,
                configurable: !0
            }), i.switchPause = function() {
                n.requirePauseSwitch = !n.requirePauseSwitch
            }, i.init = function() {
                n = new i
            }, i.prototype.onReset = function() {
                this.paused = !1
            }, i.prototype.onStepUpdate = function() {
                this.requirePauseSwitch && (this.paused = !this.paused, this.requirePauseSwitch = !1)
            }, i.prototype.onClearScene = function() {
                this.paused = !1,
                n = null
            }, i
        }(Engine.Entity);
    e.SceneFreezer = t
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.gamcou = 0,
        e.addAction("loadgame", function() {
            n.gamcou = e.loanum("goacou", 0)
        }),
        e.addAction("savegame", function() {
            e.savnumarr("goacou", [n.gamcou])
        }),
        n.win = !1,
        n.haswon = !1,
        n.skiena = !1;
        var t,
            i,
            r,
            o = 32,
            a = 8,
            s = [],
            l = [];
        function c(t) {
            s[t] = new e.Emission.Emitter(n.coipar, 8),
            s[t].sizeEmission = 4,
            s[t].x = n.def[t].instance.x,
            s[t].y = n.def[t].instance.y - .5,
            l[t] = new e.Emission.Emitter(e.goaildpar, 60),
            l[t].emissionSteps = 3
        }
        function u() {
            n.navdis = !1,
            t = 0,
            i = 0,
            r = 0,
            n.win = !1,
            n.haswon = !1;
            for (var e = 0; e < n.cou; e++)
                n.box[e].ena = !0,
                l[e].x = n.box[e].hor,
                l[e].y = n.box[e].ver,
                l[e].sizeEmission = 1
        }
        function d() {
            n.navdis = !0,
            e.ResetButton.instance.control.enabled = !1,
            e.PauseButton.instance.control.enabled = !1,
            e.SceneFreezer.instance.requirePauseSwitch = !1,
            "reset" == e.Scene.nextSceneClass && (e.Scene.nextSceneClass = null)
        }
        function p(r, a) {
            void 0 === r && (r = 0),
            void 0 === a && (a = 0),
            e.SceneFade.speed = r,
            e.Level.instance.stepsWait = a,
            t = n.cou,
            n.win = !0,
            n.haswon = !0,
            i = o
        }
        function f() {
            for (var i = 0; i < n.cou; i++)
                !e.pla.hur && !e.pla.los && n.box[i].ena && n.box[i].collideAgainst(e.pla.box) && (n.box[i].ena = !1, n.ani[i].off = a, s[i].emittChunk(), l[i].sizeEmission = 0, t++, n.gamcou++, e.plasfx(n.sfxgot))
        }
        function h() {
            n.skiena && Engine.Keyboard.pressed("s") && (t = n.cou, n.win = !0, n.haswon = !0, i = o),
            r--,
            t != n.cou || e.pla.los || e.pla.hur || (n.win = !0, n.haswon = i++ >= o)
        }
        function g() {
            for (var e = 0; e < n.cou; e++)
                for (var t = 0; t < l[e].particles.length; t++)
                    l[e].particles[t].sprite.render()
        }
        function $() {
            n.win = !1,
            n.haswon = !1
        }
        n.sfxgot = -1,
        n.navdis = !1,
        n.makgot = c,
        n.resgot = u,
        n.disnav = d,
        n.spegot = p,
        n.ovegot = f,
        e.addAction("inibui", function() {
            if (n.skiena)
                for (var e = 0; e < 200; e++)
                    console.error("SKIP LEVEL BUTTON ENABLED" + e)
        }),
        n.stegot = h,
        n.dragot = g,
        n.clegot = $
    }(n = e.goa || (e.goa = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.preserved = !1;
        var t,
            i,
            r,
            o,
            a = new Engine.Sprite;
        function s(e) {
            if (0 == e)
                return "^ _0.00";
            var n = h(e);
            return "." == n[1] && (n = "_" + n), "^ " + n
        }
        function l() {
            e.Level.timatt ? (t.str = s(e.pla.levstenor[e.Level.index]), i.str = s(e.pla.levstehar[e.Level.index]), t.setRGBA(1, 1, 1, 1), i.setRGBA(1, 1, 1, 1), t.font = e.Level.speedrun ? e.FontManager.inc : e.FontManager.ena, i.font = e.Level.speedrun ? e.FontManager.inc : e.FontManager.ena) : t.str = 0 == e.Level.countStepsSpeedrun ? "0.00" : h(e.Level.countStepsSpeedrun)
        }
        function c() {
            Engine.System.addListenersFrom(e.LevelTimer),
            (t = new Utils.Text).font = e.Level.speedrun ? e.FontManager.inc : e.FontManager.ena,
            t.scale = .25,
            t.pinned = !0,
            (i = new Utils.Text).font = e.Level.speedrun ? e.FontManager.inc : e.FontManager.ena,
            i.scale = .25,
            i.enabled = e.Level.practice && e.Level.timatt,
            i.pinned = !0,
            l(),
            t.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            t.xAlignView = Utils.AnchorAlignment.MIDDLE,
            t.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            t.yAlignView = Utils.AnchorAlignment.MIDDLE,
            t.xAligned = 0,
            t.enabled = !0,
            i.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            i.xAlignView = Utils.AnchorAlignment.MIDDLE,
            i.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            i.yAlignView = Utils.AnchorAlignment.MIDDLE,
            i.xAligned = 0,
            i.enabled = !0,
            p()
        }
        function u() {
            return "4" == e.dataLevels[e.Level.index] || n.ste <= e.pla.levstehar[e.Level.index] ? "4" : "3" == e.dataLevels[e.Level.index] || n.ste <= e.pla.levstenor[e.Level.index] ? "3" : e.dataLevels[e.Level.index]
        }
        function d() {
            n.ste = 0,
            t.front = e.SceneFreezer.paused,
            i.front = e.SceneFreezer.paused,
            l()
        }
        function p() {
            if (r = e.SceneFreezer.paused, !e.TOUCH_PREFERRED) {
                o[e.Level.speedrun || e.Level.practice && e.Level.timatt ? 3 : 0].applyToSprite(a),
                a.hor = 0,
                a.ver = -(.5 * Engine.Renderer.ySizeView),
                t.enabled = !0,
                t.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
                t.xAlignView = Utils.AnchorAlignment.MIDDLE,
                t.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
                t.yAlignView = Utils.AnchorAlignment.MIDDLE,
                t.xAligned = 0,
                t.yAligned = -(.5 * Engine.Renderer.ySizeView - 5 - 7 + 7 - .5) - 1 + (e.Level.speedrun ? 8 : 0),
                i.enabled = e.Level.practice && e.Level.timatt,
                i.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
                i.xAlignView = Utils.AnchorAlignment.MIDDLE,
                i.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
                i.yAlignView = Utils.AnchorAlignment.MIDDLE,
                i.xAligned = 0,
                i.yAligned = -(.5 * Engine.Renderer.ySizeView - 5 - 7 + 7 - .5) - 1 + (e.Level.speedrun ? 8 : 0) + 8 + 0;
                return
            }
            if (Engine.Renderer.ySizeView < Engine.Renderer.xSizeView) {
                o[1].applyToSprite(a),
                a.hor = 0,
                a.ver = -(.5 * Engine.Renderer.ySizeView),
                t.enabled = !0,
                t.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
                t.xAlignView = Utils.AnchorAlignment.MIDDLE,
                t.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
                t.yAlignView = Utils.AnchorAlignment.MIDDLE,
                t.xAligned = 0,
                t.yAligned = -(.5 * Engine.Renderer.ySizeView - 5 - 7 + 7 - .5) - 1 + 8 - (e.Level.practice && e.Level.timatt ? 8 : 0),
                i.enabled = e.Level.practice && e.Level.timatt,
                i.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
                i.xAlignView = Utils.AnchorAlignment.MIDDLE,
                i.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
                i.yAlignView = Utils.AnchorAlignment.MIDDLE,
                i.xAligned = 0,
                i.yAligned = -(.5 * Engine.Renderer.ySizeView - 5 - 7 + 7 - .5) - 1 + 8;
                return
            }
            o[2].applyToSprite(a),
            a.hor = .5 * Engine.Renderer.xSizeView,
            a.ver = -(.5 * Engine.Renderer.ySizeView) + 10 + 10 - 1,
            t.enabled = !0,
            t.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            t.xAlignView = Utils.AnchorAlignment.END,
            t.yAlignBounds = Utils.AnchorAlignment.START,
            t.yAlignView = Utils.AnchorAlignment.START,
            t.xAligned = -22.5,
            t.yAligned = 32 - (e.Level.practice && e.Level.timatt ? 9 : 0),
            i.enabled = e.Level.practice && e.Level.timatt,
            i.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            i.xAlignView = Utils.AnchorAlignment.END,
            i.yAlignBounds = Utils.AnchorAlignment.START,
            i.yAlignView = Utils.AnchorAlignment.START,
            i.xAligned = -22.5,
            i.yAligned = 32
        }
        function f() {
            if (e.Level.timatt) {
                if (e.pla.inpdet && !e.goa.win && !e.pla.los && !e.SceneFreezer.stoped) {
                    n.ste++;
                    var o = e.pla.levstenor[e.Level.index] - n.ste;
                    (o < 0 || n.ste >= e.pla.levstenor[e.Level.index]) && (o = 0, t.font = e.FontManager.dis, e.pla.hur = !0),
                    t.str = s(o),
                    ((o = e.pla.levstehar[e.Level.index] - n.ste) < 0 || n.ste >= e.pla.levstehar[e.Level.index]) && (o = 0, i.font = e.FontManager.dis),
                    i.str = s(o)
                }
            } else
                e.goa.win || e.pla.los || e.SceneFreezer.stopedWitoutPause || (n.ste++, t.str = h(n.ste));
            r != e.SceneFreezer.paused && p()
        }
        function h(e) {
            var n = "0";
            if (e > 0) {
                var t = new Int32Array([e / 60]);
                if (t[0] <= 9999) {
                    var i = new Int32Array([(e - 60 * t[0]) * 1e3 * (1 / 60)]);
                    n = t[0] + ".",
                    i[0] < 10 ? n += "00" + i[0] : i[0] < 100 ? n += "0" + i[0] : n += i[0]
                }
                n = n.substring(0, n.length - 1)
            }
            return n
        }
        function g() {
            e.LevelPauseUI.instance.text.str = (e.Level.timatt ? "4" == u() ? "^ - " : "+ - " : "") + "LEVEL TIME: " + h(n.ste) + (e.Level.timatt ? " - #" : "")
        }
        function $() {
            e.LevelPauseUI.fixStr()
        }
        function v() {
            a.render()
        }
        a.ena = a.pin = !0,
        e.addAction("configure", function() {
            o = e.FrameSelector.complex("timatt", e.Resources.tex[2], 241, 762)
        }),
        n.mak = c,
        n.flaval = u,
        n.onReset = d,
        n.onViewUpdate = p,
        n.onStepUpdate = f,
        n.getTextValue = h,
        n.goalReached = g,
        n.fixOnReset = $,
        n.onDrawButtons = v
    }(n = e.LevelTimer || (e.LevelTimer = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.preserved = !1;
        var t,
            i,
            r,
            o = new Engine.Sprite;
        function a() {
            Engine.System.addListenersFrom(e.LevelUnpausedText),
            (i = new Utils.Text).font = e.FontManager.ena,
            i.scale = .25,
            i.enabled = !0,
            i.pinned = !0,
            i.str = "LEVEL " + e.Level.index,
            i.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            i.xAlignView = Utils.AnchorAlignment.MIDDLE,
            i.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            i.yAlignView = Utils.AnchorAlignment.MIDDLE,
            i.xAligned = e.Level.index < 100 ? 0 : -2,
            i.yAligned = e.Y_BUTTONS_TOP + 2.5,
            t[e.Level.index < 10 ? 0 : 1].applyToSprite(o)
        }
        function s() {
            l()
        }
        function l() {
            if (r = e.SceneFreezer.paused, e.SceneFreezer.paused || e.Level.practice && e.Level.practiceFinished, i.enabled = o.ena = !0, !e.TOUCH_PREFERRED) {
                t[e.Level.index, 1].applyToSprite(o),
                i.xAlignBounds = Utils.AnchorAlignment.START,
                i.xAlignView = Utils.AnchorAlignment.START,
                i.yAlignBounds = Utils.AnchorAlignment.START,
                i.yAlignView = Utils.AnchorAlignment.START,
                i.xAligned = 4 + (e.Level.index < 10 ? 2 : e.Level.index < 100 ? 0 : -2),
                i.yAligned = 4,
                o.hor = -(.5 * Engine.Renderer.xSizeView),
                o.ver = -(.5 * Engine.Renderer.ySizeView);
                return
            }
            if (Engine.Renderer.ySizeView < Engine.Renderer.xSizeView) {
                t[e.Level.index < 10 ? 2 : 3].applyToSprite(o),
                i.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
                i.xAlignView = Utils.AnchorAlignment.MIDDLE,
                i.yAlignBounds = Utils.AnchorAlignment.START,
                i.yAlignView = Utils.AnchorAlignment.START,
                i.xAligned = 0,
                i.yAligned = 4 - (e.Level.practice ? 3 : 0),
                o.hor = 0,
                o.ver = -(.5 * Engine.Renderer.ySizeView),
                i.enabled = o.ena = e.tipbut.instance.dis,
                o.ena = o.ena && !e.Level.practice,
                i.enabled = i.enabled && !e.Level.speedrun && !(e.Level.practice && e.Level.timatt);
                return
            }
            t[4].applyToSprite(o),
            i.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            i.xAlignView = Utils.AnchorAlignment.END,
            i.yAlignBounds = Utils.AnchorAlignment.START,
            i.yAlignView = Utils.AnchorAlignment.START,
            i.xAligned = -22.5,
            i.yAligned = 23,
            o.hor = .5 * Engine.Renderer.xSizeView,
            o.ver = -(.5 * Engine.Renderer.ySizeView) + 20 - 1,
            o.ena = o.ena && !e.Level.practice,
            i.enabled = !e.Level.speedrun && !(e.Level.practice && e.Level.timatt)
        }
        function c() {
            r != e.SceneFreezer.paused && l()
        }
        function u() {
            o.render()
        }
        o.ena = o.pin = !0,
        e.addAction("configure", function() {
            t = e.FrameSelector.complex("pause button", e.Resources.tex[2], 416, 621)
        }),
        n.mak = a,
        n.onStart = s,
        n.onViewUpdate = l,
        n.onStepUpdate = c,
        n.onDrawButtons = u
    }(n = e.LevelUnpausedText || (e.LevelUnpausedText = {}))
}(gam || (gam = {})),
function(e) {
    e.EXTRA_DIALOG_ALPHA = .6;
    var n = function(n) {
        function t() {
            var i = n.call(this) || this;
            return i.text = new Utils.Text, i.text.font = e.FontManager.ena, i.text.scale = .25, i.text.pinned = !0, i.text.str = 0 == e.Level.countStepsSpeedrun ? "0.00" : t.getTextValue(e.Level.countStepsSpeedrun), i.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE, i.text.xAlignView = Utils.AnchorAlignment.MIDDLE, i.text.yAlignBounds = Utils.AnchorAlignment.MIDDLE, i.text.yAlignView = Utils.AnchorAlignment.MIDDLE, i.text.xAligned = 0, i.text.front = !0, i.fix(), i
        }
        return __extends(t, n), t.prototype.fix = function() {
            this.text.enabled = e.Level.speedrun,
            this.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            this.text.xAlignView = Utils.AnchorAlignment.MIDDLE,
            this.text.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            this.text.yAlignView = Utils.AnchorAlignment.MIDDLE,
            this.text.xAligned = 0 * (.5 * Engine.Renderer.xSizeView - 19.5 + 2 - .5),
            this.text.yAligned = -1 * (.5 * Engine.Renderer.ySizeView - 4.5),
            !(Engine.Renderer.ySizeView < Engine.Renderer.xSizeView) && e.TOUCH_PREFERRED && (this.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE, this.text.xAlignView = Utils.AnchorAlignment.END, this.text.yAlignBounds = Utils.AnchorAlignment.START, this.text.yAlignView = Utils.AnchorAlignment.START, this.text.xAligned = -22.5, this.text.yAligned = 23),
            this.oldPaused = e.SceneFreezer.paused
        }, t.prototype.onReset = function() {
            this.text.front = e.SceneFreezer.paused
        }, t.prototype.onViewUpdate = function() {
            this.fix()
        }, t.getTextValue = function(e) {
            var n = "9999.99";
            if (e > 0) {
                var t = new Int32Array([e / 60]);
                if (t[0] <= 9999) {
                    var i = new Int32Array([(e - 60 * t[0]) * 1e3 * (1 / 60)]);
                    n = t[0] + ".",
                    i[0] < 10 ? n += "00" + i[0] : i[0] < 100 ? n += "0" + i[0] : n += i[0]
                }
                n = n.substring(0, n.length - 1)
            }
            return n
        }, t.getValue = function(e) {
            var n = 9999999;
            if (e > 0) {
                var t = new Int32Array([e / 60]);
                if (t[0] <= 9999) {
                    var i = new Int32Array([(e - 60 * t[0]) * 1e3 * (1 / 60)]);
                    n = 1e3 * t[0] + i[0]
                }
            }
            return n
        }, t.prototype.onStepUpdate = function() {
            this.text.front = e.SceneFreezer.paused,
            e.goa.win || e.pla.los || e.SceneFreezer.stopedWitoutPause || (this.text.str = t.getTextValue(++e.Level.countStepsSpeedrun)),
            this.oldPaused != e.SceneFreezer.paused && this.fix()
        }, t
    }(Engine.Entity);
    e.SpeedrunTimer = n
}(gam || (gam = {})),
function(e) {
    var n = function(n) {
        function t() {
            var t = n.call(this) || this;
            return t.enabled = !0, t.xOffset = 0, t.xOffset2 = 0, t.yOffset = 0, t.arrowLeft = new Utils.Text, t.arrowLeft.owner = t, t.arrowLeft.str = ">", t.arrowLeft.font = e.FontManager.arr, t.arrowLeft.xAlignView = Utils.AnchorAlignment.MIDDLE, t.arrowLeft.yAlignView = Utils.AnchorAlignment.MIDDLE, t.arrowLeft.xAlignBounds = Utils.AnchorAlignment.END, t.arrowLeft.yAlignBounds = Utils.AnchorAlignment.START, t.arrowRight = new Utils.Text, t.arrowRight.owner = t, t.arrowRight.str = "<", t.arrowRight.font = e.FontManager.arr, t.arrowRight.xAlignView = Utils.AnchorAlignment.MIDDLE, t.arrowRight.yAlignView = Utils.AnchorAlignment.MIDDLE, t.arrowRight.xAlignBounds = Utils.AnchorAlignment.START, t.arrowRight.yAlignBounds = Utils.AnchorAlignment.START, t
        }
        return __extends(t, n), Object.defineProperty(t.prototype, "font", {
            set: function(e) {
                this.arrowLeft.font = e,
                this.arrowRight.font = e
            },
            enumerable: !1,
            configurable: !0
        }), t.prototype.onTimeUpdate = function() {
            this.arrowLeft.enabled = !1,
            this.arrowRight.enabled = !1,
            this.control.selected && (this.arrowLeft.enabled = this.enabled && this.bounds.ena, this.arrowRight.enabled = this.enabled && this.bounds.ena, this.arrowLeft.pinned = this.bounds.pin, this.arrowRight.pinned = this.bounds.pin, this.arrowLeft.xAligned = this.bounds.hor - this.arrowLeft.font.xOffset - this.xOffset, this.arrowLeft.yAligned = this.bounds.ver + this.yOffset, this.arrowRight.xAligned = this.bounds.hor + this.bounds.wid * this.bounds.xScale + this.arrowLeft.font.xOffset + this.xOffset + this.xOffset2, this.arrowRight.yAligned = this.bounds.ver + this.yOffset)
        }, t
    }(Engine.Entity);
    e.Arrows = n
}(gam || (gam = {})),
function(e) {
    var n = null,
        t = !1,
        i = function(i) {
            function o() {
                var n = i.call(this) || this,
                    t = 18;
                return n.text0 = new Utils.Text, n.text0.font = e.FontManager.ena, n.text0.scale = .25, n.text0.enabled = !0, n.text0.pinned = !0, n.text0.str = "PLEASE ROTATE", n.text0.xAlignBounds = Utils.AnchorAlignment.MIDDLE, n.text0.xAlignView = Utils.AnchorAlignment.MIDDLE, n.text0.yAlignBounds = Utils.AnchorAlignment.START, n.text0.yAlignView = Utils.AnchorAlignment.MIDDLE, n.text0.xAligned = 0, n.text0.yAligned = t, n.text0.front = !0, n.text1 = new Utils.Text, n.text1.font = e.FontManager.ena, n.text1.scale = .25, n.text1.enabled = !0, n.text1.pinned = !0, n.text1.str = "YOUR DEVICE", n.text1.xAlignBounds = Utils.AnchorAlignment.MIDDLE, n.text1.xAlignView = Utils.AnchorAlignment.MIDDLE, n.text1.yAlignBounds = Utils.AnchorAlignment.START, n.text1.yAlignView = Utils.AnchorAlignment.MIDDLE, n.text1.xAligned = 0, n.text1.yAligned = t + 8, n.text1.front = !0, n.device = new Engine.Sprite, n.device.ena = !0, n.device.pin = !0, n.device.ver = -6, r[0].applyToSprite(n.device), n.fill = new Engine.Sprite, n.fill.ena = !0, n.fill.pin = !0, n.fill.setRGBA(0, 88 / 255, 248 / 255, 1), n.onViewUpdate(), n
            }
            return __extends(o, i), Object.defineProperty(o, "blocked", {
                get: function() {
                    return null != n && n.fill.ena
                },
                enumerable: !1,
                configurable: !0
            }), o.init = function() {
                e.TRACK_ORIENTATION && t && (n = n || new o)
            }, o.prototype.onViewUpdate = function() {
                this.fill.ena = Engine.Renderer.xSizeView < Engine.Renderer.ySizeView,
                this.device.ena = this.fill.ena,
                this.text0.enabled = this.fill.ena,
                this.text1.enabled = this.fill.ena,
                this.fill.hor = -(.5 * Engine.Renderer.xSizeView),
                this.fill.ver = -(.5 * Engine.Renderer.ySizeView),
                this.fill.wid = Engine.Renderer.xSizeView,
                this.fill.hei = Engine.Renderer.ySizeView
            }, o.prototype.onDrawOrientationUI = function() {
                this.fill.render(),
                this.device.render()
            }, o.prototype.onClearScene = function() {
                n = null
            }, o
        }(Engine.Entity);
    e.SceneOrientator = i;
    var r = null;
    e.addAction("init", function() {})
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i,
        r = function() {
            function n() {
                this.owner = null,
                this.preserved = !1,
                this.wid = 60,
                this.hei = 15,
                this.hor = 0,
                this.ver = 0,
                this.horofftou = 0,
                this.verofftou = 0,
                this.maxsiz = 10,
                this.maxloo = 15,
                this.spe = 5,
                this.int = !1,
                this.alp = 1,
                this.ena = !0,
                this.cur = 0,
                this.act = !0,
                this.spr = [new Engine.Sprite, new Engine.Sprite, new Engine.Sprite, new Engine.Sprite],
                this.spr[0].ena = this.spr[1].ena = this.spr[2].ena = this.spr[3].ena = !0,
                this.spr[0].pin = this.spr[1].pin = this.spr[2].pin = this.spr[3].pin = !0,
                this.spr[0].hei = this.spr[1].hei = 1,
                this.spr[2].wid = this.spr[3].wid = 1
            }
            return Object.defineProperty(n.prototype, "red", {
                set: function(e) {
                    this.spr[0].red = this.spr[1].red = this.spr[2].red = this.spr[3].red = e
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(n.prototype, "gre", {
                set: function(e) {
                    this.spr[0].gre = this.spr[1].gre = this.spr[2].gre = this.spr[3].gre = e
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(n.prototype, "blu", {
                set: function(e) {
                    this.spr[0].blu = this.spr[1].blu = this.spr[2].blu = this.spr[3].blu = e
                },
                enumerable: !1,
                configurable: !0
            }), n.prototype.res = function() {
                this.cur = 0,
                this.setsiz()
            }, n.prototype.onReset = function() {
                this.cur = 0,
                this.setsiz()
            }, n.prototype.onViewUpdate = function() {
                this.spr[0].hor = this.spr[1].hor = this.spr[2].hor = this.spr[3].hor = this.hor + this.anc.hor + (e.TOUCH_INPUT_DETECTED ? this.horofftou : 0),
                this.spr[0].ver = this.spr[1].ver = this.spr[2].ver = this.spr[3].ver = this.ver + this.anc.ver + (e.TOUCH_INPUT_DETECTED ? this.verofftou : 0) - .5
            }, n.prototype.setsiz = function() {
                var e = this.cur > this.maxsiz ? this.maxsiz : this.cur;
                e = this.int ? Math.floor(e) : e,
                this.spr[0].wid = this.spr[1].wid = this.wid + e,
                this.spr[2].hei = this.spr[3].hei = this.hei + e - 2,
                this.spr[0].horoff = this.spr[1].horoff = -(.5 * this.spr[0].wid),
                this.spr[0].veroff = -(.5 * (this.hei + e - 1)),
                this.spr[1].veroff = (this.hei + e - 1) * .5,
                this.spr[2].horoff = -(.5 * (this.wid + e)),
                this.spr[3].horoff = (this.wid + e) * .5 - 1,
                this.spr[2].veroff = this.spr[3].veroff = -(.5 * this.spr[2].hei) + .5,
                this.spr[0].alp = this.spr[1].alp = this.spr[2].alp = this.spr[3].alp = (1 - this.cur / this.maxsiz) * this.alp
            }, n.prototype.dra = function() {
                this.cur = this.cur > this.maxloo ? this.act ? 0 : this.maxloo : this.cur,
                this.setsiz(),
                this.spr[0].render(),
                this.spr[1].render(),
                this.spr[2].render(),
                this.spr[3].render()
            }, n.prototype.onDrawObjectsAfterUI = function() {
                e.SceneFreezer.paused || (e.SceneFreezer.stoped || (this.cur += this.spe * Engine.System.deltaTime), this.dra())
            }, n
        }(),
        o = function(e) {
            function n() {
                var n = null !== e && e.apply(this, arguments) || this;
                return n.indlev = [], n
            }
            return __extends(n, e), n
        }(r);
    t = n = e.pla || (e.pla = {}),
    i = function(n) {
        function i() {
            return null !== n && n.apply(this, arguments) || this
        }
        return __extends(i, n), i.prototype.mak = function(n, i) {
            if (e.TOUCH_PREFERRED && i && t.mov && !e.Level.practice && !e.Level.speedrun) {
                for (var r = !0, o = 0; o < this.indlev.length && r; o++)
                    r = r && e.Level.index != this.indlev[o];
                r || (this.anc = n, Engine.System.addListenersFrom(this))
            }
        }, i.prototype.onDrawObjectsAfterUI = function() {
            t.mov && e.TOUCH_PREFERRED && !e.SceneFreezer.paused && (null != e.LastScene.instance || null != e.tipbut.instance && !e.tipbut.instance.advtri) && !t.tas.act && !(e.Level.practice && e.Level.practiceFinished) && n.prototype.onDrawObjectsAfterUI.call(this)
        }, i
    }(o),
    t.higtutmov = new i,
    t.higtutjum = new i,
    t.higtutact = new i,
    e.higtutres = new o,
    e.maibuthig = [new r, new r],
    e.maibuthig[0].onDrawObjectsAfterUI = function() {
        e.maibuthig[0].ena && (e.SceneFreezer.paused || (e.SceneFreezer.stoped || (e.maibuthig[0].cur += e.maibuthig[0].spe * Engine.System.deltaTime), e.maibuthig[0].dra()))
    },
    e.maibuthig[1].onDrawObjectsAfterUI = function() {
        e.maibuthig[1].ena && (e.SceneFreezer.paused || (e.SceneFreezer.stoped || (e.maibuthig[1].cur += e.maibuthig[1].spe * Engine.System.deltaTime), e.maibuthig[1].dra()))
    },
    e.suiunlhig = new r,
    e.suiunlhig.red = 100 / 255,
    e.suiunlhig.gre = 1,
    e.suiunlhig.blu = 1,
    e.suiunlhig.onDrawObjectsAfterUI = function() {},
    e.suiunlhig.onDrawAdFade = function() {
        e.suiunlhig.cur += e.suiunlhig.spe * Engine.System.deltaTime,
        e.suiunlhig.ena && e.suiunlhig.dra()
    }
}(gam || (gam = {})),
function(e) {
    var n = function(e) {
        function n() {
            var n = null !== e && e.apply(this, arguments) || this;
            return n.listener = null, n.cal = null, n.spr = null, n.box = null, n.ind = 0, n.countSteps = 0, n.cycles = 0, n.enabled = !0, n.off = 0, n.loofra = 0, n.spe = 1, n.fra = null, n.hormir = !1, n.vermir = !1, n.sto = !0, n
        }
        return __extends(n, e), Object.defineProperty(n.prototype, "don", {
            get: function() {
                return this.cycles > 0
            },
            enumerable: !1,
            configurable: !0
        }), n.prototype.reset = function() {
            this.ind = 0,
            this.countSteps = 0,
            this.cycles = 0,
            this.off = 0
        }, n.prototype.setCurrentFrame = function() {
            if (null != this.animation) {
                var e = null != this.animation.indexArray ? this.animation.indexArray[this.ind] : this.ind,
                    n = (null == this.fra ? this.animation.frames : this.fra)[e + this.off];
                null != this.listener ? this.listener.onSetFrame(this, this.animation, n) : null != this.cal ? this.cal(this, this.animation, n) : (null != this.spr && n.applyToSprite(this.spr), null != this.box && n.applyToBox(this.box))
            }
        }, n.prototype.setcli = function(e, n) {
            void 0 === n && (n = !1),
            this.animation = e,
            n || (this.ind = 0, this.countSteps = 0, this.cycles = 0),
            this.setCurrentFrame()
        }, n.prototype.onAnimationUpdate = function() {
            for (var e = 0; e < this.spe; e++)
                if ((!this.sto || !gam.SceneFreezer.stoped) && this.enabled && null != this.animation && (this.animation.loop || this.cycles < 1)) {
                    var n = null != this.animation.stepArray ? this.animation.stepArray[this.ind] : this.animation.steps;
                    if (this.countSteps >= n) {
                        this.countSteps = 0,
                        this.ind += 1;
                        var t = null != this.animation.indexArray ? this.animation.indexArray.length : this.animation.frames.length;
                        this.ind >= t && (this.ind = this.animation.loop ? this.animation.looind : t - 1, this.cycles += 1),
                        this.setCurrentFrame()
                    }
                    this.countSteps += 1
                }
        }, n
    }(Engine.Entity);
    e.Animator = n
}(Utils || (Utils = {})),
function(e) {
    var n = function(e) {
        function n(n, t, i, r) {
            var o = e.call(this) || this;
            return o.up = new Engine.Sprite, o.left = new Engine.Sprite, o.down = new Engine.Sprite, o.right = new Engine.Sprite, o.fill = new Engine.Sprite, o.leftShadow = new Engine.Sprite, o.downBand = new Engine.Sprite, o.upLight = new Engine.Sprite, o.rightLight = new Engine.Sprite, o.upAnchor = new Utils.Anchor, o.leftAnchor = new Utils.Anchor, o.rightAnchor = new Utils.Anchor, o.downAnchor = new Utils.Anchor, o.fillAnchor = new Utils.Anchor, o.leftShadowAnchor = new Utils.Anchor, o.downBandAnchor = new Utils.Anchor, o.upLightAnchor = new Utils.Anchor, o.rightLightAnchor = new Utils.Anchor, o.x = n, o.y = t, o.up.ena = !0, o.up.pin = !0, o.up.wid = i - 2, o.up.hei = 1, o.upAnchor.bounds = o.up, o.upAnchor.xAlignBounds = Utils.AnchorAlignment.START, o.upAnchor.xAlignView = Utils.AnchorAlignment.MIDDLE, o.upAnchor.yAlignBounds = Utils.AnchorAlignment.START, o.upAnchor.yAlignView = Utils.AnchorAlignment.MIDDLE, o.upAnchor.xAligned = n + 1 - .5 * i, o.upAnchor.yAligned = t, o.upLight.ena = !0, o.upLight.pin = !0, o.upLight.wid = 1, o.upLight.hei = 1, o.upLight.setRGBA(1, 201 / 255, 148 / 255, 1), o.upLightAnchor.bounds = o.upLight, o.upLightAnchor.xAlignBounds = Utils.AnchorAlignment.START, o.upLightAnchor.xAlignView = Utils.AnchorAlignment.MIDDLE, o.upLightAnchor.yAlignBounds = Utils.AnchorAlignment.START, o.upLightAnchor.yAlignView = Utils.AnchorAlignment.MIDDLE, o.upLightAnchor.xAligned = n + 1 + .5 * i - 3, o.upLightAnchor.yAligned = t, o.left.ena = !0, o.left.pin = !0, o.left.wid = 1, o.left.hei = r - 2, o.leftAnchor.bounds = o.left, o.leftAnchor.xAlignBounds = Utils.AnchorAlignment.START, o.leftAnchor.xAlignView = Utils.AnchorAlignment.MIDDLE, o.leftAnchor.yAlignBounds = Utils.AnchorAlignment.START, o.leftAnchor.yAlignView = Utils.AnchorAlignment.MIDDLE, o.leftAnchor.xAligned = n - .5 * i, o.leftAnchor.yAligned = t + 1, o.down.ena = !0, o.down.pin = !0, o.down.wid = i - 2, o.down.hei = 1, o.downAnchor.bounds = o.down, o.downAnchor.xAlignBounds = Utils.AnchorAlignment.START, o.downAnchor.xAlignView = Utils.AnchorAlignment.MIDDLE, o.downAnchor.yAlignBounds = Utils.AnchorAlignment.START, o.downAnchor.yAlignView = Utils.AnchorAlignment.MIDDLE, o.downAnchor.xAligned = n + 1 - .5 * i, o.downAnchor.yAligned = t + r - 1, o.downBand.ena = !0, o.downBand.pin = !0, o.downBand.wid = i - 2, o.downBand.hei = 2, o.downBandAnchor.bounds = o.downBand, o.downBandAnchor.xAlignBounds = Utils.AnchorAlignment.START, o.downBandAnchor.xAlignView = Utils.AnchorAlignment.MIDDLE, o.downBandAnchor.yAlignBounds = Utils.AnchorAlignment.START, o.downBandAnchor.yAlignView = Utils.AnchorAlignment.MIDDLE, o.downBandAnchor.xAligned = n + 2 - .5 * i - 2, o.downBandAnchor.yAligned = t + r - 1, o.right.ena = !0, o.right.pin = !0, o.right.wid = 1, o.right.hei = r - 2, o.rightAnchor.bounds = o.right, o.rightAnchor.xAlignBounds = Utils.AnchorAlignment.START, o.rightAnchor.xAlignView = Utils.AnchorAlignment.MIDDLE, o.rightAnchor.yAlignBounds = Utils.AnchorAlignment.START, o.rightAnchor.yAlignView = Utils.AnchorAlignment.MIDDLE, o.rightAnchor.xAligned = n + .5 * i - 1, o.rightAnchor.yAligned = t + 1, o.rightLight.ena = !0, o.rightLight.pin = !0, o.rightLight.wid = 1, o.rightLight.hei = 2, o.rightLight.setRGBA(1, 201 / 255, 148 / 255, 1), o.rightLightAnchor.bounds = o.rightLight, o.rightLightAnchor.xAlignBounds = Utils.AnchorAlignment.START, o.rightLightAnchor.xAlignView = Utils.AnchorAlignment.MIDDLE, o.rightLightAnchor.yAlignBounds = Utils.AnchorAlignment.START, o.rightLightAnchor.yAlignView = Utils.AnchorAlignment.MIDDLE, o.rightLightAnchor.xAligned = n + .5 * i - 1, o.rightLightAnchor.yAligned = t + 1, o.leftShadow.ena = !0, o.leftShadow.pin = !0, o.leftShadow.wid = 1, o.leftShadow.hei = r - 2, o.leftShadowAnchor.bounds = o.leftShadow, o.leftShadowAnchor.xAlignBounds = Utils.AnchorAlignment.START, o.leftShadowAnchor.xAlignView = Utils.AnchorAlignment.MIDDLE, o.leftShadowAnchor.yAlignBounds = Utils.AnchorAlignment.START, o.leftShadowAnchor.yAlignView = Utils.AnchorAlignment.MIDDLE, o.leftShadowAnchor.xAligned = n - .5 * i - 1, o.leftShadowAnchor.yAligned = t + 2, o.fill.ena = !0, o.fill.pin = !0, o.fill.wid = i - 2, o.fill.hei = r - 2, o.fillAnchor.bounds = o.fill, o.fillAnchor.xAlignBounds = Utils.AnchorAlignment.START, o.fillAnchor.xAlignView = Utils.AnchorAlignment.MIDDLE, o.fillAnchor.yAlignBounds = Utils.AnchorAlignment.START, o.fillAnchor.yAlignView = Utils.AnchorAlignment.MIDDLE, o.fillAnchor.xAligned = n - .5 * i + 1, o.fillAnchor.yAligned = t + 1, o
        }
        return __extends(n, e), Object.defineProperty(n.prototype, "enabled", {
            set: function(e) {
                this.up.ena = e,
                this.left.ena = e,
                this.down.ena = e,
                this.right.ena = e,
                this.fill.ena = e,
                this.leftShadow.ena = e,
                this.downBand.ena = e,
                this.upLight.ena = e,
                this.rightLight.ena = e
            },
            enumerable: !1,
            configurable: !0
        }), n.prototype.setBorderColor = function(e, n, t, i) {
            this.up.setRGBA(e / 255, n / 255, t / 255, i),
            this.left.setRGBA(e / 255, n / 255, t / 255, i),
            this.right.setRGBA(e / 255, n / 255, t / 255, i),
            this.down.setRGBA(e / 255, n / 255, t / 255, i)
        }, n.prototype.setFillColor = function(e, n, t, i) {
            this.fill.setRGBA(e / 255, n / 255, t / 255, i)
        }, n.prototype.setBandColor = function(e, n, t, i) {
            this.leftShadow.setRGBA(0 * e / 255, 0 * n / 255, 0 * t / 255, i),
            this.downBand.setRGBA(0 * e / 255, 0 * n / 255, 0 * t / 255, i)
        }, n.prototype.setBandDisabled = function() {
            this.leftShadow.setRGBA(120 / 255, 120 / 255, 120 / 255, 1),
            this.downBand.setRGBA(120 / 255, 120 / 255, 120 / 255, 1)
        }, n.prototype.setAlpha = function(e) {
            this.up.setRGBA(this.up.red, this.up.gre, this.up.blu, e),
            this.left.setRGBA(this.left.red, this.left.gre, this.left.blu, e),
            this.right.setRGBA(this.right.red, this.right.gre, this.right.blu, e),
            this.down.setRGBA(this.down.red, this.down.gre, this.down.blu, e),
            this.leftShadow.setRGBA(this.leftShadow.red, this.leftShadow.gre, this.leftShadow.blu, e),
            this.downBand.setRGBA(this.downBand.red, this.downBand.gre, this.downBand.blu, e),
            this.upLight.setRGBA(1, 1, 1, e),
            this.rightLight.setRGBA(1, 1, 1, e),
            this.fill.setRGBA(this.fill.red, this.fill.gre, this.fill.blu, e)
        }, n.prototype.onDrawDialogs = function() {
            this.downBand.render(),
            this.up.render(),
            this.left.render(),
            this.right.render(),
            this.down.render(),
            this.fill.render(),
            this.leftShadow.render(),
            this.upLight.render(),
            this.rightLight.render()
        }, n
    }(Engine.Entity);
    e.Dialog = n;
    var t = function(e) {
        function n(n, t, i, r, o) {
            var a = e.call(this, t, i, r, o) || this;
            return a.style = n, a
        }
        return __extends(n, e), Object.defineProperty(n.prototype, "style", {
            get: function() {
                return this._style
            },
            set: function(e) {
                switch (this._style = e, e) {
                case "normal":
                    this.setBorderColor(30, 50, 255, 1),
                    this.setFillColor(0, 120, 255, 1),
                    this.setBandColor(255, 255, 255, 1),
                    this.upLight.setRGBA(103 / 255, 214 / 255, 1, 1),
                    this.rightLight.setRGBA(103 / 255, 214 / 255, 1, 1);
                    break;
                case "purple":
                    this.setBorderColor(88, 40, 188, 1),
                    this.setFillColor(152, 120, 248, 1),
                    this.setBandColor(255, 255, 255, 1),
                    this.upLight.setRGBA(216 / 255, 184 / 255, 248 / 255, 1),
                    this.rightLight.setRGBA(216 / 255, 184 / 255, 248 / 255, 1);
                    break;
                case "clearblue":
                    this.setBorderColor(184, 184, 248, 1),
                    this.setFillColor(164, 228, 252, 1),
                    this.setBandColor(255, 255, 255, 1),
                    this.upLight.setRGBA(218 / 255, 214 / 255, 1, 1),
                    this.rightLight.setRGBA(218 / 255, 214 / 255, 1, 1),
                    this.setBandDisabled()
                }
            },
            enumerable: !1,
            configurable: !0
        }), n
    }(n);
    e.ColorDialog = t
}(gam || (gam = {})),
function(e) {
    var n = function(e) {
        function n() {
            var n = e.call(this) || this;
            return n._x = 0, n._y = 0, n._xLocal = 0, n._yLocal = 0, n._parent = null, n._parentRelative = !0, n._children = [], n
        }
        return __extends(n, e), Object.defineProperty(n.prototype, "x", {
            get: function() {
                return this._x
            },
            set: function(e) {
                this._x = e,
                null != this._parent && this._parentRelative && (this._xLocal = this._x - this._parent.x);
                for (var n = 0, t = this._children; n < t.length; n++) {
                    var i = t[n];
                    i.xLocal = i._xLocal
                }
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "y", {
            get: function() {
                return this._y
            },
            set: function(e) {
                this._y = e,
                null != this._parent && this._parentRelative && (this._yLocal = this._y - this._parent.y);
                for (var n = 0, t = this._children; n < t.length; n++) {
                    var i = t[n];
                    i.yLocal = i._yLocal
                }
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "xLocal", {
            get: function() {
                return this._xLocal
            },
            set: function(e) {
                this._xLocal = e,
                null != this._parent && this._parentRelative ? this._x = this._parent._x + this._xLocal : this._x = this._xLocal;
                for (var n = 0, t = this._children; n < t.length; n++) {
                    var i = t[n];
                    i.xLocal = i._xLocal
                }
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "yLocal", {
            get: function() {
                return this._yLocal
            },
            set: function(e) {
                this._yLocal = e,
                null != this._parent && this._parentRelative ? this._y = this._parent._y + this._yLocal : this._y = this._yLocal;
                for (var n = 0, t = this._children; n < t.length; n++) {
                    var i = t[n];
                    i.yLocal = i._yLocal
                }
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "parent", {
            get: function() {
                return this._parent
            },
            set: function(e) {
                null != this._parent && this._parent._children.splice(this._parent._children.indexOf(this), 1);
                try {
                    this._parent = e,
                    this.x = this._x,
                    this.y = this._y
                } catch (n) {
                    console.error(n)
                }
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "parentRelative", {
            get: function() {
                return this._parentRelative
            },
            set: function(e) {
                this._parentRelative = e,
                this.x = this._x,
                this.y = this._y
            },
            enumerable: !1,
            configurable: !0
        }), n
    }(Engine.Entity);
    e.Transform = n
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i;
    t = n = e.Emission || (e.Emission = {}),
    i = function(e) {
        function n(n) {
            var t = e.call(this) || this;
            return t._enabled = !1, t._emitter = n, t
        }
        return __extends(n, e), Object.defineProperty(n.prototype, "emitter", {
            get: function() {
                return this._emitter
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "enabled", {
            get: function() {
                return this._enabled
            },
            set: function(e) {
                this.setEnabled(e)
            },
            enumerable: !1,
            configurable: !0
        }), n.prototype.onReset = function() {
            this.enabled = !1
        }, n.prototype.emitt = function(e) {
            this.enabled = !0,
            this.x = this.parent.x,
            this.y = this.parent.y,
            this.index = e
        }, n.prototype.setEnabled = function(e) {
            this._enabled = e
        }, n
    }(e.Transform),
    t.BaseParticle = i
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i;
    i = function(e) {
        function n(n) {
            var t = e.call(this, n) || this;
            return t.sprite = new Engine.Sprite, t
        }
        return __extends(n, e), n.prototype.setEnabled = function(n) {
            e.prototype.setEnabled.call(this, n),
            this.sprite.ena = n
        }, n.prototype.onTimeUpdate = function() {
            this.sprite.hor = this.x,
            this.sprite.ver = this.y
        }, n.prototype.onDrawParticles = function() {
            this.sprite.render()
        }, n
    }((t = n = e.Emission || (e.Emission = {})).BaseParticle),
    t.BaseVisualParticle = i
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i;
    t = n = e.Emission || (e.Emission = {}),
    i = function(n) {
        function t(e, t) {
            void 0 === e && (e = null),
            void 0 === t && (t = 0);
            var i = n.call(this) || this;
            return i.sizeEmission = 1, i.emissionSteps = 0, i.xMirror = !1, i.yMirror = !1, i.particles = [], i.addParticles(e, t), i
        }
        return __extends(t, n), Object.defineProperty(t.prototype, "xDir", {
            get: function() {
                return this.xMirror ? -1 : 1
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "yDir", {
            get: function() {
                return this.yMirror ? -1 : 1
            },
            enumerable: !1,
            configurable: !0
        }), t.prototype.addParticles = function(e, n) {
            for (var t = 0; t < n; t += 1) {
                var i = new e(this);
                i.parent = this,
                this.particles.push(i)
            }
        }, t.prototype.onReset = function() {
            this.indexArrayParticle = 0,
            this.indexEmissionParticle = 0,
            this.countEmitt = 0
        }, t.prototype.clean = function() {
            this.onReset();
            for (var e = 0, n = this.particles; e < n.length; e++)
                n[e].onReset()
        }, t.prototype.emittSingle = function() {
            if (this.indexArrayParticle < this.particles.length) {
                var e = this.particles[this.indexArrayParticle];
                this.indexArrayParticle += 1,
                this.indexArrayParticle >= this.particles.length && (this.indexArrayParticle = 0);
                var n = this.indexEmissionParticle;
                return this.indexEmissionParticle += 1, e.emitt(n), e
            }
            return null
        }, t.prototype.emittChunk = function() {
            for (var e = 0; e < this.sizeEmission; e += 1)
                this.emittSingle()
        }, t.prototype.onStepUpdate = function() {
            !e.SceneFreezer.stoped && this.emissionSteps > 0 && (this.countEmitt += 1, this.countEmitt >= this.emissionSteps + 2 && (this.emittChunk(), this.countEmitt = 0))
        }, t.prototype.hasena = function() {
            for (var e = 0, n = this.particles; e < n.length; e++)
                if (n[e].enabled)
                    return !0;
            return !1
        }, t
    }(e.Transform),
    t.Emitter = i
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i;
    i = function(n) {
        function t() {
            var e = null !== n && n.apply(this, arguments) || this;
            return e.eternal = !1, e
        }
        return __extends(t, n), Object.defineProperty(t.prototype, "xRange", {
            get: function() {
                return 1
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "yRange", {
            get: function() {
                return 1
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "xRangeVel", {
            get: function() {
                return .1
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "yRangeVel", {
            get: function() {
                return .1
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "xRangeAccel", {
            get: function() {
                return .1
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "yRangeAccel", {
            get: function() {
                return .1
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "rangeLife", {
            get: function() {
                return 180
            },
            enumerable: !1,
            configurable: !0
        }), t.prototype.emitt = function(e) {
            n.prototype.emitt.call(this, e),
            this.x = this.parent.x,
            this.y = this.parent.y,
            this.x += this.xRange * this.emitter.xDir,
            this.y += this.yRange * this.emitter.yDir,
            this.xVel = this.xRangeVel * this.emitter.xDir,
            this.yVel = this.yRangeVel * this.emitter.yDir,
            this.xAccel = this.xRangeAccel * this.emitter.xDir,
            this.yAccel = this.yRangeAccel * this.emitter.yDir,
            this.countLife = this.rangeLife
        }, t.prototype.onMoveUpdate = function() {
            !e.SceneFreezer.stoped && this.enabled && (this.x += this.xVel, this.y += this.yVel, this.xVel += this.xAccel, this.yVel += this.yAccel)
        }, t.prototype.onStepUpdate = function() {
            !e.SceneFreezer.stoped && this.enabled && !this.eternal && (this.countLife -= 1, this.countLife <= 0 && (this.enabled = !1))
        }, t.prototype.onTimeUpdate = function() {
            n.prototype.onTimeUpdate.call(this),
            !e.SceneFreezer.stoped && this.enabled && (this.sprite.hor += this.xVel * Engine.System.deltaTime, this.sprite.ver += this.yVel * Engine.System.deltaTime)
        }, t
    }((t = n = e.Emission || (e.Emission = {})).BaseVisualParticle),
    t.SimpleParticle = i
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            Engine.System.addListenersFrom(n)
        }
        function i() {
            Engine.Renderer.xSizeView > Engine.Renderer.ySizeView ? n.spr.setFull(!0, !1, e.Resources.tex[2], 320, 136, 0, 0, 304, 440, 320, 136) : n.spr.setFull(!0, !1, e.Resources.tex[2], 176, 240, 0, 0, 304, 440, 176, 240)
        }
        function r() {}
        n.owner = null,
        n.preserved = !1,
        n.spr = new Engine.Sprite,
        n.mak = t,
        n.onViewUpdate = i,
        n.onDrawSceneSky = r
    }(n = e.Background || (e.Background = {}))
}(gam || (gam = {})),
function(e) {
    var n = function(e) {
        function n() {
            return null !== e && e.apply(this, arguments) || this
        }
        return __extends(n, e), n
    }(e.Entity);
    e.ExtEntity = n
}(gam || (gam = {})),
function(e) {
    var n = !1,
        t = [];
    function i(i) {
        return n && console.log(t[i] + " is " + i), e.Resources.PATH_LEVEL + "" + (t[i] < 10 ? "0" : "") + t[i] + ".json"
    }
    function r(e) {
        return t[e]
    }
    function o() {
        if (n) {
            console.error("TESTING LEVEL FINDER");
            for (var i = Date.now(), r = 0; r <= e.maxlev; r++) {
                for (var o = !1, a = 0; a <= e.maxlev; a++)
                    if (t[a] == r) {
                        o = !0;
                        break
                    }
                o || console.error("Level " + r + " is missing")
            }
            console.log("MY TIME: " + (Date.now() - i) / 1e3)
        }
    }
    function a() {
        var i = 1;
        if (n)
            for (i = 1; i < e.maxlev; i++)
                console.log(i + " - " + t[i] + " is " + i)
    }
    e.addAction("preinit", function() {
        for (var n = 0; n <= e.maxlev; n++)
            t[n] = n;
        a(),
        o()
    }),
    e.getlev = i,
    e.getlevind = r
}(gam || (gam = {})),
function(e) {
    function n(e, n) {
        return e + Math.random() * (n - e)
    }
    function t(e) {
        return e < 0 ? -1 : 1
    }
    function i(e) {
        return 0 == e ? 0 : e < 0 ? -1 : 1
    }
    e.range = n,
    e.sig = t,
    e.dir = i
}(gam || (gam = {})),
function(e) {
    var n,
        t = 1,
        i = 4,
        r = !1,
        o = 0,
        a = new Engine.Sprite,
        s = new Engine.Sprite,
        l = new Engine.Sprite,
        c = new Engine.Sprite,
        u = new Engine.Sprite,
        d = new Engine.Sprite,
        p = new Engine.Sprite,
        f = new Engine.Sprite;
    a.ena = !0,
    s.ena = !0,
    l.ena = !0,
    c.ena = !0,
    u.ena = !0,
    d.ena = !0,
    p.ena = !0,
    f.ena = !0;
    var h = function(h) {
        function g() {
            return null !== h && h.apply(this, arguments) || this
        }
        return __extends(g, h), g.prototype.onReset = function() {
            r = !1,
            o = 0
        }, g.act = function(e, t) {
            o = 0,
            a.hor = e,
            a.ver = t,
            s.hor = e,
            s.ver = t,
            l.hor = e,
            l.ver = t,
            c.hor = e,
            c.ver = t,
            u.hor = e,
            u.ver = t,
            d.hor = e,
            d.ver = t,
            p.hor = e,
            p.ver = t,
            f.hor = e,
            f.ver = t,
            n[0].applyToSprite(a),
            n[0].applyToSprite(s),
            n[0].applyToSprite(l),
            n[0].applyToSprite(c),
            n[0].applyToSprite(u),
            n[0].applyToSprite(d),
            n[0].applyToSprite(p),
            n[0].applyToSprite(f),
            r = !0
        }, g.prototype.onStepUpdate = function() {
            r && !e.SceneFreezer.stoped && (o == i ? (n[1].applyToSprite(a), n[1].applyToSprite(s), n[1].applyToSprite(l), n[1].applyToSprite(c), n[1].applyToSprite(u), n[1].applyToSprite(d), n[1].applyToSprite(p), n[1].applyToSprite(f)) : o == 2 * i ? (n[2].applyToSprite(a), n[2].applyToSprite(s), n[2].applyToSprite(l), n[2].applyToSprite(c), n[2].applyToSprite(u), n[2].applyToSprite(d), n[2].applyToSprite(p), n[2].applyToSprite(f)) : o == 3 * i ? (n[3].applyToSprite(a), n[3].applyToSprite(s), n[3].applyToSprite(l), n[3].applyToSprite(c), n[3].applyToSprite(u), n[3].applyToSprite(d), n[3].applyToSprite(p), n[3].applyToSprite(f)) : o == 4 * i && (n[4].applyToSprite(a), n[4].applyToSprite(s), n[4].applyToSprite(l), n[4].applyToSprite(c), n[4].applyToSprite(u), n[4].applyToSprite(d), n[4].applyToSprite(p), n[4].applyToSprite(f)), o += 1)
        }, g.prototype.onDrawParticles = function() {
            r && !e.SceneFreezer.stoped && (a.hor -= t * Engine.System.deltaTime * 60 * .85090352453, a.ver -= t * Engine.System.deltaTime * 60 * .85090352453, s.ver -= t * Engine.System.deltaTime * 60, l.hor += t * Engine.System.deltaTime * 60 * .85090352453, l.ver -= t * Engine.System.deltaTime * 60 * .85090352453, c.hor -= t * Engine.System.deltaTime * 60, u.hor += t * Engine.System.deltaTime * 60, d.hor -= t * Engine.System.deltaTime * 60 * .85090352453, d.ver += t * Engine.System.deltaTime * 60 * .85090352453, p.ver += t * Engine.System.deltaTime * 60, f.hor += t * Engine.System.deltaTime * 60 * .85090352453, f.ver += t * Engine.System.deltaTime * 60 * .85090352453),
            r && (a.render(), s.render(), l.render(), c.render(), u.render(), d.render(), p.render(), f.render())
        }, g
    }(Engine.Entity);
    e.PlayerParticle = h
}(gam || (gam = {})),
function(e) {
    e.addAction("configure", function() {});
    var n = function(n) {
        function t(i) {
            var r = n.call(this, i) || this;
            return i.instance.x = .5 * e.SceneMap.instance.xSizeMap, 0 != t.nextOffset && (i.instance.y = t.nextOffset), t.nextOffset = 0, (e.Level.speedrun || e.Level.practice) && r.getProperty("index"), 5 == r.getProperty("index") && 4 == e.Level.index && (i.instance.x += 67.5), 5 == r.getProperty("index") && 5 == e.Level.index && (i.instance.x += 12), r
        }
        return __extends(t, n), t.mak = function(n) {
            e.Level.practice || new t(n)
        }, t.nextOffset = 0, t
    }(e.Entity);
    e.Tutorial = n
}(gam || (gam = {})),
function(e) {
    var n = function(n) {
        function t() {
            var e = n.call(this) || this;
            return e.vel = .01, e
        }
        return __extends(t, n), t.prototype.onReset = function() {
            this.ang = 0,
            this.angdra = 0,
            this.val = 0,
            this.valdra = 0
        }, t.prototype.onStepUpdate = function() {
            e.SceneFreezer.stoped || (this.ang += this.vel, this.val = Math.sin(this.ang))
        }, t.prototype.onTimeUpdate = function() {
            this.angdra = this.ang + this.vel * (e.SceneFreezer.stoped ? 0 : Engine.System.stepExtrapolation),
            this.valdra = Math.sin(this.angdra)
        }, t
    }(Engine.Entity);
    e.Wave = n
}(gam || (gam = {})),
function(e) {
    e.addAction("loadgame", function() {
        var e = {};
        e.owner = null,
        e.preserved = !1,
        Engine.Scene.engineReplacementConstructor = function() {
            Engine.System.addListenersFrom(e)
        },
        e.act = {},
        e.newOnCreateScene = function() {
            Engine.System.triggerEventFromGroup(e.act.onCreateScene)
        },
        e.newOnInitScene = function() {
            Engine.System.triggerEventFromGroup(e.act.onInitScene)
        },
        e.newOnReset = function() {
            Engine.System.triggerEventFromGroup(e.act.onReset),
            Engine.System.triggerEventFromGroup(e.act.onStart)
        },
        e.newOnViewUpdate = function() {
            Engine.System.triggerEventFromGroup(e.act.onViewUpdateAnchor),
            Engine.System.triggerEventFromGroup(e.act.onViewUpdateText),
            Engine.System.triggerEventFromGroup(e.act.onViewUpdate)
        },
        e.newOnStepUpdate = function() {
            Engine.System.triggerEventFromGroup(e.act.onControlPreUpdate),
            Engine.System.triggerEventFromGroup(e.act.onControlUpdate),
            Engine.System.triggerEventFromGroup(e.act.onMoveReady),
            Engine.System.triggerEventFromGroup(e.act.onMoveUpdate),
            Engine.System.triggerEventFromGroup(e.act.onOverlapUpdate),
            Engine.System.triggerEventFromGroup(e.act.onAnimationUpdate),
            Engine.System.triggerEventFromGroup(e.act.onAnimationLateUpdate),
            Engine.System.triggerEventFromGroup(e.act.onStepUpdate),
            Engine.System.triggerEventFromGroup(e.act.onStateLinkUpdate),
            Engine.System.triggerEventFromGroup(e.act.onStepUpdateFade)
        },
        e.newOnTimeUpdate = function() {
            Engine.System.triggerEventFromGroup(e.act.onPlatformTimePreUpdate),
            Engine.System.triggerEventFromGroup(e.act.onTimeUpdate),
            Engine.System.triggerEventFromGroup(e.act.onTimeUpdateSceneBeforeDrawFixed),
            Engine.System.triggerEventFromGroup(e.act.onDrawSceneSky),
            Engine.System.triggerEventFromGroup(e.act.onDrawSceneBack),
            Engine.System.triggerEventFromGroup(e.act.onDrawSceneMap),
            Engine.System.triggerEventFromGroup(e.act.onDrawWater),
            Engine.System.triggerEventFromGroup(e.act.onDrawSceneFill),
            Engine.System.triggerEventFromGroup(e.act.onDrawDialogsSuperBack),
            Engine.System.triggerEventFromGroup(e.act.onDrawTextSuperBack),
            Engine.System.triggerEventFromGroup(e.act.onDrawParticlesBack),
            Engine.System.triggerEventFromGroup(e.act.onDrawPlatforms),
            Engine.System.triggerEventFromGroup(e.act.onDrawSpeedrunDialog),
            Engine.System.triggerEventFromGroup(e.act.onDrawObjectsBack),
            Engine.System.triggerEventFromGroup(e.act.onDrawParticles),
            Engine.System.triggerEventFromGroup(e.act.onDrawGoal),
            Engine.System.triggerEventFromGroup(e.act.onDrawObjects),
            Engine.System.triggerEventFromGroup(e.act.onDrawLance),
            Engine.System.triggerEventFromGroup(e.act.onDrawBackPlayerPaused),
            Engine.System.triggerEventFromGroup(e.act.onDrawPlayerPaused),
            Engine.System.triggerEventFromGroup(e.act.onDrawControlsPaused),
            Engine.System.triggerEventFromGroup(e.act.onDrawPause),
            Engine.System.triggerEventFromGroup(e.act.onDrawBubblesDialog),
            Engine.System.triggerEventFromGroup(e.act.onDrawButtons),
            Engine.System.triggerEventFromGroup(e.act.onDrawDialogs),
            Engine.System.triggerEventFromGroup(e.act.onDrawText),
            Engine.System.triggerEventFromGroup(e.act.onDrawBackPlayerUnpaused),
            Engine.System.triggerEventFromGroup(e.act.onDrawPlayerUnpaused),
            Engine.System.triggerEventFromGroup(e.act.onDrawControlsUnpaused),
            Engine.System.triggerEventFromGroup(e.act.onDrawObjectsAfterUI),
            Engine.System.triggerEventFromGroup(e.act.onDrawTextFront),
            Engine.System.triggerEventFromGroup(e.act.onDrawAdFade),
            Engine.System.triggerEventFromGroup(e.act.onDrawObjectsAfterAdFade),
            Engine.System.triggerEventFromGroup(e.act.onDrawTextSuperFront),
            Engine.System.triggerEventFromGroup(e.act.onDrawFade),
            Engine.System.triggerEventFromGroup(e.act.onDrawOrientationUI),
            Engine.System.triggerEventFromGroup(e.act.onFinalTimeUpdate)
        },
        e.newOnClearScene = function() {
            Engine.System.triggerEventFromGroup(e.act.onClearScene)
        },
        Engine.System.createEvent(Engine.EventType.CREATE_SCENE, "newOnCreateScene"),
        e.act.onCreateScene = Engine.System.createEvent(Engine.EventType.CUSTOM, "onCreateScene"),
        Engine.System.createEvent(Engine.EventType.INIT_SCENE, "newOnInitScene"),
        e.act.onInitScene = Engine.System.createEvent(Engine.EventType.CUSTOM, "onInitScene"),
        Engine.System.createEvent(Engine.EventType.RESET_SCENE, "newOnReset"),
        e.act.onReset = Engine.System.createEvent(Engine.EventType.CUSTOM, "onReset"),
        e.act.onStart = Engine.System.createEvent(Engine.EventType.CUSTOM, "onStart"),
        Engine.System.createEvent(Engine.EventType.VIEW_UPDATE, "newOnViewUpdate"),
        e.act.onViewUpdateAnchor = Engine.System.createEvent(Engine.EventType.CUSTOM, "onViewUpdateAnchor"),
        e.act.onViewUpdateText = Engine.System.createEvent(Engine.EventType.CUSTOM, "onViewUpdateText"),
        e.act.onViewUpdate = Engine.System.createEvent(Engine.EventType.CUSTOM, "onViewUpdate"),
        Engine.System.createEvent(Engine.EventType.STEP_UPDATE, "newOnStepUpdate"),
        e.act.onControlPreUpdate = Engine.System.createEvent(Engine.EventType.CUSTOM, "onControlPreUpdate"),
        e.act.onControlUpdate = Engine.System.createEvent(Engine.EventType.CUSTOM, "onControlUpdate"),
        e.act.onMoveReady = Engine.System.createEvent(Engine.EventType.CUSTOM, "onMoveReady"),
        e.act.onMoveUpdate = Engine.System.createEvent(Engine.EventType.CUSTOM, "onMoveUpdate"),
        e.act.onOverlapUpdate = Engine.System.createEvent(Engine.EventType.CUSTOM, "onOverlapUpdate"),
        e.act.onAnimationUpdate = Engine.System.createEvent(Engine.EventType.CUSTOM, "onAnimationUpdate"),
        e.act.onAnimationLateUpdate = Engine.System.createEvent(Engine.EventType.CUSTOM, "onAnimationLateUpdate"),
        e.act.onStepUpdate = Engine.System.createEvent(Engine.EventType.CUSTOM, "onStepUpdate"),
        e.act.onStateLinkUpdate = Engine.System.createEvent(Engine.EventType.CUSTOM, "onStateLinkUpdate"),
        e.act.onStepUpdateFade = Engine.System.createEvent(Engine.EventType.CUSTOM, "onStepUpdateFade"),
        Engine.System.createEvent(Engine.EventType.TIME_UPDATE, "newOnTimeUpdate"),
        e.act.onPlatformTimePreUpdate = Engine.System.createEvent(Engine.EventType.CUSTOM, "onPlatformTimePreUpdate"),
        e.act.onTimeUpdate = Engine.System.createEvent(Engine.EventType.CUSTOM, "onTimeUpdate"),
        e.act.onTimeUpdateSceneBeforeDrawFixed = Engine.System.createEvent(Engine.EventType.CUSTOM, "onTimeUpdateSceneBeforeDrawFixed"),
        e.act.onDrawSceneSky = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawSceneSky"),
        e.act.onDrawSceneBack = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawSceneBack"),
        e.act.onDrawSceneMap = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawSceneMap"),
        e.act.onDrawSceneFill = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawSceneFill"),
        e.act.onDrawDialogsSuperBack = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawDialogsSuperBack"),
        e.act.onDrawTextSuperBack = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawTextSuperBack"),
        e.act.onDrawParticlesBack = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawParticlesBack"),
        e.act.onDrawPlatforms = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawPlatforms"),
        e.act.onDrawSpeedrunDialog = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawSpeedrunDialog"),
        e.act.onDrawObjectsBack = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawObjectsBack"),
        e.act.onDrawParticles = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawParticles"),
        e.act.onDrawGoal = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawGoal"),
        e.act.onDrawObjects = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawObjects"),
        e.act.onDrawLance = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawLance"),
        e.act.onDrawBackPlayerPaused = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawBackPlayerPaused"),
        e.act.onDrawPlayerPaused = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawPlayerPaused"),
        e.act.onDrawControlsPaused = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawControlsPaused"),
        e.act.onDrawPause = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawPause"),
        e.act.onDrawBubblesDialog = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawBubblesDialog"),
        e.act.onDrawButtons = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawButtons"),
        e.act.onDrawDialogs = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawDialogs"),
        e.act.onDrawText = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawText"),
        e.act.onDrawBackPlayerUnpaused = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawBackPlayerUnpaused"),
        e.act.onDrawPlayerUnpaused = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawPlayerUnpaused"),
        e.act.onDrawWater = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawWater"),
        e.act.onDrawControlsUnpaused = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawControlsUnpaused"),
        e.act.onDrawObjectsAfterUI = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawObjectsAfterUI"),
        e.act.onDrawTextFront = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawTextFront"),
        e.act.onDrawAdFade = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawAdFade"),
        e.act.onDrawObjectsAfterAdFade = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawObjectsAfterAdFade"),
        e.act.onDrawTextSuperFront = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawTextSuperFront"),
        e.act.onDrawFade = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawFade"),
        e.act.onDrawOrientationUI = Engine.System.createEvent(Engine.EventType.CUSTOM, "onDrawOrientationUI"),
        e.act.onFinalTimeUpdate = Engine.System.createEvent(Engine.EventType.CUSTOM, "onFinalTimeUpdate"),
        Engine.System.createEvent(Engine.EventType.CLEAR_SCENE, "newOnClearScene"),
        e.act.onClearScene = Engine.System.createEvent(Engine.EventType.CUSTOM, "onClearScene")
    })
}(gam || (gam = {})),
function(e) {
    var n = function() {
        function n() {
            this.texind = [],
            this.frahor = [],
            this.fraver = [],
            this.arr = []
        }
        return n.prototype.fin = function(n, t, i, r) {
            for (var o = 0; o < this.texind.length; o++)
                if (this.texind[o] == t && this.frahor[o] == i && this.fraver[o] == r)
                    return this.arr[o];
            this.texind.push(t),
            this.frahor.push(i),
            this.fraver.push(r);
            var a = e.FrameSelector.complex(n, e.Resources.tex[t], i, r);
            return this.arr.push(a), a
        }, n
    }();
    e.fraarr = n
}(gam || (gam = {})),
function(e) {
    var n = new Int32Array([1, 0, -1, 0]),
        t = new Int32Array([0, 1, 0, -1]);
    function i(e, i, r) {
        return e * n[r] - i * t[r]
    }
    function r(e, i, r) {
        return e * t[r] + i * n[r]
    }
    function o(e) {
        return e / 255
    }
    e.rothor = i,
    e.rotver = r,
    e.rgbcom = o
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.preserved = !1;
        var t = [],
            i = [],
            r = [],
            o = [];
        function a() {
            Engine.System.addListenersFrom(e.scecal)
        }
        function s(e, n, a) {
            void 0 === a && (a = null),
            t.push(e),
            i.push(n),
            r.push(a),
            o.push(0)
        }
        function l() {
            t = [],
            i = [],
            r = [],
            o = []
        }
        function c() {
            if (!e.SceneFreezer.stoped) {
                for (var n = !1, a = 0; a < t.length; a++)
                    o[a]++ == i[a] && (t[a](r[a]), t[a] = null, n = !0);
                if (n) {
                    for (var s = [], l = [], c = [], u = [], a = 0; a < t.length; a++)
                        null != t[a] && (s.push(t[a]), l.push(i[a]), c.push(r[a]), u.push(o[a]));
                    t = s,
                    i = l,
                    r = c,
                    o = u
                }
            }
        }
        n.mak = a,
        n.add = s,
        n.onReset = l,
        n.onStepUpdate = c
    }(n = e.scecal || (e.scecal = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.preserved = !1,
        n.ena = !1;
        var t,
            i = new Engine.Sprite;
        i.ena = i.pin = !0,
        i.red = 1,
        i.gre = 0,
        i.blu = 0,
        i.alp = .85;
        var r = 1;
        function o() {
            Engine.Keyboard.pressed(Engine.Keyboard.V) && (i.ena = !i.ena),
            Engine.Keyboard.pressed(Engine.Keyboard.Q) && (e.extcamoff += 4, Engine.System.triggerEvents(Engine.EventType.VIEW_UPDATE)),
            Engine.Keyboard.pressed(Engine.Keyboard.E) && (e.extcamoff -= 4, Engine.System.triggerEvents(Engine.EventType.VIEW_UPDATE))
        }
        function a() {
            if (i.ena) {
                i.hor = 0,
                i.ver = 0,
                i.wid = Engine.Renderer.xSizeView,
                i.hei = r,
                i.horoff = -(.5 * i.wid),
                i.ver = -(.5 * r),
                t.xAligned = 0;
                var n = e.SceneMap.instance.ySizeTile,
                    o = 0;
                do i.red = 1,
                i.gre = 0,
                i.blu = 0,
                i.alp = 1,
                i.ver = n,
                i.render(),
                i.red = 1,
                i.gre = 0,
                i.blu = 0,
                i.alp = .25,
                i.ver = n + .5 * e.SceneMap.instance.ySizeTile,
                i.red = 1,
                i.gre = 0,
                i.blu = 0,
                i.alp = 1,
                i.ver = -n - 1,
                i.render(),
                i.red = 1,
                i.gre = 0,
                i.blu = 0,
                i.alp = .25,
                i.ver = -n - .5 * e.SceneMap.instance.ySizeTile - 1,
                t.str = "" + (n / e.SceneMap.instance.ySizeTile - 1),
                t.yAligned = n,
                t.dra(),
                t.str = "" + (n / e.SceneMap.instance.ySizeTile - 1),
                t.yAligned = -n,
                t.dra(),
                t.xAligned += .5 * e.SceneMap.instance.xSizeTile,
                n += e.SceneMap.instance.ySizeTile,
                o++;
                while (n < .5 * Engine.Renderer.ySizeView + e.SceneMap.instance.ySizeTile)
            }
        }
        function s() {
            var n = e.camoff;
            console.log("case " + e.Level.index + ":camoff" + (n < 0 ? "-=" : "+=") + Math.abs(n) + ";break;")
        }
        e.addAction("inibui", function() {
            if (n.ena)
                for (var e = 0; e < 30; e++)
                    console.error("grid enabled " + e)
        }),
        e.addAction("maploaded", function() {
            n.ena && ((t = new Utils.Text).aut = !1, t.enabled = !0, t.pinned = !0, t.font = e.FontManager.ena, t.scale = .25, t.xAlignView = Utils.AnchorAlignment.MIDDLE, t.xAlignBounds = Utils.AnchorAlignment.MIDDLE, t.yAlignView = Utils.AnchorAlignment.MIDDLE, t.yAlignBounds = Utils.AnchorAlignment.MIDDLE, t.xAligned = 0, t.str = "000", Engine.System.addListenersFrom(n))
        }),
        n.onStepUpdate = o,
        n.onDrawAdFade = a,
        n.onFinalTimeUpdate = s
    }(n = e.tesgri || (e.tesgri = {}))
}(gam || (gam = {})),
function(e) {
    var n,
        t = new Engine.Sprite;
    t.ena = t.pin = !0,
    e.addAction("configure", function() {
        n = e.FrameSelector.complex("AudioFrame", e.Resources.tex[2], 739, 222)
    });
    var i = function(e) {
        function i() {
            var i = e.call(this) || this;
            return n[0].applyToSprite(t), i.onViewUpdate(), i
        }
        return __extends(i, e), i.prototype.onViewUpdate = function() {
            t.hor = .5 * Engine.Renderer.xSizeView,
            t.ver = -(.5 * Engine.Renderer.ySizeView)
        }, i.prototype.onDrawBubblesDialog = function() {
            t.render()
        }, i
    }(Engine.Entity);
    e.AudioFrame = i
}(gam || (gam = {})),
function(e) {
    var n = new Engine.Sprite;
    n.ena = n.pin = !0,
    e.addAction("configure", function() {});
    var t = function(e) {
        function t() {
            return null !== e && e.apply(this, arguments) || this
        }
        return __extends(t, e), Object.defineProperty(t, "spr", {
            get: function() {
                return n
            },
            enumerable: !1,
            configurable: !0
        }), t.prototype.onDrawBubblesDialog = function() {
            n.render()
        }, t
    }(Engine.Entity);
    e.CreditsFrame = t
}(gam || (gam = {})),
function(e) {
    e.addAction("configure", function() {
        n = e.FrameSelector.complex("lasbut", e.Resources.tex[2], 696, 222)[0]
    });
    var n,
        t = function(t) {
            function i() {
                var r = t.call(this) || this;
                return i.instance = r, r.spr = new Engine.Sprite, r.spr.ena = !0, r.spr.pin = !0, n.applyToSprite(r.spr), new e.AudioFrame, r.onViewUpdate(), r
            }
            return __extends(i, t), i.prototype.onViewUpdate = function() {
                this.spr.hor = .5 * Engine.Renderer.xSizeView,
                this.spr.ver = -(.5 * Engine.Renderer.ySizeView)
            }, i.prototype.onDrawBubblesDialog = function() {
                this.spr.render()
            }, i.prototype.onClearScene = function() {
                i.instance = null
            }, i.instance = null, i
        }(Engine.Entity);
    e.LastButtonFrames = t
}(gam || (gam = {})),
function(e) {
    var n = new Engine.Sprite;
    n.ver = -.5,
    n.ena = n.pin = !0,
    e.addAction("configure", function() {
        var t;
        (t = e.FrameSelector.complex("LevelFrame", e.Resources.tex[2], 643, 222))[2].applyToSprite(n)
    });
    var t = function(t) {
        function i() {
            var e = t.call(this) || this;
            return e.onViewUpdate(), e
        }
        return __extends(i, t), i.prototype.onViewUpdate = function() {
            n.wid = Engine.Renderer.xSizeView + 10,
            n.horoff = -(.5 * n.wid)
        }, i.prototype.onDrawObjectsAfterAdFade = function() {
            null != e.LevelAdLoader.instance && e.LevelAdLoader.instance.text.enabled && n.render()
        }, i
    }(Engine.Entity);
    e.LastSceneAdUI = t
}(gam || (gam = {})),
function(e) {
    var n = [new Engine.Sprite, new Engine.Sprite],
        t = new Engine.Sprite,
        i = new Engine.Sprite;
    i.ver = -.5;
    var r = new Engine.Sprite;
    r.ver = -.5;
    var o = new Engine.Sprite;
    o.ena = !0,
    o.pin = !0,
    n[0].ena = n[0].pin = n[1].ena = n[1].pin = t.ena = t.pin = i.ena = i.pin = r.ena = r.pin = !0,
    e.addAction("configure", function() {
        var a = e.FrameSelector.complex("LevelFrame", e.Resources.tex[2], 241, 795);
        a[3].applyToSprite(n[0]),
        a[4].applyToSprite(n[1]),
        a[1].applyToSprite(t),
        a[2].applyToSprite(i),
        a[2].applyToSprite(r),
        a[5].applyToSprite(o)
    });
    var a = function(a) {
        function s() {
            var e = a.call(this) || this;
            return n[0].setRGBA(1, 1, 1, 1), e.onViewUpdate(), e
        }
        return __extends(s, a), s.prototype.onViewUpdate = function() {
            n[0].hor = n[1].hor = .5 * Engine.Renderer.xSizeView,
            n[0].ver = n[1].ver = -(.5 * Engine.Renderer.ySizeView),
            t.ver = e.pauguiver + e.paumenver,
            t.wid = Engine.Renderer.xSizeView + 10,
            t.horoff = -(.5 * t.wid),
            i.wid = Engine.Renderer.xSizeView + 10,
            i.horoff = -(.5 * i.wid),
            i.ver = e.pauguiver + e.pauheaver,
            r.wid = Engine.Renderer.xSizeView + 10,
            r.horoff = -(.5 * r.wid),
            o.hor = -(.5 * Engine.Renderer.xSizeView),
            o.ver = -(.5 * Engine.Renderer.ySizeView)
        }, s.prototype.onDrawControlsUnpaused = function() {
            o.render()
        }, s.prototype.onDrawBubblesDialog = function() {
            (e.SceneFreezer.paused || e.Level.practice && e.Level.practiceFinished) && t.render()
        }, s.prototype.onDrawDialogsSuperBack = function() {
            e.SceneFreezer.paused || e.Level.practice && e.Level.practiceFinished || (n[0].render(), n[1].render())
        }, s.prototype.onDrawObjectsAfterUI = function() {
            e.SceneFreezer.paused || e.Level.practice && e.Level.practiceFinished ? i.render() : null != e.LevelAdLoader.instance && e.LevelAdLoader.instance.text.enabled && e.TOUCH_PREFERRED
        }, s.alp = function(e) {
            n[0].setRGBA(1, 1, 1, e)
        }, s
    }(Engine.Entity);
    e.LevelFrame = a
}(gam || (gam = {})),
function(e) {
    var n = 51,
        t = 22,
        i = 8,
        r = 1,
        o = function(o) {
            function a() {
                var i = o.call(this) || this;
                return i.spr = new Engine.Sprite, i.spr.setFull(!0, !0, e.Resources.tex[2], n, t, 0, 0, 634, 509, n, t), i.onViewUpdate(), i
            }
            return __extends(a, o), a.prototype.onViewUpdate = function() {
                this.spr.hor = -(.5 * Engine.Renderer.xSizeView) - 5 - .5 + 1 + 1 - 1 - i,
                this.spr.ver = .5 * Engine.Renderer.ySizeView - t + 5 + 1 + r
            }, a.prototype.onDrawButtons = function() {
                this.sprfor.render()
            }, a
        }(Engine.Entity);
    e.LevelLogoFrameLeft = o;
    var a = function(o) {
        function a() {
            var i = o.call(this) || this;
            return i.spr = new Engine.Sprite, i.spr.setFull(!0, !0, e.Resources.tex[2], n, t, 0, 0, 689, 509, n, t), i.onViewUpdate(), i
        }
        return __extends(a, o), a.prototype.onViewUpdate = function() {
            this.spr.hor = .5 * Engine.Renderer.xSizeView - n + 5 - 1 - 1 + 1 + .5 + i,
            this.spr.ver = .5 * Engine.Renderer.ySizeView - t + 5 + 1 + r
        }, a.prototype.onDrawButtons = function() {
            this.sprfor.render()
        }, a
    }(Engine.Entity);
    e.LevelLogoFrameRight = a
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            n.clebod(),
            n.cou = 0
        }
        function i(e) {
            n.makdef(n.cou, e),
            n.makbod(n.cou),
            0 == n.cou++ && Engine.System.addListenersFrom(n.cla)
        }
        function r() {
            n.resbod()
        }
        function o() {
            n.drabod()
        }
        n.cla = e.che,
        n.preserved = !1,
        n.cou = 0,
        n.onClearScene = t,
        n.mak = i,
        n.onReset = r,
        n.onDrawObjects = o
    }(n = e.che || (e.che = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n(n) {
            e.bod[n] = new Engine.Box,
            e.bod[n].dra = !0,
            e.bod[n].dat = n,
            e.bod[n].ind = 343,
            e.bod[n].red = 0,
            e.bod[n].gre = 1,
            e.bod[n].blu = 0,
            e.bod[n].alp = .5,
            e.bod[n].wid = 1
        }
        function t() {
            for (var n = 0; n < e.cou; n++)
                e.bod[n].ena = !0,
                e.bod[n].hor = e.def[n].instance.x,
                e.bod[n].ver = e.def[n].instance.y
        }
        function i() {
            for (var n = 0; n < e.cou; n++)
                e.bod[n].render()
        }
        function r() {
            e.bod = []
        }
        e.bod = [],
        e.makbod = n,
        e.resbod = t,
        e.drabod = i,
        e.clebod = r
    }(n = e.che || (e.che = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t, r) {
            n.def[t] = r;
            var o = e.mirlev ? !i(t, "lef") : i(t, "lef");
            n.def[t].instance.x += o ? 7 : 0,
            n.def[t].instance.y -= e.SceneMap.instance.ySizeTile
        }
        function i(t, i) {
            return e.Entity.getDefProperty(n.def[t], i)
        }
        n.def = [],
        n.makdef = t,
        n.getpro = i
    }(n = e.che || (e.che = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.preserved = !1,
        n.texind = 0,
        n.frahor = 0,
        n.fraver = 0,
        n.ena = !1,
        e.addAction("configure", function() {
            n.ena && ((t = e.FrameSelector.complex("glaunl", e.Resources.tex[n.texind], n.frahor, n.fraver))[0].applyToSprite(c), t[1].applyToSprite(u), a = .5 * Engine.Renderer.ySizeViewIdeal + .5 * t[0].ySize + 2 + 20)
        });
        var t,
            i,
            r,
            o = 91,
            a = 0,
            s = -8,
            l = new Engine.Sprite,
            c = new Engine.Sprite,
            u = new Engine.Sprite,
            d = 0,
            p = 500,
            f = 0,
            h = 0,
            g = 0;
        function $() {
            l.ena = l.pin = !0,
            l.red = l.gre = l.blu = 1,
            l.alp = .5,
            c.ena = c.pin = !0,
            u.ena = u.pin = !0,
            d = 0,
            f = 0,
            h = 0,
            g = 0,
            n.ena && (g = !e.datpro[e.MAICOM] && e.levflacoua() >= e.maxlev ? 1 : g, g = !e.datpro[e.REWCOM] && e.meddat.glaunl() ? 3 : g, 0 != (g = !e.datpro[e.GAMCOM] && e.meddat.comall() ? 4 : g) && (3 == g && e.pla.swigla(), t[1 == g ? 6 : 2 == g ? 0 : 3 == g ? 0 : 5].applyToSprite(c), h = e.maibuthig[0].spe, e.maibuthig[0].ena = !1, e.maibuthig[0].act = !1, e.maibuthig[0].spe = 0, e.maibuthig[1].ena = !1, e.maibuthig[1].act = !1, e.maibuthig[1].spe = 0, e.Control.blockAll = !0, (i = new e.SimpleAnimator).animator.fra = e.pla.fra, (r = new e.Control).enabled = !0, r.freezeable = !1, r.listener = n, r.useKeyboard = !0, r.keys = [Engine.Keyboard.ESC, "esc", "Esc", "ESC"], r.newInteractionRequired = !1, r.useMouse = !0, r.mouseButtons = [0], r.useTouch = !0, r.bounds = new Engine.Sprite, r.bounds.ena = !0, r.bounds.pin = !0, t[2].applyToSprite(r.bounds), r.onSelectionStartDelegate = function() {
                t[3].applyToSprite(r.bounds)
            }, r.onSelectionEndDelegate = function() {
                t[2].applyToSprite(r.bounds)
            }, r.onPressedDelegate = function() {
                t[4].applyToSprite(r.bounds),
                r.onSelectionStartDelegate = function() {},
                r.onSelectionEndDelegate = function() {},
                r.blockable = !0,
                d = 3
            }, Engine.System.addListenersFrom(n)))
        }
        function v() {
            i.trigger(e.pla.cliidllas, 116, 0),
            i.sprite.ena = !0,
            i.animator.off = e.pla.sui * e.pla.suioff + .5 * e.pla.suioff * (3 == g ? 1 : 0),
            i.animator.setCurrentFrame(),
            l.ena = !0,
            S(0),
            A(a),
            f = 0,
            d = 0
        }
        function m() {
            l.wid = Engine.Renderer.xSizeView + 4,
            l.hei = Engine.Renderer.ySizeView + 4,
            l.hor = -(.5 * l.wid),
            l.ver = -(.5 * l.hei)
        }
        function _() {
            var n = p * Engine.System.deltaTime;
            switch (d) {
            case 0:
                if (y(-n), x(), c.ver > s)
                    return;
                A(s),
                S(1),
                d = 1;
                break;
            case 1:
                if (y(.25 * n), c.ver < 0)
                    return;
                A(0),
                r.blockable = !1,
                d = 2;
                break;
            case 3:
                if (y(-(.25 * n)), c.ver > s)
                    return;
                A(s),
                d = 4;
                break;
            case 4:
                if (y(n), x(), c.ver < a)
                    return;
                A(a),
                S(0),
                d = 5;
                break;
            case 5:
                if (++f < 0)
                    return;
                l.ena = !1,
                e.Control.blockAll = !1,
                e.maibuthig[0].ena = !0,
                e.maibuthig[0].act = !0,
                e.maibuthig[0].spe = h,
                e.maibuthig[1].ena = !0,
                e.maibuthig[1].act = !0,
                e.maibuthig[1].spe = h,
                d = 6
            }
        }
        function x() {
            var e = c.ver;
            if (e > a - 20) {
                S(0);
                return
            }
            var n = Math.abs(s - e) / Math.abs(s - (a - 20));
            n = 1 - n,
            n *= 1.5,
            S(n = n > 1 ? 1 : n)
        }
        function S(e) {
            c.alp = u.alp = i.sprite.alp = r.bounds.alp = e
        }
        function A(e) {
            c.ver = u.ver = r.bounds.ver = i.sprite.ver = e,
            i.sprite.ver += o,
            r.bounds.ver += 26
        }
        function y(e) {
            A(c.ver + e)
        }
        function E() {
            l.render(),
            c.render(),
            u.render(),
            i.sprite.render(),
            r.bounds.render()
        }
        n.mak = $,
        n.onStart = v,
        n.onViewUpdate = m,
        n.onTimeUpdate = _,
        n.onDrawObjectsAfterUI = E
    }(n = e.glaunlgui || (e.glaunlgui = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t) {
            n.def[n.cou] = t,
            n.def[n.cou].instance.x += .5 * e.SceneMap.instance.xSizeTile,
            n.def[n.cou].instance.y -= .5 * e.SceneMap.instance.ySizeTile - .5,
            n.makphy(n.cou),
            n.makspr(n.cou),
            n.makani(n.cou),
            n.makgot(n.cou),
            0 == n.cou++ && Engine.System.addListenersFrom(e.goa)
        }
        function i(t, i) {
            return e.Entity.getDefProperty(n.def[t], i)
        }
        function r() {
            n.resphy(),
            n.resgot(),
            n.resspr(),
            n.resani()
        }
        function o() {
            e.SceneFreezer.stoped || n.movphy()
        }
        function a() {
            e.SceneFreezer.stoped || n.ovegot()
        }
        function s(e, t, i) {
            n.fraani(e.dat, i)
        }
        function l() {
            e.SceneFreezer.stoped || n.stegot()
        }
        function c() {
            n.timphy(),
            n.timspr()
        }
        function u() {
            n.dragot(),
            n.draspr(),
            n.draphy()
        }
        function d() {
            n.clegot(),
            n.navdis = !1,
            n.cou = 0
        }
        n.preserved = !1,
        n.def = [],
        n.cou = 0,
        n.mak = t,
        n.getpro = i,
        n.onReset = r,
        n.onMoveUpdate = o,
        n.onOverlapUpdate = a,
        n.onSetFrame = s,
        n.onStepUpdate = l,
        n.onTimeUpdate = c,
        n.onDrawGoal = u,
        n.onClearScene = d
    }(n = e.goa || (e.goa = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(e) {
            n.ani[e] = new Utils.Animator,
            n.ani[e].owner = n.ani[e].listener = n,
            n.ani[e].dat = e
        }
        function i() {
            for (var e = 0; e < n.cou; e++)
                n.ani[e].setcli(n.anispr),
                n.ani[e].off = 0
        }
        function r(e, t) {
            t.applyToSprite(n.spr[e])
        }
        n.ani = [],
        e.addAction("configure", function() {
            n.fra = e.FrameSelector.complex("coi", e.Resources.tex[3], 400, 300),
            n.anispr = new Utils.Animation("ani", !0, n.fra, 5, [0, 1, 2, 3, 4, 5, 6, 7, 1, 2, 3, 4, 5, 6], null)
        }),
        n.makani = t,
        n.resani = i,
        n.fraani = r
    }(n = e.goa || (e.goa = {}))
}(gam || (gam = {})),
function(e) {
    e.addAction("configure", function() {
        n = e.FrameSelector.complex("goaidl", e.Resources.tex[3], 400, 316)
    });
    var n,
        t = function(t) {
            function i(e) {
                var n = t.call(this, e) || this;
                return n.support = !1, n.parentRelative = !1, n.sprite.setRGBA(1, 1, 1, 1), n
            }
            return __extends(i, t), Object.defineProperty(i.prototype, "xRange", {
                get: function() {
                    return e.range(-4, 4)
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(i.prototype, "yRange", {
                get: function() {
                    return e.range(-4, 3)
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(i.prototype, "xRangeVel", {
                get: function() {
                    return 0
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(i.prototype, "yRangeVel", {
                get: function() {
                    return e.range(-.4, -.5)
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(i.prototype, "xRangeAccel", {
                get: function() {
                    return 0
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(i.prototype, "yRangeAccel", {
                get: function() {
                    return 0
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(i.prototype, "rangeLife", {
                get: function() {
                    return e.range(20, 30)
                },
                enumerable: !1,
                configurable: !0
            }), i.prototype.emitt = function(e) {
                t.prototype.emitt.call(this, e),
                this.lifeTotal = this.countLife,
                this.spriteIndex = 0,
                this.sprite.setRGBA(1, 1, 1, 1),
                n[1].applyToSprite(this.sprite)
            }, i.prototype.onStepUpdate = function() {
                t.prototype.onStepUpdate.call(this),
                !e.SceneFreezer.stoped && this.enabled && (0 == this.spriteIndex && this.countLife < .66 * this.lifeTotal && (this.sprite.setRGBA(1, 1, 1, this.countLife / this.lifeTotal), n[2].applyToSprite(this.sprite), this.spriteIndex = 1), 1 == this.spriteIndex && this.countLife < .33 * this.lifeTotal && (this.sprite.setRGBA(1, 1, 1, this.countLife / this.lifeTotal), n[3].applyToSprite(this.sprite), this.spriteIndex = 2))
            }, i.prototype.onTimeUpdate = function() {
                t.prototype.onTimeUpdate.call(this),
                !e.SceneFreezer.stoped && this.enabled && (this.countLife - Engine.System.deltaTime > 0 || this.sprite.setRGBA(1, 1, 1, 0))
            }, i.prototype.onDrawParticles = function() {}, i.prototype.onDrawParticlesBack = function() {}, i
        }(e.Emission.SimpleParticle);
    e.goaildpar = t
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i,
        r,
        o,
        a;
    t = n = e.goa || (e.goa = {}),
    r = function(e) {
        function n(n) {
            var t = e.call(this, n) || this;
            return t.countSteps = 0, t.parentRelative = !1, t
        }
        return __extends(n, e), Object.defineProperty(n.prototype, "xRange", {
            get: function() {
                return 0
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "yRange", {
            get: function() {
                return 0
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "xRangeVel", {
            get: function() {
                return 0 == this.index || 1 == this.index ? 1 : -1
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "yRangeVel", {
            get: function() {
                return 0 == this.index || 2 == this.index ? 1 : -1
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "xRangeAccel", {
            get: function() {
                return 0
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "yRangeAccel", {
            get: function() {
                return 0
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(n.prototype, "rangeLife", {
            get: function() {
                return 300
            },
            enumerable: !1,
            configurable: !0
        }), n.prototype.onReset = function() {
            e.prototype.onReset.call(this),
            this.countSteps = 0
        }, n.prototype.emitt = function(n) {
            e.prototype.emitt.call(this, n),
            this.frames[0].applyToSprite(this.sprite)
        }, n.STEPS = 4, n
    }(e.Emission.SimpleParticle),
    t.ObjectParticle = r,
    e.addAction("configure", function() {
        i = e.FrameSelector.complex("goal particles", e.Resources.tex[3], 552, 300)
    }),
    o = function(n) {
        function t(e) {
            var t = n.call(this, e) || this;
            return t.frames = i, t
        }
        return __extends(t, n), t.prototype.onDrawLance = function() {
            this.sprite.render()
        }, t.prototype.onDrawParticles = function() {}, t.prototype.onDrawParticlesBack = function() {}, t.prototype.onStepUpdate = function() {
            n.prototype.onStepUpdate.call(this),
            this.enabled && !e.SceneFreezer.stoped && (this.countSteps == r.STEPS ? this.frames[1].applyToSprite(this.sprite) : this.countSteps == 2 * r.STEPS ? this.frames[2].applyToSprite(this.sprite) : this.countSteps == 3 * r.STEPS && this.frames[3].applyToSprite(this.sprite), this.countSteps += 1)
        }, t
    }(r),
    t.coipar = o,
    a = function(n) {
        function t(e) {
            var t = n.call(this, e) || this;
            return t.frames = i, t
        }
        return __extends(t, n), t.prototype.onDrawLance = function() {}, t.prototype.onDrawParticles = function() {}, t.prototype.onDrawParticlesBack = function() {}, t.prototype.onStepUpdate = function() {
            n.prototype.onStepUpdate.call(this),
            this.enabled && !e.SceneFreezer.stoped && (this.countSteps == 2 * r.STEPS + 1 && (0 == this.index || 1 == this.index) ? (this.frames[3].applyToSprite(this.sprite), this.enabled = !1) : this.countSteps == r.STEPS ? this.frames[1].applyToSprite(this.sprite) : this.countSteps == 2 * r.STEPS ? this.frames[2].applyToSprite(this.sprite) : this.countSteps == 3 * r.STEPS && this.frames[3].applyToSprite(this.sprite), this.countSteps += 1)
        }, t
    }(r),
    t.coipar2 = a
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.box = [];
        var t = [],
            i = [],
            r = [],
            o = [],
            a = [],
            s = [],
            l = [],
            c = [];
        function u(o) {
            n.box[o] = new Engine.Box,
            n.box[o].ena = n.box[o].dra = !0,
            n.fra[0].applyToBox(n.box[o]),
            n.box[o].wid = 8,
            n.box[o].horoff = -(.5 * n.box[o].wid),
            n.box[o].red = 0,
            t[o] = n.getpro(o, "horare") * e.SceneMap.instance.xSizeTile,
            i[o] = n.getpro(o, "horste"),
            r[o] = n.getpro(o, "horsta"),
            a[o] = n.getpro(o, "verare") * e.SceneMap.instance.xSizeTile,
            s[o] = n.getpro(o, "verste"),
            l[o] = n.getpro(o, "versta")
        }
        function d() {
            for (var e = 0; e < n.cou; e++)
                o[e] = r[e],
                n.box[e].hor = p(e, o[e]),
                c[e] = l[e],
                n.box[e].ver = f(e, c[e]),
                n.hormir[e] = !1
        }
        function p(e, r) {
            if (0 == i[e])
                return n.def[e].instance.x;
            var o = r / i[e];
            return o *= 2 * Math.PI, o = (1 + Math.sin(o - .5 * Math.PI)) * .5 * t[e], n.def[e].instance.x + o
        }
        function f(e, t) {
            if (0 == s[e])
                return n.def[e].instance.y;
            var i = t / s[e];
            return i *= 2 * Math.PI, i = (1 + Math.sin(i - .5 * Math.PI)) * .5 * a[e], n.def[e].instance.y + i
        }
        function h() {
            for (var e = 0; e < n.cou; e++)
                o[e] += 1,
                o[e] > i[e] && (o[e] = 0),
                0 != t[e] && (n.hormir[e] = o[e] >= .5 * i[e]),
                t[e] < 0 && (n.hormir[e] = !n.hormir[e]),
                c[e] += 1,
                c[e] > s[e] && (c[e] = 0),
                0 != a[e] && (n.hormir[e] = c[e] >= .5 * s[e]),
                a[e] < 0 && (n.hormir[e] = !n.hormir[e]),
                n.box[e].hor = p(e, o[e]),
                n.box[e].ver = f(e, c[e])
        }
        function g() {
            for (var t = 0; t < n.cou; t++)
                n.horext[t] = e.SceneFreezer.stoped ? 0 : Engine.System.stepExtrapolation * (o[t] == i[t] ? -1 : 1),
                n.horext[t] = p(t, o[t] + n.horext[t]),
                n.verext[t] = e.SceneFreezer.stoped ? 0 : Engine.System.stepExtrapolation * (c[t] == s[t] ? -1 : 1),
                n.verext[t] = f(t, c[t] + n.verext[t])
        }
        function $() {
            for (var e = 0; e < n.cou; e++)
                n.box[e].renderAt(n.horext[e], n.verext[e])
        }
        n.hormir = [],
        n.horext = [],
        n.verext = [],
        n.makphy = u,
        n.resphy = d,
        n.movphy = h,
        n.timphy = g,
        n.draphy = $
    }(n = e.goa || (e.goa = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n(n) {
            e.spr[n] = new Engine.Sprite,
            e.spr[n].ena = !0
        }
        function t() {
            for (var n = 0; n < e.cou; n++)
                e.spr[n].hor = e.def[n].instance.x,
                e.spr[n].ver = e.def[n].instance.y
        }
        function i() {
            for (var n = 0; n < e.cou; n++)
                e.spr[n].hor = e.horext[n],
                e.spr[n].ver = e.verext[n]
        }
        function r() {
            for (var n = 0; n < e.cou; n++)
                e.spr[n].render()
        }
        e.spr = [],
        e.makspr = n,
        e.resspr = t,
        e.timspr = i,
        e.draspr = r
    }(n = e.goa || (e.goa = {}))
}(gam || (gam = {})),
function(e) {
    var n = function(e) {
        function n(t, i) {
            var r = e.call(this, t) || this;
            return n.instance = r, r.sprite = new Engine.Sprite, r.sprite.ena = !0, i.applyToSprite(r.sprite), r.sprite.hormir = t.flip.x, r
        }
        return __extends(n, e), n.prototype.onStart = function() {
            this.sprite.hor = this.def.instance.x,
            this.sprite.ver = this.def.instance.y
        }, n.prototype.onDrawTextSuperBack = function() {
            this.sprite.render()
        }, n
    }(e.Entity);
    e.GenericUI = n
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t) {
            n.def = t,
            n.makdef(),
            n.makphy(),
            n.makani(),
            n.makinp(),
            n.makcam(),
            n.makdeb(),
            n.maksta(),
            Engine.System.addListenersFrom(e.pla)
        }
        function i(t) {
            return e.Entity.getDefProperty(n.def, t)
        }
        function r() {
            n.resphy(),
            n.respla(),
            n.rescam(),
            n.resani(),
            n.resinp(),
            n.resspr(),
            n.reshop(),
            n.ressta()
        }
        function o() {
            n.begsta()
        }
        function a(e, t, i) {
            n.anispr(i)
        }
        function s() {
            e.SceneFreezer.stoped || (n.movphy(), n.movpla(), n.movcam())
        }
        function l() {
            e.SceneFreezer.stoped || (n.ovefal(), n.ovehop())
        }
        function c() {
            n.stedeb(),
            e.SceneFreezer.stoped || (n.steinp(), n.stesta(), n.stespr())
        }
        function u() {
            e.SceneFreezer.stoped || n.linsta()
        }
        function d() {
            e.SceneFreezer.stoped || (n.timpla(), n.timphy(), n.timcam(), n.timani())
        }
        function p() {
            n.draspr(),
            n.dralos(),
            n.draphy()
        }
        function f() {
            e.SceneFreezer.stoped && n.onDraw()
        }
        function h() {
            e.SceneFreezer.stoped || n.onDraw()
        }
        function g() {
            n.clecam(),
            n.cleinp()
        }
        n.mak = t,
        n.getpro = i,
        n.onReset = r,
        n.onStart = o,
        n.onSetFrame = a,
        n.onMoveUpdate = s,
        n.onOverlapUpdate = l,
        n.onStepUpdate = c,
        n.onStateLinkUpdate = u,
        n.onTimeUpdate = d,
        n.onDraw = p,
        n.onDrawPlayerUnpaused = f,
        n.onDrawPlayerPaused = h,
        n.onClearScene = g
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            n.ani = new Utils.Animator,
            n.ani.enabled = !0,
            n.ani.fra = n.fra,
            n.ani.owner = n.ani.listener = e.pla
        }
        function i() {
            n.ani.off = n.sui * n.suioff + (e.datpro[e.REWACT] ? .5 * n.suioff : 0),
            n.ani.enabled = !0
        }
        function r() {}
        n.ani = null,
        n.makani = t,
        n.resani = i,
        n.timani = r
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n() {}
        function t() {}
        e.resbum = n,
        e.ovebum = t
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            a()
        }
        function i() {
            a()
        }
        function r() {
            n.sta != n.stalos && a()
        }
        function o() {
            n.sta != n.stalos && a()
        }
        function a() {
            n.horcam = n.fixhorcam ? .5 * e.SceneMap.instance.xSizeMap : n.hordra,
            n.vercam = n.fixhorcam ? .5 * e.SceneMap.instance.ySizeMap : n.verdra - .5 * n.box.hei
        }
        function s() {
            n.fixhorcam = !0,
            n.fixvercam = !0,
            n.limhorcam = !1,
            n.limvercam = !1
        }
        n.fixhorcam = !0,
        n.fixvercam = !0,
        n.limhorcam = !1,
        n.limvercam = !1,
        n.makcam = t,
        n.rescam = i,
        n.movcam = r,
        n.timcam = o,
        n.clecam = s
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n() {
            if (e.enadeb)
                for (var n = 0; n < 30; n++)
                    console.error("PLAYER DEBUG ENABLED " + n)
        }
        function t() {
            e.enadeb && (Engine.Keyboard.pressed(Engine.Keyboard.Q) && e.setsuilev(e.sui > 0 ? e.sui - 1 : e.maxsui - 1), Engine.Keyboard.pressed(Engine.Keyboard.E) && e.setsuilev(e.sui < e.maxsui - 1 ? e.sui + 1 : 0), Engine.Keyboard.pressed(Engine.Keyboard.Z) && e.swigla())
        }
        e.enadeb = !1,
        e.makdeb = n,
        e.stedeb = t
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            n.def.flip = {},
            n.def.flip.x = n.getpro("mir"),
            n.def.flip.x = e.mirlev ? !n.def.flip.x : n.def.flip.x,
            n.def.flip.y = n.getpro("fli"),
            n.def.instance.x += .5 * e.SceneMap.instance.xSizeTile,
            n.def.instance.y += n.def.flip.y ? -e.SceneMap.instance.ySizeTile + n.box.hei : 0
        }
        n.makdef = t
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n() {
            if (e.box.ena && e.verhitdir > 0)
                for (var n = 0, t = e.verhit; n < t.length; n++)
                    t[n].other.lab
        }
        e.ovefal = n
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        var t;
        function i() {
            t = -1,
            n.hoptri = !1
        }
        function r() {
            if (n.hoptri = !1, n.box.ena) {
                var i = e.hop;
                if (i) {
                    var r = [];
                    if (n.verhitdir > 0)
                        for (var o = 0, a = n.verhit; o < a.length; o++) {
                            var s = a[o];
                            207 == s.other.lab && r.push(s)
                        }
                    if ((r = n.box.collide(i.box, r)).length > 0)
                        for (var l = 0, c = r; l < c.length; l++) {
                            var s = c[l],
                                u = s.other.dat;
                            u != t && (t = u, n.hoptri = !0, n.vervel = -i.pow, i.tricol(u))
                        }
                    else
                        t = -1
                }
            }
        }
        n.hoptri = !1,
        n.reshop = i,
        n.ovehop = r
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        var n,
            t;
        function i() {
            e.mov = e.getpro("mov"),
            e.tas.mak(),
            e.inplef.makdes(),
            e.inplef.maktou(),
            e.inprig.makdes(),
            e.inprig.maktou(),
            e.inpjum.makdes(),
            e.inpjum.maktou(),
            e.inpact.makdes(),
            e.inpact.maktou(),
            e.higtutmov.mak(e.inplef.sprtou, e.inplef.inp.enabled),
            e.higtutjum.mak(e.inpjum.sprtou, e.inpjum.inp.enabled),
            e.higtutact.mak(e.inpact.sprtou, e.inpact.inp.enabled)
        }
        function r() {
            e.inpdet = !1,
            e.inpmov = !0,
            e.inpvelsca = 1,
            n = 0,
            t = 0
        }
        function o() {
            n *= -1
        }
        function a(e, i) {
            n = e,
            t = i
        }
        function s() {
            t = 0
        }
        function l() {
            e.mov && t-- <= 0 && (0 == e.flosca || e.inplef.dow() || e.inprig.dow()) && (t-- <= 0 && (n = (e.inplef.dow() ? -1 : 0) * (e.inprig.dow() ? 0 : 1), n += e.inprig.dow() ? 1 : 0, e.horvel = (e.inpmov && e.mov ? e.inpvel * e.inpvelsca : 0) * n), e.horvel = e.spr.ena ? e.horvel : 0)
        }
        function c() {
            e.inpdet = !1
        }
        e.inpcou = 0,
        e.inpvel = 1,
        e.makinp = i,
        e.resinp = r,
        e.flidir = o,
        e.stoinp = a,
        e.enainp = s,
        e.steinp = l,
        e.cleinp = c
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i;
    !function(n) {
        function i() {
            n.inp = new e.Control,
            n.inp.enabled = t.inpcou > 1,
            n.inp.freezeable = !0,
            n.inp.listener = n,
            n.inp.useKeyboard = n.inp.enabled,
            n.inp.newInteractionRequired = !0,
            n.inp.useMouse = !1,
            n.inp.mouseButtons = [0],
            n.inp.keys = [Engine.Keyboard.C, Engine.Keyboard.U, Engine.Keyboard.K, Engine.Keyboard.H, Engine.Keyboard.O, Engine.Keyboard.SPACE],
            Engine.System.addListenersFrom(n)
        }
        function r() {
            n.cou = 0
        }
        function o() {
            e.SceneFreezer.stoped || (n.cou--, n.cou = (t.tas.act ? n.run.pre : n.inp.pressed) ? n.ste : n.cou, t.inpdet = t.inpdet || n.cou > 0)
        }
        function a() {
            return t.tas.act ? n.run.dow : (t.inpdet = t.inpdet || n.inp.down, n.inp.down)
        }
        n.preserved = !1,
        n.ste = 5,
        n.makdes = i,
        n.onReset = r,
        n.onStepUpdate = o,
        n.dow = a
    }(i = (t = n = e.pla || (e.pla = {})).inpact || (t.inpact = {}))
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i,
        r,
        o,
        a;
    (a = o = (r = i = (t = n = e.pla || (e.pla = {})).inpact || (t.inpact = {})).dat || (r.dat = {})).beg = [],
    a.end = [],
    e.addAction("preinit", function() {
        for (var n = 1; n <= e.maxlev; n++)
            a.beg[n] = [],
            a.end[n] = []
    }),
    e.addAction("postinit", function() {
        for (var n = 1; n <= e.maxlev; n++)
            a.beg[n].push(t.tas.max),
            a.beg[n].push(t.tas.max),
            a.end[n].push(t.tas.max),
            a.end[n].push(t.tas.max)
    })
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i,
        r,
        o;
    !function(n) {
        var i,
            o,
            a,
            s;
        function l() {
            Engine.System.addListenersFrom(n)
        }
        function c() {
            i = 0,
            o = !1,
            a = [],
            s = []
        }
        function u() {
            !e.SceneFreezer.stoped && t.tas.rec && (d(r.inp.down), i++)
        }
        function d(e) {
            !o && e ? (o = e, a.push(i)) : o && !e && (o = e, s.push(i))
        }
        function p() {
            for (var n = "inpact.dat.beg[" + e.Level.index + "]=[", i = 0; i < a.length - 1; i++)
                n += (isNaN(a[i]) ? t.tas.max : a[i]) + ",";
            for (n += (isNaN(a[i]) ? t.tas.max : a[i]) + "];\n", n += "inpact.dat.end[" + e.Level.index + "]=[", i = 0; i < s.length - 1; i++)
                n += (isNaN(s[i]) ? t.tas.max : s[i]) + ",";
            return n + ((isNaN(s[i]) ? t.tas.max : s[i]) + "];")
        }
        n.owner = null,
        n.preserved = !1,
        n.mak = l,
        n.onReset = c,
        n.onStepUpdate = u,
        n.str = p
    }(o = (r = i = (t = n = e.pla || (e.pla = {})).inpact || (t.inpact = {})).rec || (r.rec = {}))
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i,
        r,
        o;
    !function(n) {
        var i,
            o,
            a,
            s;
        function l() {
            o = r.dat.beg[e.Level.index],
            a = r.dat.end[e.Level.index],
            Engine.System.addListenersFrom(n)
        }
        function c() {
            n.dow = !1,
            n.pre = !1,
            i = 0,
            s = 0
        }
        function u() {
            if (!e.SceneFreezer.stoped && t.tas.act) {
                s = i < a[s] ? s : s + 1;
                var r = n.dow;
                n.dow = i >= o[s] && i < a[s],
                n.pre = !r && n.dow,
                i++
            }
        }
        n.owner = null,
        n.preserved = !1,
        n.mak = l,
        n.onReset = c,
        n.onStepUpdate = u
    }(o = (r = i = (t = n = e.pla || (e.pla = {})).inpact || (t.inpact = {})).run || (r.run = {}))
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i;
    !function(n) {
        function i() {
            if (n.inp.bounds = new Engine.Sprite, e.TOUCH_PREFERRED)
                n.inp.useTouch = !0,
                n.inp.bounds.ena = !0,
                n.inp.bounds.pin = !0,
                n.inp.bounds.setRGBA(1, 1, 1, .5),
                n.inp.listener = n,
                n.sprtou.ena = t.inpcou > 2,
                t.mov && n.sprtou.ena && (n.fra[0].applyToSprite(n.sprtou), n.inp.onPressedDelegate = function() {
                    n.fra[1].applyToSprite(n.sprtou)
                }, n.inp.onReleasedDelegate = function() {
                    n.fra[0].applyToSprite(n.sprtou)
                })
        }
        function r() {
            if (e.TOUCH_PREFERRED && t.mov) {
                if (2 == t.inpcou) {
                    n.inp.bounds.wid = .5 * Engine.Renderer.xSizeView,
                    n.inp.bounds.hei = Engine.Renderer.ySizeView,
                    n.inp.bounds.hor = -(.5 * Engine.Renderer.xSizeView),
                    n.inp.bounds.ver = -(.5 * Engine.Renderer.ySizeView);
                    return
                }
                n.sprtou.ena && (n.sprtou.hor = Math.floor(t.inpjum.inp.bounds.hor - n.sprtou.wid), n.sprtou.ver = Math.floor(.5 * Engine.Renderer.ySizeView - n.sprtou.hei) + 1, n.inp.bounds.wid = n.sprtou.wid, n.inp.bounds.hei = Engine.Renderer.ySizeView, n.inp.bounds.hor = n.sprtou.hor, n.inp.bounds.ver = -(.5 * Engine.Renderer.ySizeView) + 0 * e.SceneMap.instance.ySizeTile)
            }
        }
        function o() {
            n.sprtou.render()
        }
        function a() {
            !t.mov || !e.TOUCH_PREFERRED || e.SceneFreezer.paused || null == e.LastScene.instance && (null == e.tipbut.instance || e.tipbut.instance.advtri) || t.tas.act || e.Level.practice && e.Level.practiceFinished || n.dratou()
        }
        function s() {
            !t.mov || !e.TOUCH_PREFERRED || e.SceneFreezer.paused || null == e.LastScene.instance && (null == e.tipbut.instance || e.tipbut.instance.advtri) || t.tas.act || e.Level.practice && e.Level.practiceFinished || n.dratou()
        }
        n.texind = 0,
        n.frahor = 0,
        n.fraver = 0,
        e.addAction("configure", function() {
            n.fra = e.FrameSelector.complex("inpact", e.Resources.tex[n.texind], n.frahor, n.fraver)
        }),
        n.sprtou = new Engine.Sprite,
        n.sprtou.ena = !0,
        n.sprtou.pin = !0,
        n.maktou = i,
        n.onViewUpdate = r,
        n.dratou = o,
        n.onDrawControlsUnpaused = a,
        n.onDrawControlsPaused = s
    }(i = (t = n = e.pla || (e.pla = {})).inpact || (t.inpact = {}))
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i;
    !function(n) {
        function i() {
            n.inp = new e.Control,
            n.inp.enabled = !0,
            n.inp.freezeable = !0,
            n.inp.listener = n,
            n.inp.useKeyboard = !0,
            n.inp.newInteractionRequired = !0,
            n.inp.useMouse = !1,
            n.inp.mouseButtons = [0],
            n.inp.keys = [Engine.Keyboard.W, Engine.Keyboard.I, Engine.Keyboard.L, Engine.Keyboard.X, Engine.Keyboard.UP],
            Engine.System.addListenersFrom(n)
        }
        function r() {
            n.cou = 0
        }
        function o() {
            e.SceneFreezer.stoped || (n.cou--, n.cou = (t.tas.act ? n.run.pre : n.inp.pressed) ? n.ste : n.cou, t.inpdet = t.inpdet || n.cou > 0)
        }
        function a() {
            return t.tas.act ? n.run.dow : (t.inpdet = t.inpdet || n.inp.down, n.inp.down)
        }
        n.preserved = !1,
        n.ste = 5,
        n.makdes = i,
        n.onReset = r,
        n.onStepUpdate = o,
        n.dow = a
    }(i = (t = n = e.pla || (e.pla = {})).inpjum || (t.inpjum = {}))
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i,
        r,
        o,
        a;
    (a = o = (r = i = (t = n = e.pla || (e.pla = {})).inpjum || (t.inpjum = {})).dat || (r.dat = {})).beg = [],
    a.end = [],
    e.addAction("preinit", function() {
        for (var n = 1; n <= e.maxlev; n++)
            a.beg[n] = [],
            a.end[n] = []
    }),
    e.addAction("postinit", function() {
        for (var n = 1; n <= e.maxlev; n++)
            a.beg[n].push(t.tas.max),
            a.beg[n].push(t.tas.max),
            a.end[n].push(t.tas.max),
            a.end[n].push(t.tas.max)
    })
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i,
        r,
        o;
    !function(n) {
        var i,
            o,
            a,
            s;
        function l() {
            Engine.System.addListenersFrom(n)
        }
        function c() {
            i = 0,
            o = !1,
            a = [],
            s = []
        }
        function u() {
            !e.SceneFreezer.stoped && t.tas.rec && (d(r.inp.down), i++)
        }
        function d(e) {
            !o && e ? (o = e, a.push(i)) : o && !e && (o = e, s.push(i))
        }
        function p() {
            for (var n = "inpjum.dat.beg[" + e.Level.index + "]=[", i = 0; i < a.length - 1; i++)
                n += (isNaN(a[i]) ? t.tas.max : a[i]) + ",";
            for (n += (isNaN(a[i]) ? t.tas.max : a[i]) + "];\n", n += "inpjum.dat.end[" + e.Level.index + "]=[", i = 0; i < s.length - 1; i++)
                n += (isNaN(s[i]) ? t.tas.max : s[i]) + ",";
            return n + ((isNaN(s[i]) ? t.tas.max : s[i]) + "];")
        }
        n.owner = null,
        n.preserved = !1,
        n.mak = l,
        n.onReset = c,
        n.onStepUpdate = u,
        n.str = p
    }(o = (r = i = (t = n = e.pla || (e.pla = {})).inpjum || (t.inpjum = {})).rec || (r.rec = {}))
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i,
        r,
        o;
    !function(n) {
        var i,
            o,
            a,
            s;
        function l() {
            o = r.dat.beg[e.Level.index],
            a = r.dat.end[e.Level.index],
            Engine.System.addListenersFrom(n)
        }
        function c() {
            n.dow = !1,
            n.pre = !1,
            i = 0,
            s = 0
        }
        function u() {
            if (!e.SceneFreezer.stoped && t.tas.act) {
                s = i < a[s] ? s : s + 1;
                var r = n.dow;
                n.dow = i >= o[s] && i < a[s],
                n.pre = !r && n.dow,
                i++
            }
        }
        n.owner = null,
        n.preserved = !1,
        n.mak = l,
        n.onReset = c,
        n.onStepUpdate = u
    }(o = (r = i = (t = n = e.pla || (e.pla = {})).inpjum || (t.inpjum = {})).run || (r.run = {}))
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i;
    !function(n) {
        function i() {
            if (n.inp.bounds = new Engine.Sprite, e.TOUCH_PREFERRED)
                n.inp.useTouch = !0,
                n.inp.bounds.ena = !0,
                n.inp.bounds.pin = !0,
                n.inp.bounds.setRGBA(1, 1, 1, .5),
                n.inp.listener = n,
                n.sprtou.ena = t.inpcou > 2,
                t.mov && n.sprtou.ena && (n.fra[0].applyToSprite(n.sprtou), n.inp.onPressedDelegate = function() {
                    n.fra[1].applyToSprite(n.sprtou)
                }, n.inp.onReleasedDelegate = function() {
                    n.fra[0].applyToSprite(n.sprtou)
                })
        }
        function r() {
            if (e.TOUCH_PREFERRED && t.mov) {
                switch (t.inpcou) {
                case 1:
                    n.inp.bounds.wid = Engine.Renderer.xSizeView,
                    n.inp.bounds.hei = Engine.Renderer.ySizeView,
                    n.inp.bounds.hor = -(.5 * Engine.Renderer.xSizeView),
                    n.inp.bounds.ver = -(.5 * Engine.Renderer.ySizeView);
                    return;
                case 2:
                    n.inp.bounds.wid = .5 * Engine.Renderer.xSizeView,
                    n.inp.bounds.hei = Engine.Renderer.ySizeView,
                    n.inp.bounds.hor = 0,
                    n.inp.bounds.ver = -(.5 * Engine.Renderer.ySizeView);
                    return
                }
                n.sprtou.ena && (n.inp.down ? n.fra[1].applyToSprite(n.sprtou) : n.fra[0].applyToSprite(n.sprtou), n.sprtou.hor = .5 * Engine.Renderer.xSizeView - n.sprtou.wid, n.sprtou.ver = Math.floor(.5 * Engine.Renderer.ySizeView - n.sprtou.hei) + 1, n.inp.bounds.wid = n.sprtou.wid, n.inp.bounds.hei = Engine.Renderer.ySizeView, n.inp.bounds.hor = n.sprtou.hor, n.inp.bounds.ver = -(.5 * Engine.Renderer.ySizeView) + 0 * e.SceneMap.instance.ySizeTile)
            }
        }
        function o() {
            !t.mov || !e.TOUCH_PREFERRED || e.SceneFreezer.paused || null == e.LastScene.instance && (null == e.tipbut.instance || e.tipbut.instance.advtri) || t.tas.act || e.Level.practice && e.Level.practiceFinished || n.sprtou.render()
        }
        function a() {
            !t.mov || !e.TOUCH_PREFERRED || e.SceneFreezer.paused || null == e.LastScene.instance && (null == e.tipbut.instance || e.tipbut.instance.advtri) || t.tas.act || e.Level.practice && e.Level.practiceFinished || n.sprtou.render()
        }
        n.texind = 0,
        n.frahor = 0,
        n.fraver = 0,
        e.addAction("configure", function() {
            n.fra = e.FrameSelector.complex("inpjum", e.Resources.tex[n.texind], n.frahor, n.fraver)
        }),
        n.sprtou = new Engine.Sprite,
        n.sprtou.ena = !0,
        n.sprtou.pin = !0,
        n.maktou = i,
        n.onViewUpdate = r,
        n.onDrawControlsUnpaused = o,
        n.onDrawControlsPaused = a
    }(i = (t = n = e.pla || (e.pla = {})).inpjum || (t.inpjum = {}))
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i;
    !function(n) {
        function i() {
            n.inp = new e.Control,
            n.inp.enabled = t.inpcou > 2,
            n.inp.freezeable = !0,
            n.inp.listener = n,
            n.inp.useKeyboard = n.inp.enabled,
            n.inp.newInteractionRequired = !1,
            n.inp.useMouse = !1,
            n.inp.mouseButtons = [0],
            n.inp.keys = [Engine.Keyboard.A, Engine.Keyboard.LEFT],
            Engine.System.addListenersFrom(n)
        }
        function r() {
            return t.tas.act ? n.run.dow : (t.inpdet = t.inpdet || n.inp.down, n.inp.down)
        }
        n.preserved = !1,
        n.makdes = i,
        n.dow = r
    }(i = (t = n = e.pla || (e.pla = {})).inplef || (t.inplef = {}))
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i,
        r,
        o,
        a;
    (a = o = (r = i = (t = n = e.pla || (e.pla = {})).inplef || (t.inplef = {})).dat || (r.dat = {})).beg = [],
    a.end = [],
    e.addAction("preinit", function() {
        for (var n = 1; n <= e.maxlev; n++)
            a.beg[n] = [],
            a.end[n] = []
    }),
    e.addAction("postinit", function() {
        for (var n = 1; n <= e.maxlev; n++)
            a.beg[n].push(t.tas.max),
            a.beg[n].push(t.tas.max),
            a.end[n].push(t.tas.max),
            a.end[n].push(t.tas.max)
    })
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i,
        r,
        o;
    !function(n) {
        var i,
            o,
            a,
            s;
        function l() {
            Engine.System.addListenersFrom(n)
        }
        function c() {
            i = 0,
            o = !1,
            a = [],
            s = []
        }
        function u() {
            !e.SceneFreezer.stoped && t.tas.rec && (d(r.inp.down), i++)
        }
        function d(e) {
            !o && e ? (o = e, a.push(i)) : o && !e && (o = e, s.push(i))
        }
        function p() {
            for (var n = "inplef.dat.beg[" + e.Level.index + "]=[", i = 0; i < a.length - 1; i++)
                n += (isNaN(a[i]) ? t.tas.max : a[i]) + ",";
            for (n += (isNaN(a[i]) ? t.tas.max : a[i]) + "];\n", n += "inplef.dat.end[" + e.Level.index + "]=[", i = 0; i < s.length - 1; i++)
                n += (isNaN(s[i]) ? t.tas.max : s[i]) + ",";
            return n + ((isNaN(s[i]) ? t.tas.max : s[i]) + "];")
        }
        n.owner = null,
        n.preserved = !1,
        n.mak = l,
        n.onReset = c,
        n.onStepUpdate = u,
        n.str = p
    }(o = (r = i = (t = n = e.pla || (e.pla = {})).inplef || (t.inplef = {})).rec || (r.rec = {}))
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i,
        r,
        o;
    !function(n) {
        var i,
            o,
            a,
            s;
        function l() {
            o = r.dat.beg[e.Level.index],
            a = r.dat.end[e.Level.index],
            Engine.System.addListenersFrom(n)
        }
        function c() {
            n.dow = !1,
            i = 0,
            s = 0
        }
        function u() {
            !e.SceneFreezer.stoped && t.tas.act && (s = i < a[s] ? s : s + 1, n.dow = i >= o[s] && i < a[s], i++)
        }
        n.owner = null,
        n.preserved = !1,
        n.mak = l,
        n.onReset = c,
        n.onStepUpdate = u
    }(o = (r = i = (t = n = e.pla || (e.pla = {})).inplef || (t.inplef = {})).run || (r.run = {}))
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i;
    !function(n) {
        function i() {
            if (n.inp.bounds = new Engine.Sprite, e.TOUCH_PREFERRED)
                n.inp.useTouch = n.inp.enabled,
                n.inp.bounds.ena = n.inp.enabled,
                n.inp.bounds.pin = !0,
                n.inp.bounds.setRGBA(1, 1, 1, .5),
                n.inp.listener = n,
                n.sprtou.ena = n.inp.enabled,
                t.mov && n.sprtou.ena && (n.fra[0].applyToSprite(n.sprtou), n.inp.onPressedDelegate = function() {
                    n.fra[1].applyToSprite(n.sprtou)
                }, n.inp.onReleasedDelegate = function() {
                    n.fra[0].applyToSprite(n.sprtou)
                })
        }
        function r() {
            e.TOUCH_PREFERRED && t.mov && n.sprtou.ena && (n.inp.down ? n.fra[1].applyToSprite(n.sprtou) : n.fra[0].applyToSprite(n.sprtou), n.sprtou.hor = -(.5 * Engine.Renderer.xSizeView), n.sprtou.ver = Math.floor(.5 * Engine.Renderer.ySizeView - n.sprtou.hei) + 1, n.inp.bounds.wid = n.sprtou.wid, n.inp.bounds.hei = Engine.Renderer.ySizeView, n.inp.bounds.hor = n.sprtou.hor, n.inp.bounds.ver = -(.5 * Engine.Renderer.ySizeView) + 0 * e.SceneMap.instance.ySizeTile)
        }
        function o() {
            !t.mov || !e.TOUCH_PREFERRED || e.SceneFreezer.paused || null == e.LastScene.instance && (null == e.tipbut.instance || e.tipbut.instance.advtri) || t.tas.act || e.Level.practice && e.Level.practiceFinished || n.sprtou.render()
        }
        function a() {
            !t.mov || !e.TOUCH_PREFERRED || e.SceneFreezer.paused || null == e.LastScene.instance && (null == e.tipbut.instance || e.tipbut.instance.advtri) || t.tas.act || e.Level.practice && e.Level.practiceFinished || n.sprtou.render()
        }
        n.texind = 0,
        n.frahor = 0,
        n.fraver = 0,
        e.addAction("configure", function() {
            n.fra = e.FrameSelector.complex("inplef", e.Resources.tex[n.texind], n.frahor, n.fraver)
        }),
        n.sprtou = new Engine.Sprite,
        n.sprtou.ena = !0,
        n.sprtou.pin = !0,
        n.maktou = i,
        n.onViewUpdate = r,
        n.onDrawControlsUnpaused = o,
        n.onDrawControlsPaused = a
    }(i = (t = n = e.pla || (e.pla = {})).inplef || (t.inplef = {}))
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i;
    !function(n) {
        function i() {
            n.inp = new e.Control,
            n.inp.enabled = t.inpcou > 2,
            n.inp.freezeable = !0,
            n.inp.listener = n,
            n.inp.useKeyboard = n.inp.enabled,
            n.inp.newInteractionRequired = !1,
            n.inp.useMouse = !1,
            n.inp.mouseButtons = [0],
            n.inp.keys = [Engine.Keyboard.D, Engine.Keyboard.RIGHT],
            Engine.System.addListenersFrom(n)
        }
        function r() {
            return t.tas.act ? n.run.dow : (t.inpdet = t.inpdet || n.inp.down, n.inp.down)
        }
        n.preserved = !1,
        n.makdes = i,
        n.dow = r
    }(i = (t = n = e.pla || (e.pla = {})).inprig || (t.inprig = {}))
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i,
        r,
        o,
        a;
    (a = o = (r = i = (t = n = e.pla || (e.pla = {})).inprig || (t.inprig = {})).dat || (r.dat = {})).beg = [],
    a.end = [],
    e.addAction("preinit", function() {
        for (var n = 1; n <= e.maxlev; n++)
            a.beg[n] = [],
            a.end[n] = []
    }),
    e.addAction("postinit", function() {
        for (var n = 1; n <= e.maxlev; n++)
            a.beg[n].push(t.tas.max),
            a.beg[n].push(t.tas.max),
            a.end[n].push(t.tas.max),
            a.end[n].push(t.tas.max)
    })
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i,
        r,
        o;
    !function(n) {
        var i,
            o,
            a,
            s;
        function l() {
            Engine.System.addListenersFrom(n)
        }
        function c() {
            i = 0,
            o = !1,
            a = [],
            s = []
        }
        function u() {
            !e.SceneFreezer.stoped && t.tas.rec && (d(r.inp.down), i++)
        }
        function d(e) {
            !o && e ? (o = e, a.push(i)) : o && !e && (o = e, s.push(i))
        }
        function p() {
            for (var n = "inprig.dat.beg[" + e.Level.index + "]=[", i = 0; i < a.length - 1; i++)
                n += (isNaN(a[i]) ? t.tas.max : a[i]) + ",";
            for (n += (isNaN(a[i]) ? t.tas.max : a[i]) + "];\n", n += "inprig.dat.end[" + e.Level.index + "]=[", i = 0; i < s.length - 1; i++)
                n += (isNaN(s[i]) ? t.tas.max : s[i]) + ",";
            return n + ((isNaN(s[i]) ? t.tas.max : s[i]) + "];")
        }
        n.owner = null,
        n.preserved = !1,
        n.mak = l,
        n.onReset = c,
        n.onStepUpdate = u,
        n.str = p
    }(o = (r = i = (t = n = e.pla || (e.pla = {})).inprig || (t.inprig = {})).rec || (r.rec = {}))
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i,
        r,
        o;
    !function(n) {
        var i,
            o,
            a,
            s;
        function l() {
            o = r.dat.beg[e.Level.index],
            a = r.dat.end[e.Level.index],
            Engine.System.addListenersFrom(n)
        }
        function c() {
            n.dow = !1,
            i = 0,
            s = 0
        }
        function u() {
            !e.SceneFreezer.stoped && t.tas.act && (s = i < a[s] ? s : s + 1, n.dow = i >= o[s] && i < a[s], i++)
        }
        n.owner = null,
        n.preserved = !1,
        n.mak = l,
        n.onReset = c,
        n.onStepUpdate = u
    }(o = (r = i = (t = n = e.pla || (e.pla = {})).inprig || (t.inprig = {})).run || (r.run = {}))
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i;
    !function(n) {
        function i() {
            if (n.inp.bounds = new Engine.Sprite, e.TOUCH_PREFERRED)
                n.inp.useTouch = n.inp.enabled,
                n.inp.bounds.ena = n.inp.enabled,
                n.inp.bounds.pin = !0,
                n.inp.bounds.setRGBA(1, 1, 1, .5),
                n.inp.listener = n,
                n.sprtou.ena = n.inp.enabled,
                t.mov && n.sprtou.ena && (n.fra[0].applyToSprite(n.sprtou), n.inp.onPressedDelegate = function() {
                    n.fra[1].applyToSprite(n.sprtou)
                }, n.inp.onReleasedDelegate = function() {
                    n.fra[0].applyToSprite(n.sprtou)
                })
        }
        function r() {
            e.TOUCH_PREFERRED && t.mov && n.sprtou.ena && (n.inp.down ? n.fra[1].applyToSprite(n.sprtou) : n.fra[0].applyToSprite(n.sprtou), n.sprtou.hor = Math.floor(t.inplef.inp.bounds.hor + t.inplef.inp.bounds.wid), n.sprtou.ver = Math.floor(.5 * Engine.Renderer.ySizeView - n.sprtou.hei) + 1, n.inp.bounds.wid = n.sprtou.wid, n.inp.bounds.hei = Engine.Renderer.ySizeView, n.inp.bounds.hor = n.sprtou.hor, n.inp.bounds.ver = -(.5 * Engine.Renderer.ySizeView) + 0 * e.SceneMap.instance.ySizeTile)
        }
        function o() {
            !t.mov || !e.TOUCH_PREFERRED || e.SceneFreezer.paused || null == e.LastScene.instance && (null == e.tipbut.instance || e.tipbut.instance.advtri) || t.tas.act || e.Level.practice && e.Level.practiceFinished || n.sprtou.render()
        }
        function a() {
            !t.mov || !e.TOUCH_PREFERRED || e.SceneFreezer.paused || null == e.LastScene.instance && (null == e.tipbut.instance || e.tipbut.instance.advtri) || t.tas.act || e.Level.practice && e.Level.practiceFinished || n.sprtou.render()
        }
        n.texind = 0,
        n.frahor = 0,
        n.fraver = 0,
        e.addAction("configure", function() {
            n.fra = e.FrameSelector.complex("inprig", e.Resources.tex[n.texind], n.frahor, n.fraver)
        }),
        n.sprtou = new Engine.Sprite,
        n.sprtou.ena = !0,
        n.sprtou.pin = !0,
        n.maktou = i,
        n.onViewUpdate = r,
        n.onDrawControlsUnpaused = o,
        n.onDrawControlsPaused = a
    }(i = (t = n = e.pla || (e.pla = {})).inprig || (t.inprig = {}))
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i;
    !function(n) {
        if (n.owner = null, n.preserved = !1, n.max = 648e3, n.rec = !1, n.req = !1, n.ski = !0, n.non = !0, n.non = n.non && n.ski, n.rec)
            for (var i = 0; i < 30; i++)
                console.error("TAS RECORDING ACTIVATED " + i);
        function r() {
            t.inplef.rec.mak(),
            t.inplef.run.mak(),
            t.inprig.rec.mak(),
            t.inprig.run.mak(),
            t.inpjum.rec.mak(),
            t.inpjum.run.mak(),
            t.inpact.rec.mak(),
            t.inpact.run.mak(),
            Engine.System.addListenersFrom(n)
        }
        function o() {
            n.act = n.req && !n.non,
            n.req = !1
        }
        function a() {
            if (n.rec) {
                var e = t.inplef.rec.str() + "\n";
                e += t.inprig.rec.str() + "\n",
                e += t.inpjum.rec.str() + "\n",
                e += t.inpact.rec.str(),
                console.log(e),
                n.act = !1,
                n.req = !1
            }
        }
        n.ini = function() {},
        n.mak = r,
        n.onReset = o,
        n.onClearScene = a,
        e.addAction("init", function() {
            t.inplef.dat.beg[1] = [65],
            t.inplef.dat.end[1] = [103],
            t.inprig.dat.beg[1] = [16],
            t.inprig.dat.end[1] = [53],
            t.inpjum.dat.beg[1] = [648e3],
            t.inpjum.dat.end[1] = [648e3],
            t.inpact.dat.beg[1] = [648e3],
            t.inpact.dat.end[1] = [648e3],
            t.inplef.dat.beg[2] = [21],
            t.inplef.dat.end[2] = [137],
            t.inprig.dat.beg[2] = [149],
            t.inprig.dat.end[2] = [180],
            t.inpjum.dat.beg[2] = [26, 114, 149],
            t.inpjum.dat.end[2] = [40, 133, 164],
            t.inpact.dat.beg[2] = [648e3],
            t.inpact.dat.end[2] = [648e3],
            t.inplef.dat.beg[3] = [101],
            t.inplef.dat.end[3] = [152],
            t.inprig.dat.beg[3] = [15],
            t.inprig.dat.end[3] = [66],
            t.inpjum.dat.beg[3] = [59, 91],
            t.inpjum.dat.end[3] = [72, 105],
            t.inpact.dat.beg[3] = [648e3],
            t.inpact.dat.end[3] = [648e3],
            t.inplef.dat.beg[4] = [22],
            t.inplef.dat.end[4] = [145],
            t.inprig.dat.beg[4] = [187],
            t.inprig.dat.end[4] = [197],
            t.inpjum.dat.beg[4] = [99, 151],
            t.inpjum.dat.end[4] = [113, 170],
            t.inpact.dat.beg[4] = [209],
            t.inpact.dat.end[4] = [215],
            t.inplef.dat.beg[5] = [114],
            t.inplef.dat.end[5] = [164],
            t.inprig.dat.beg[5] = [26, 232, 275],
            t.inprig.dat.end[5] = [113, 250, 279],
            t.inpjum.dat.beg[5] = [41, 134, 170, 246],
            t.inpjum.dat.end[5] = [54, 163, 193, 268],
            t.inpact.dat.beg[5] = [192, 298],
            t.inpact.dat.end[5] = [199, 304],
            t.inplef.dat.beg[6] = [19, 164],
            t.inplef.dat.end[6] = [102, 169],
            t.inprig.dat.beg[6] = [103],
            t.inprig.dat.end[6] = [109],
            t.inpjum.dat.beg[6] = [34, 74, 112, 179],
            t.inpjum.dat.end[6] = [46, 97, 121, 200],
            t.inpact.dat.beg[6] = [128, 196],
            t.inpact.dat.end[6] = [133, 201],
            t.inplef.dat.beg[7] = [97, 172, 206],
            t.inplef.dat.end[7] = [117, 191, 215],
            t.inprig.dat.beg[7] = [14, 119, 134, 144],
            t.inprig.dat.end[7] = [57, 131, 139, 170],
            t.inpjum.dat.beg[7] = [27, 192],
            t.inpjum.dat.end[7] = [39, 214],
            t.inpact.dat.beg[7] = [69, 234],
            t.inpact.dat.end[7] = [76, 238],
            t.inplef.dat.beg[8] = [68],
            t.inplef.dat.end[8] = [90],
            t.inprig.dat.beg[8] = [20, 131],
            t.inprig.dat.end[8] = [44, 155],
            t.inpjum.dat.beg[8] = [37, 69, 164],
            t.inpjum.dat.end[8] = [51, 89, 179],
            t.inpact.dat.beg[8] = [103, 185],
            t.inpact.dat.end[8] = [108, 192],
            t.inplef.dat.beg[9] = [27, 248, 324, 422],
            t.inplef.dat.end[9] = [50, 270, 337, 436],
            t.inprig.dat.beg[9] = [57, 117, 178, 281, 391],
            t.inprig.dat.end[9] = [85, 140, 217, 296, 416],
            t.inpjum.dat.beg[9] = [60, 95, 211, 245, 278, 314],
            t.inpjum.dat.end[9] = [79, 112, 224, 258, 291, 332],
            t.inpact.dat.beg[9] = [150, 349],
            t.inpact.dat.end[9] = [157, 357],
            t.inplef.dat.beg[10] = [103, 219, 385],
            t.inplef.dat.end[10] = [110, 283, 416],
            t.inprig.dat.beg[10] = [25, 164, 290, 471],
            t.inprig.dat.end[10] = [67, 214, 297, 478],
            t.inpjum.dat.beg[10] = [44, 85, 234, 268, 349, 381, 423, 484],
            t.inpjum.dat.end[10] = [63, 98, 256, 284, 369, 407, 451, 519],
            t.inpact.dat.beg[10] = [126, 308, 441, 505],
            t.inpact.dat.end[10] = [133, 314, 449, 516],
            t.inplef.dat.beg[11] = [146],
            t.inplef.dat.end[11] = [156],
            t.inprig.dat.beg[11] = [24, 69, 113],
            t.inprig.dat.end[11] = [59, 106, 143],
            t.inpjum.dat.beg[11] = [31, 71, 117, 163],
            t.inpjum.dat.end[11] = [47, 101, 138, 179],
            t.inpact.dat.beg[11] = [182],
            t.inpact.dat.end[11] = [191],
            t.inplef.dat.beg[12] = [24, 200],
            t.inplef.dat.end[12] = [57, 222],
            t.inprig.dat.beg[12] = [62, 105, 137, 164],
            t.inprig.dat.end[12] = [98, 128, 157, 191],
            t.inpjum.dat.beg[12] = [128, 164, 205, 238],
            t.inpjum.dat.end[12] = [142, 179, 220, 253],
            t.inpact.dat.beg[12] = [77, 259],
            t.inpact.dat.end[12] = [82, 267],
            t.inplef.dat.beg[13] = [97, 132, 162, 220],
            t.inplef.dat.end[13] = [116, 154, 212, 251],
            t.inprig.dat.beg[13] = [27, 61, 281],
            t.inprig.dat.end[13] = [42, 90, 287],
            t.inpjum.dat.beg[13] = [21, 64, 95, 129, 166, 222, 257, 291],
            t.inpjum.dat.end[13] = [44, 80, 115, 148, 184, 234, 278, 315],
            t.inpact.dat.beg[13] = [314],
            t.inpact.dat.end[13] = [322],
            t.inplef.dat.beg[14] = [21, 93, 148],
            t.inplef.dat.end[14] = [45, 102, 189],
            t.inprig.dat.beg[14] = [60, 194],
            t.inprig.dat.end[14] = [89, 200],
            t.inpjum.dat.beg[14] = [58, 107, 209],
            t.inpjum.dat.end[14] = [84, 125, 238],
            t.inpact.dat.beg[14] = [124, 233],
            t.inpact.dat.end[14] = [132, 258],
            t.inplef.dat.beg[15] = [70, 241, 312, 336, 364],
            t.inplef.dat.end[15] = [82, 266, 327, 354, 393],
            t.inprig.dat.beg[15] = [25, 98, 119, 199, 270],
            t.inprig.dat.end[15] = [52, 112, 189, 236, 308],
            t.inpjum.dat.beg[15] = [28, 61, 96, 232, 269, 300, 334],
            t.inpjum.dat.end[15] = [51, 81, 111, 242, 279, 311, 352],
            t.inpact.dat.beg[15] = [172, 402],
            t.inpact.dat.end[15] = [179, 409],
            t.inplef.dat.beg[16] = [28, 48],
            t.inplef.dat.end[16] = [40, 100],
            t.inprig.dat.beg[16] = [125],
            t.inprig.dat.end[16] = [144],
            t.inpjum.dat.beg[16] = [20, 151],
            t.inpjum.dat.end[16] = [32, 171],
            t.inpact.dat.beg[16] = [84, 176],
            t.inpact.dat.end[16] = [90, 182],
            t.inplef.dat.beg[17] = [60],
            t.inplef.dat.end[17] = [89],
            t.inprig.dat.beg[17] = [26, 123, 209],
            t.inprig.dat.end[17] = [51, 130, 222],
            t.inpjum.dat.beg[17] = [27, 64, 99, 137],
            t.inpjum.dat.end[17] = [51, 84, 110, 155],
            t.inpact.dat.beg[17] = [156, 239],
            t.inpact.dat.end[17] = [164, 246],
            t.inplef.dat.beg[18] = [225],
            t.inplef.dat.end[18] = [231],
            t.inprig.dat.beg[18] = [21, 71, 177],
            t.inprig.dat.end[18] = [29, 95, 221],
            t.inpjum.dat.beg[18] = [69, 180, 237],
            t.inpjum.dat.end[18] = [94, 216, 264],
            t.inpact.dat.beg[18] = [256],
            t.inpact.dat.end[18] = [267],
            t.inplef.dat.beg[19] = [204, 262],
            t.inplef.dat.end[19] = [236, 294],
            t.inprig.dat.beg[19] = [22, 112],
            t.inprig.dat.end[19] = [83, 203],
            t.inpjum.dat.beg[19] = [113, 237],
            t.inpjum.dat.end[19] = [146, 255],
            t.inpact.dat.beg[19] = [300],
            t.inpact.dat.end[19] = [306],
            t.inplef.dat.beg[20] = [21, 246],
            t.inplef.dat.end[20] = [45, 264],
            t.inprig.dat.beg[20] = [163],
            t.inprig.dat.end[20] = [172],
            t.inpjum.dat.beg[20] = [20, 103, 175, 206, 304],
            t.inpjum.dat.end[20] = [39, 142, 188, 232, 327],
            t.inpact.dat.beg[20] = [124, 229, 324],
            t.inpact.dat.end[20] = [133, 243, 331],
            t.inplef.dat.beg[21] = [208],
            t.inplef.dat.end[21] = [214],
            t.inprig.dat.beg[21] = [19, 73],
            t.inprig.dat.end[21] = [36, 134],
            t.inpjum.dat.beg[21] = [72, 209],
            t.inpjum.dat.end[21] = [80, 224],
            t.inpact.dat.beg[21] = [118, 224],
            t.inpact.dat.end[21] = [123, 225],
            t.inplef.dat.beg[22] = [12, 78, 112, 171, 341],
            t.inplef.dat.end[22] = [19, 106, 149, 206, 365],
            t.inprig.dat.beg[22] = [218, 314],
            t.inprig.dat.end[22] = [303, 339],
            t.inpjum.dat.beg[22] = [75, 116, 172, 220, 260],
            t.inpjum.dat.end[22] = [103, 145, 190, 234, 269],
            t.inpact.dat.beg[22] = [349],
            t.inpact.dat.end[22] = [358],
            t.inplef.dat.beg[23] = [54, 380, 430],
            t.inplef.dat.end[23] = [57, 398, 435],
            t.inprig.dat.beg[23] = [24, 222, 402, 640, 745],
            t.inprig.dat.end[23] = [38, 226, 421, 647, 762],
            t.inpjum.dat.beg[23] = [169, 325, 575, 671],
            t.inpjum.dat.end[23] = [204, 334, 610, 702],
            t.inpact.dat.beg[23] = [191, 337, 597, 694],
            t.inpact.dat.end[23] = [198, 345, 605, 699],
            t.inplef.dat.beg[24] = [13, 92, 341, 415],
            t.inplef.dat.end[24] = [26, 115, 362, 427],
            t.inprig.dat.beg[24] = [370],
            t.inprig.dat.end[24] = [396],
            t.inpjum.dat.beg[24] = [39],
            t.inpjum.dat.end[24] = [51],
            t.inpact.dat.beg[24] = [60, 381],
            t.inpact.dat.end[24] = [66, 388],
            t.inplef.dat.beg[25] = [23, 87, 278],
            t.inplef.dat.end[25] = [27, 115, 359],
            t.inprig.dat.beg[25] = [122],
            t.inprig.dat.end[25] = [130],
            t.inpjum.dat.beg[25] = [79, 187, 290],
            t.inpjum.dat.end[25] = [109, 201, 317],
            t.inpact.dat.beg[25] = [205],
            t.inpact.dat.end[25] = [211],
            t.inplef.dat.beg[26] = [66, 119, 166, 218, 316],
            t.inplef.dat.end[26] = [78, 153, 194, 261, 341],
            t.inprig.dat.beg[26] = [15, 347, 432],
            t.inprig.dat.end[26] = [33, 353, 451],
            t.inpjum.dat.beg[26] = [48, 120, 168, 220, 420, 459],
            t.inpjum.dat.end[26] = [57, 146, 192, 259, 450, 480],
            t.inpact.dat.beg[26] = [481],
            t.inpact.dat.end[26] = [489],
            t.inplef.dat.beg[27] = [58, 271, 333],
            t.inplef.dat.end[27] = [84, 293, 353],
            t.inprig.dat.beg[27] = [33, 130, 205, 303],
            t.inprig.dat.end[27] = [47, 184, 222, 327],
            t.inpjum.dat.beg[27] = [20, 59, 129, 187, 229, 358],
            t.inpjum.dat.end[27] = [41, 82, 152, 202, 247, 381],
            t.inpact.dat.beg[27] = [249, 381],
            t.inpact.dat.end[27] = [259, 389],
            t.inplef.dat.beg[28] = [18, 304, 386],
            t.inplef.dat.end[28] = [41, 328, 393],
            t.inprig.dat.beg[28] = [202, 345, 476],
            t.inprig.dat.end[28] = [210, 369, 514],
            t.inpjum.dat.beg[28] = [144, 224, 407, 484],
            t.inpjum.dat.end[28] = [182, 261, 441, 511],
            t.inpact.dat.beg[28] = [169, 247, 430],
            t.inpact.dat.end[28] = [176, 256, 439],
            t.inplef.dat.beg[29] = [130, 182],
            t.inplef.dat.end[29] = [151, 212],
            t.inprig.dat.beg[29] = [23, 112, 255],
            t.inprig.dat.end[29] = [50, 129, 277],
            t.inpjum.dat.beg[29] = [39, 170],
            t.inpjum.dat.end[29] = [57, 193],
            t.inpact.dat.beg[29] = [60, 225, 263],
            t.inpact.dat.end[29] = [65, 232, 270],
            t.inplef.dat.beg[30] = [20, 88, 167, 211, 480],
            t.inplef.dat.end[30] = [68, 126, 203, 224, 557],
            t.inprig.dat.beg[30] = [250, 320, 423, 451],
            t.inprig.dat.end[30] = [294, 378, 441, 478],
            t.inpjum.dat.beg[30] = [124, 169, 255, 411, 562],
            t.inpjum.dat.end[30] = [140, 198, 280, 435, 572],
            t.inpact.dat.beg[30] = [491],
            t.inpact.dat.end[30] = [499],
            t.inplef.dat.beg[31] = [494],
            t.inplef.dat.end[31] = [502],
            t.inprig.dat.beg[31] = [16, 94, 139, 432],
            t.inprig.dat.end[31] = [39, 126, 171, 485],
            t.inpjum.dat.beg[31] = [95, 138, 524],
            t.inpjum.dat.end[31] = [127, 165, 554],
            t.inpact.dat.beg[31] = [544],
            t.inpact.dat.end[31] = [552],
            t.inplef.dat.beg[32] = [79],
            t.inplef.dat.end[32] = [98],
            t.inprig.dat.beg[32] = [12, 58, 121, 163],
            t.inprig.dat.end[32] = [39, 69, 141, 220],
            t.inpjum.dat.beg[32] = [166],
            t.inpjum.dat.end[32] = [191],
            t.inpact.dat.beg[32] = [86],
            t.inpact.dat.end[32] = [92],
            t.inplef.dat.beg[33] = [18, 150, 170, 507],
            t.inplef.dat.end[33] = [73, 158, 231, 544],
            t.inprig.dat.beg[33] = [109, 249, 295, 401],
            t.inprig.dat.end[33] = [143, 284, 341, 455],
            t.inpjum.dat.beg[33] = [99, 171, 253, 297, 434, 473, 509],
            t.inpjum.dat.end[33] = [111, 189, 278, 333, 454, 485, 522],
            t.inpact.dat.beg[33] = [530],
            t.inpact.dat.end[33] = [539],
            t.inplef.dat.beg[34] = [37, 113, 152, 203, 286, 329, 601, 638],
            t.inplef.dat.end[34] = [54, 118, 163, 225, 307, 342, 634, 671],
            t.inprig.dat.beg[34] = [74, 170, 243, 462, 569, 675],
            t.inprig.dat.end[34] = [110, 199, 267, 505, 596, 679],
            t.inpjum.dat.beg[34] = [32, 75, 145, 282, 319, 569, 603, 638, 680],
            t.inpjum.dat.end[34] = [50, 103, 160, 299, 340, 594, 625, 668, 704],
            t.inpact.dat.beg[34] = [413, 699],
            t.inpact.dat.end[34] = [423, 706],
            t.inplef.dat.beg[35] = [9],
            t.inplef.dat.end[35] = [55],
            t.inprig.dat.beg[35] = [76, 224, 287, 350],
            t.inprig.dat.end[35] = [113, 253, 324, 385],
            t.inpjum.dat.beg[35] = [23, 66, 227, 355],
            t.inpjum.dat.end[35] = [34, 94, 252, 368],
            t.inpact.dat.beg[35] = [648e3],
            t.inpact.dat.end[35] = [648e3],
            t.inplef.dat.beg[36] = [70, 140, 275, 318],
            t.inplef.dat.end[36] = [76, 206, 307, 363],
            t.inprig.dat.beg[36] = [12, 228],
            t.inprig.dat.end[36] = [59, 234],
            t.inpjum.dat.beg[36] = [42, 145, 260, 326],
            t.inpjum.dat.end[36] = [60, 176, 285, 361],
            t.inpact.dat.beg[36] = [648e3],
            t.inpact.dat.end[36] = [648e3],
            t.inplef.dat.beg[37] = [281],
            t.inplef.dat.end[37] = [289],
            t.inprig.dat.beg[37] = [39, 81, 159, 246, 448, 503, 539],
            t.inprig.dat.end[37] = [63, 133, 164, 279, 468, 534, 565],
            t.inpjum.dat.beg[37] = [20, 108, 216, 251, 383, 496],
            t.inpjum.dat.end[37] = [42, 123, 231, 269, 418, 510],
            t.inpact.dat.beg[37] = [402],
            t.inpact.dat.end[37] = [411],
            t.inplef.dat.beg[38] = [85, 155, 216, 256],
            t.inplef.dat.end[38] = [138, 184, 250, 282],
            t.inprig.dat.beg[38] = [12],
            t.inprig.dat.end[38] = [55],
            t.inpjum.dat.beg[38] = [42, 73, 112, 211, 259, 293],
            t.inpjum.dat.end[38] = [54, 82, 126, 224, 268, 307],
            t.inpact.dat.beg[38] = [648e3],
            t.inpact.dat.end[38] = [648e3],
            t.inplef.dat.beg[39] = [515, 605, 670],
            t.inplef.dat.end[39] = [518, 617, 702],
            t.inprig.dat.beg[39] = [17, 72, 129, 228, 274, 433, 477],
            t.inprig.dat.end[39] = [29, 88, 143, 251, 298, 463, 508],
            t.inpjum.dat.beg[39] = [58, 225, 432, 477, 591, 669],
            t.inpjum.dat.end[39] = [74, 251, 463, 507, 614, 691],
            t.inpact.dat.beg[39] = [719],
            t.inpact.dat.end[39] = [730],
            t.inplef.dat.beg[40] = [63, 172, 254],
            t.inplef.dat.end[40] = [111, 223, 301],
            t.inprig.dat.beg[40] = [316],
            t.inprig.dat.end[40] = [338],
            t.inpjum.dat.beg[40] = [62, 173, 266],
            t.inpjum.dat.end[40] = [94, 202, 282],
            t.inpact.dat.beg[40] = [356],
            t.inpact.dat.end[40] = [365],
            t.inplef.dat.beg[41] = [90, 128, 255],
            t.inplef.dat.end[41] = [115, 203, 304],
            t.inprig.dat.beg[41] = [20, 316],
            t.inprig.dat.end[41] = [46, 322],
            t.inpjum.dat.beg[41] = [52, 85, 129, 219, 286, 346],
            t.inpjum.dat.end[41] = [67, 102, 142, 237, 294, 372],
            t.inpact.dat.beg[41] = [369],
            t.inpact.dat.end[41] = [377],
            t.inplef.dat.beg[42] = [91, 135, 205, 566, 635],
            t.inplef.dat.end[42] = [117, 170, 211, 604, 683],
            t.inprig.dat.beg[42] = [219, 325, 390, 518],
            t.inprig.dat.end[42] = [222, 364, 420, 545],
            t.inpjum.dat.beg[42] = [90, 138, 185, 270, 386, 568, 636],
            t.inpjum.dat.end[42] = [109, 161, 209, 289, 399, 602, 659],
            t.inpact.dat.beg[42] = [288],
            t.inpact.dat.end[42] = [297],
            t.inplef.dat.beg[43] = [149, 292, 431, 674],
            t.inplef.dat.end[43] = [170, 300, 493, 702],
            t.inprig.dat.beg[43] = [22, 175, 232, 497, 708],
            t.inprig.dat.end[43] = [68, 180, 249, 502, 718],
            t.inpjum.dat.beg[43] = [134, 231, 435, 673, 712],
            t.inpjum.dat.end[43] = [155, 245, 473, 699, 737],
            t.inpact.dat.beg[43] = [248, 734],
            t.inpact.dat.end[43] = [249, 744],
            t.inplef.dat.beg[44] = [17, 139, 447, 539, 589, 671, 766, 799, 915],
            t.inplef.dat.end[44] = [33, 161, 453, 549, 597, 706, 772, 808, 952],
            t.inprig.dat.beg[44] = [119, 166, 232, 334, 572, 830, 870],
            t.inprig.dat.end[44] = [126, 190, 274, 441, 579, 864, 912],
            t.inpjum.dat.beg[44] = [104, 141, 325, 528, 575, 751, 790, 831, 871, 1026],
            t.inpjum.dat.end[44] = [127, 153, 356, 549, 598, 775, 807, 850, 899, 1045],
            t.inpact.dat.beg[44] = [1048],
            t.inpact.dat.end[44] = [1056],
            t.inplef.dat.beg[45] = [254, 333],
            t.inplef.dat.end[45] = [321, 455],
            t.inprig.dat.beg[45] = [16, 69, 114, 131, 461, 588, 691, 751, 783],
            t.inprig.dat.end[45] = [36, 90, 118, 223, 466, 673, 728, 755, 811],
            t.inpjum.dat.beg[45] = [135, 690],
            t.inpjum.dat.end[45] = [151, 708],
            t.inpact.dat.beg[45] = [648e3],
            t.inpact.dat.end[45] = [648e3],
            t.inplef.dat.beg[46] = [21, 131, 394, 477],
            t.inplef.dat.end[46] = [32, 148, 415, 496],
            t.inprig.dat.beg[46] = [109, 370, 451, 515, 532],
            t.inprig.dat.end[46] = [124, 387, 464, 527, 566],
            t.inpjum.dat.beg[46] = [52, 156, 194, 310, 415, 446, 476, 506],
            t.inpjum.dat.end[46] = [66, 175, 209, 332, 426, 460, 491, 521],
            t.inpact.dat.beg[46] = [78, 329, 576],
            t.inpact.dat.end[46] = [83, 338, 583],
            t.inplef.dat.beg[47] = [218, 381, 462, 685, 712, 731],
            t.inplef.dat.end[47] = [225, 401, 466, 711, 722, 799],
            t.inprig.dat.beg[47] = [43, 68, 100, 189, 409, 661],
            t.inprig.dat.end[47] = [55, 79, 131, 209, 419, 679],
            t.inpjum.dat.beg[47] = [95, 188],
            t.inpjum.dat.end[47] = [127, 205],
            t.inpact.dat.beg[47] = [694],
            t.inpact.dat.end[47] = [702],
            t.inplef.dat.beg[48] = [86, 286, 513],
            t.inplef.dat.end[48] = [109, 314, 575],
            t.inprig.dat.beg[48] = [26, 260, 327, 440, 487, 581],
            t.inprig.dat.end[48] = [43, 280, 330, 476, 508, 590],
            t.inpjum.dat.beg[48] = [43, 79, 201, 548, 579, 612, 909],
            t.inpjum.dat.end[48] = [58, 102, 229, 568, 591, 626, 943],
            t.inpact.dat.beg[48] = [223, 934],
            t.inpact.dat.end[48] = [229, 943]
        })
    }(i = (t = n = e.pla || (e.pla = {})).tas || (t.tas = {}))
}(gam || (gam = {})),
function(e) {
    var n,
        t;
    (t = n = e.pla || (e.pla = {})).levstenor = [],
    t.levstehar = [],
    e.addAction("init", function() {
        for (var n = 0; n <= e.maxlev; n++)
            t.levstenor[n] = void 0 == t.levstenor[n] || null == t.levstenor[n] || 0 == t.levstenor[n] ? 5940 : t.levstenor[n],
            t.levstehar[n] = void 0 == t.levstehar[n] || null == t.levstehar[n] || 0 == t.levstehar[n] ? 5940 : t.levstehar[n]
    })
}(gam || (gam = {})),
function(e) {
    var n = !1,
        t = !1,
        i = !1;
    function r() {
        if (!(t = t || null != e.LevelAdLoader.instance && e.LevelAdLoader.blocked && null != e.tipbut.instance && e.tipbut.instance.advtri)) {
            if (n) {
                if (n && !e.pla.tas.req) {
                    if (e.goa.win || e.pla.los) {
                        n = !1,
                        e.triggerActions("gameplayStop");
                        return
                    }
                    e.SceneFreezer.stoped && (n = !1, e.triggerActions("gameplayStop"))
                }
            } else {
                if (i && e.pla.tas.act || e.goa.win || e.pla.los || e.SceneFreezer.stoped)
                    return;
                if (e.pla.tas.act) {
                    n = !0,
                    e.triggerActions("gameplayStart");
                    return
                }
                if (!e.pla.inpdet)
                    return;
                n = !0,
                e.triggerActions("gameplayStart")
            }
        }
    }
    function o() {
        i = t,
        t = !1
    }
    e.chestoeve = r,
    e.stagameve = o
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            e.Platform.sol.push(n.box)
        }
        function i() {
            n.box.ena = !0,
            n.box.hor = n.def.instance.x,
            n.box.ver = n.def.instance.y,
            n.hordra = n.box.hor,
            n.verdra = n.box.ver,
            n.horvel = 0,
            n.vervel = 0,
            n.movdir = n.def.flip.x ? -1 : 1,
            n.flosca = 0,
            n.grasca = 1,
            n.graact = 1,
            n.stoact = 1,
            n.gradir = n.getpro("fli") ? -1 : 1,
            n.maxvervel = 3,
            n.horhit = null,
            n.verhit = null,
            n.horhitdir = 0,
            n.verhitdir = 0,
            n.horextvel = 0,
            n.verextvel = 0
        }
        function r() {
            if (n.horhit = n.box.cast(e.SceneMap.instance.boxesSolids, null, !0, n.horvel, 0 != n.horvel, Engine.Box.LAYER_ALL), n.box.translate(n.horhit, !0, n.horvel, !0), n.horhitdir = null == n.horhit ? 0 : n.horvel < 0 ? -1 : 1, n.horvel *= 1 - n.stoact, n.vervel += n.gra * n.grasca * n.graact * n.gradir, n.vervel = n.vervel > n.maxvervel ? n.maxvervel : n.vervel, n.verhit = n.box.cast(e.SceneMap.instance.boxesSolids, null, !1, n.vervel, 0 != n.vervel, Engine.Box.LAYER_ALL), n.vervel > 0) {
                var t = e.hop;
                t && (n.verhit = n.box.cast(t.box, n.verhit, !1, n.vervel, 0 != n.vervel, Engine.Box.LAYER_ALL)),
                n.verhit = n.box.cast(e.SceneMap.instance.newOneWaySolids, n.verhit, !1, n.vervel, 0 != n.vervel, Engine.Box.LAYER_ALL)
            }
            n.box.translate(n.verhit, !1, n.vervel, !0),
            n.verhitdir = null == n.verhit ? 0 : n.vervel < 0 ? -1 : 1,
            n.vervel = null != n.verhit ? 0 : n.vervel
        }
        function o() {
            n.horextvel = (n.horextvel + n.horvel) * (e.SceneFreezer.stoped ? 0 : 1),
            n.verextvel = (n.verextvel + n.vervel) * (e.SceneFreezer.stoped ? 0 : 1);
            var t = n.box.getExtrapolation(e.SceneMap.instance.boxesSolids, n.horextvel, n.verextvel, !0);
            n.hordra = t.x,
            n.verdra = t.y,
            n.horextvel = 0,
            n.verextvel = 0
        }
        function a() {
            n.box.renderAt(n.hordra, n.verdra)
        }
        n.box = new Engine.Box,
        n.box.wid = 7,
        n.box.hei = 8,
        n.box.horoff = -(.5 * n.box.wid),
        n.box.veroff = -n.box.hei,
        n.box.dra = !0,
        n.maxvervel = 2,
        n.gra = .1,
        n.makphy = t,
        n.resphy = i,
        n.movphy = r,
        n.timphy = o,
        n.draphy = a
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            n.plt = null
        }
        function i() {
            var t = null;
            if (n.verhitdir == n.gradir) {
                for (var i = 0, r = n.verhit; i < r.length; i++) {
                    var o = r[i];
                    if (o.other.dat instanceof e.Platform && (t = o.other.dat, o.other.dat == n.plt))
                        break
                }
                n.plt = t,
                null != n.plt && n.plt.chi.push(n.box)
            } else
                n.plt = null
        }
        function r() {
            null != n.plt && (n.horextvel += n.plt.xvelmov() / Engine.Box.UNIT, n.verextvel += n.plt.yvelmov() / Engine.Box.UNIT)
        }
        n.respla = t,
        n.movpla = i,
        n.timpla = r
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            n.spr.ena = !0,
            n.spr.hormir = n.def.flip.x,
            n.spr.hor = n.def.instance.x,
            n.spr.ver = n.def.instance.y,
            n.enamir = !0
        }
        function i() {
            n.mov && n.enamir && (n.inplef.dow() || n.inprig.dow()) && (n.spr.hormir = !n.inprig.dow())
        }
        function r(e) {
            e.applyToSprite(n.spr)
        }
        function o() {
            n.spr.hor = n.hordra,
            n.spr.ver = n.verdra,
            n.spr.vermir = n.gradir < 0,
            n.spr.ver -= n.spr.vermir ? n.box.hei : 0,
            n.spr.render()
        }
        n.texind = [0],
        n.frahor = [0],
        n.fraver = [0],
        e.addAction("configure", function() {
            n.fra = [];
            for (var t = 0; t < n.texind.length; t++)
                e.FrameSelector.complex("Player", e.Resources.tex[n.texind[t]], n.frahor[t], n.fraver[t]).forEach(function(e) {
                    n.fra.push(e)
                });
            n.suioff = n.fra.length / n.maxsui
        }),
        n.spr = new Engine.Sprite,
        n.resspr = t,
        n.stespr = i,
        n.anispr = r,
        n.draspr = o
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n() {
            e.maklos()
        }
        function t() {
            e.sta = 0,
            e.residl(),
            e.resjum(),
            e.reslos()
        }
        function i() {
            r()
        }
        function r() {
            switch (e.sta) {
            case e.staasc:
                e.linasc();
                break;
            case e.stafal:
                e.linfal();
                break;
            case e.staidl:
                e.linidl();
                break;
            case e.stawal:
                e.linwal();
                break;
            case e.stajum:
                e.linjum();
                break;
            case e.stalan:
                e.linlan()
            }
        }
        function o() {
            switch (e.sta) {
            case e.stajum:
                e.stejum();
                break;
            case e.stalos:
                e.stelos()
            }
        }
        e.sta = 0,
        e.staasc = 0,
        e.stafal = 1,
        e.staidl = 2,
        e.stawal = 3,
        e.stajum = 4,
        e.stalan = 5,
        e.stalos = 6,
        e.maksta = n,
        e.ressta = t,
        e.begsta = i,
        e.linsta = r,
        e.stesta = o
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            return 0 != n.vervel && e.dir(n.vervel) != n.gradir && (n.ani.setcli(n.cliasc), n.sta = n.staasc, !0)
        }
        function i() {
            if (!n.entlos()) {
                if (n.entlan()) {
                    n.enainp();
                    return
                }
                if (n.entfal())
                    return
            }
        }
        n.cliasc = e.newani(2, !0, 6, 6),
        n.entasc = t,
        n.linasc = i
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.clifal = e.newani(2, !1, 6);
        var t = 6;
        function i() {
            n.ani.setcli(n.clifal),
            n.sta = n.stafal
        }
        function r(r) {
            return void 0 === r && (r = !1), 0 == n.verhitdir && e.dir(n.vervel) == n.gradir && (n.stecoy = r ? t : 0, i(), !0)
        }
        function o() {
            if (!n.entlos() && !(n.stecoy-- > 0 && n.entjum())) {
                if (!n.entasc()) {
                    if (n.entlan()) {
                        n.enainp();
                        return
                    }
                }
            }
        }
        n.setfal = i,
        n.entfal = r,
        n.linfal = o
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            n.def.flip.y || i()
        }
        function i() {
            n.ani.setcli(null == e.LastScene.instance ? n.cliidl : n.cliidllas),
            n.sta = n.staidl
        }
        function r() {
            return !(n.inplef.dow() || n.inprig.dow()) && (i(), !0)
        }
        function o() {
            if (n.entlos() || n.entasc() || n.entfal(!0) || !n.entjum() && n.entwal())
                return
        }
        n.cliidl = e.newani(9, !0, 0, 1, 2, 1),
        n.cliidlsho = e.newani(9, !0, 0, 1, 2, 1),
        n.cliidlunl = e.newani(9, !0, 1),
        n.cliidlloc = e.newani(9, !0, 46),
        n.cliidllas = e.newani(9, !0, 39, 40, 41, 40),
        n.residl = t,
        n.setidl = i,
        n.entidl = r,
        n.linidl = o
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.levjumcou = 0,
        n.gamjumcou = 0,
        e.addAction("loadgame", function() {
            n.gamjumcou = e.loanum("jumcou", 0)
        }),
        e.addAction("savegame", function() {
            n.gamjumcou += n.levjumcou,
            n.levjumcou = 0,
            e.savnumarr("jumcou", [n.gamjumcou])
        });
        var t,
            i,
            r = 2,
            o = 4,
            a = .6;
        function s() {
            t = !1,
            n.levjumcou = 0
        }
        function l() {
            return !!n.mov && n.inpjum.cou > 0 && !!n.spr.ena && (n.levjumcou++, n.inpjum.cou = 0, t = !0, i = 0, n.vervel = -r * n.gradir, n.ani.setcli(n.cliasc), e.plasfx(n.sfxjum), n.sta = n.stajum, !0)
        }
        function c() {
            t = i < o || t && n.inpjum.dow(),
            n.vervel *= n.stojum ? t ? 1 : a : 1,
            i++
        }
        function u() {
            if (!n.entlos()) {
                if (n.entlan()) {
                    n.enainp();
                    return
                }
                if (n.entfal())
                    return
            }
        }
        n.sfxjum = -1,
        n.stojum = !1,
        n.resjum = s,
        n.entjum = l,
        n.stejum = c,
        n.linjum = u
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            return e.dir(n.verhitdir) == e.dir(n.gradir) && (n.ani.setcli(n.clilan), n.sta = n.stalan, r(), !0)
        }
        function i() {
            return null == n.clilan || n.ani.don
        }
        function r() {
            if (!(n.entlos() || n.entasc() || n.entfal(!0) || n.entjum()) && !n.entwal() && i()) {
                n.setidl();
                return
            }
        }
        n.clilan = e.newani(3, !1, 1, 2, 1),
        n.entlan = t,
        n.endlan = i,
        n.linlan = r
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.clilos = e.newani(1, !1, 13, 14, 15, 16, 17, 18, 19);
        var t,
            i = 26;
        function r() {
            n.anilos = new e.SimpleAnimator,
            n.anilos.animator.fra = n.fra
        }
        function o() {
            n.anilos.animator.off = n.sui * n.suioff,
            n.los = !1,
            n.haslos = !1,
            t = 0,
            n.hur = !1
        }
        function a() {
            n.hur = !0
        }
        function s() {
            return !e.goa.win && (!e.datpro[e.REWACT] && null != n.box.collide(e.SceneMap.instance.boxesEnemies) || null != n.box.collide(e.SceneMap.instance.boxesSolids) || !!n.hur) && (n.los = !0, n.spr.ena = !1, n.grasca = 0, n.horvel = 0, n.vervel = 0, n.box.ena = !1, e.plasfx(n.sfxlos), n.anilos.trigger(n.clilos, n.box.hor, n.box.ver - .5 * n.box.hei + n.verparlos), n.sta = n.stalos, !0)
        }
        function l() {
            n.haslos = t++ > i
        }
        function c() {
            n.anilos.render()
        }
        n.sfxlos = -1,
        n.verparlos = 0,
        n.maklos = r,
        n.reslos = o,
        n.kil = a,
        n.entlos = s,
        n.stelos = l,
        n.dralos = c
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            return !!(n.mov && (n.inplef.dow() || n.inprig.dow())) && (n.walcli = n.sta == n.stalan ? 1 : 0, n.ani.setcli(n.sta == n.stalan ? n.cliwallan : n.cliwal), n.sta = n.stawal, !0)
        }
        function i() {
            if (n.entlos() || n.entasc() || n.entfal(!0) || !n.entjum() && n.entidl())
                return
        }
        n.cliwal = e.newani(6, !0, 4, 5, 4, 3),
        n.cliwallan = e.newani(6, !0, 3, 4, 5, 4),
        n.entwal = t,
        n.linwal = i
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.preserved = !1,
        n.texind = 0,
        n.frahor = 0,
        n.fraver = 0,
        n.ena = !1,
        e.addAction("configure", function() {
            n.ena && (t = e.FrameSelector.complex("suipau", e.Resources.tex[n.texind], n.frahor, n.fraver))[14].applyToSprite(o)
        });
        var t,
            i,
            r,
            o = new Engine.Sprite;
        o.ena = o.pin = !0;
        var a = [],
            s = [],
            l = [],
            c = [],
            u = [],
            d = 0,
            p = 0,
            f = 0,
            h = 0,
            g = 0;
        function $() {
            if (n.ena) {
                Engine.System.addListenersFrom(n),
                g = e.pla.maxsui / 4;
                for (var o = 0; o < e.pla.maxsui; o++) {
                    var c = a[o] = new e.Control;
                    c.enabled = !0,
                    c.freezeable = !1,
                    c.listener = c,
                    c.useKeyboard = !1,
                    c.newInteractionRequired = !1,
                    c.useMouse = !0,
                    c.mouseButtons = [0],
                    c.useTouch = !0,
                    c.bounds = new Engine.Sprite,
                    c.bounds.ena = !0,
                    c.bounds.pin = !0,
                    t[e.TOUCH_PREFERRED ? 16 : 15].applyToSprite(c.bounds),
                    s[o] = new Engine.Sprite,
                    s[o].ena = s[o].pin = !0,
                    l[o] = new e.SimpleAnimator,
                    l[o].sprite.pin = !0,
                    l[o].animator.fra = e.pla.fra,
                    u[o] = new Utils.Text,
                    u[o].aut = !1,
                    u[o].pinned = !0,
                    u[o].scale = .25,
                    u[o].xAlignView = Utils.AnchorAlignment.MIDDLE,
                    u[o].yAlignView = Utils.AnchorAlignment.MIDDLE,
                    u[o].str = e.suiunlgui.suiunlstr(o),
                    u[o].font = e.FontManager.unl
                }
                (i = new e.Control).enabled = !0,
                i.freezeable = !1,
                i.listener = n,
                i.useKeyboard = !1,
                i.newInteractionRequired = !1,
                i.useMouse = !0,
                i.mouseButtons = [0],
                i.useTouch = !0,
                i.bounds = new Engine.Sprite,
                i.bounds.ena = !0,
                i.bounds.pin = !0,
                t[11].applyToSprite(i.bounds),
                i.onPressedDelegate = function() {
                    t[13].applyToSprite(i.bounds),
                    h = ++h == g ? 0 : h,
                    _()
                },
                i.onReleasedDelegate = function() {
                    i.selected && t[12].applyToSprite(i.bounds)
                },
                (r = new e.Control).enabled = !0,
                r.freezeable = !1,
                r.listener = n,
                r.useKeyboard = !1,
                r.newInteractionRequired = !1,
                r.useMouse = !0,
                r.mouseButtons = [0],
                r.useTouch = !0,
                r.bounds = new Engine.Sprite,
                r.bounds.ena = !0,
                r.bounds.pin = !0,
                t[8].applyToSprite(r.bounds),
                r.onPressedDelegate = function() {
                    t[10].applyToSprite(r.bounds),
                    h = -1 == --h ? g - 1 : h,
                    _()
                },
                r.onReleasedDelegate = function() {
                    r.selected && t[9].applyToSprite(r.bounds)
                }
            }
        }
        function v() {
            i.onSelectionStartDelegate = function() {
                t[12].applyToSprite(i.bounds)
            },
            i.onSelectionEndDelegate = function() {
                t[11].applyToSprite(i.bounds)
            },
            t[11].applyToSprite(i.bounds),
            r.onSelectionStartDelegate = function() {
                t[9].applyToSprite(r.bounds)
            },
            r.onSelectionEndDelegate = function() {
                t[8].applyToSprite(r.bounds)
            },
            t[8].applyToSprite(r.bounds),
            I(0),
            d = -1,
            f = 0,
            m(),
            I(1)
        }
        function m() {
            for (var n = 0; n < e.pla.maxsui; n++)
                l[n].animator.off = n * e.pla.suioff + (e.datpro[e.REWACT] ? .5 * e.pla.suioff : 0),
                l[n].sprite.ena = !0,
                l[n].sprite.pin = !0,
                l[n].animator.sto = !1;
            h = 0 == e.pla.sui || 1 == e.pla.sui || 6 == e.pla.sui || 7 == e.pla.sui ? 0 : 2 == e.pla.sui || 3 == e.pla.sui || 8 == e.pla.sui || 9 == e.pla.sui ? 1 : 4 == e.pla.sui || 5 == e.pla.sui || 10 == e.pla.sui || 11 == e.pla.sui ? 2 : 12 == e.pla.sui || 13 == e.pla.sui || 18 == e.pla.sui || 19 == e.pla.sui ? 3 : 14 == e.pla.sui || 15 == e.pla.sui || 20 == e.pla.sui || 21 == e.pla.sui ? 4 : 16 == e.pla.sui || 17 == e.pla.sui || 22 == e.pla.sui || 23 == e.pla.sui ? 5 : 24 == e.pla.sui || 25 == e.pla.sui || 30 == e.pla.sui || 31 == e.pla.sui ? 6 : 26 == e.pla.sui || 27 == e.pla.sui || 32 == e.pla.sui || 33 == e.pla.sui ? 7 : 28 == e.pla.sui || 29 == e.pla.sui || 34 == e.pla.sui || 35 == e.pla.sui ? 8 : 36 == e.pla.sui || 37 == e.pla.sui || 42 == e.pla.sui || 43 == e.pla.sui ? 9 : 38 == e.pla.sui || 37 == e.pla.sui || 44 == e.pla.sui || 45 == e.pla.sui ? 10 : (40 == e.pla.sui || 41 == e.pla.sui || 46 == e.pla.sui || e.pla.sui, 11),
            _(),
            I(0)
        }
        function _() {
            for (var n = 0; n < e.pla.maxsui; n++) {
                if (e.pla.suiunl[n] && e.pla.sui == n) {
                    t[4].applyToSprite(s[n]),
                    l[n].sprite.red = l[n].sprite.gre = l[n].sprite.blu = a[n].selected ? 1.3 : 1,
                    l[n].sprite.alp = c[n] = 1,
                    a[n].selected || l[n].trigger(e.pla.cliidlsho),
                    u[n].enabled = !1,
                    a[n].onSelectionStartDelegate = x,
                    a[n].onSelectionEndDelegate = S,
                    a[n].onPressedDelegate = function() {},
                    a[n].onLinkTrigger = function() {},
                    a[n].url = null;
                    continue
                }
                if (e.pla.suiunl[n]) {
                    t[1].applyToSprite(s[n]),
                    l[n].sprite.red = l[n].sprite.gre = l[n].sprite.blu = 1,
                    l[n].sprite.alp = c[n] = 1,
                    l[n].trigger(e.pla.cliidlunl),
                    u[n].enabled = !1,
                    a[n].onSelectionStartDelegate = A,
                    a[n].onSelectionEndDelegate = y,
                    a[n].onPressedDelegate = E,
                    a[n].onLinkTrigger = function() {},
                    a[n].url = null;
                    continue
                }
                if (n > 5 && n < 12 || n > 17 && n < 24 || n > 29 && n < 36 || n > 41 && n < 48) {
                    t[5].applyToSprite(s[n]),
                    l[n].sprite.red = l[n].sprite.gre = l[n].sprite.blu = 1,
                    l[n].sprite.alp = c[n] = .35,
                    a[n].selected || l[n].trigger(e.pla.cliidlunl),
                    u[n].enabled = !1,
                    a[n].onSelectionStartDelegate = b,
                    a[n].onSelectionEndDelegate = w,
                    a[n].onPressedDelegate = function() {},
                    a[n].onLinkTrigger = T,
                    a[n].url = "";
                    continue
                }
                t[100 > +u[n].str ? 7 : 15].applyToSprite(s[n]),
                l[n].sprite.red = l[n].sprite.gre = l[n].sprite.blu = 1,
                l[n].sprite.alp = c[n] = 1,
                l[n].trigger(e.pla.cliidlloc),
                u[n].enabled = !0,
                a[n].onSelectionStartDelegate = function() {},
                a[n].onSelectionEndDelegate = function() {},
                a[n].onPressedDelegate = function() {},
                a[n].onLinkTrigger = function() {},
                a[n].url = null
            }
            C(),
            D()
        }
        function x(n) {
            var i = a.indexOf(n);
            t[4].applyToSprite(s[i]),
            l[i].sprite.red = l[i].sprite.gre = l[i].sprite.blu = 1.2,
            l[i].animator.animation != e.pla.cliidlsho && l[i].animator.setcli(e.pla.cliidlsho),
            d = i
        }
        function S(e) {
            var n = a.indexOf(e);
            l[n].sprite.red = l[n].sprite.gre = l[n].sprite.blu = 1,
            d != n && t[3].applyToSprite(s[n]),
            d = d == n ? -1 : d
        }
        function A(n) {
            var i = a.indexOf(n);
            t[0].applyToSprite(s[i]),
            l[i].animator.setcli(e.pla.cliidlsho),
            l[i].sprite.red = l[i].sprite.gre = l[i].sprite.blu = 1.2,
            l[e.pla.sui].animator.setcli(e.pla.cliidlunl),
            -1 == d && t[3].applyToSprite(s[e.pla.sui]),
            d = i
        }
        function y(n) {
            var i = a.indexOf(n);
            t[1].applyToSprite(s[i]),
            l[i].animator.setcli(e.pla.cliidlunl),
            l[i].sprite.red = l[i].sprite.gre = l[i].sprite.blu = 1,
            d == i && l[e.pla.sui].animator.setcli(e.pla.cliidlsho),
            d = d == i ? -1 : d
        }
        function E(n) {
            var t = a.indexOf(n);
            e.pla.setsuilev(t),
            _()
        }
        function b(n) {
            var i = a.indexOf(n);
            t[6].applyToSprite(s[i]),
            l[i].animator.animation != e.pla.cliidlsho && l[i].animator.setcli(e.pla.cliidlsho),
            l[i].sprite.red = l[i].sprite.gre = l[i].sprite.blu = 1.2,
            l[i].sprite.alp = 1,
            l[e.pla.sui].animator.setcli(e.pla.cliidlunl),
            -1 == d && t[3].applyToSprite(s[e.pla.sui]),
            d = i
        }
        function w(n) {
            var i = a.indexOf(n);
            t[5].applyToSprite(s[i]),
            l[i].animator.animation != e.pla.cliidlunl && l[i].animator.setcli(e.pla.cliidlunl),
            l[i].sprite.red = l[i].sprite.gre = l[i].sprite.blu = 1,
            l[i].sprite.alp = .35,
            d == i && l[e.pla.sui].animator.setcli(e.pla.cliidlsho),
            d = d == i ? -1 : d
        }
        function T(t, i) {
            if (null == e.Scene.nextSceneClass) {
                b(i);
                for (var r = 0; r < a.length; r++)
                    a[r].onSelectionStartDelegate = function() {},
                    a[r].onSelectionEndDelegate = function() {},
                    a[r].onPressedDelegate = function() {},
                    a[r].onLinkTrigger = function() {};
                p = a.indexOf(i),
                e.LevelAdLoader.show(!1),
                n.begpauadv()
            }
        }
        function L() {
            e.LevelAdLoader.hide(),
            e.pla.unlsuiadvlev(p),
            _();
            for (var n = 0; n < a.length; n++)
                a[n].selected && a[n].onSelectionStartDelegate(a[n])
        }
        function R() {
            e.LevelAdLoader.hide(!0),
            _();
            for (var n = 0; n < a.length; n++)
                a[n].selected && a[n].onSelectionStartDelegate(a[n])
        }
        function D() {
            if (o.wid = Engine.Renderer.xSizeView + 20, o.hor = -(.5 * o.wid), o.ver = e.pauguiver + e.pauinvver, i.bounds.hor = 54, i.bounds.ver = e.paunavver, r.bounds.hor = -54, r.bounds.ver = e.paunavver, M(a[0], u[0], l[0], 0, 0), M(a[1], u[1], l[1], 1, 1), M(a[7], u[7], l[7], 7, 2), M(a[6], u[6], l[6], 6, 3), M(a[2], u[2], l[2], 2, 0), M(a[3], u[3], l[3], 3, 1), M(a[8], u[8], l[8], 8, 2), M(a[9], u[9], l[9], 9, 3), M(a[4], u[4], l[4], 4, 0), M(a[5], u[5], l[5], 5, 1), M(a[10], u[10], l[10], 10, 2), M(a[11], u[11], l[11], 11, 3), 3 != g)
                M(a[12], u[12], l[12], 12, 0),
                M(a[13], u[13], l[13], 13, 1),
                M(a[18], u[18], l[18], 18, 2),
                M(a[19], u[19], l[19], 19, 3),
                M(a[14], u[14], l[14], 14, 0),
                M(a[15], u[15], l[15], 15, 1),
                M(a[20], u[20], l[20], 20, 2),
                M(a[21], u[21], l[21], 21, 3),
                M(a[16], u[16], l[16], 16, 0),
                M(a[17], u[17], l[17], 17, 1),
                M(a[22], u[22], l[22], 22, 2),
                M(a[23], u[23], l[23], 23, 3),
                6 != g && (M(a[24], u[24], l[24], 24, 0), M(a[25], u[25], l[25], 25, 1), M(a[30], u[30], l[30], 30, 2), M(a[31], u[31], l[31], 31, 3), M(a[26], u[26], l[26], 26, 0), M(a[27], u[27], l[27], 27, 1), M(a[32], u[32], l[32], 32, 2), M(a[33], u[33], l[33], 33, 3), M(a[28], u[28], l[28], 28, 0), M(a[29], u[29], l[29], 29, 1), M(a[34], u[34], l[34], 34, 2), M(a[35], u[35], l[35], 35, 3), 9 != g && (M(a[36], u[36], l[36], 36, 0), M(a[37], u[37], l[37], 37, 1), M(a[42], u[42], l[42], 42, 2), M(a[43], u[43], l[43], 43, 3), M(a[38], u[38], l[38], 38, 0), M(a[39], u[39], l[39], 39, 1), M(a[44], u[44], l[44], 44, 2), M(a[45], u[45], l[45], 45, 3), M(a[40], u[40], l[40], 40, 0), M(a[41], u[41], l[41], 41, 1), M(a[46], u[46], l[46], 46, 2), M(a[47], u[47], l[47], 47, 3)))
        }
        function U(e) {
            var n = 0 == h && (0 == e || 1 == e || 6 == e || 7 == e);
            return (n = (n = (n = (n = (n = (n = (n = (n = (n = (n = n || 1 == h && (2 == e || 3 == e || 8 == e || 9 == e)) || 2 == h && (4 == e || 5 == e || 10 == e || 11 == e)) || 3 == h && (12 == e || 13 == e || 18 == e || 19 == e)) || 4 == h && (14 == e || 15 == e || 20 == e || 21 == e)) || 5 == h && (16 == e || 17 == e || 22 == e || 23 == e)) || 6 == h && (24 == e || 25 == e || 30 == e || 31 == e)) || 7 == h && (26 == e || 27 == e || 32 == e || 33 == e)) || 8 == h && (28 == e || 29 == e || 34 == e || 35 == e)) || 9 == h && (36 == e || 37 == e || 42 == e || 43 == e)) || 10 == h && (38 == e || 39 == e || 44 == e || 45 == e)) || 11 == h && (40 == e || 41 == e || 46 == e || 47 == e)
        }
        function M(n, t, i, r, o) {
            n.bounds.hor = s[r].hor = 26 * o - 78.5 + 10 + 6 + 25 - 1 - .5,
            n.bounds.ver = s[r].ver = e.pauguiver + e.pauinvver + e.pauitever;
            var a = i.sprite;
            a.hor = n.bounds.hor,
            a.ver = n.bounds.ver + e.pausuiver,
            t.xAligned = n.bounds.hor,
            t.yAligned = n.bounds.ver + e.paureqver
        }
        function C() {
            i.enabled = e.SceneFreezer.paused,
            r.enabled = e.SceneFreezer.paused;
            for (var n = 0; n < a.length; n++)
                a[n].enabled = e.SceneFreezer.paused && U(n)
        }
        function P() {
            i.enabled != e.SceneFreezer.paused && _()
        }
        function B() {
            P()
        }
        function F() {
            P(),
            -1 == d ? (f += Engine.System.deltaTime) > .15 && (f = 0, t[4].applyToSprite(s[e.pla.sui])) : f = 0
        }
        function I(n) {
            o.alp = n,
            i.bounds.alp = n,
            r.bounds.alp = n;
            for (var t = 0; t < e.pla.maxsui; t++)
                s[t].alp = n,
                l[t].sprite.alp = c[t] * n,
                u[t].setRGBA(1, 1, 1, n)
        }
        function k() {
            if (e.SceneFreezer.paused || e.Level.practice && e.Level.practiceFinished) {
                o.render(),
                i.bounds.render(),
                r.bounds.render();
                for (var n = 0; n < e.pla.maxsui; n++)
                    if (U(n)) {
                        var t = n * e.pla.suioff + (e.datpro[e.REWACT] ? .5 * e.pla.suioff : 0);
                        l[n].animator.off = t,
                        l[n].animator.setCurrentFrame(),
                        s[n].render(),
                        l[n].sprite.render(),
                        u[n].dra()
                    }
            }
        }
        n.mak = $,
        n.onStart = v,
        n.begpauadv = function() {
            setTimeout(L, 2e3)
        },
        n.endpauadv = L,
        n.faipauadv = R,
        n.onViewUpdate = D,
        n.onStepUpdate = B,
        n.onTimeUpdate = F,
        n.onDrawAdFade = k
    }(n = e.suipaugui || (e.suipaugui = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.preserved = !1,
        n.ena = !1,
        n.texind = 0,
        n.frahor = 0,
        n.fraver = 0,
        n.hidpos = 0,
        e.addAction("configure", function() {
            n.ena && ((t = e.FrameSelector.complex("suiunl", e.Resources.tex[n.texind], n.frahor, n.fraver))[19].applyToSprite(p), s = .5 * Engine.Renderer.ySizeViewIdeal + .5 * p.hei + n.hidpos)
        });
        var t,
            i,
            r,
            o,
            a = 28.5,
            s = 0,
            l = -8,
            c = 0,
            u = 600,
            d = 0,
            p = new Engine.Sprite;
        p.ena = p.pin = !0;
        var f = [],
            h = [],
            g = [],
            $ = [],
            v = [],
            m = new Engine.Sprite;
        m.ena = m.pin = !0,
        m.red = m.gre = m.blu = 1,
        m.alp = 0;
        var _ = 0,
            x = 0,
            S = 0,
            A = 0,
            y = 0,
            E = 0;
        function b(n) {
            var t = e.pla.suicos[n];
            switch (n) {
            case 27:
                return "$ " + (t < 10 ? "0" + t : t + "");
            case 28:
                return "& " + (t < 10 ? "0" + t : t + "");
            case 29:
                return "* " + (t < 10 ? "0" + t : t + "");
            case 36:
                return "[ ??";
            case 37:
                return "_ ??";
            case 38:
                return "] ??";
            case 39:
            case 40:
            case 41:
                return "; " + (t < 10 ? "0" + t : t + "")
            }
            return "@ " + (t < 10 ? "0" + t : t + "")
        }
        function w(n) {
            var t = e.levflacoua();
            switch (n) {
            case 36:
                return t >= e.maxlev;
            case 37:
                return 0 != e.recordSpeedrun && e.recordSpeedrun <= e.defRecordSpeedrun;
            case 38:
                var i = 0;
                return e.dataLevels.forEach(function(e) {
                    return i += "3" == e || "4" == e ? 1 : 0
                }), i >= e.maxlev;
            case 27:
                return e.meddat.medcou(0) >= e.pla.suicos[n];
            case 28:
                return e.meddat.medcou(1) >= e.pla.suicos[n];
            case 29:
                return e.meddat.medcou(2) >= e.pla.suicos[n];
            case 39:
            case 40:
            case 41:
                return e.meddat.medcou(3) >= e.pla.suicos[n]
            }
            return e.pla.suicos[n] <= t
        }
        function T() {
            for (var n = 1; n < e.pla.maxsui; n++)
                if (!e.pla.suiunl[n] && 0 != e.pla.suicos[n] && w(n))
                    return !0;
            return !1
        }
        function L() {
            if (!n.ena)
                return !1;
            if (0 == c) {
                for (var t = 1; t < e.pla.maxsui; t++)
                    if (!e.pla.suiunl[t] && 0 != e.pla.suicos[t] && w(t))
                        return S = t, y = Math.floor(t / 12), e.pla.unlsuiflalev(t), c = 1, K(0), Y(s), !0;
                return !1
            }
            return 8 != c
        }
        function R() {
            D(!1)
        }
        function D(a) {
            if (void 0 === a && (a = !0), n.ena) {
                a || Engine.System.addListenersFrom(n),
                E = e.pla.maxsui / 12;
                for (var s = 0; s < e.pla.maxsui; s++) {
                    var l = f[s] = a ? f[s] : new e.Control;
                    l.enabled = !1,
                    l.freezeable = !1,
                    l.listener = l,
                    l.useKeyboard = !1,
                    l.newInteractionRequired = !1,
                    l.useMouse = !0,
                    l.mouseButtons = [0],
                    l.useTouch = !0,
                    l.bounds = a ? l.bounds : new Engine.Sprite,
                    l.bounds.ena = !0,
                    l.bounds.pin = !0,
                    t[e.TOUCH_PREFERRED ? 9 : 8].applyToSprite(l.bounds),
                    h[s] = a ? h[s] : new Engine.Sprite,
                    h[s].ena = !0,
                    h[s].pin = !0,
                    g[s] = a ? g[s] : new e.SimpleAnimator,
                    g[s].sprite.pin = !0,
                    g[s].animator.fra = e.pla.fra,
                    v[s] = a ? v[s] : new Utils.Text,
                    v[s].aut = !1,
                    v[s].pinned = !0,
                    v[s].scale = .25,
                    v[s].xAlignView = Utils.AnchorAlignment.MIDDLE,
                    v[s].yAlignView = Utils.AnchorAlignment.MIDDLE,
                    v[s].str = b(s),
                    v[s].font = e.FontManager.unl
                }
                (i = a ? i : new e.Control).enabled = !1,
                i.freezeable = !1,
                i.listener = n,
                i.useKeyboard = !0,
                i.keys = [Engine.Keyboard.ESC, "esc", "Esc", "ESC"],
                i.newInteractionRequired = !1,
                i.useMouse = !0,
                i.mouseButtons = [0],
                i.useTouch = !0,
                i.bounds = a ? i.bounds : new Engine.Sprite,
                i.bounds.ena = !0,
                i.bounds.pin = !0,
                t[10].applyToSprite(i.bounds),
                i.onPressedDelegate = function() {
                    for (t[12].applyToSprite(i.bounds), i.onSelectionStartDelegate = function() {}, i.onSelectionEndDelegate = function() {}, i.enabled = !1, i.blockable = !0, s = 0; s < e.pla.maxsui; s++)
                        f[s].onSelectionStartDelegate = function() {},
                        f[s].onSelectionEndDelegate = function() {},
                        f[s].onPressedDelegate = function() {},
                        f[s].onLinkTrigger = function() {},
                        f[s].enabled = !1,
                        f[s].blockable = !0;
                    r.enabled = !1,
                    r.blockable = !0,
                    o.enabled = !1,
                    o.blockable = !0,
                    e.suiunlhig.act = !1,
                    e.Level.speedrun ? (T() || "reset" != e.Level.nextSceneClass && e.Level.nextSceneClass != e.Level) && e.meddia.cheawa() : e.meddia.cheawa(),
                    c = 5
                },
                e.suiunlhig.anc = f[0].bounds,
                (r = a ? r : new e.Control).enabled = !0,
                r.freezeable = !1,
                r.listener = n,
                r.useKeyboard = !1,
                r.newInteractionRequired = !1,
                r.useMouse = !0,
                r.mouseButtons = [0],
                r.useTouch = !0,
                r.bounds = new Engine.Sprite,
                r.bounds.ena = !0,
                r.bounds.pin = !0,
                t[13].applyToSprite(r.bounds),
                r.onPressedDelegate = function() {
                    t[15].applyToSprite(r.bounds),
                    y = -1 == --y ? E - 1 : y,
                    C(),
                    Y(0),
                    e.suiunlhig.res(),
                    e.suiunlhig.ena = S >= 12 * y && S < (y + 1) * 12
                },
                r.onReleasedDelegate = function() {
                    r.selected && t[14].applyToSprite(r.bounds)
                },
                (o = a ? o : new e.Control).enabled = !0,
                o.freezeable = !1,
                o.listener = n,
                o.useKeyboard = !1,
                o.newInteractionRequired = !1,
                o.useMouse = !0,
                o.mouseButtons = [0],
                o.useTouch = !0,
                o.bounds = new Engine.Sprite,
                o.bounds.ena = !0,
                o.bounds.pin = !0,
                t[16].applyToSprite(o.bounds),
                o.onPressedDelegate = function() {
                    t[18].applyToSprite(o.bounds),
                    y = ++y == E ? 0 : y,
                    C(),
                    Y(0),
                    e.suiunlhig.res(),
                    e.suiunlhig.ena = S >= 12 * y && S < (y + 1) * 12
                },
                o.onReleasedDelegate = function() {
                    o.selected && t[17].applyToSprite(o.bounds)
                },
                e.suiunlhig.ena = !0,
                a || Engine.System.addListenersFrom(e.suiunlhig)
            }
        }
        function U() {
            i.enabled = !1,
            i.blockable = !0,
            i.onSelectionStartDelegate = function() {
                t[11].applyToSprite(i.bounds)
            },
            i.onSelectionEndDelegate = function() {
                t[10].applyToSprite(i.bounds)
            },
            t[10].applyToSprite(i.bounds),
            K(0),
            Y(s),
            e.suiunlhig.act = !1,
            e.suiunlhig.alp = 0,
            _ = -1,
            c = 0,
            d = 0,
            A = 0,
            m.alp = 0,
            r.onSelectionStartDelegate = function() {
                t[14].applyToSprite(r.bounds)
            },
            r.onSelectionEndDelegate = function() {
                t[13].applyToSprite(r.bounds)
            },
            t[13].applyToSprite(r.bounds),
            r.enabled = !1,
            r.blockable = !0,
            o.onSelectionStartDelegate = function() {
                t[17].applyToSprite(o.bounds)
            },
            o.onSelectionEndDelegate = function() {
                t[16].applyToSprite(o.bounds)
            },
            t[16].applyToSprite(o.bounds),
            o.enabled = !1,
            o.blockable = !0
        }
        function M() {
            for (var n = 0; n < e.pla.maxsui; n++)
                f[n].enabled = !1,
                f[n].blockable = !0,
                g[n].animator.off = n * e.pla.suioff + (e.datpro[e.REWACT] ? .5 * e.pla.suioff : 0),
                g[n].sprite.ena = !0,
                g[n].sprite.pin = !0,
                g[n].animator.sto = !1;
            C(),
            Y(s),
            K(0)
        }
        function C() {
            for (var n = 0; n < e.pla.maxsui; n++) {
                if (n >= 12 * y && n < (y + 1) * 12) {
                    if (e.pla.suiunl[n] && e.pla.sui == n) {
                        t[4].applyToSprite(h[n]),
                        g[n].sprite.red = g[n].sprite.gre = g[n].sprite.blu = f[n].selected ? 1.3 : 1,
                        g[n].sprite.alp = $[n] = 1,
                        f[n].selected || g[n].trigger(e.pla.cliidlsho),
                        v[n].enabled = !1,
                        f[n].onSelectionStartDelegate = P,
                        f[n].onSelectionEndDelegate = B,
                        f[n].onPressedDelegate = function() {},
                        f[n].onLinkTrigger = function() {},
                        f[n].url = null;
                        continue
                    }
                    if (e.pla.suiunl[n]) {
                        t[1].applyToSprite(h[n]),
                        g[n].sprite.red = g[n].sprite.gre = g[n].sprite.blu = 1,
                        g[n].sprite.alp = $[n] = 1,
                        g[n].trigger(e.pla.cliidlunl),
                        v[n].enabled = !1,
                        f[n].onSelectionStartDelegate = F,
                        f[n].onSelectionEndDelegate = I,
                        f[n].onPressedDelegate = k,
                        f[n].onLinkTrigger = function() {},
                        f[n].url = null;
                        continue
                    }
                    if (n > 5 && n < 12 || n > 17 && n < 24 || n > 29 && n < 36 || n > 41 && n < 48) {
                        t[5].applyToSprite(h[n]),
                        g[n].sprite.red = g[n].sprite.gre = g[n].sprite.blu = 1,
                        g[n].sprite.alp = $[n] = .35,
                        f[n].selected || g[n].trigger(e.pla.cliidlunl),
                        v[n].enabled = !1,
                        f[n].onSelectionStartDelegate = O,
                        f[n].onSelectionEndDelegate = z,
                        f[n].onPressedDelegate = function() {},
                        f[n].onLinkTrigger = V,
                        f[n].url = "";
                        continue
                    }
                }
                t[100 > +v[n].str ? 7 : 8].applyToSprite(h[n]),
                g[n].sprite.red = g[n].sprite.gre = g[n].sprite.blu = 1,
                g[n].sprite.alp = $[n] = 1,
                g[n].trigger(e.pla.cliidlloc),
                v[n].enabled = !0,
                f[n].onSelectionStartDelegate = function() {},
                f[n].onSelectionEndDelegate = function() {},
                f[n].onPressedDelegate = function() {},
                f[n].onLinkTrigger = function() {},
                f[n].url = null
            }
        }
        function P(n) {
            var i = f.indexOf(n);
            t[4].applyToSprite(h[i]),
            g[i].sprite.red = g[i].sprite.gre = g[i].sprite.blu = 1.2,
            g[i].animator.animation != e.pla.cliidlsho && g[i].animator.setcli(e.pla.cliidlsho),
            _ = i
        }
        function B(e) {
            var n = f.indexOf(e);
            g[n].sprite.red = g[n].sprite.gre = g[n].sprite.blu = 1,
            _ != n && t[3].applyToSprite(h[n]),
            _ = _ == n ? -1 : _
        }
        function F(n) {
            var i = f.indexOf(n);
            t[0].applyToSprite(h[i]),
            g[i].animator.setcli(e.pla.cliidlsho),
            g[i].sprite.red = g[i].sprite.gre = g[i].sprite.blu = 1.2,
            g[e.pla.sui].animator.setcli(e.pla.cliidlunl),
            -1 == _ && t[3].applyToSprite(h[e.pla.sui]),
            _ = i
        }
        function I(n) {
            var i = f.indexOf(n);
            t[1].applyToSprite(h[i]),
            g[i].animator.setcli(e.pla.cliidlunl),
            g[i].sprite.red = g[i].sprite.gre = g[i].sprite.blu = 1,
            _ == i && g[e.pla.sui].animator.setcli(e.pla.cliidlsho),
            _ = _ == i ? -1 : _
        }
        function k(n) {
            var t = f.indexOf(n);
            e.pla.setsuilev(t),
            C(),
            Y(0),
            e.suiunlhig.act = !1
        }
        function O(n) {
            var i = f.indexOf(n);
            t[6].applyToSprite(h[i]),
            g[i].animator.animation != e.pla.cliidlsho && g[i].animator.setcli(e.pla.cliidlsho),
            g[i].sprite.red = g[i].sprite.gre = g[i].sprite.blu = 1.2,
            g[i].sprite.alp = 1,
            g[e.pla.sui].animator.setcli(e.pla.cliidlunl),
            -1 == _ && t[3].applyToSprite(h[e.pla.sui]),
            _ = i
        }
        function z(n) {
            var i = f.indexOf(n);
            t[5].applyToSprite(h[i]),
            g[i].animator.animation != e.pla.cliidlunl && g[i].animator.setcli(e.pla.cliidlunl),
            g[i].sprite.red = g[i].sprite.gre = g[i].sprite.blu = 1,
            g[i].sprite.alp = .35,
            _ == i && g[e.pla.sui].animator.setcli(e.pla.cliidlsho),
            _ = _ == i ? -1 : _
        }
        function V(t, r) {
            O(r);
            for (var o = 0; o < f.length; o++)
                f[o].onSelectionStartDelegate = function() {},
                f[o].onSelectionEndDelegate = function() {},
                f[o].onPressedDelegate = function() {},
                f[o].onLinkTrigger = function() {};
            i.blockable = !0,
            x = f.indexOf(r),
            e.LevelAdLoader.show(!1),
            n.begunladv()
        }
        function N() {
            e.LevelAdLoader.hide(),
            i.blockable = !1,
            e.pla.unlsuiadvlev(x),
            C(),
            Y(0);
            for (var n = 0; n < f.length; n++)
                f[n].selected && f[n].onSelectionStartDelegate(f[n]);
            e.suiunlhig.act = !1
        }
        function G() {
            e.LevelAdLoader.hide(!0),
            i.blockable = !1,
            C(),
            Y(0);
            for (var n = 0; n < f.length; n++)
                f[n].selected && f[n].onSelectionStartDelegate(f[n])
        }
        function j() {
            m.wid = Engine.Renderer.xSizeView + 4,
            m.hei = Engine.Renderer.ySizeView + 4,
            m.hor = -(.5 * m.wid),
            m.ver = -(.5 * m.hei)
        }
        function W() {
            var n = u * Engine.System.deltaTime * (e.meddia.act() ? .75 : 1);
            switch (c) {
            case 1:
                M(),
                e.Control.blockAll = !0,
                c = 2;
                break;
            case 2:
                if (J(-n), X(), p.ver > l)
                    return;
                Y(l),
                K(1),
                c = 3;
                break;
            case 3:
                if (J(.25 * n), p.ver < 0)
                    return;
                Y(0),
                i.enabled = !0,
                i.blockable = !1;
                for (var a = 0; a < e.pla.maxsui; a++)
                    f[a].enabled = !0,
                    f[a].blockable = !1;
                e.suiunlhig.act = !0,
                e.suiunlhig.cur = 0,
                e.suiunlhig.anc = f[S].bounds,
                e.suiunlhig.onViewUpdate(),
                E > 1 && (r.enabled = !0, r.blockable = !1, o.enabled = !0, o.blockable = !1),
                c = 4;
                break;
            case 4:
                -1 == _ ? (A += Engine.System.deltaTime) > .15 && (A = 0, t[4].applyToSprite(h[e.pla.sui])) : A = 0;
                break;
            case 5:
                if (J(n), X(), p.ver < s)
                    return;
                Y(s),
                K(0),
                c = 6;
                break;
            case 6:
                if (++d < 0)
                    return;
                if (e.Control.blockAll = !1, e.Level.instance.holnex = !1, T()) {
                    var g = m.alp;
                    D(!0),
                    U(),
                    L(),
                    m.alp = g;
                    break
                }
                e.SceneFade.instance.alpha = m.alp,
                c = 7,
                e.triggerActions("suiunlguiexi");
                break;
            case 7:
                if (null != e.LevelAdLoader.instance && e.LevelAdLoader.blocked)
                    return;
                c = 8
            }
        }
        function H() {
            return c >= 1 && c <= 4
        }
        function X() {
            var e = p.ver;
            if (e > s - 20) {
                K(0);
                return
            }
            var n = Math.abs(l - e) / Math.abs(l - (s - 20));
            n = 1 - n,
            n *= 1.5,
            K(n = n > 1 ? 1 : n)
        }
        function K(n) {
            p.alp = n,
            i.bounds.alp = n;
            for (var t = 0; t < e.pla.maxsui; t++)
                h[t].alp = n,
                g[t].sprite.alp = $[t] * n,
                v[t].setRGBA(1, 1, 1, n);
            e.suiunlhig.alp = n,
            r.bounds.alp = n,
            o.bounds.alp = n
        }
        function Y(n) {
            p.ver = n,
            i.bounds.ver = n + a,
            q(f[0], v[0], g[0], h[0], n, 0, 0),
            q(f[1], v[1], g[1], h[1], n, 1, 0),
            q(f[2], v[2], g[2], h[2], n, 2, 0),
            q(f[3], v[3], g[3], h[3], n, 0, 1),
            q(f[4], v[4], g[4], h[4], n, 1, 1),
            q(f[5], v[5], g[5], h[5], n, 2, 1),
            q(f[6], v[6], g[6], h[6], n, 3, 0),
            q(f[7], v[7], g[7], h[7], n, 4, 0),
            q(f[8], v[8], g[8], h[8], n, 5, 0),
            q(f[9], v[9], g[9], h[9], n, 3, 1),
            q(f[10], v[10], g[10], h[10], n, 4, 1),
            q(f[11], v[11], g[11], h[11], n, 5, 1),
            q(f[12], v[12], g[12], h[12], n, 0, 0),
            q(f[13], v[13], g[13], h[13], n, 1, 0),
            q(f[14], v[14], g[14], h[14], n, 2, 0),
            q(f[15], v[15], g[15], h[15], n, 0, 1),
            q(f[16], v[16], g[16], h[16], n, 1, 1),
            q(f[17], v[17], g[17], h[17], n, 2, 1),
            q(f[18], v[18], g[18], h[18], n, 3, 0),
            q(f[19], v[19], g[19], h[19], n, 4, 0),
            q(f[20], v[20], g[20], h[20], n, 5, 0),
            q(f[21], v[21], g[21], h[21], n, 3, 1),
            q(f[22], v[22], g[22], h[22], n, 4, 1),
            q(f[23], v[23], g[23], h[23], n, 5, 1),
            q(f[24], v[24], g[24], h[24], n, 0, 0),
            q(f[25], v[25], g[25], h[25], n, 1, 0),
            q(f[26], v[26], g[26], h[26], n, 2, 0),
            q(f[27], v[27], g[27], h[27], n, 0, 1),
            q(f[28], v[28], g[28], h[28], n, 1, 1),
            q(f[29], v[29], g[29], h[29], n, 2, 1),
            q(f[30], v[30], g[30], h[30], n, 3, 0),
            q(f[31], v[31], g[31], h[31], n, 4, 0),
            q(f[32], v[32], g[32], h[32], n, 5, 0),
            q(f[33], v[33], g[33], h[33], n, 3, 1),
            q(f[34], v[34], g[34], h[34], n, 4, 1),
            q(f[35], v[35], g[35], h[35], n, 5, 1),
            q(f[36], v[36], g[36], h[36], n, 0, 0),
            q(f[37], v[37], g[37], h[37], n, 1, 0),
            q(f[38], v[38], g[38], h[38], n, 2, 0),
            q(f[39], v[39], g[39], h[39], n, 0, 1),
            q(f[40], v[40], g[40], h[40], n, 1, 1),
            q(f[41], v[41], g[41], h[41], n, 2, 1),
            q(f[42], v[42], g[42], h[42], n, 3, 0),
            q(f[43], v[43], g[43], h[43], n, 4, 0),
            q(f[44], v[44], g[44], h[44], n, 5, 0),
            q(f[45], v[45], g[45], h[45], n, 3, 1),
            q(f[46], v[46], g[46], h[46], n, 4, 1),
            q(f[47], v[47], g[47], h[47], n, 5, 1),
            r.bounds.hor = -41,
            r.bounds.ver = n + 46 - .5 + 2,
            o.bounds.hor = 41,
            o.bounds.ver = n + 46 - .5 + 2,
            e.suiunlhig.onViewUpdate()
        }
        function q(e, n, t, i, r, o, a) {
            e.bounds.hor = i.hor = i.wid * o + 2 * o - (6 * i.wid + 10) * .5 + .5 * i.wid,
            e.bounds.ver = i.ver = r + 32 * a - 21.5 - .5 - .5 + 1;
            var s = t.sprite;
            s.hor = e.bounds.hor,
            s.ver = e.bounds.ver + 1 - .5,
            n.xAligned = e.bounds.hor,
            n.yAligned = e.bounds.ver + 10 - 3.5 + 1 - .5
        }
        function J(e) {
            Y(p.ver + e)
        }
        function Z() {
            c > 0 && (m.alp += 60 * e.SceneFade.instance.speed * Engine.System.deltaTime, m.alp > .4 && (m.alp = .4)),
            m.render(),
            p.render(),
            i.bounds.render();
            for (var n = 0; n < e.pla.maxsui; n++)
                n < 12 * y || n >= (y + 1) * 12 || (h[n].render(), g[n].sprite.render(), v[n].dra());
            E > 1 && (r.bounds.render(), o.bounds.render())
        }
        n.suiunlstr = b,
        n.suiunlcon = w,
        n.cheunl = T,
        n.ulngoa = L,
        n.mak = R,
        n.onStart = U,
        n.begunladv = function() {
            setTimeout(N, 2e3)
        },
        n.endunladv = N,
        n.faiunladv = G,
        n.onViewUpdate = j,
        n.onTimeUpdate = W,
        n.act = H,
        n.onDrawAdFade = Z
    }(n = e.suiunlgui || (e.suiunlgui = {}))
}(gam || (gam = {})),
function(e) {
    var n = function(e) {
        function n() {
            var n = null !== e && e.apply(this, arguments) || this;
            return n.box = new Engine.Box, n
        }
        return __extends(n, e), n.prototype.xvelmov = function() {
            return 0
        }, n.prototype.yvelmov = function() {
            return 0
        }, n.sol = [], n
    }(e.Entity);
    e.Platform = n;
    var t = 0,
        i = 1,
        r = 2,
        o = 3,
        a = 4,
        s = 5,
        l = 6,
        c = function(c) {
            function u(n) {
                var t = c.call(this, n) || this;
                return (null == n.instance.width || void 0 == n.instance.width) && (n.instance.width = e.SceneMap.instance.xSizeTile), (null == n.instance.height || void 0 == n.instance.height) && (n.instance.height = e.SceneMap.instance.ySizeTile), n.instance.x -= e.mirlev ? n.instance.width - e.SceneMap.instance.xSizeTile : 0, t.box.ena = t.box.dra = !0, t.box.wid = e.SceneMap.instance.xSizeTile, t.box.hei = e.SceneMap.instance.ySizeTile, t.box.dat = t, e.SceneMap.instance.boxesSolids.push(t.box), t.xori = n.instance.x * Engine.Box.UNIT, t.yori = (n.instance.y - e.SceneMap.instance.ySizeTile) * Engine.Box.UNIT, t.xdes = t.xori + t.getProperty("xdis") * e.SceneMap.instance.xSizeTile * Engine.Box.UNIT * (e.mirlev ? -1 : 1), t.ydes = t.yori + t.getProperty("ydis") * e.SceneMap.instance.ySizeTile * Engine.Box.UNIT, t.velori = t.getProperty("velori") * Engine.Box.UNIT, t.veldes = t.getProperty("veldes") * Engine.Box.UNIT, t.stebeg = t.getProperty("stebeg"), t.steori = t.getProperty("steori"), t.stedes = t.getProperty("stedes"), t.box.pos[0] = t.xori, t.box.pos[1] = t.yori, t
            }
            return __extends(u, c), u.prototype.onReset = function() {
                this.box.pos[0] = this.xori,
                this.box.pos[1] = this.yori,
                this.sta = t,
                this.chi = [],
                this.hordraoff = 0,
                this.verdraoff = 0,
                this.oldhor = 0,
                this.oldver = 0,
                this.setsta(r)
            }, u.prototype.onMoveUpdate = function() {
                e.SceneFreezer.stoped || (this.cou--, this.xmov(), this.ymov(), this.chi = [], this.linsta())
            }, u.prototype.xmov = function() {
                if (this.sta == l) {
                    if (0 != this.xvelmov()) {
                        this.box.pos[0] += this.xvelmov();
                        for (var t = 0, i = this.chi; t < i.length; t++) {
                            var r = i[t],
                                o = r.cast(e.SceneMap.instance.boxesSolids, null, !0, this.xvelmov(), !1);
                            r.translate(o, !0, this.xvelmov(), !1)
                        }
                        var a = this.xvelmov() > 0 ? 1 : -1;
                        if (this.box.ena)
                            for (var s = 0, c = n.sol; s < c.length; s++) {
                                var u = c[s],
                                    o = this.box.collideAgainst(u, null, !0, 0, !1);
                                if (null != o) {
                                    var d = this.box.getDist(u, a, !0);
                                    o = u.cast(e.SceneMap.instance.boxesSolids, null, !0, -d, !1),
                                    u.translate(o, !0, -d, !1)
                                }
                            }
                    }
                } else if (0 != this.xmagmov()) {
                    this.box.pos[0] += this.xvelmov();
                    for (var p = 0, f = this.chi; p < f.length; p++) {
                        var r = f[p],
                            o = r.cast(e.SceneMap.instance.boxesSolids, null, !0, this.xvelmov(), !1);
                        r.translate(o, !0, this.xvelmov(), !1)
                    }
                    if (this.xdis -= this.xmagmov(), this.xdis <= 0) {
                        var h = this.xnex - this.box.pos[0];
                        if (this.box.pos[0] = this.xnex, this.xdis < 0)
                            for (var g = 0, $ = this.chi; g < $.length; g++) {
                                var r = $[g],
                                    o = r.cast(e.SceneMap.instance.boxesSolids, null, !0, h, !1);
                                r.translate(o, !0, h, !1)
                            }
                    }
                    var a = this.xdir > 0 ? 1 : -1;
                    if (this.box.ena)
                        for (var v = 0, m = n.sol; v < m.length; v++) {
                            var u = m[v],
                                o = this.box.collideAgainst(u, null, !0, 0, !1);
                            if (null != o) {
                                var d = this.box.getDist(u, a, !0);
                                o = u.cast(e.SceneMap.instance.boxesSolids, null, !0, -d, !1),
                                u.translate(o, !0, -d, !1)
                            }
                        }
                }
            }, u.prototype.xmagmov = function() {
                return this.xdis > this.xvel ? this.xvel : this.xdis
            }, u.prototype.xvelmov = function() {
                return this.sta == l ? this.xvel : this.xmagmov() * (this.xdir > 0 ? 1 : -1)
            }, u.prototype.ymov = function() {
                if (this.sta == l) {
                    if (0 != this.yvelmov()) {
                        this.box.pos[1] += this.yvelmov();
                        for (var t = 0, i = this.chi; t < i.length; t++) {
                            var r = i[t],
                                o = r.cast(e.SceneMap.instance.boxesSolids, null, !1, this.yvelmov(), !1);
                            r.translate(o, !1, this.yvelmov(), !1)
                        }
                        var a = this.yvelmov() > 0 ? 1 : -1;
                        if (this.box.ena)
                            for (var s = 0, c = n.sol; s < c.length; s++) {
                                var u = c[s],
                                    o = this.box.collideAgainst(u, null, !0, 0, !0);
                                if (null != o) {
                                    var d = this.box.getDist(u, a, !1);
                                    o = u.cast(e.SceneMap.instance.boxesSolids, null, !1, -d, !1),
                                    u.translate(o, !1, -d, !1)
                                }
                            }
                    }
                } else if (0 != this.ymagmov()) {
                    this.box.pos[1] += this.yvelmov();
                    for (var p = 0, f = this.chi; p < f.length; p++) {
                        var r = f[p],
                            o = r.cast(e.SceneMap.instance.boxesSolids, null, !1, this.yvelmov(), !1);
                        r.translate(o, !1, this.yvelmov(), !1)
                    }
                    if (this.ydis -= this.ymagmov(), this.ydis <= 0) {
                        var h = this.ynex - this.box.pos[1];
                        if (this.box.pos[1] = this.ynex, this.ydis < 0)
                            for (var g = 0, $ = this.chi; g < $.length; g++) {
                                var r = $[g],
                                    o = r.cast(e.SceneMap.instance.boxesSolids, null, !1, h, !1);
                                r.translate(o, !1, h, !1)
                            }
                    }
                    var a = this.ydir > 0 ? 1 : -1;
                    if (this.box.ena)
                        for (var v = 0, m = n.sol; v < m.length; v++) {
                            var u = m[v],
                                o = this.box.collideAgainst(u, null, !0, 0, !0);
                            if (null != o) {
                                var d = this.box.getDist(u, a, !1);
                                o = u.cast(e.SceneMap.instance.boxesSolids, null, !1, -d, !1),
                                u.translate(o, !1, -d, !1)
                            }
                        }
                }
            }, u.prototype.ymagmov = function() {
                return this.ydis > this.yvel ? this.yvel : this.ydis
            }, u.prototype.yvelmov = function() {
                return this.sta == l ? this.yvel : this.ymagmov() * (this.ydir > 0 ? 1 : -1)
            }, u.prototype.linsta = function() {
                switch (this.sta) {
                case r:
                    if (this.cou <= 0) {
                        this.setsta(o);
                        return
                    }
                    break;
                case o:
                    if (this.xdis <= 0 && this.ydis <= 0) {
                        this.setsta(a);
                        return
                    }
                    break;
                case a:
                    if (this.cou <= 0) {
                        this.setsta(s);
                        return
                    }
                    break;
                case s:
                    if (this.xdis <= 0 && this.ydis <= 0) {
                        this.setsta(r);
                        return
                    }
                }
            }, u.prototype.setidl = function() {
                this.xdis = 0,
                this.ydis = 0,
                this.xdir = 0,
                this.ydir = 0,
                this.xvel = 0,
                this.yvel = 0
            }, u.prototype.setmov = function() {
                this.xdis = this.xnex - this.box.pos[0],
                this.ydis = this.ynex - this.box.pos[1];
                var e = Math.sqrt(this.xdis * this.xdis + this.ydis * this.ydis);
                this.xdir = this.xdis / e,
                this.ydir = this.ydis / e,
                this.xvel = (this.ori ? this.veldes : this.velori) * this.xdir * (this.xdir < 0 ? -1 : 1),
                this.yvel = (this.ori ? this.veldes : this.velori) * this.ydir * (this.ydir < 0 ? -1 : 1),
                this.xdis *= this.xdis < 0 ? -1 : 1,
                this.ydis *= this.ydis < 0 ? -1 : 1
            }, u.prototype.setsta = function(e) {
                this.exista(),
                this.entsta(e)
            }, u.prototype.exista = function() {
                this.sta
            }, u.prototype.entsta = function(e) {
                var n = this.sta;
                switch (this.sta = e, this.sta) {
                case i:
                    this.setidl();
                    break;
                case r:
                    this.ori = !0,
                    this.cou = n == i || n == t ? this.stebeg : this.steori,
                    this.setidl();
                    break;
                case o:
                    this.xnex = this.xdes,
                    this.ynex = this.ydes,
                    this.setmov();
                    break;
                case a:
                    this.ori = !1,
                    this.cou = this.stedes,
                    this.setidl();
                    break;
                case s:
                    this.xnex = this.xori,
                    this.ynex = this.yori,
                    this.setmov()
                }
            }, u.prototype.onPlatformTimePreUpdate = function() {
                this.oldhor = this.box.pos[0],
                this.oldver = this.box.pos[1],
                this.hordraoff = this.xvelmov() * Engine.System.stepExtrapolation * (e.SceneFreezer.stoped ? 0 : 1) / Engine.Box.UNIT,
                this.verdraoff = this.yvelmov() * Engine.System.stepExtrapolation * (e.SceneFreezer.stoped ? 0 : 1) / Engine.Box.UNIT,
                this.box.hor += this.hordraoff,
                this.box.ver += this.verdraoff
            }, u.prototype.onDrawObjects = function() {}, u.prototype.onFinalTimeUpdate = function() {
                this.box.pos[0] = this.oldhor,
                this.box.pos[1] = this.oldver
            }, u.prototype.onClearScene = function() {
                n.sol = []
            }, u.prototype.setfre = function() {
                this.xvel = 0,
                this.yvel = 0,
                this.sta = l
            }, u
        }(n);
    e.MovingPlatform = c;
    var u = function(n) {
        function t(t, i, r) {
            void 0 === r && (r = 0);
            var o = n.call(this, t) || this;
            return o.spr = [], o.off = 0, o.wid = t.instance.width / e.SceneMap.instance.xSizeTile, o.hei = t.instance.height / e.SceneMap.instance.ySizeTile, o.off = r, o.fix(i), o
        }
        return __extends(t, n), t.prototype.fix = function(n) {
            for (var t = 0; t < this.wid; t += 1)
                for (var i = 0; i < this.hei; i += 1) {
                    var r = new Engine.Sprite;
                    r.ena = !0,
                    1 == this.wid && 1 == this.hei ? n[16 * this.off + 0].applyToSprite(r) : 1 == this.wid ? 0 == i ? n[16 * this.off + 4].applyToSprite(r) : i == this.hei - 1 ? n[16 * this.off + 12].applyToSprite(r) : n[16 * this.off + 8].applyToSprite(r) : 1 == this.hei ? 0 == t ? n[16 * this.off + 1].applyToSprite(r) : t == this.wid - 1 ? n[16 * this.off + 3].applyToSprite(r) : n[16 * this.off + 2].applyToSprite(r) : 0 == t && 0 == i ? n[16 * this.off + 5].applyToSprite(r) : 0 == t && i == this.hei - 1 ? n[16 * this.off + 13].applyToSprite(r) : t == this.wid - 1 && 0 == i ? n[16 * this.off + 7].applyToSprite(r) : t == this.wid - 1 && i == this.hei - 1 ? n[16 * this.off + 15].applyToSprite(r) : 0 == t ? n[16 * this.off + 9].applyToSprite(r) : t == this.wid - 1 ? n[16 * this.off + 11].applyToSprite(r) : 0 == i ? n[16 * this.off + 6].applyToSprite(r) : i == this.hei - 1 ? n[16 * this.off + 14].applyToSprite(r) : n[16 * this.off + 10].applyToSprite(r),
                    r.horoff = t * e.SceneMap.instance.xSizeTile,
                    r.veroff = i * e.SceneMap.instance.ySizeTile,
                    this.spr.push(r)
                }
            this.box.wid = this.wid * e.SceneMap.instance.xSizeTile,
            this.box.hei = this.hei * e.SceneMap.instance.ySizeTile,
            this.box.veroff -= (this.hei - 1) * e.SceneMap.instance.ySizeTile
        }, t.prototype.onDrawPlatforms = function() {
            this.dracurpla()
        }, t.prototype.dracurpla = function() {
            for (var e = 0, n = this.spr; e < n.length; e++) {
                var t = n[e];
                t.hor = this.box.hor,
                t.ver = this.box.ver + this.box.veroff,
                t.render()
            }
            this.box.render()
        }, t
    }(c);
    e.AutoPlatform = u
}(gam || (gam = {})),
function(e) {
    e.addAction("configure", function() {
        n = e.FrameSelector.complex("defpla", e.Resources.tex[3], 514, 360)
    });
    var n,
        t = function(t) {
            function i(i) {
                return t.call(this, i, n, e.Level.practice ? 1 : 0) || this
            }
            return __extends(i, t), i.mak = function(e) {
                new i(e)
            }, i
        }(e.AutoPlatform);
    e.DefaultAutoPlatform = t
}(gam || (gam = {})),
function(e) {
    var n = function(n) {
        function t(t) {
            var i = n.call(this, t) || this;
            return (null == t.instance.width || void 0 == t.instance.width) && (t.instance.width = e.SceneMap.instance.xSizeTile), (null == t.instance.height || void 0 == t.instance.height) && (t.instance.height = e.SceneMap.instance.ySizeTile), console.log("plawid: " + t.instance.width), t.instance.x -= e.mirlev ? t.instance.width - e.SceneMap.instance.xSizeTile : 0, i.box.ena = i.box.dra = !0, i.box.wid = e.SceneMap.instance.xSizeTile, i.box.hei = e.SceneMap.instance.ySizeTile, i.box.dat = i, e.SceneMap.instance.boxesSolids.push(i.box), i.box.pos[0] = i.def.instance.x * Engine.Box.UNIT, i.box.pos[1] = (i.def.instance.y - e.SceneMap.instance.ySizeTile) * Engine.Box.UNIT, i
        }
        return __extends(t, n), t.prototype.onReset = function() {
            this.box.pos[0] = this.def.instance.x * Engine.Box.UNIT,
            this.box.pos[1] = (this.def.instance.y - e.SceneMap.instance.ySizeTile) * Engine.Box.UNIT,
            this.chi = [],
            this.hordraoff = 0,
            this.verdraoff = 0,
            this.oldhor = 0,
            this.oldver = 0,
            this.xvel = 0,
            this.yvel = 0
        }, t.prototype.onMoveUpdate = function() {
            e.SceneFreezer.stoped || (this.xmov(), this.ymov(), this.chi = [])
        }, t.prototype.xmov = function() {
            if (0 != this.xvelmov()) {
                this.box.pos[0] += this.xvelmov();
                for (var n = 0, t = this.chi; n < t.length; n++) {
                    var i = t[n],
                        r = i.cast(e.SceneMap.instance.boxesSolids, null, !0, this.xvelmov(), !1);
                    i.translate(r, !0, this.xvelmov(), !1)
                }
                var o = this.xvelmov() > 0 ? 1 : -1;
                if (this.box.ena)
                    for (var a = 0, s = e.Platform.sol; a < s.length; a++) {
                        var l = s[a],
                            r = this.box.collideAgainst(l, null, !0, 0, !1);
                        if (null != r) {
                            var c = this.box.getDist(l, o, !0);
                            r = l.cast(e.SceneMap.instance.boxesSolids, null, !0, -c, !1),
                            l.translate(r, !0, -c, !1)
                        }
                    }
            }
        }, t.prototype.xvelmov = function() {
            return this.xvel
        }, t.prototype.ymov = function() {
            if (0 != this.yvelmov()) {
                this.box.pos[1] += this.yvelmov();
                for (var n = 0, t = this.chi; n < t.length; n++) {
                    var i = t[n],
                        r = i.cast(e.SceneMap.instance.boxesSolids, null, !1, this.yvelmov(), !1);
                    i.translate(r, !1, this.yvelmov(), !1)
                }
                var o = this.yvelmov() > 0 ? 1 : -1;
                if (this.box.ena)
                    for (var a = 0, s = e.Platform.sol; a < s.length; a++) {
                        var l = s[a],
                            r = this.box.collideAgainst(l, null, !0, 0, !0);
                        if (null != r) {
                            var c = this.box.getDist(l, o, !1);
                            r = l.cast(e.SceneMap.instance.boxesSolids, null, !1, -c, !1),
                            l.translate(r, !1, -c, !1)
                        }
                    }
            }
        }, t.prototype.yvelmov = function() {
            return this.yvel
        }, t.prototype.onPlatformTimePreUpdate = function() {
            this.oldhor = this.box.pos[0],
            this.oldver = this.box.pos[1],
            this.hordraoff = this.xvelmov() * Engine.System.stepExtrapolation * (e.SceneFreezer.stoped ? 0 : 1) / Engine.Box.UNIT,
            this.verdraoff = this.yvelmov() * Engine.System.stepExtrapolation * (e.SceneFreezer.stoped ? 0 : 1) / Engine.Box.UNIT,
            this.box.hor += this.hordraoff,
            this.box.ver += this.verdraoff
        }, t.prototype.onFinalTimeUpdate = function() {
            this.box.pos[0] = this.oldhor,
            this.box.pos[1] = this.oldver
        }, t
    }(e.Platform);
    e.FreePlatform = n
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            for (var t = 0, i = 1; i <= e.maxlev; i++)
                t += "0" != e.dataLevels[i] && "1" != e.dataLevels[i] ? 1 : 0;
            var r = Math.floor(20 * t / e.maxlev);
            t = 0;
            for (var i = 1; i <= e.maxlev; i++)
                t += "3" == e.dataLevels[i] ? 1 : "4" == e.dataLevels[i] ? 2 : 0;
            return r += Math.floor(10 * t / e.maxlev), r += e.recordSpeedrun > 0 && e.recordSpeedrun <= e.defRecordSpeedrun ? 12 : 0, r += n.medcou(0) + n.medcou(1) + n.medcou(2), r += n.medcou(3), r = 0 == r && "2" == e.dataLevels[1] ? 1 : r
        }
        function i() {
            return t() >= r()
        }
        function r() {
            return 90
        }
        function o() {
            for (var e = 0; e < n.val.length; e++)
                if (n.obt[e])
                    return !0;
            return !1
        }
        function a(e) {
            for (var t = 0, i = 0; i < n.val.length; i++)
                t += n.val[i] == e && n.obt[i] ? 1 : 0;
            return t
        }
        function s(e) {
            for (var t = 0, i = 0; i < n.val.length; i++)
                t += n.val[i] == e ? 1 : 0;
            return t
        }
        function l(e, n, t) {
            void 0 === n && (n = !0),
            void 0 === t && (t = !0);
            var i = a(e),
                r = s(e);
            return ["$", "&", "*", ";", "@", "[", "]", "^"][e + (n ? 4 : 0)] + " " + (i < 10 ? "0" : "") + i + (t ? "/" + (r < 10 ? "0" : "") + r : "")
        }
        function c() {
            return t() >= 100
        }
        function u(e) {
            return e
        }
        n.val = [],
        n.top = [],
        n.bot = [],
        n.con = [],
        n.obt = [],
        n.awa = [],
        n.comval = t,
        n.glaunl = i,
        n.glarat = r,
        n.hasmed = o,
        n.medcou = a,
        n.maxmed = s,
        n.medstr = l,
        n.comall = c,
        n.valind = u
    }(n = e.meddat || (e.meddat = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.fra = [];
        var t = function(e) {
                function n() {
                    var n = null !== e && e.apply(this, arguments) || this;
                    return n.len = 14, n
                }
                return __extends(n, e), n.prototype.inispr = function(n) {
                    e.prototype.inispr.call(this, n),
                    n.arr[10].red = this.higred,
                    n.arr[10].gre = this.higgre,
                    n.arr[10].blu = this.higblu,
                    n.arr[10].hei = 1,
                    n.arr[11].red = this.outred,
                    n.arr[11].gre = this.outgre,
                    n.arr[11].blu = this.outblu,
                    n.arr[11].hei = 1,
                    n.arr[12].red = this.outred,
                    n.arr[12].gre = this.outgre,
                    n.arr[12].blu = this.outblu,
                    n.arr[12].hei = 1
                }, n.prototype.setwid = function(n) {
                    n.arr[10].wid = n.wid - 4,
                    n.arr[10].horoff = 2,
                    n.arr[11].wid = n.wid - 2,
                    n.arr[11].horoff = 1,
                    n.arr[12].wid = n.wid - 2,
                    n.arr[12].horoff = 1,
                    n.arr[13].horoff = 3,
                    e.prototype.setwid.call(this, n)
                }, n.prototype.sethei = function(n) {
                    n.arr[10].hei = 1,
                    n.arr[10].veroff = 12,
                    n.arr[11].hei = 1,
                    n.arr[11].veroff = 11,
                    n.arr[12].hei = 1,
                    n.arr[12].veroff = 13,
                    n.arr[13].veroff = 15,
                    e.prototype.sethei.call(this, n)
                }, n.prototype.dra = function(n) {
                    e.prototype.dra.call(this, n),
                    n.arr[10].render(),
                    n.arr[11].render(),
                    n.arr[12].render(),
                    n.arr[13].render()
                }, n
            }(e.diarul),
            i = new e.diaspr,
            r = new t,
            o = 0,
            a = -61,
            s = -5,
            l = 20,
            c = 0,
            u = 0,
            d = 0,
            p = 15,
            f = 0,
            h = .05,
            g = null,
            $ = null,
            v = null;
        function m(e) {
            c = e,
            i.setver(c),
            g.yAligned = c - 36.5 + 2 + 4 + 2,
            $.yAligned = c - 36.5 + 2 + 4 + 10 + 2 + 2 + ("" == v.str ? 4 : 0) - 1 + 2,
            v.yAligned = $.yAligned + 10 - 2;
            var n = 2 * Math.abs(c - a);
            n /= Math.abs(s - a),
            _(n = n > 1 ? 1 : n)
        }
        function _(e) {
            u = e,
            i.setalp(u),
            g.setRGBA(1, 1, 1, u),
            $.setRGBA(1, 1, 1, u),
            v.setRGBA(1, 1, 1, u)
        }
        function x() {
            null != g && (Engine.System.addListenersFrom(n), Engine.System.addListenersFrom(g), Engine.System.addListenersFrom($), Engine.System.addListenersFrom(v), A())
        }
        function S(t) {
            if (void 0 === t && (t = !0), !e.pla.tas.req) {
                f = -1;
                for (var r = 0; r < e.meddat.con.length; r++)
                    !e.meddat.awa[r] && void 0 != e.meddat.con[r] && null != e.meddat.con[r] && (e.meddat.obt[r] = e.meddat.obt[r] || t && e.meddat.con[r](), f = -1 != f ? f : e.meddat.obt[r] ? r : f);
                if (!(f < 0)) {
                    if (!e.suiunlgui.cheunl() && e.Level.speedrun && e.Level.index != e.maxlev && e.Level.nextSceneClass != e.SpeedrunMenu.cla && e.Level.nextSceneClass != e.LastScene && "reset" != e.Level.nextSceneClass) {
                        for (var s = e.Level.index != e.maxlev, r = 0; r < e.speresind.length && s; r++)
                            e.Level.nextIndex == e.speresind[r] && (s = !1);
                        if (s)
                            return
                    }
                    e.meddat.awa[f] = !0,
                    g.str = (0 == e.meddat.val[f] ? "BRONZE" : 1 == e.meddat.val[f] ? "SILVER" : 2 == e.meddat.val[f] ? "GOLD" : "PLATINUM") + " MEDAL " + (e.meddat.valind(f) + 1) + " EARNED!!",
                    $.str = e.meddat.top[f](),
                    v.str = e.meddat.bot[f](),
                    n.fra[e.meddat.val[f] + 4].applyToSprite(i.arr[13]);
                    var l = i.arr[13].wid + 5 + 4;
                    l += $.bounds.wid > v.bounds.wid ? $.bounds.wid : v.bounds.wid;
                    var c = g.bounds.wid + 5 + 4 + 4;
                    i.setwid(l > c ? l : c),
                    i.sethoroff(-(.5 * i.wid)),
                    i.sethei(i.hei),
                    l = i.wid - 9 - i.arr[13].wid,
                    l *= .5,
                    $.xAligned = v.xAligned = i.arr[13].hor + i.arr[13].wid + i.arr[13].horoff + 2 + l,
                    _(0),
                    m(a),
                    _(1),
                    o = 1,
                    d = 0,
                    t || e.savedat()
                }
            }
        }
        function A() {
            (0 == o || 5 == o) && S(!1)
        }
        function y() {
            switch (o) {
            case 1:
                if (m(c + p), c < s + l)
                    break;
                m(s + l),
                o = 2;
                break;
            case 2:
                if (m(c - .5 * p), c > s)
                    break;
                m(s),
                o = 3;
                break;
            case 3:
                if (++d < 50)
                    break;
                o = 4;
                break;
            case 4:
                if (_(u - h), u > 0 || (_(0), o = 5, e.suiunlgui.act() || e.Scene.nextSceneClass == e.Level || "reset" == e.Scene.nextSceneClass || null != e.Level.instance && null == e.Scene.nextSceneClass))
                    break;
                A()
            }
        }
        function E() {
            return o >= 1 && o <= 4
        }
        function b() {
            i.dra(),
            g.dra(),
            $.dra(),
            v.dra()
        }
        function w() {
            var e = c,
                n = u;
            switch (o) {
            case 0:
                break;
            case 1:
                m(c + p * Engine.System.stepExtrapolation),
                c > s + l && m(s + l),
                b(),
                m(e);
                break;
            case 2:
                m(c - .5 * p * Engine.System.stepExtrapolation),
                c < s && m(s),
                b(),
                m(e);
                break;
            case 4:
                _(u - h * Engine.System.stepExtrapolation),
                u < 0 && _(0),
                b(),
                _(n);
                break;
            default:
                b()
            }
        }
        e.addAction("configure", function() {
            n.fra = e.FrameSelector.complex("achdia", e.Resources.tex[1], 0, 704),
            (g = new Utils.Text(!1)).aut = !1,
            g.enabled = !0,
            g.pinned = !0,
            g.scale = .25,
            g.xAlignView = Utils.AnchorAlignment.MIDDLE,
            g.yAlignView = Utils.AnchorAlignment.MIDDLE,
            g.str = "",
            g.font = e.FontManager.ena,
            ($ = new Utils.Text(!1)).aut = !1,
            $.enabled = !0,
            $.pinned = !0,
            $.scale = .25,
            $.xAlignView = Utils.AnchorAlignment.MIDDLE,
            $.yAlignView = Utils.AnchorAlignment.MIDDLE,
            $.str = "",
            $.font = e.FontManager.ena,
            (v = new Utils.Text(!1)).aut = !1,
            v.enabled = !0,
            v.pinned = !0,
            v.scale = .25,
            v.xAlignView = Utils.AnchorAlignment.MIDDLE,
            v.yAlignView = Utils.AnchorAlignment.MIDDLE,
            v.str = "",
            v.font = e.FontManager.ena,
            r.cop(e.diaruldef),
            i.setrul(r),
            i.ena = !0,
            i.pin = !0,
            i.setwid(118),
            i.sethei(35),
            i.setveroff(-i.hei),
            m(a),
            _(0)
        }),
        n.mak = x,
        n.cheunl = S,
        n.cheawa = A,
        n.onStepUpdate = y,
        n.act = E,
        n.onDrawOrientationUI = w
    }(n = e.meddia || (e.meddia = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        var t,
            i,
            r,
            o,
            a,
            s,
            l,
            c,
            u,
            d,
            p,
            f,
            h,
            g = function(t) {
                function i() {
                    var e = t.call(this) || this;
                    return n.ins = e, L(), e
                }
                return __extends(i, t), i.prototype.onDrawSceneSky = function() {
                    t.prototype.onDrawSceneSky.call(this)
                }, i.prototype.onDrawSceneMap = function() {
                    e.skyfil.drafil(),
                    e.skyfil.drabac(),
                    t.prototype.onDrawSceneMap.call(this)
                }, i.prototype.onDrawBubblesDialog = function() {
                    _.dra(),
                    x.dra(),
                    S.dra(),
                    y.dra(),
                    E.dra(),
                    b.dra()
                }, i.prototype.onTimeUpdate = function() {
                    Engine.Renderer.camera(.5 * e.SceneMap.instance.xSizeMap, .5 * e.SceneMap.instance.ySizeMap)
                }, i
            }(e.SceneMap);
        n.cla = g;
        var $ = function(e) {
                function n() {
                    var n = null !== e && e.apply(this, arguments) || this;
                    return n.len = 14, n
                }
                return __extends(n, e), n.prototype.inispr = function(n) {
                    e.prototype.inispr.call(this, n),
                    n.arr[10].red = this.higred,
                    n.arr[10].gre = this.higgre,
                    n.arr[10].blu = this.higblu,
                    n.arr[10].wid = 1,
                    n.arr[11].red = this.outred,
                    n.arr[11].gre = this.outgre,
                    n.arr[11].blu = this.outblu,
                    n.arr[11].wid = 1,
                    n.arr[12].red = this.outred,
                    n.arr[12].gre = this.outgre,
                    n.arr[12].blu = this.outblu,
                    n.arr[12].wid = 1
                }, n.prototype.setwid = function(n) {
                    n.arr[10].wid = 1,
                    n.arr[10].horoff = 16,
                    n.arr[11].wid = 1,
                    n.arr[11].horoff = 15,
                    n.arr[12].wid = 1,
                    n.arr[12].horoff = 17,
                    n.arr[13].horoff = 19,
                    e.prototype.setwid.call(this, n)
                }, n.prototype.sethei = function(n) {
                    n.arr[10].hei = n.hei - 4,
                    n.arr[10].veroff = 2,
                    n.arr[11].hei = n.hei - 2,
                    n.arr[11].veroff = 1,
                    n.arr[12].hei = n.hei - 2,
                    n.arr[12].veroff = 1,
                    n.arr[13].veroff = 3,
                    e.prototype.sethei.call(this, n)
                }, n.prototype.dra = function(n) {
                    e.prototype.dra.call(this, n),
                    n.arr[10].render(),
                    n.arr[11].render(),
                    n.arr[12].render(),
                    n.arr[13].render()
                }, n
            }(e.diarul),
            v = new $,
            m = new $,
            _ = new e.diaspr;
        _.wid = 34,
        _.hei = 14,
        _.horoff = -(.5 * _.wid),
        _.veroff = -(.5 * _.hei),
        _.ver = 49;
        var x = new e.diaspr;
        x.wid = 34,
        x.hei = 14,
        x.horoff = -(.5 * x.wid),
        x.veroff = -(.5 * x.hei),
        x.hor = -39,
        x.ver = _.ver;
        var S = new e.diaspr;
        S.wid = 34,
        S.hei = 14,
        S.horoff = -(.5 * S.wid),
        S.veroff = -(.5 * S.hei),
        S.hor = -x.hor,
        S.ver = _.ver;
        var A = 133,
            y = new e.diaspr;
        y.ena = !0,
        y.pin = !0,
        y.wid = A,
        y.hei = 23,
        y.horoff = -(.5 * y.wid),
        y.ver = -33;
        var E = new e.diaspr;
        E.ena = !0,
        E.pin = !0,
        E.wid = y.wid,
        E.hei = y.hei,
        E.horoff = -(.5 * E.wid),
        E.ver = y.ver + y.hei + 2;
        var b = new e.diaspr;
        b.ena = !0,
        b.pin = !0,
        b.wid = y.wid,
        b.hei = y.hei,
        b.horoff = -(.5 * b.wid),
        b.ver = E.ver + E.hei + 2;
        var w = 0,
            T = 0;
        function L() {
            n.ins.stepsWait = e.STEPS_CHANGE_SCENE,
            e.SceneFade.speed = e.SceneFade.DEFAULT,
            R(),
            D(),
            new e.MusicButton,
            new e.SoundButton,
            e.makrewbut(),
            n.ins.loadMap(e.Resources.PATH_MAP_LEVEL_SELECTION),
            e.skyfil.mak(),
            new e.AudioFrame,
            T = e.meddat.val.length / 3,
            U()
        }
        function R() {
            (t = new e.diabut(_)).control.listener = e.LevelSelection,
            t.text.font = e.FontManager.ena,
            t.text.scale = .25,
            t.text.enabled = !0,
            t.text.pinned = !0,
            t.text.str = "BACK",
            t.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            t.text.xAlignView = Utils.AnchorAlignment.MIDDLE,
            t.text.yAlignBounds = Utils.AnchorAlignment.START,
            t.text.yAlignView = Utils.AnchorAlignment.MIDDLE,
            t.text.xAligned = t.dia.hor,
            t.text.yAligned = t.dia.ver,
            t.text.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            t.control.useKeyboard = !0,
            t.control.keys = [Engine.Keyboard.ESC, "esc", "Esc", "ESC"],
            t.control.onPressedDelegate = function() {
                n.ins.stepsWait = 0,
                n.ins.nextSceneClass = e.Level.practice ? e.SpeedrunMenu.cla : e.maimen.cla,
                r.control.enabled = !1,
                i.control.enabled = !1,
                t.control.enabled = !1
            },
            (i = new e.diabut(x)).control.listener = e.LevelSelection,
            i.text.font = e.FontManager.ena,
            i.text.scale = .25,
            i.text.enabled = !0,
            i.text.pinned = !0,
            i.text.str = ">",
            i.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            i.text.xAlignView = Utils.AnchorAlignment.MIDDLE,
            i.text.yAlignBounds = Utils.AnchorAlignment.START,
            i.text.yAlignView = Utils.AnchorAlignment.MIDDLE,
            i.text.xAligned = i.dia.hor - .125,
            i.text.yAligned = i.dia.ver,
            i.text.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            i.arrows.yOffset -= .5,
            i.arrows.enabled = !1,
            i.control.onSelectionStartDelegate = function() {
                i.text.str = ">>>"
            },
            i.control.onSelectionEndDelegate = function() {
                i.text.str = ">"
            },
            i.control.onPressedDelegate = function() {
                w = -1 == --w ? T - 1 : w,
                U(),
                i.text.str = ">>>"
            },
            (r = new e.diabut(S)).control.listener = e.LevelSelection,
            r.text.font = e.FontManager.ena,
            r.text.scale = .25,
            r.text.enabled = !0,
            r.text.pinned = !0,
            r.text.str = "<",
            r.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            r.text.xAlignView = Utils.AnchorAlignment.MIDDLE,
            r.text.yAlignBounds = Utils.AnchorAlignment.START,
            r.text.yAlignView = Utils.AnchorAlignment.MIDDLE,
            r.text.xAligned = r.dia.hor + .125,
            r.text.yAligned = r.dia.ver,
            r.text.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            r.arrows.yOffset -= .5,
            r.arrows.enabled = !1,
            r.control.onSelectionStartDelegate = function() {
                r.text.str = "<<<"
            },
            r.control.onSelectionEndDelegate = function() {
                r.text.str = "<"
            },
            r.control.onPressedDelegate = function() {
                w = ++w == T ? 0 : w,
                U(),
                r.text.str = "<<<"
            }
        }
        function D() {
            for (var n = 0, t = 0, i = 0; i < e.meddat.val.length; i++)
                n += 0 == e.meddat.val[i] && e.meddat.obt[i] ? 1 : 0,
                t += 0 == e.meddat.val[i] ? 1 : 0;
            for (var r = 0, g = 0, i = 0; i < e.meddat.val.length; i++)
                r += 1 == e.meddat.val[i] && e.meddat.obt[i] ? 1 : 0,
                g += 1 == e.meddat.val[i] ? 1 : 0;
            for (var $ = 0, v = 0, i = 0; i < e.meddat.val.length; i++)
                $ += 2 == e.meddat.val[i] && e.meddat.obt[i] ? 1 : 0,
                v += 2 == e.meddat.val[i] ? 1 : 0;
            (h = new Utils.Text).font = e.FontManager.fla,
            h.scale = .25,
            h.enabled = !0,
            h.pinned = !0,
            h.str = e.meddat.medstr(0, !1) + " - " + e.meddat.medstr(1, !1) + " - " + e.meddat.medstr(2, !1) + " - " + e.meddat.medstr(3, !1),
            h.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            h.xAlignView = Utils.AnchorAlignment.MIDDLE,
            h.yAlignBounds = Utils.AnchorAlignment.START,
            h.yAlignView = Utils.AnchorAlignment.MIDDLE,
            h.xAligned = 0,
            h.yAligned = -41,
            (o = new Utils.Text).font = e.FontManager.fla,
            o.scale = .25,
            o.enabled = !0,
            o.pinned = !0,
            o.str = "01",
            o.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            o.xAlignView = Utils.AnchorAlignment.MIDDLE,
            o.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            o.yAlignView = Utils.AnchorAlignment.MIDDLE,
            o.xAligned = -58,
            o.yAligned = y.ver + .5 * y.hei,
            (a = new Utils.Text).font = e.FontManager.fla,
            a.scale = .25,
            a.enabled = !0,
            a.pinned = !0,
            a.str = "CLEAR THE GAME",
            a.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            a.xAlignView = Utils.AnchorAlignment.MIDDLE,
            a.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            a.yAlignView = Utils.AnchorAlignment.MIDDLE,
            a.xAligned = 18,
            a.yAligned = y.ver + 8.5,
            (s = new Utils.Text).font = e.FontManager.fla,
            s.scale = .25,
            s.enabled = !0,
            s.pinned = !0,
            s.str = "WITH A CAT AND A DOG",
            s.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            s.xAlignView = Utils.AnchorAlignment.MIDDLE,
            s.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            s.yAlignView = Utils.AnchorAlignment.MIDDLE,
            s.xAligned = 18,
            s.yAligned = y.ver + 16.5,
            (l = new Utils.Text).font = e.FontManager.fla,
            l.scale = .25,
            l.enabled = !0,
            l.pinned = !0,
            l.str = "02",
            l.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            l.xAlignView = Utils.AnchorAlignment.MIDDLE,
            l.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            l.yAlignView = Utils.AnchorAlignment.MIDDLE,
            l.xAligned = -58,
            l.yAligned = E.ver + .5 * E.hei,
            (c = new Utils.Text).font = e.FontManager.fla,
            c.scale = .25,
            c.enabled = !0,
            c.pinned = !0,
            c.str = "CLEAR THE GAME",
            c.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            c.xAlignView = Utils.AnchorAlignment.MIDDLE,
            c.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            c.yAlignView = Utils.AnchorAlignment.MIDDLE,
            c.xAligned = 18,
            c.yAligned = E.ver + 8.5,
            (u = new Utils.Text).font = e.FontManager.fla,
            u.scale = .25,
            u.enabled = !0,
            u.pinned = !0,
            u.str = "WITH A CAT AND A DOG",
            u.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            u.xAlignView = Utils.AnchorAlignment.MIDDLE,
            u.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            u.yAlignView = Utils.AnchorAlignment.MIDDLE,
            u.xAligned = 18,
            u.yAligned = E.ver + 16.5,
            (d = new Utils.Text).font = e.FontManager.fla,
            d.scale = .25,
            d.enabled = !0,
            d.pinned = !0,
            d.str = "03",
            d.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            d.xAlignView = Utils.AnchorAlignment.MIDDLE,
            d.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            d.yAlignView = Utils.AnchorAlignment.MIDDLE,
            d.xAligned = -58,
            d.yAligned = b.ver + .5 * b.hei,
            (p = new Utils.Text).font = e.FontManager.fla,
            p.scale = .25,
            p.enabled = !0,
            p.pinned = !0,
            p.str = "CLEAR THE GAME",
            p.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            p.xAlignView = Utils.AnchorAlignment.MIDDLE,
            p.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            p.yAlignView = Utils.AnchorAlignment.MIDDLE,
            p.xAligned = 18,
            p.yAligned = b.ver + 8.5,
            (f = new Utils.Text).font = e.FontManager.fla,
            f.scale = .25,
            f.enabled = !0,
            f.pinned = !0,
            f.str = "WITH A CAT AND A DOG",
            f.xAlignBounds = Utils.AnchorAlignment.MIDDLE,
            f.xAlignView = Utils.AnchorAlignment.MIDDLE,
            f.yAlignBounds = Utils.AnchorAlignment.MIDDLE,
            f.yAlignView = Utils.AnchorAlignment.MIDDLE,
            f.xAligned = 18,
            f.yAligned = b.ver + 16.5
        }
        function U() {
            var n = 42,
                t = A - n;
            function i(t, i, r, o, a, s) {
                var l = e.meddat.obt[t];
                e.meddia.fra[e.meddat.val[t] + (l ? 4 : 0)].applyToSprite(i.arr[13]),
                i.setwid(r),
                i.sethoroff(-(.5 * r)),
                i.sethei(i.hei),
                o.str = (e.meddat.valind(t) + 1 < 10 ? "0" : "") + (e.meddat.valind(t) + 1),
                o.xAligned = i.hor + i.horoff + 6.5 + 2,
                a.xAligned = i.hor + i.horoff + n + (r - n) * .5 - 4,
                s.xAligned = a.xAligned,
                a.yAligned = i.ver + 8.5 + ("" == s.str ? 4 : 0) - 1,
                s.yAligned = i.ver + 16.5 - 1,
                i.setalp(1),
                i.setrul(v),
                o.font = e.FontManager.ena,
                a.font = e.FontManager.ena,
                s.font = e.FontManager.ena,
                l || (i.setalp(.3), i.setrul(m), o.font = e.FontManager.inc, a.font = e.FontManager.inc, s.font = e.FontManager.inc)
            }
            function r(n, t, i) {
                t.str = n >= 38 && !e.datpro[e.REWCOM] ? "UNLOCK AT " + e.meddat.glarat() + "%" : e.meddat.top[n](),
                i.str = n >= 38 && !e.datpro[e.REWCOM] ? "" : e.meddat.bot[n]()
            }
            function h(e) {
                t = t < e.bounds.wid ? e.bounds.wid : t
            }
            r(3 * w + 0, a, s),
            r(3 * w + 1, c, u),
            r(3 * w + 2, p, f),
            h(a),
            h(s),
            h(c),
            h(u),
            h(p),
            h(f),
            i(3 * w + 0, y, n + t, o, a, s),
            i(3 * w + 1, E, n + t, l, c, u),
            i(3 * w + 2, b, n + t, d, p, f)
        }
        e.addAction("configure", function() {
            _.setrul(e.diaruldef),
            x.setrul(e.diaruldef),
            S.setrul(e.diaruldef),
            v.cop(e.diaruldef),
            m.cop(e.diaruldef),
            y.setrul(v),
            E.setrul(v),
            b.setrul(v)
        })
    }(n = e.medsce || (e.medsce = {}))
}(gam || (gam = {})),
function(e) {
    var n = 0,
        t = 20,
        i = function(i) {
            function r() {
                var t = i.call(this) || this;
                return t.count = 0, t.actfra = !0, t.shotexact = !1, r.instance = t, t.text = new Utils.Text, t.text.font = e.FontManager.ena, t.text.scale = .25, t.text.enabled = !1, t.text.pinned = !0, t.text.str = "   PLEASE WAIT   ", t.text.xAlignBounds = Utils.AnchorAlignment.MIDDLE, t.text.xAlignView = Utils.AnchorAlignment.MIDDLE, t.text.yAlignBounds = Utils.AnchorAlignment.END, t.text.yAlignView = Utils.AnchorAlignment.END, t.text.xAligned = n, t.text.yAligned = -6, t.text.superFront = !0, t.red = e.SceneFade.instance.red, t.green = e.SceneFade.instance.green, t.blue = e.SceneFade.instance.blue, t.alpha = 0, t.sprite.setRGBA(t.red, t.green, t.blue, 0), t.maxAlpha = .5, t.speed = .0666666666666668, t
            }
            return __extends(r, i), Object.defineProperty(r, "blocked", {
                get: function() {
                    return 0 != r.instance.alpha
                },
                enumerable: !1,
                configurable: !0
            }), r.prototype.onStepUpdate = function() {
                this.actfra = !1,
                this.direction > 0 && !this.text.enabled && this.alpha > .05 || this.direction < 0 && this.text.enabled && this.alpha,
                this.text.enabled && (this.count += 1, this.count == t && (this.count = 0, "   PLEASE WAIT   " == this.text.str ? this.text.str = "  .PLEASE WAIT.  " : "  .PLEASE WAIT.  " == this.text.str ? this.text.str = " ..PLEASE WAIT.. " : " ..PLEASE WAIT.. " == this.text.str ? this.text.str = "...PLEASE WAIT..." : "...PLEASE WAIT..." == this.text.str && (this.text.str = "   PLEASE WAIT   ")), r.blocked || (this.text.enabled = !1))
            }, r.prototype.onDrawFade = function() {}, r.prototype.onDrawAdFade = function() {
                this.sprite.render()
            }, r.show = function(n) {
                void 0 === n && (n = !0),
                r.instance.shotexact = !0,
                0 == r.instance.alpha && (r.instance.alpha = .001),
                r.instance.sprite.setRGBA(r.instance.red, r.instance.green, r.instance.blue, r.instance.alpha),
                r.instance.text.enabled = !n,
                e.LevelPauseUI.instance.text.enabled = !1,
                r.instance.text.str = "   PLEASE WAIT   ",
                r.instance.count = 0,
                r.instance.direction = 1,
                r.instance.actfra = !0,
                n && (r.instance.shotexact = !0, setTimeout(function() {
                    r.instance.text.enabled = r.instance.shotexact
                }, 1e3 * r.shotextim))
            }, r.hide = function(n) {
                void 0 === n && (n = !1),
                r.instance.shotexact = !1,
                r.instance.speed = .0666666666666668,
                r.visible || r.instance.sprite.setRGBA(r.instance.red, r.instance.green, r.instance.blue, 1e-4),
                r.instance.actfra && (r.instance.text.enabled = !1, r.instance.sprite.setRGBA(r.instance.red, r.instance.green, r.instance.blue, 0)),
                r.instance.direction = -1,
                n || (e.SceneFade.instance.alpha = r.instance.alpha, r.instance.alpha = 0)
            }, r.prototype.onClearScene = function() {
                r.instance = null
            }, r.instance = null, r.visible = !0, r.shotextim = .2, r
        }(Utils.Fade);
    e.LevelAdLoader = i
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t) {
            n.def[n.cou] = t,
            n.makdef(n.cou),
            n.makbox(n.cou),
            n.makspr(n.cou),
            n.makani(n.cou),
            n.maksta(n.cou),
            0 == n.cou++ && Engine.System.addListenersFrom(e.pat)
        }
        function i(t, i) {
            return e.Entity.getDefProperty(n.def[t], i)
        }
        function r() {
            n.resbox(),
            n.resphy(),
            n.resspr(),
            n.respla(),
            n.ressto(),
            n.ressta()
        }
        function o() {
            n.stasta()
        }
        function a() {
            e.SceneFreezer.stoped || (n.movphy(), n.movpla())
        }
        function s() {
            e.SceneFreezer.stoped || n.ovefal()
        }
        function l(e, t, i) {
            n.fraani(e.dat, i)
        }
        function c() {
            e.SceneFreezer.stoped || (n.stesto(), n.stesta())
        }
        function u() {
            e.SceneFreezer.stoped || n.linsta()
        }
        function d() {
            e.SceneFreezer.stoped || (n.timpla(), n.timphy(), n.timspr())
        }
        function p() {
            n.draspr(),
            n.drabox()
        }
        function f() {
            n.clebox(),
            n.cou = 0
        }
        n.preserved = !1,
        n.def = [],
        n.cou = 0,
        n.mak = t,
        n.getpro = i,
        n.onReset = r,
        n.onStart = o,
        n.onMoveUpdate = a,
        n.onOverlapUpdate = s,
        n.onSetFrame = l,
        n.onStepUpdate = c,
        n.onStateLinkUpdate = u,
        n.onTimeUpdate = d,
        n.onDrawLance = p,
        n.onClearScene = f
    }(n = e.pat || (e.pat = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n(n) {
            e.ani[n] = new Utils.Animator,
            e.ani[n].owner = e.ani[n].listener = e,
            e.ani[n].fra = e.fra,
            e.ani[n].dat = n
        }
        function t(n, t) {
            t.applyToSprite(e.spr[n])
        }
        e.ani = [],
        e.makani = n,
        e.fraani = t
    }(n = e.pat || (e.pat = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t) {
            n.box[t] = new Engine.Box,
            n.box[t].dra = !0,
            n.box[t].dat = t,
            n.box[t].ind = 747,
            n.fra[0].applyToBox(n.box[t]),
            e.SceneMap.instance.boxesEnemies.push(n.box[t])
        }
        function i() {
            for (var e = 0; e < n.cou; e++)
                n.box[e].ena = !0,
                n.box[e].hor = n.def[e].instance.x,
                n.box[e].ver = n.def[e].instance.y
        }
        function r() {
            for (var e = 0; e < n.cou; e++)
                n.box[e].renderAt(n.hordrapos[e], n.verdrapos[e])
        }
        function o() {
            n.box = []
        }
        n.box = [],
        n.makbox = t,
        n.resbox = i,
        n.drabox = r,
        n.clebox = o
    }(n = e.pat || (e.pat = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t) {
            n.horfli[t] = e.mirlev ? !n.getpro(t, "horfli") : n.getpro(t, "horfli"),
            n.verfli[t] = n.getpro(t, "verfli"),
            n.def[n.cou].instance.x += e.SceneMap.instance.xSizeTile,
            n.def[n.cou].instance.y -= n.verfli[t] ? e.SceneMap.instance.ySizeTile : 0
        }
        n.horfli = [],
        n.verfli = [],
        n.makdef = t
    }(n = e.pat || (e.pat = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n() {
            for (var n = 0; n < e.cou; n++)
                if (e.box[n].ena && 0 != e.verhitdir[n])
                    for (var t = 0, i = e.verhit[n]; t < i.length; t++)
                        i[t].other.lab
        }
        e.ovefal = n
    }(n = e.pat || (e.pat = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        var t = 3,
            i = .1;
        n.horvel = [],
        n.vervel = [],
        n.grasca = [],
        n.gradir = [],
        n.hordravel = [],
        n.verdravel = [];
        var r = [],
            o = [];
        function a() {
            for (var e = 0; e < n.cou; e++)
                n.horvel[e] = 0,
                n.vervel[e] = 0,
                n.grasca[e] = 1,
                n.gradir[e] = n.verfli[e] ? -1 : 1,
                n.hordravel[e] = 0,
                n.verdravel[e] = 0,
                r[e] = 0,
                o[e] = 0,
                n.hordrapos[e] = n.def[e].instance.x,
                n.verdrapos[e] = n.def[e].instance.y,
                n.horhit[e] = null,
                n.verhit[e] = null,
                n.horhitdir[e] = 0,
                n.verhitdir[e] = 0
        }
        function s() {
            for (var r = 0; r < n.cou; r++)
                n.horhit[r] = n.box[r].cast(e.SceneMap.instance.boxesSolids, null, !0, n.horvel[r], !0, Engine.Box.LAYER_ALL),
                n.horhit[r] = n.box[r].cast(e.che.bod, n.horhit[r], !0, n.horvel[r], !0, Engine.Box.LAYER_ALL),
                n.box[r].translate(n.horhit[r], !0, n.horvel[r], !0),
                n.horhitdir[r] = null == n.horhit[r] ? 0 : n.horvel[r] < 0 ? -1 : 1,
                n.vervel[r] += i * n.grasca[r] * n.gradir[r],
                n.vervel[r] = Math.abs(n.vervel[r]) > t ? e.dir(n.vervel[r]) * t : n.vervel[r],
                n.verhit[r] = n.box[r].cast(e.SceneMap.instance.boxesSolids, null, !1, 0 == n.vervel[r] ? n.gradir[r] : n.vervel[r], 0 != n.vervel[r], Engine.Box.LAYER_ALL),
                n.vervel[r] > 0 && (n.verhit[r] = n.box[r].cast(e.SceneMap.instance.newOneWaySolids, n.verhit[r], !1, 0 == n.vervel[r] ? n.gradir[r] : n.vervel[r], 0 != n.vervel[r], Engine.Box.LAYER_ALL)),
                n.box[r].translate(n.verhit[r], !1, n.vervel[r], !0),
                n.verhitdir[r] = null == n.verhit[r] ? 0 : n.vervel[r] < 0 ? -1 : 1,
                n.vervel[r] = null != n.verhit[r] ? 0 : n.vervel[r]
        }
        function l() {
            for (var t = 0; t < n.cou; t++) {
                var i = n.box[t].getExtrapolation(e.SceneMap.instance.boxesSolids, n.horvel[t] + n.hordravel[t], n.vervel[t] + n.verdravel[t], !0);
                n.hordrapos[t] = i.x + r[t],
                n.verdrapos[t] = i.y + o[t],
                n.hordravel[t] = 0,
                n.verdravel[t] = 0,
                r[t] = 0,
                o[t] = 0
            }
        }
        n.hordrapos = [],
        n.verdrapos = [],
        n.horhit = [],
        n.verhit = [],
        n.horhitdir = [],
        n.verhitdir = [],
        n.resphy = a,
        n.movphy = s,
        n.timphy = l
    }(n = e.pat || (e.pat = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        var t = [];
        function i() {
            for (var e = 0; e < n.cou; e++)
                t[e] = null
        }
        function r() {
            for (var i = 0; i < n.cou; i++)
                if (n.verhitdir[i] == n.gradir[i]) {
                    for (var r = 0, o = n.verhit[i]; r < o.length; r++) {
                        var a = o[r],
                            s = null;
                        if (a.other.dat instanceof e.Platform && (s = a.other.dat, a.other.dat == t[i]))
                            break
                    }
                    t[i] = s,
                    null != t[i] && t[i].chi.push(n.box[i])
                } else
                    t[i] = null
        }
        function o() {
            for (var e = 0; e < n.cou; e++)
                null != t[e] && (n.hordravel[e] += t[e].xvelmov() / Engine.Box.UNIT, n.verdravel[e] += t[e].yvelmov() / Engine.Box.UNIT)
        }
        n.respla = i,
        n.movpla = r,
        n.timpla = o
    }(n = e.pat || (e.pat = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(e) {
            n.spr[e] = new Engine.Sprite
        }
        function i() {
            for (var e = 0; e < n.cou; e++)
                n.spr[e].ena = !0,
                n.spr[e].hor = n.def[e].instance.x,
                n.spr[e].ver = n.def[e].instance.y
        }
        function r() {
            for (var e = 0; e < n.cou; e++)
                n.spr[e].hormir = 0 == n.horvel[e] ? n.spr[e].hormir : n.horvel[e] < 0,
                n.spr[e].hor = n.hordrapos[e],
                n.spr[e].ver = n.verdrapos[e]
        }
        function o() {
            for (var e = 0; e < n.cou; e++)
                n.spr[e].render()
        }
        n.texind = 0,
        n.frahor = 0,
        n.fraver = 0,
        e.addAction("configure", function() {
            n.fra = e.FrameSelector.complex("pat", e.Resources.tex[n.texind], n.frahor, n.fraver)
        }),
        n.spr = [],
        n.makspr = t,
        n.resspr = i,
        n.timspr = r,
        n.draspr = o
    }(n = e.pat || (e.pat = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n(n) {
            e.makwal(n)
        }
        function t() {
            for (var n = 0; n < e.cou; n++)
                e.reswal(n)
        }
        function i() {
            o()
        }
        function r() {
            for (var n = 0; n < e.cou; n++)
                e.sta[n] === e.stawal && e.stewal(n)
        }
        function o() {
            for (var n = 0; n < e.cou; n++)
                switch (e.sta[n]) {
                case e.staasc:
                    e.linasc(n);
                    break;
                case e.stafal:
                    e.linfal(n);
                    break;
                case e.stawal:
                    e.linwal(n)
                }
        }
        e.sta = [],
        e.stawal = 0,
        e.staasc = 1,
        e.stafal = 2,
        e.stalos = 3,
        e.maksta = n,
        e.ressta = t,
        e.stasta = i,
        e.stesta = r,
        e.linsta = o
    }(n = e.pat || (e.pat = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t) {
            return 0 != n.vervel[t] && e.dir(n.vervel[t]) != n.gradir[t] && (n.ani[t].setcli(n.cliasc), n.sta[t] = n.staasc, !0)
        }
        function i(e) {
            if (n.entfal(e))
                return
        }
        e.addAction("configure", function() {
            n.cliasc = new Utils.Animation("asc", !1, n.fra, 4, [0, 0, 0], null)
        }),
        n.entasc = t,
        n.linasc = i
    }(n = e.pat || (e.pat = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        var t;
        function i(e) {
            n.ani[e].setcli(t),
            n.sta[e] = n.stafal
        }
        function r(t) {
            return 0 == n.verhitdir[t] && e.dir(n.vervel[t]) == n.gradir[t] && (i(t), !0)
        }
        function o(e) {
            if (!n.entasc(e) && n.entwal(e))
                return
        }
        e.addAction("configure", function() {
            t = new Utils.Animation("fal", !1, n.fra, 4, [0, 0, 0], null)
        }),
        n.setfal = i,
        n.entfal = r,
        n.linfal = o
    }(n = e.pat || (e.pat = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.cliwal = e.newani(6, !0, 0, 1, 2, 1),
        n.vel = [];
        var t = [];
        function i(e) {
            n.vel[e] = n.getpro(e, "vel"),
            t[e] = new Engine.Box,
            t[e].siz[0] = 2,
            t[e].siz[1] = 2,
            t[e].offset[0] = -1,
            t[e].offset[1] = -1
        }
        function r(e) {
            n.ani[e].setcli(n.cliwal),
            n.sta[e] = n.stawal,
            n.horvel[e] = n.vel[e] * (n.horfli[e] ? -1 : 1)
        }
        function o(e) {
            return n.verhitdir[e] == n.gradir[e] && (n.ani[e].setcli(n.cliwal), n.sta[e] = n.stawal, a(e), !0)
        }
        function a(i) {
            n.stocou[i] > 0 || (0 != n.horhitdir[i] ? n.horvel[i] *= -1 : (t[i].hor = n.box[i].hor + .5 * n.box[i].wid * (n.horvel[i] < 0 ? -1 : 1), t[i].ver = n.box[i].ver, null != t[i].collide(e.SceneMap.instance.boxesSolids) || null != t[i].collide(e.SceneMap.instance.newOneWaySolids) || (n.horvel[i] *= -1)))
        }
        function s(e) {
            if (!n.entasc(e) && n.entfal(e))
                return
        }
        n.makwal = i,
        n.reswal = r,
        n.entwal = o,
        n.stewal = a,
        n.linwal = s
    }(n = e.pat || (e.pat = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            for (var e = 0; e < n.cou; e++)
                n.stocou[e] = -1
        }
        function i(e, t) {
            n.stocou[e] = t
        }
        function r() {
            for (var t = 0; t < n.cou; t++)
                0 == n.stocou[t]-- && (n.horvel[t] = n.vel[t] * e.dir(n.horvel[t]))
        }
        n.stocou = [],
        n.ressto = t,
        n.sto = i,
        n.stesto = r
    }(n = e.pat || (e.pat = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t) {
            n.def[n.cou] = t,
            n.def[n.cou].instance.x += .5 * e.SceneMap.instance.xSizeTile,
            n.def[n.cou].instance.y -= .5 * e.SceneMap.instance.ySizeTile,
            n.makphy(n.cou),
            n.makspr(n.cou),
            n.makani(n.cou),
            0 == n.cou++ && Engine.System.addListenersFrom(e.fly)
        }
        function i(t, i) {
            return e.Entity.getDefProperty(n.def[t], i)
        }
        function r() {
            n.resphy(),
            n.resspr(),
            n.resani()
        }
        function o() {
            e.SceneFreezer.stoped || n.movphy()
        }
        function a(e, t, i) {
            n.fraani(e.dat, i),
            n.fraphy(e.dat, i)
        }
        function s() {
            if (e.SceneFreezer.stoped)
                return
        }
        function l() {
            e.SceneFreezer.stoped || (n.timphy(), n.timspr())
        }
        function c() {
            e.SceneFreezer.stoped || (n.draspr(), n.draphy())
        }
        function u() {
            e.SceneFreezer.stoped && (n.draspr(), n.draphy())
        }
        function d() {}
        function p() {
            n.cou = 0
        }
        n.preserved = !1,
        n.def = [],
        n.cou = 0,
        n.mak = t,
        n.getpro = i,
        n.onReset = r,
        n.onMoveUpdate = o,
        n.onSetFrame = a,
        n.onStepUpdate = s,
        n.onTimeUpdate = l,
        n.onDrawBackPlayerUnpaused = c,
        n.onDrawBackPlayerPaused = u,
        n.onDrawObjects = d,
        n.onClearScene = p
    }(n = e.fly || (e.fly = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(e) {
            n.ani[e] = new Utils.Animator,
            n.ani[e].owner = n.ani[e].listener = n,
            n.ani[e].fra = n.fra,
            n.ani[e].dat = e
        }
        function i() {
            for (var e = 0; e < n.cou; e++)
                n.ani[e].setcli(n.climov)
        }
        function r(e, t) {
            t.applyToSprite(n.spr[e])
        }
        n.ani = [],
        n.texind = 0,
        n.frahor = 0,
        n.fraver = 0,
        n.climov = e.newani(6, !0, 0, 1, 2, 1),
        e.addAction("configure", function() {
            n.fra = e.FrameSelector.complex("fly", e.Resources.tex[n.texind], n.frahor, n.fraver)
        }),
        n.makani = t,
        n.resani = i,
        n.fraani = r
    }(n = e.fly || (e.fly = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.box = [],
        n.horare = [];
        var t = [],
            i = [],
            r = [];
        n.verare = [];
        var o = [],
            a = [],
            s = [];
        function l(r) {
            n.box[r] = new Engine.Box,
            n.box[r].ena = n.box[r].dra = !0,
            n.box[r].dat = r,
            n.box[r].ind = 715,
            e.SceneMap.instance.boxesEnemies.push(n.box[r]),
            n.horare[r] = n.getpro(r, "horare") * e.SceneMap.instance.xSizeTile * (e.mirlev ? -1 : 1),
            t[r] = n.getpro(r, "horste"),
            i[r] = n.getpro(r, "horsta"),
            n.verare[r] = n.getpro(r, "verare") * e.SceneMap.instance.xSizeTile,
            o[r] = n.getpro(r, "verste"),
            a[r] = n.getpro(r, "versta")
        }
        function c() {
            for (var e = 0; e < n.cou; e++)
                n.box[e].ena = !0,
                r[e] = i[e],
                n.box[e].hor = u(e, r[e]),
                s[e] = a[e],
                n.box[e].ver = d(e, s[e]),
                n.hormir[e] = !1
        }
        function u(e, i) {
            if (0 == t[e])
                return n.def[e].instance.x;
            var r = i / t[e];
            return r *= 2 * Math.PI, r = (1 + Math.sin(r - .5 * Math.PI)) * .5 * n.horare[e], n.def[e].instance.x + r
        }
        function d(e, t) {
            if (0 == o[e])
                return n.def[e].instance.y;
            var i = t / o[e];
            return i *= 2 * Math.PI, i = (1 + Math.sin(i - .5 * Math.PI)) * .5 * n.verare[e], n.def[e].instance.y + i
        }
        function p() {
            for (var e = 0; e < n.cou; e++)
                r[e]++,
                r[e] > t[e] && (r[e] = 0),
                0 != n.horare[e] && (n.hormir[e] = r[e] >= .5 * t[e]),
                n.horare[e] < 0 && (n.hormir[e] = !n.hormir[e]),
                s[e]++,
                s[e] > o[e] && (s[e] = 0),
                0 != n.verare[e] && (n.hormir[e] = s[e] >= .5 * o[e]),
                n.verare[e] < 0 && (n.hormir[e] = !n.hormir[e]),
                n.box[e].hor = u(e, r[e]),
                n.box[e].ver = d(e, s[e])
        }
        function f(e, t) {
            t.applyToBox(n.box[e])
        }
        function h() {
            for (var i = 0; i < n.cou; i++)
                n.horext[i] = e.SceneFreezer.stoped ? 0 : Engine.System.stepExtrapolation * (r[i] == t[i] ? -1 : 1),
                n.horext[i] = u(i, r[i] + n.horext[i]),
                n.verext[i] = e.SceneFreezer.stoped ? 0 : Engine.System.stepExtrapolation * (s[i] == o[i] ? -1 : 1),
                n.verext[i] = d(i, s[i] + n.verext[i])
        }
        function g() {
            for (var e = 0; e < n.cou; e++)
                n.box[e].renderAt(n.horext[e], n.verext[e])
        }
        n.hormir = [],
        n.horext = [],
        n.verext = [],
        n.makphy = l,
        n.resphy = c,
        n.movphy = p,
        n.fraphy = f,
        n.timphy = h,
        n.draphy = g
    }(n = e.fly || (e.fly = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.spr = [];
        var t = [],
            i = [],
            r = 4;
        function o(i) {
            n.spr[i] = new Engine.Sprite,
            n.spr[i].ena = !0,
            t[i] = e.mirlev ? !n.getpro(i, "fli") : n.getpro(i, "fli")
        }
        function a() {
            for (var e = 0; e < n.cou; e++)
                n.spr[e].ena = !0,
                n.spr[e].hormir = t[e],
                n.spr[e].hor = n.def[e].instance.x,
                n.spr[e].ver = n.def[e].instance.y,
                i[e] = 0
        }
        function s() {
            for (var e = 0; e < n.cou; e++)
                n.spr[e].hormir = n.hormir[e],
                i[e] += r * Engine.System.deltaTime * 1,
                n.spr[e].hor = n.horext[e] + 1 * Math.sin(i[e]) * (0 == n.verare[e] ? 0 : 1),
                n.spr[e].ver = n.verext[e] + 1 * Math.sin(i[e]) * (0 == n.horare[e] ? 0 : 1)
        }
        function l() {
            for (var e = 0; e < n.cou; e++)
                n.spr[e].render()
        }
        n.makspr = o,
        n.resspr = a,
        n.timspr = s,
        n.draspr = l
    }(n = e.fly || (e.fly = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            n.cou = 0
        }
        n.preserved = !1,
        n.ins = [],
        n.def = [],
        n.rot = [],
        n.cou = 0,
        n.onClearScene = t;
        var i = function(t) {
            function i(i) {
                var r = t.call(this, i) || this;
                return n.ins[n.cou] = r, n.def[n.cou] = i, n.rot[n.cou] = n.ins[n.cou].getProperty("rot"), n.makani(n.cou), n.makphy(n.cou), n.makspr(n.cou), n.makove(n.cou), 0 == n.cou && Engine.System.addListenersFrom(e.spi), r.ind = n.cou++, r
            }
            return __extends(i, t), i.prototype.onSetFrame = function(e, t, i) {
                n.fraani(this.ind, i),
                n.fraove(this.ind, i)
            }, i
        }(e.Entity);
        function r(e) {
            new i(e)
        }
        function o() {
            n.resphy(),
            n.resspr(),
            n.resani(),
            n.resove()
        }
        function a() {
            n.stapla()
        }
        function s() {
            e.SceneFreezer.stoped || (n.movove(), n.movpla())
        }
        function l() {
            if (e.SceneFreezer.stoped)
                return
        }
        function c() {
            n.timpla(),
            n.timphy(),
            n.timspr(),
            n.timove()
        }
        function u() {
            n.draspr(),
            n.draphy(),
            n.draove()
        }
        n.mak = r,
        n.onReset = o,
        n.onStart = a,
        n.onMoveUpdate = s,
        n.onStepUpdate = l,
        n.onTimeUpdate = c,
        n.onDrawWater = u
    }(n = e.spi || (e.spi = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(e) {
            n.ani[e] = new Utils.Animator,
            n.ani[e].owner = n.ani[e].listener = n.ins[e],
            n.ani[e].fra = n.fra,
            i(e)
        }
        function i(t) {
            switch (n.rot[t] = n.ins[t].getProperty("rot"), e.mirlev && (1 == n.rot[t] ? n.rot[t] = 3 : 3 == n.rot[t] && (n.rot[t] = 1)), n.rot[t]) {
            case 0:
                n.def[t].instance.x += .5 * e.SceneMap.instance.xSizeTile;
                break;
            case 1:
                n.def[t].instance.y -= .5 * e.SceneMap.instance.ySizeTile;
                break;
            case 2:
                n.def[t].instance.x += .5 * e.SceneMap.instance.xSizeTile,
                n.def[t].instance.y -= e.SceneMap.instance.ySizeTile;
                break;
            case 3:
                n.def[t].instance.x += e.SceneMap.instance.xSizeTile,
                n.def[t].instance.y -= .5 * e.SceneMap.instance.ySizeTile
            }
        }
        function r() {
            for (var e = 0; e < n.cou; e++)
                n.ani[e].setcli(n.cliidl)
        }
        function o(e, t) {
            t.applyToSprite(n.spr[e])
        }
        n.fra = [],
        n.ani = [],
        n.texind = 0,
        n.frahor = 0,
        n.fraver = 0,
        n.cliidl = e.newani(6, !0, 0, 1, 2, 1),
        e.addAction("configure", function() {
            n.fra = e.FrameSelector.complex("spi", e.Resources.tex[n.texind], n.frahor, n.fraver)
        }),
        n.rot = [],
        n.makani = t,
        n.resani = r,
        n.fraani = o
    }(n = e.spi || (e.spi = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        var t = [];
        function i(i) {
            t[i] = new Engine.Box,
            t[i].ena = t[i].dra = !0,
            t[i].red = 1,
            t[i].gre = t[i].blu = 0,
            t[i].ind = 571,
            t[i].dat = i,
            t[i].rot = n.rot[i],
            e.SceneMap.instance.boxesEnemies.push(t[i])
        }
        function r() {
            for (var e = 0; e < n.cou; e++)
                t[e].hor = n.box[e].hor,
                t[e].ver = n.box[e].ver
        }
        function o() {
            for (var e = 0; e < n.cou; e++)
                t[e].hor = n.box[e].hor,
                t[e].ver = n.box[e].ver
        }
        function a(e, n) {
            n.applyToBox(t[e])
        }
        function s() {
            for (var e = 0; e < n.cou; e++)
                t[e].hor = n.hordrapos[e],
                t[e].ver = n.verdrapos[e]
        }
        function l() {
            for (var e = 0; e < n.cou; e++)
                t[e].render()
        }
        n.makove = i,
        n.resove = r,
        n.movove = o,
        n.fraove = a,
        n.timove = s,
        n.draove = l
    }(n = e.spi || (e.spi = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.box = [],
        n.hordrapos = [],
        n.verdrapos = [],
        n.hordravel = [],
        n.verdravel = [];
        var t = 6,
            i = 6;
        function r(e) {
            n.box[e] = new Engine.Box,
            n.box[e].ena = n.box[e].dra = !0,
            n.box[e].rot = n.rot[e],
            n.box[e].wid = t,
            n.box[e].hei = i,
            n.box[e].horoff = -(.5 * t),
            n.box[e].veroff = -i
        }
        function o() {
            for (var e = 0; e < n.cou; e++)
                n.box[e].ena = !0,
                n.box[e].hor = n.def[e].instance.x,
                n.box[e].ver = n.def[e].instance.y,
                n.hordravel[e] = 0,
                n.verdravel[e] = 0
        }
        function a() {
            for (var t = 0; t < n.cou; t++)
                n.hordrapos[t] = n.box[t].hor + n.hordravel[t] * Engine.System.stepExtrapolation * (e.SceneFreezer.stoped ? 0 : 1),
                n.verdrapos[t] = n.box[t].ver + n.verdravel[t] * Engine.System.stepExtrapolation * (e.SceneFreezer.stoped ? 0 : 1),
                n.hordravel[t] = 0,
                n.verdravel[t] = 0
        }
        function s() {
            for (var e = 0; e < n.cou; e++)
                n.box[e].renderAt(n.hordrapos[e], n.verdrapos[e])
        }
        n.makphy = r,
        n.resphy = o,
        n.timphy = a,
        n.draphy = s
    }(n = e.spi || (e.spi = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        var t = [];
        function i() {
            for (var i = 0; i < n.cou; i++) {
                t[i] = null;
                var r = 0,
                    o = 0;
                switch (n.rot[i]) {
                case 0:
                    o++;
                    break;
                case 1:
                    r--;
                    break;
                case 2:
                    o--;
                    break;
                case 3:
                    r++
                }
                n.box[i].hor += r,
                n.box[i].ver += o;
                var a = n.box[i].collide(e.SceneMap.instance.boxesSolids);
                if (n.box[i].hor -= r, n.box[i].ver -= o, null != a)
                    for (var s = 0, l = a; s < l.length; s++) {
                        var c = l[s];
                        if (c.other.dat instanceof e.Platform) {
                            t[i] = c.other.dat,
                            t[i].chi.push(n.box[i]);
                            break
                        }
                    }
            }
        }
        function r() {
            for (var e = 0; e < n.cou; e++)
                null != t[e] && t[e].chi.push(n.box[e])
        }
        function o() {
            for (var e = 0; e < n.cou; e++)
                null != t[e] && (n.hordravel[e] += t[e].xvelmov() / Engine.Box.UNIT, n.verdravel[e] += t[e].yvelmov() / Engine.Box.UNIT)
        }
        n.stapla = i,
        n.movpla = r,
        n.timpla = o
    }(n = e.spi || (e.spi = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n(n) {
            e.spr[n] = new Engine.Sprite,
            e.spr[n].ena = !0,
            e.spr[n].angle = 90 * e.rot[n]
        }
        function t() {
            for (var n = 0; n < e.cou; n++)
                e.spr[n].ena = !0,
                e.spr[n].hor = e.def[n].instance.x,
                e.spr[n].ver = e.def[n].instance.y
        }
        function i() {
            for (var n = 0; n < e.cou; n++)
                e.spr[n].hor = e.hordrapos[n],
                e.spr[n].ver = e.verdrapos[n]
        }
        function r() {
            for (var n = 0; n < e.cou; n++)
                e.spr[n].render()
        }
        e.spr = [],
        e.makspr = n,
        e.resspr = t,
        e.timspr = i,
        e.draspr = r
    }(n = e.spi || (e.spi = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            n.cou = 0
        }
        function i(e) {
            n.makdef(n.cou, e),
            n.makani(n.cou),
            n.makphy(n.cou),
            n.makspr(n.cou),
            n.makmov(n.cou),
            n.maksta(n.cou),
            0 == n.cou++ && Engine.System.addListenersFrom(n)
        }
        function r() {
            n.resphy(),
            n.resspr(),
            n.resmov(),
            n.ressta()
        }
        function o() {
            n.stapla()
        }
        function a() {
            e.SceneFreezer.stoped || (n.movphy(), n.movpla())
        }
        function s() {
            e.SceneFreezer.stoped || (n.stespr(), n.stemov(), n.stesta())
        }
        function l() {
            e.SceneFreezer.stoped || n.linsta()
        }
        function c() {
            e.SceneFreezer.stoped || (n.timpla(), n.timphy(), n.timspr())
        }
        function u() {
            n.drasho(),
            n.draspr(),
            n.dradea(),
            n.draphy()
        }
        n.preserved = !1,
        n.cou = 0,
        n.onClearScene = t,
        n.mak = i,
        n.onReset = r,
        n.onStart = o,
        n.onMoveUpdate = a,
        n.onStepUpdate = s,
        n.onStateLinkUpdate = l,
        n.onTimeUpdate = c,
        n.onDrawObjects = u
    }(n = e.can || (e.can = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(e) {
            n.ani[e] = new Utils.Animator,
            n.ani[e].fra = n.fra[n.typ[e]],
            n.ani[e].off = n.anioff[n.typ[e]]
        }
        n.texind = [0],
        n.frahor = [0],
        n.fraver = [0],
        n.anioff = [0],
        n.fra = [],
        e.addAction("configure", function() {
            for (var t = 0; t < n.texind.length; t++)
                n.fra[t] = e.FrameSelector.complex("can", e.Resources.tex[n.texind[t]], n.frahor[t], n.fraver[t])
        }),
        n.ani = [],
        n.makani = t
    }(n = e.can || (e.can = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t, r) {
            n.def[t] = r,
            n.typ[t] = i(t, "cfg_typ"),
            n.mir[t] = e.mirlev ? !i(t, "til_mir") : i(t, "til_mir"),
            n.fli[t] = i(t, "til_fli"),
            n.def[t].instance.x += .5 * e.SceneMap.instance.xSizeTile,
            n.def[t].instance.y -= n.fli[t] ? e.SceneMap.instance.ySizeTile : 0
        }
        function i(t, i) {
            return e.Entity.getDefProperty(n.def[t], i)
        }
        n.def = [],
        n.typ = [],
        n.mir = [],
        n.fli = [],
        n.makdef = t,
        n.getpro = i
    }(n = e.can || (e.can = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        var t = [],
            i = [];
        function r(e) {
            i[e] = n.getpro(e, "phy_vel_hor"),
            n.mov[e] = 0 != i[e],
            n.mov[e] && (t[e] = new Engine.Box, t[e].siz[0] = 2, t[e].siz[1] = 2, t[e].offset[0] = -1, t[e].offset[1] = -1)
        }
        function o() {
            for (var e = 0; e < n.cou; e++)
                n.mov[e] && (n.horvel[e] = i[e] * (n.mir[e] ? -1 : 1))
        }
        function a() {
            for (var i = 0; i < n.cou; i++)
                n.mov[i] && 0 != n.horvel[i] && (0 != n.horhitdir[i] ? n.horvel[i] *= -1 : (t[i].hor = n.box[i].hor + .5 * n.box[i].wid * (n.horvel[i] < 0 ? -1 : 1), t[i].ver = n.box[i].ver, null == t[i].collide(e.SceneMap.instance.boxesSolids) && null == t[i].collide(e.SceneMap.instance.newOneWaySolids) && (n.horvel[i] *= -1)), n.spr[i].hormir = n.horvel[i] < 0)
        }
        function s(e) {
            n.mov[e] && (n.horvel[e] = i[e] * (n.spr[e].hormir ? -1 : 1))
        }
        n.mov = [],
        n.makmov = r,
        n.resmov = o,
        n.stemov = a,
        n.conmov = s
    }(n = e.can || (e.can = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        var t = 3,
            i = .1;
        n.horvel = [],
        n.vervel = [],
        n.grasca = [],
        n.gradir = [],
        n.hordravel = [],
        n.verdravel = [];
        var r = [],
            o = [];
        function a(t) {
            n.box[t] = new Engine.Box,
            n.box[t].dra = !0,
            n.box[t].vermir = n.fli[t],
            n.box[t].dat = t,
            n.box[t].ind = 342,
            e.SceneMap.instance.boxesEnemies.push(n.box[t]),
            n.ani[t].box = n.box[t]
        }
        function s() {
            for (var e = 0; e < n.cou; e++)
                n.horvel[e] = 0,
                n.vervel[e] = 0,
                n.grasca[e] = 1,
                n.gradir[e] = n.fli[e] ? -1 : 1,
                n.hordravel[e] = 0,
                n.verdravel[e] = 0,
                r[e] = 0,
                o[e] = 0,
                n.hordrapos[e] = n.def[e].instance.x,
                n.verdrapos[e] = n.def[e].instance.y,
                n.horhit[e] = null,
                n.verhit[e] = null,
                n.horhitdir[e] = 0,
                n.verhitdir[e] = 0,
                n.box[e].ena = !0,
                n.box[e].hor = n.def[e].instance.x,
                n.box[e].ver = n.def[e].instance.y
        }
        function l() {
            for (var r = 0; r < n.cou; r++)
                n.horhit[r] = n.box[r].cast(e.SceneMap.instance.boxesSolids, null, !0, n.horvel[r], !0, Engine.Box.LAYER_ALL),
                n.box[r].translate(n.horhit[r], !0, n.horvel[r], !0),
                n.horhitdir[r] = null == n.horhit[r] ? 0 : n.horvel[r] < 0 ? -1 : 1,
                n.vervel[r] += i * n.grasca[r] * n.gradir[r],
                n.vervel[r] = Math.abs(n.vervel[r]) > t ? e.dir(n.vervel[r]) * t : n.vervel[r],
                n.verhit[r] = n.box[r].cast(e.SceneMap.instance.boxesSolids, null, !1, 0 == n.vervel[r] ? n.gradir[r] : n.vervel[r], 0 != n.vervel[r], Engine.Box.LAYER_ALL),
                n.vervel[r] > 0 && (n.verhit[r] = n.box[r].cast(e.SceneMap.instance.newOneWaySolids, n.verhit[r], !1, 0 == n.vervel[r] ? n.gradir[r] : n.vervel[r], 0 != n.vervel[r], Engine.Box.LAYER_ALL)),
                n.box[r].translate(n.verhit[r], !1, n.vervel[r], !0),
                n.verhitdir[r] = null == n.verhit[r] ? 0 : n.vervel[r] < 0 ? -1 : 1,
                n.vervel[r] = null != n.verhit[r] ? 0 : n.vervel[r]
        }
        function c() {
            for (var t = 0; t < n.cou; t++) {
                var i = n.box[t].getExtrapolation(e.SceneMap.instance.boxesSolids, n.horvel[t] + n.hordravel[t], n.vervel[t] + n.verdravel[t], !0);
                n.hordrapos[t] = i.x + r[t],
                n.verdrapos[t] = i.y + o[t],
                n.hordravel[t] = 0,
                n.verdravel[t] = 0,
                r[t] = 0,
                o[t] = 0
            }
        }
        function u() {
            for (var e = 0; e < n.cou; e++)
                n.box[e].renderAt(n.hordrapos[e], n.verdrapos[e])
        }
        n.hordrapos = [],
        n.verdrapos = [],
        n.horhit = [],
        n.verhit = [],
        n.horhitdir = [],
        n.verhitdir = [],
        n.box = [],
        n.makphy = a,
        n.resphy = s,
        n.movphy = l,
        n.timphy = c,
        n.draphy = u
    }(n = e.can || (e.can = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        var t = [];
        function i() {
            for (var i = 0; i < n.cou; i++) {
                t[i] = null;
                var r = 0,
                    o = n.fli[i] ? -1 : 1;
                n.box[i].hor += r,
                n.box[i].ver += o;
                var a = n.box[i].collide(e.SceneMap.instance.boxesSolids);
                if (n.box[i].hor -= r, n.box[i].ver -= o, null != a)
                    for (var s = 0, l = a; s < l.length; s++) {
                        var c = l[s];
                        if (c.other.dat instanceof e.Platform) {
                            t[i] = c.other.dat,
                            t[i].chi.push(n.box[i]);
                            break
                        }
                    }
            }
        }
        function r() {
            for (var e = 0; e < n.cou; e++)
                null != t[e] && t[e].chi.push(n.box[e])
        }
        function o() {
            for (var e = 0; e < n.cou; e++)
                null != t[e] && (n.hordravel[e] += t[e].xvelmov() / Engine.Box.UNIT, n.verdravel[e] += t[e].yvelmov() / Engine.Box.UNIT)
        }
        n.stapla = i,
        n.movpla = r,
        n.timpla = o
    }(n = e.can || (e.can = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(e) {
            n.spr[e] = new Engine.Sprite,
            n.spr[e].vermir = n.fli[e],
            n.ani[e].spr = n.spr[e]
        }
        function i() {
            for (var e = 0; e < n.cou; e++)
                n.spr[e].ena = !0,
                n.spr[e].hormir = n.mir[e],
                n.spr[e].hor = n.def[e].instance.x,
                n.spr[e].ver = n.def[e].instance.y
        }
        function r() {
            for (var t = 0; t < n.cou; t++)
                n.fol[n.typ[t]] && !n.mov[t] && (n.spr[t].hormir = n.box[t].hor > e.pla.box.hor)
        }
        function o() {
            for (var e = 0; e < n.cou; e++)
                n.spr[e].hor = n.hordrapos[e],
                n.spr[e].ver = n.verdrapos[e]
        }
        function a() {
            for (var e = 0; e < n.cou; e++)
                n.spr[e].render()
        }
        n.spr = [],
        n.fol = [!1],
        n.makspr = t,
        n.resspr = i,
        n.stespr = r,
        n.timspr = o,
        n.draspr = a
    }(n = e.can || (e.can = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n(n) {
            e.makwai(n),
            e.maksho(n),
            e.makdea(n)
        }
        function t() {
            for (var n = 0; n < e.cou; n++)
                e.reswai(n),
                e.ressho(n)
        }
        function i() {
            for (var n = 0; n < e.cou; n++)
                switch (e.sta[n]) {
                case e.stawai:
                    e.stewai(n);
                    break;
                case e.stasho:
                    e.stesho(n)
                }
        }
        function r() {
            for (var n = 0; n < e.cou; n++)
                switch (e.sta[n]) {
                case e.stawai:
                    e.linwai(n);
                    break;
                case e.stasho:
                    e.linsho(n)
                }
        }
        e.sta = [],
        e.stawai = 0,
        e.stasho = 1,
        e.stadea = 2,
        e.maksta = n,
        e.ressta = t,
        e.stesta = i,
        e.linsta = r
    }(n = e.can || (e.can = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        e.addAction("preinit", function() {});
        var t,
            i = [];
        function r(n) {
            i[n] = new e.SimpleAnimator,
            i[n].animator.off = 0
        }
        function o(e) {
            n.spr[e].ena = !1,
            n.box[e].ena = !1,
            n.sta[e] = n.stadea,
            i[e].trigger(t, n.box[e].hor + 0, n.box[e].ver - .5 * n.box[e].hei - 1)
        }
        function a() {
            for (var e = 0; e < n.cou; e++)
                i[e].render()
        }
        n.makdea = r,
        n.setdea = o,
        n.dradea = a
    }(n = e.can || (e.can = {}))
}(gam || (gam = {})),
function(gam) {
    var can;
    !function(can) {
        can.clisho = [gam.newani(4, !1, 3, 4, 4, 3)],
        can.bulste = [0],
        can.sfxsho = [-1];
        var bulcla = [],
            bulind = [],
            maxbul = [],
            nexbul = [],
            has = [],
            horvelsho = [],
            vervelsho = [],
            horaccsho = [],
            veraccsho = [],
            horsho = [],
            versho = [],
            ste = [];
        function maksho(i) {
            horsho[i] = can.getpro(i, "sho_pos_hor"),
            versho[i] = can.getpro(i, "sho_pos_ver"),
            horvelsho[i] = can.getpro(i, "sho_phy_vel_hor"),
            vervelsho[i] = can.getpro(i, "sho_phy_vel_ver"),
            horaccsho[i] = can.getpro(i, "sho_phy_acc_hor"),
            veraccsho[i] = can.getpro(i, "sho_phy_acc_ver"),
            bulcla[i] = eval(can.getpro(i, "cfg_bul_cla")),
            bulind[i] = bulcla[i].cou,
            maxbul[i] = can.getpro(i, "cfg_bul_max");
            for (var j = 0; j < maxbul[i]; j++)
                bulcla[i].mak(can.def, can, can.getpro(i, "cfg_bul_typ"), i)
        }
        function ressho(e) {
            nexbul[e] = 0
        }
        function setsho(e) {
            can.ani[e].setcli(can.clisho[can.typ[e]]),
            has[e] = !1,
            can.horvel[e] = 0,
            ste[e] = 0,
            can.sta[e] = can.stasho
        }
        function stesho(e) {
            !has[e] && (++ste[e] < can.bulste[can.typ[e]] || (gam.plasfx(can.sfxsho[can.typ[e]]), bulcla[e].setsho(bulind[e] + nexbul[e]++, can.box[e].hor + horsho[e] * (can.spr[e].hormir ? -1 : 1), can.box[e].ver + versho[e] * (can.spr[e].vermir ? -1 : 1), can.spr[e].hormir, can.spr[e].vermir, horvelsho[e], vervelsho[e], horaccsho[e], veraccsho[e]), nexbul[e] = nexbul[e] == maxbul[e] ? 0 : nexbul[e], has[e] = !0))
        }
        function linsho(e) {
            can.ani[e].don && can.setwai(e)
        }
        function drasho() {
            for (var e = 0; e < can.cou; e++)
                for (var n = bulind[e]; n < bulind[e] + maxbul[e]; n++)
                    bulcla[e].dra(n)
        }
        can.maksho = maksho,
        can.ressho = ressho,
        can.setsho = setsho,
        can.stesho = stesho,
        can.linsho = linsho,
        can.drasho = drasho
    }(can = gam.can || (gam.can = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.clinor = [e.newani(6, !0, 0, 1, 2, 1)],
        n.shofra = [3];
        var t = [],
            i = [],
            r = [],
            o = [];
        function a(e) {
            t[e] = n.getpro(e, "sho_ste_beg"),
            i[e] = n.getpro(e, "sho_ste_wai")
        }
        function s(e) {
            c(e, t[e])
        }
        function l(e) {
            n.conmov(e),
            c(e, i[e])
        }
        function c(e, t) {
            r[e] = t,
            o[e] = !1,
            n.ani[e].setcli(n.clinor[n.typ[e]]),
            n.sta[e] = n.stawai
        }
        function u(e) {
            o[e] = o[e] || --r[e] <= 0 && n.ani[e].ind == n.shofra[n.typ[e]]
        }
        function d(e) {
            o[e] && 0 == n.ani[e].ind && n.setsho(e)
        }
        n.makwai = a,
        n.reswai = s,
        n.setwai = l,
        n.stewai = u,
        n.linwai = d
    }(n = e.can || (e.can = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            n.clebod(),
            n.clebox(),
            n.cou = 0
        }
        function i(e, t, i, r) {
            n.makdef(n.cou, e, t, i, r),
            n.makani(n.cou),
            n.makspr(n.cou),
            n.makphy(n.cou),
            n.makbod(n.cou),
            n.makbox(n.cou),
            n.maksta(n.cou),
            0 == n.cou++ && Engine.System.addListenersFrom(n)
        }
        function r() {
            n.resphy(),
            n.resbod(),
            n.resspr(),
            n.resbox(),
            n.resani(),
            n.ressta()
        }
        function o() {
            n.stasta()
        }
        function a() {
            e.SceneFreezer.stoped || (n.movphy(), n.movbox(), n.movsta(), n.movspr())
        }
        function s() {
            e.SceneFreezer.stoped || (n.ovebox(), n.ovesta())
        }
        function l() {
            e.SceneFreezer.stoped || (n.steani(), n.stespr(), n.stesta())
        }
        function c() {
            e.SceneFreezer.stoped || n.linsta()
        }
        function u() {
            e.SceneFreezer.stoped || (n.timphy(), n.timspr())
        }
        function d(e) {
            n.draspr(e),
            n.drabod(e),
            n.drabox(e)
        }
        n.preserved = !1,
        n.cou = 0,
        n.onClearScene = t,
        n.mak = i,
        n.onReset = r,
        n.onStart = o,
        n.onMoveUpdate = a,
        n.onOverlapUpdate = s,
        n.onStepUpdate = l,
        n.onStateLinkUpdate = c,
        n.onTimeUpdate = u,
        n.dra = d
    }(n = e.bul || (e.bul = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(e) {
            n.ani[e] = new Utils.Animator,
            n.ani[e].fra = n.fra[n.typ[e]]
        }
        function i() {
            for (var e = 0; e < n.cou; e++)
                n.ani[e].spe = 1
        }
        function r() {
            for (var e = 0; e < n.cou; e++)
                ;
        }
        n.texind = [0],
        n.frahor = [0],
        n.fraver = [0],
        n.anioff = [0],
        n.fra = [],
        e.addAction("configure", function() {
            for (var t = 0; t < n.texind.length; t++)
                n.fra[t] = e.FrameSelector.complex("bul", e.Resources.tex[n.texind[t]], n.frahor[t], n.fraver[t])
        }),
        n.ani = [],
        n.makani = t,
        n.resani = i,
        n.steani = r
    }(n = e.bul || (e.bul = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n(n) {
            e.bod[n] = new Engine.Box,
            e.bod[n].dra = !0,
            e.bod[n].dat = n,
            e.bod[n].ind = 733,
            e.bod[n].red = 0,
            e.bod[n].gre = 1,
            e.bod[n].blu = 0,
            e.bod[n].alp = .5,
            e.fra[e.typ[n]][0].applyToBox(e.bod[n])
        }
        function t() {
            for (var n = 0; n < e.cou; n++)
                e.bod[n].ena = !0
        }
        function i(n) {
            e.bod[n].renderAt(e.hordra[n], e.verdra[n])
        }
        function r() {
            e.bod = []
        }
        e.bod = [],
        e.makbod = n,
        e.resbod = t,
        e.drabod = i,
        e.clebod = r
    }(n = e.bul || (e.bul = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t) {
            n.box[t] = new Engine.Box,
            n.box[t].dra = !0,
            n.box[t].dat = t,
            n.box[t].ind = 361,
            n.box[t].red = 1,
            n.box[t].gre = 0,
            n.box[t].blu = 0,
            n.box[t].alp = .5,
            n.ani[t].box = n.box[t],
            e.SceneMap.instance.boxesEnemies.push(n.box[t])
        }
        function i() {
            for (var e = 0; e < n.cou; e++)
                n.box[e].ena = !1,
                n.box[e].hor = n.bod[e].hor,
                n.box[e].ver = n.bod[e].ver
        }
        function r() {
            for (var e = 0; e < n.cou; e++)
                n.box[e].hor = n.bod[e].hor,
                n.box[e].ver = n.bod[e].ver
        }
        function o() {
            for (var e = 0; e < n.cou; e++)
                ;
        }
        function a(e) {
            n.box[e].renderAt(n.hordra[e], n.verdra[e])
        }
        function s() {
            n.box = []
        }
        n.box = [],
        n.makbox = t,
        n.resbox = i,
        n.movbox = r,
        n.ovebox = o,
        n.drabox = a,
        n.clebox = s
    }(n = e.bul || (e.bul = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(e, t, i, r, o) {
            n.def[e] = t,
            n.cla[e] = i,
            n.typ[e] = r,
            n.own[e] = o
        }
        function i(t, i) {
            return e.Entity.getDefProperty(n.def[t], i)
        }
        n.def = [],
        n.cla = [],
        n.typ = [],
        n.own = [],
        n.makdef = t,
        n.getpro = i
    }(n = e.bul || (e.bul = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        var t = 3,
            i = 3;
        n.horvel = [],
        n.vervel = [],
        n.horacc = [],
        n.veracc = [],
        n.hordravel = [],
        n.verdravel = [];
        var r = [],
            o = [];
        function a(e) {}
        function s() {
            for (var e = 0; e < n.cou; e++)
                n.horvel[e] = 0,
                n.vervel[e] = 0,
                n.horacc[e] = 1,
                n.veracc[e] = 1,
                n.hordravel[e] = 0,
                n.verdravel[e] = 0,
                r[e] = 0,
                o[e] = 0,
                n.hordra[e] = 0,
                n.verdra[e] = 0,
                n.horhit[e] = null,
                n.verhit[e] = null,
                n.horhitdir[e] = 0,
                n.verhitdir[e] = 0
        }
        function l() {
            for (var r = 0; r < n.cou; r++)
                n.horvel[r] += n.horacc[r],
                n.horvel[r] = Math.abs(n.horvel[r]) > t ? e.dir(n.horvel[r]) * t : n.horvel[r],
                n.horhit[r] = n.bod[r].cast(e.SceneMap.instance.boxesSolids, null, !0, n.horvel[r], !0, Engine.Box.LAYER_ALL),
                n.bod[r].translate(n.horhit[r], !0, n.horvel[r], !0),
                n.horhitdir[r] = null == n.horhit[r] ? 0 : n.horvel[r] < 0 ? -1 : 1,
                n.horvel[r] = null != n.horhit[r] ? 0 : n.horvel[r],
                n.vervel[r] += n.veracc[r],
                n.vervel[r] = Math.abs(n.vervel[r]) > i ? e.dir(n.vervel[r]) * i : n.vervel[r],
                n.verhit[r] = n.bod[r].cast(e.SceneMap.instance.boxesSolids, null, !1, 0 == n.vervel[r] ? n.veracc[r] : n.vervel[r], 0 != n.vervel[r], Engine.Box.LAYER_ALL),
                n.vervel[r] > 0 && (n.verhit[r] = n.bod[r].cast(e.SceneMap.instance.newOneWaySolids, n.verhit[r], !1, 0 == n.vervel[r] ? n.veracc[r] : n.vervel[r], 0 != n.vervel[r], Engine.Box.LAYER_ALL)),
                n.bod[r].translate(n.verhit[r], !1, n.vervel[r], !0),
                n.verhitdir[r] = null == n.verhit[r] ? 0 : n.vervel[r] < 0 ? -1 : 1,
                n.vervel[r] = null != n.verhit[r] ? 0 : n.vervel[r]
        }
        function c() {
            for (var t = 0; t < n.cou; t++) {
                var i = n.bod[t].getExtrapolation(e.SceneMap.instance.boxesSolids, n.horvel[t] + n.hordravel[t], n.vervel[t] + n.verdravel[t], !0);
                n.hordra[t] = i.x + r[t],
                n.verdra[t] = i.y + o[t],
                n.hordravel[t] = 0,
                n.verdravel[t] = 0,
                r[t] = 0,
                o[t] = 0
            }
        }
        n.hordra = [],
        n.verdra = [],
        n.horhit = [],
        n.verhit = [],
        n.horhitdir = [],
        n.verhitdir = [],
        n.makphy = a,
        n.resphy = s,
        n.movphy = l,
        n.timphy = c
    }(n = e.bul || (e.bul = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n(n) {
            e.spr[n] = new Engine.Sprite,
            e.ani[n].spr = e.spr[n]
        }
        function t() {
            for (var n = 0; n < e.cou; n++)
                e.spr[n].ena = !1,
                e.spr[n].hor = e.bod[n].hor,
                e.spr[n].ver = e.bod[n].ver
        }
        function i() {
            for (var n = 0; n < e.cou; n++)
                e.spr[n].hor = e.bod[n].hor,
                e.spr[n].ver = e.bod[n].ver
        }
        function r() {
            for (var n = 0; n < e.cou; n++)
                ;
        }
        function o() {
            for (var n = 0; n < e.cou; n++)
                e.spr[n].hor = e.hordra[n],
                e.spr[n].ver = e.verdra[n]
        }
        function a(n) {
            e.spr[n].render()
        }
        e.spr = [],
        e.makspr = n,
        e.resspr = t,
        e.movspr = i,
        e.stespr = r,
        e.timspr = o,
        e.draspr = a
    }(n = e.bul || (e.bul = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n(n) {
            e.maksho(n),
            e.makdea(n)
        }
        function t() {
            for (var n = 0; n < e.cou; n++)
                e.resnon(n)
        }
        function i() {}
        function r() {
            for (var n = 0; n < e.cou; n++)
                e.sta[n]
        }
        function o() {
            for (var n = 0; n < e.cou; n++)
                e.sta[n]
        }
        function a() {
            for (var n = 0; n < e.cou; n++)
                e.sta[n]
        }
        function s() {
            for (var n = 0; n < e.cou; n++)
                e.sta[n] === e.stasho && e.linsho(n)
        }
        e.sta = [],
        e.stanon = 0,
        e.staidl = 1,
        e.stasho = 2,
        e.stadea = 3,
        e.maksta = n,
        e.ressta = t,
        e.stasta = i,
        e.movsta = r,
        e.ovesta = o,
        e.stesta = a,
        e.linsta = s
    }(n = e.bul || (e.bul = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(e) {}
        function i(e) {
            r(e)
        }
        function r(e) {
            n.ani[e].setcli(n.cliexp[n.typ[e]]),
            n.box[e].ena = !1,
            n.sta[e] = n.stadea
        }
        n.cliexp = [e.newani(1, !1, 1, 2, 3, 4)],
        n.sfxexp = [-1],
        n.makdea = t,
        n.setdea = i,
        n.setdeatwo = r
    }(n = e.bul || (e.bul = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n(e) {}
        function t(e) {
            r(e)
        }
        function i(e) {
            return !1
        }
        function r(n) {
            e.spr[n].ena = !1,
            e.box[n].ena = !1,
            e.sta[n] = e.stanon
        }
        function o(e) {}
        function a(e) {}
        e.maknon = n,
        e.resnon = t,
        e.entnon = i,
        e.setnon = r,
        e.stenon = o,
        e.linnon = a
    }(n = e.bul || (e.bul = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(e) {}
        function i(e, t, i, r, o, a, s, l, c) {
            n.ani[e].setcli(n.cliact[n.typ[e]]),
            n.spr[e].ena = n.box[e].ena = !0,
            n.bod[e].hor = n.box[e].hor = n.spr[e].hor = t,
            n.bod[e].ver = n.box[e].ver = n.spr[e].ver = i,
            n.spr[e].hormir = n.bod[e].hormir = n.box[e].hormir = r,
            n.spr[e].vermir = n.bod[e].vermir = n.box[e].vermir = o,
            n.horvel[e] = a * (r ? -1 : 1),
            n.vervel[e] = s * (o ? -1 : 1),
            n.horacc[e] = l * (r ? -1 : 1),
            n.veracc[e] = c * (o ? -1 : 1),
            n.horhitdir[e] = 0,
            n.verhitdir[e] = 0,
            n.sta[e] = n.stasho
        }
        function r(e) {}
        function o(t) {
            (0 != n.horhitdir[t] || 0 != n.verhitdir[t] || null != n.box[t].collide(e.SceneMap.instance.boxesSolids)) && (e.plasfx(n.sfxexp[n.typ[t]]), n.setdeatwo(t))
        }
        n.cliact = [e.newani(5, !0, 0)],
        n.maksho = t,
        n.setsho = i,
        n.stesho = r,
        n.linsho = o
    }(n = e.bul || (e.bul = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            n.box = [],
            n.cou = 0
        }
        function i(t) {
            n.makdef(n.cou, t),
            n.makani(n.cou),
            n.makspr(n.cou),
            n.makphy(n.cou),
            n.makdra(n.cou),
            n.maksta(n.cou),
            0 == n.cou++ && Engine.System.addListenersFrom(e.fro)
        }
        function r() {
            n.resphy(),
            n.resspr(),
            n.ressta()
        }
        function o() {
            e.SceneFreezer.stoped || (n.movphy(), n.movpla())
        }
        function a() {
            e.SceneFreezer.stoped || n.stesta()
        }
        function s() {
            e.SceneFreezer.stoped || (n.timpla(), n.timphy(), n.timspr())
        }
        function l() {
            n.draspr(),
            n.dradea(),
            n.draphy()
        }
        n.preserved = !1,
        n.cou = 0,
        n.onClearScene = t,
        n.mak = i,
        n.onReset = r,
        n.onMoveUpdate = o,
        n.onStepUpdate = a,
        n.onTimeUpdate = s,
        n.onDrawObjects = l
    }(n = e.fro || (e.fro = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n(n) {
            e.ani[n] = new Utils.Animator,
            e.ani[n].fra = e.fra[e.typ[n]]
        }
        e.ani = [],
        e.makani = n
    }(n = e.fro || (e.fro = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t, r) {
            n.def[t] = r,
            n.def[t].instance.x += .5 * e.SceneMap.instance.xSizeTile,
            n.def[t].instance.y -= 0,
            n.typ[t] = i(t, "cfg_typ"),
            n.mir[t] = i(t, "til_mir")
        }
        function i(t, i) {
            return e.Entity.getDefProperty(n.def[t], i)
        }
        n.def = [],
        n.typ = [],
        n.mir = [],
        n.makdef = t,
        n.getpro = i
    }(n = e.fro || (e.fro = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        e.drasca = [];
        var n = .01;
        function t(n) {
            e.drasca[n] = .95
        }
        function i(t) {
            e.horvel[t] *= e.drasca[t],
            e.horvel[t] = Math.abs(e.horvel[t]) < n ? 0 : e.horvel[t]
        }
        e.makdra = t,
        e.stedra = i
    }(n = e.fro || (e.fro = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.box = [],
        n.horvel = [],
        n.vervel = [],
        n.gradir = [],
        n.verhit = [],
        n.verhitdir = [],
        n.ext = [],
        n.horextvel = [],
        n.verextvel = [];
        var t = [];
        function i(i) {
            n.box[i] = new Engine.Box,
            n.box[i].ena = n.box[i].dra = !0,
            n.box[i].dat = i,
            n.box[i].ind = 709,
            n.ani[i].box = n.box[i],
            t[i] = n.getpro(i, "phy_acc_ver"),
            e.SceneMap.instance.boxesEnemies.push(n.box[i])
        }
        function r() {
            for (var e = 0; e < n.cou; e++)
                n.box[e].ena = !0,
                n.box[e].hor = n.def[e].instance.x,
                n.box[e].ver = n.def[e].instance.y,
                n.horvel[e] = 0,
                n.vervel[e] = 0,
                n.gradir[e] = 1,
                n.verhit[e] = null,
                n.verhitdir[e] = 0,
                n.horextvel[e] = 0,
                n.verextvel[e] = 0
        }
        function o() {
            for (var i = 0; i < n.cou; i++) {
                var r = n.box[i].cast(e.SceneMap.instance.boxesSolids, null, !0, n.horvel[i], !0, Engine.Box.LAYER_ALL);
                n.box[i].translate(r, !0, n.horvel[i], !0),
                n.vervel[i] += t[i] * n.gradir[i],
                n.verhit[i] = n.box[i].cast(e.SceneMap.instance.boxesSolids, null, !1, n.vervel[i], !0, Engine.Box.LAYER_ALL),
                n.box[i].translate(n.verhit[i], !1, n.vervel[i], !0),
                n.verhitdir[i] = null == n.verhit[i] ? 0 : n.vervel[i] < 0 ? -1 : 1,
                n.vervel[i] = null != n.verhit[i] ? 0 : n.vervel[i]
            }
        }
        function a() {
            for (var t = 0; t < n.cou; t++)
                n.horextvel[t] = (n.horextvel[t] + n.horvel[t]) * (e.SceneFreezer.stoped ? 0 : 1),
                n.verextvel[t] = (n.verextvel[t] + n.vervel[t]) * (e.SceneFreezer.stoped ? 0 : 1),
                n.ext[t] = n.box[t].getExtrapolation(e.SceneMap.instance.boxesSolids, n.horextvel[t], n.verextvel[t], !0),
                n.horextvel[t] = 0,
                n.verextvel[t] = 0
        }
        function s() {
            for (var e = 0; e < n.cou; e++)
                n.box[e].renderAt(n.ext[e].x, n.ext[e].y)
        }
        n.makphy = i,
        n.resphy = r,
        n.movphy = o,
        n.timphy = a,
        n.draphy = s
    }(n = e.fro || (e.fro = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(e) {}
        function i() {}
        function r(t, i) {
            var r = n.box[t].cast(e.SceneMap.instance.boxesSolids, null, !0, i, !0, Engine.Box.LAYER_ALL);
            n.box[t].translate(r, !0, i, !0)
        }
        function o(t, i) {
            var r = n.box[t].cast(e.SceneMap.instance.boxesSolids, null, !1, i, !0, Engine.Box.LAYER_ALL);
            n.box[t].translate(r, !1, i, !0)
        }
        function a() {}
        n.conpla = t,
        n.movpla = i,
        n.horplamov = r,
        n.verplamov = o,
        n.timpla = a
    }(n = e.fro || (e.fro = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(e) {
            n.spr[e] = new Engine.Sprite,
            n.spr[e].ena = !0,
            n.ani[e].spr = n.spr[e]
        }
        function i() {
            for (var e = 0; e < n.cou; e++)
                n.spr[e].ena = !0,
                n.spr[e].hor = n.def[e].instance.x,
                n.spr[e].ver = n.def[e].instance.y
        }
        function r() {
            for (var e = 0; e < n.cou; e++)
                n.spr[e].hor = n.ext[e].x,
                n.spr[e].ver = n.ext[e].y
        }
        function o() {
            for (var e = 0; e < n.cou; e++)
                n.spr[e].render()
        }
        n.texind = [0],
        n.frahor = [0],
        n.fraver = [0],
        e.addAction("configure", function() {
            n.fra = [];
            for (var t = 0; t < n.texind.length; t++)
                n.fra[t] = e.FrameSelector.complex("fro", e.Resources.tex[n.texind[t]], n.frahor[t], n.fraver[t])
        }),
        n.spr = [],
        n.makspr = t,
        n.resspr = i,
        n.timspr = r,
        n.draspr = o
    }(n = e.fro || (e.fro = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n(n) {
            e.makidl(n),
            e.conjum(n),
            e.makdea(n)
        }
        function t() {
            e.residl(),
            e.resjum()
        }
        function i() {
            for (var n = 0; n < e.cou; n++)
                switch (e.sta[n]) {
                case e.staidl:
                    e.steidl(n);
                    break;
                case e.stapre:
                    e.stepre(n);
                    break;
                case e.stajum:
                    e.stejum(n);
                    break;
                case e.stafal:
                    e.stefal(n);
                    break;
                case e.stalan:
                    e.stelan(n)
                }
        }
        e.sta = [],
        e.maksta = n,
        e.ressta = t,
        e.stesta = i
    }(n = e.fro || (e.fro = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.stacou = n.stacou || 0,
        n.stadea = n.stacou++,
        e.addAction("preinit", function() {});
        var t,
            i = [];
        function r(n) {
            i[n] = new e.SimpleAnimator,
            i[n].animator.off = 0
        }
        function o(e) {
            n.spr[e].ena = !1,
            n.box[e].ena = !1,
            n.sta[e] = n.stadea,
            i[e].trigger(t, n.box[e].hor + 0, n.box[e].ver - .5 * n.box[e].hei - .5)
        }
        function a() {
            for (var e = 0; e < n.cou; e++)
                i[e].render()
        }
        n.makdea = r,
        n.setdea = o,
        n.dradea = a
    }(n = e.fro || (e.fro = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(e) {
            n.ani[e].setcli(n.clifal[n.typ[e]]),
            n.sta[e] = n.stafal
        }
        function i(e) {
            n.verhitdir[e] == n.gradir[e] && n.setlan(e)
        }
        n.stacou = n.stacou || 0,
        n.stafal = n.stacou++,
        n.clifal = [e.newani(10, !1, 0)],
        n.setfal = t,
        n.stefal = i
    }(n = e.fro || (e.fro = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.stacou = n.stacou || 0,
        n.staidl = n.stacou++,
        n.cliidl = [e.newani(10, !0, 0)];
        var t = [],
            i = [],
            r = [],
            o = [];
        function a(e) {
            r[e] = n.getpro(e, "jum_wai_beg"),
            o[e] = n.getpro(e, "jum_wai_rep")
        }
        function s() {
            for (var e = 0; e < n.cou; e++)
                l(e),
                t[e] = r[e],
                i[e] = 0
        }
        function l(e) {
            n.ani[e].setcli(n.cliidl[n.typ[e]]),
            n.sta[e] = n.staidl,
            t[e] = o[e]
        }
        function c(e) {
            n.stedra(e),
            t[e] -= 0 == n.horvel[e] ? 1 : 0,
            0 == n.verhitdir[e] ? n.setfal(e) : t[e] <= 0 && (i[e]++, n.box[e].hor = i[e] % 2 == 0 ? n.box[e].hor : n.def[e].instance.x, n.setpre(e))
        }
        n.makidl = a,
        n.residl = s,
        n.setidl = l,
        n.steidl = c
    }(n = e.fro || (e.fro = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(e) {
            n.horjumvel[e] = n.getpro(e, "phy_vel_hor"),
            n.verjumvel[e] = n.getpro(e, "phy_vel_ver")
        }
        function i() {
            for (var e = 0; e < n.cou; e++)
                n.horjumdir[e] = n.mir[e] ? -1 : 0
        }
        function r(t) {
            e.plasfx(n.sfxjum[n.typ[t]]),
            n.ani[t].setcli(n.clijum[n.typ[t]]),
            n.horvel[t] = n.horjumvel[t] * n.horjumdir[t],
            n.vervel[t] = -n.verjumvel[t] * n.gradir[t],
            n.horjumdir[t] *= -1,
            n.sta[t] = n.stajum
        }
        function o(t) {
            e.dir(n.vervel[t]) == n.gradir[t] && n.setfal(t)
        }
        n.stacou = n.stacou || 0,
        n.stajum = n.stacou++,
        n.clijum = [e.newani(10, !1, 0)],
        n.horjumvel = [],
        n.verjumvel = [],
        n.horjumdir = [],
        n.sfxjum = [-1],
        n.conjum = t,
        n.resjum = i,
        n.setjum = r,
        n.stejum = o
    }(n = e.fro || (e.fro = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(e) {
            n.ani[e].setcli(n.clilan[n.typ[e]]),
            n.sta[e] = n.stalan,
            n.stedra(e)
        }
        function i(e) {
            n.stedra(e),
            0 == n.verhitdir[e] ? n.setfal(e) : n.ani[e].don && n.setidl(e)
        }
        n.stacou = n.stacou || 0,
        n.stalan = n.stacou++,
        n.clilan = [e.newani(10, !1, 0)],
        n.setlan = t,
        n.stelan = i
    }(n = e.fro || (e.fro = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(e) {
            n.ani[e].setcli(n.clipre[n.typ[e]]),
            n.sta[e] = n.stapre
        }
        function i(e) {
            0 == n.verhitdir[e] ? n.setfal(e) : n.ani[e].don && n.setjum(e)
        }
        n.stacou = n.stacou || 0,
        n.stapre = n.stacou++,
        n.clipre = [e.newani(10, !1, 0)],
        n.setpre = t,
        n.stepre = i
    }(n = e.fro || (e.fro = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            n.clebod(),
            n.clebox(),
            n.cou = 0
        }
        function i(e) {
            n.makdef(n.cou, e),
            n.makani(n.cou),
            n.makspr(n.cou),
            n.makphy(n.cou),
            n.makbod(n.cou),
            n.makbox(n.cou),
            n.maksta(n.cou),
            0 == n.cou++ && Engine.System.addListenersFrom(n.cla)
        }
        function r() {
            n.resphy(),
            n.resbod(),
            n.respla(),
            n.resspr(),
            n.resbox(),
            n.resani(),
            n.ressta()
        }
        function o() {}
        function a() {
            e.SceneFreezer.stoped || (n.movphy(), n.movpla(), n.movbox(), n.movspr())
        }
        function s() {
            e.SceneFreezer.stoped || (n.ovebox(), n.ovesta())
        }
        function l() {
            e.SceneFreezer.stoped || (n.steani(), n.stespr(), n.stesta())
        }
        function c() {
            e.SceneFreezer.stoped || n.linsta()
        }
        function u() {
            e.SceneFreezer.stoped || (n.timpla(), n.timphy(), n.timspr())
        }
        function d() {
            n.draspr(),
            n.drabod(),
            n.drabox(),
            n.drasta()
        }
        n.cla = e.mol,
        n.preserved = !1,
        n.cou = 0,
        n.onClearScene = t,
        n.mak = i,
        n.onReset = r,
        n.onStart = o,
        n.onMoveUpdate = a,
        n.onOverlapUpdate = s,
        n.onStepUpdate = l,
        n.onStateLinkUpdate = c,
        n.onTimeUpdate = u,
        n.onDrawObjects = d
    }(n = e.mol || (e.mol = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(e) {
            n.ani[e] = new Utils.Animator,
            n.ani[e].fra = n.fra[n.typ[e]]
        }
        function i() {
            for (var e = 0; e < n.cou; e++)
                n.ani[e].spe = 1
        }
        function r() {
            for (var e = 0; e < n.cou; e++)
                ;
        }
        n.fra = [],
        n.texind = [0],
        n.frahor = [0],
        n.fraver = [0],
        e.addAction("configure", function() {
            for (var t = 0; t < n.texind.length; t++)
                n.fra[t] = e.FrameSelector.complex("mol", e.Resources.tex[n.texind[t]], n.frahor[t], n.fraver[t])
        }),
        n.ani = [],
        n.makani = t,
        n.resani = i,
        n.steani = r
    }(n = e.mol || (e.mol = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n(n) {
            e.bod[n] = new Engine.Box,
            e.bod[n].dra = !0,
            e.bod[n].dat = n,
            e.bod[n].ind = 733,
            e.bod[n].red = 0,
            e.bod[n].gre = 1,
            e.bod[n].blu = 0,
            e.bod[n].alp = .5,
            e.fra[e.typ[n]][0].applyToBox(e.bod[n])
        }
        function t() {
            for (var n = 0; n < e.cou; n++)
                e.bod[n].ena = !0,
                e.bod[n].hor = e.def[n].instance.x,
                e.bod[n].ver = e.def[n].instance.y
        }
        function i() {
            for (var n = 0; n < e.cou; n++)
                e.bod[n].renderAt(e.hordra[n], e.verdra[n])
        }
        function r() {
            e.bod = []
        }
        e.bod = [],
        e.makbod = n,
        e.resbod = t,
        e.drabod = i,
        e.clebod = r
    }(n = e.mol || (e.mol = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t) {
            n.box[t] = new Engine.Box,
            n.box[t].dra = !0,
            n.box[t].dat = t,
            n.box[t].ind = 733,
            n.box[t].red = 1,
            n.box[t].gre = 0,
            n.box[t].blu = 0,
            n.box[t].alp = .5,
            n.ani[t].box = n.box[t],
            e.SceneMap.instance.boxesEnemies.push(n.box[t])
        }
        function i() {
            for (var e = 0; e < n.cou; e++)
                n.box[e].ena = !0,
                n.box[e].hor = n.bod[e].hor,
                n.box[e].ver = n.bod[e].ver
        }
        function r() {
            for (var e = 0; e < n.cou; e++)
                n.box[e].hor = n.bod[e].hor,
                n.box[e].ver = n.bod[e].ver
        }
        function o() {
            for (var e = 0; e < n.cou; e++)
                ;
        }
        function a() {
            for (var e = 0; e < n.cou; e++)
                n.box[e].renderAt(n.hordra[e], n.verdra[e])
        }
        function s() {
            n.box = []
        }
        n.box = [],
        n.makbox = t,
        n.resbox = i,
        n.movbox = r,
        n.ovebox = o,
        n.drabox = a,
        n.clebox = s
    }(n = e.mol || (e.mol = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t, r) {
            n.def[t] = r,
            n.def[t].instance.x += .5 * e.SceneMap.instance.xSizeTile,
            n.def[t].instance.y += 0,
            n.typ[t] = i(t, "cfg_typ"),
            n.mir[t] = i(t, "til_mir"),
            n.vel[t] = i(t, "phy_vel_hor")
        }
        function i(t, i) {
            return e.Entity.getDefProperty(n.def[t], i)
        }
        n.def = [],
        n.typ = [],
        n.mir = [],
        n.vel = [],
        n.makdef = t,
        n.getpro = i
    }(n = e.mol || (e.mol = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        var t = 3,
            i = .1;
        n.horvel = [],
        n.vervel = [],
        n.grasca = [],
        n.gradir = [],
        n.hordravel = [],
        n.verdravel = [];
        var r = [],
            o = [];
        function a(e) {}
        function s() {
            for (var e = 0; e < n.cou; e++)
                n.horvel[e] = 0,
                n.vervel[e] = 0,
                n.grasca[e] = 1,
                n.gradir[e] = 1,
                n.hordravel[e] = 0,
                n.verdravel[e] = 0,
                r[e] = 0,
                o[e] = 0,
                n.hordra[e] = n.def[e].instance.x,
                n.verdra[e] = n.def[e].instance.y,
                n.horhit[e] = null,
                n.verhit[e] = null,
                n.horhitdir[e] = 0,
                n.verhitdir[e] = 0
        }
        function l() {
            for (var r = 0; r < n.cou; r++)
                n.horhit[r] = n.bod[r].cast(e.SceneMap.instance.boxesSolids, null, !0, n.horvel[r], !0, Engine.Box.LAYER_ALL),
                n.horhit[r] = n.bod[r].cast(e.che.bod, n.horhit[r], !0, n.horvel[r], !0, Engine.Box.LAYER_ALL),
                n.bod[r].translate(n.horhit[r], !0, n.horvel[r], !0),
                n.horhitdir[r] = null == n.horhit[r] ? 0 : n.horvel[r] < 0 ? -1 : 1,
                n.horvel[r] = null != n.horhit[r] ? 0 : n.horvel[r],
                n.vervel[r] += i * n.grasca[r] * n.gradir[r],
                n.vervel[r] = Math.abs(n.vervel[r]) > t ? e.dir(n.vervel[r]) * t : n.vervel[r],
                n.verhit[r] = n.bod[r].cast(e.SceneMap.instance.boxesSolids, null, !1, 0 == n.vervel[r] ? n.gradir[r] : n.vervel[r], 0 != n.vervel[r], Engine.Box.LAYER_ALL),
                n.vervel[r] > 0 && (n.verhit[r] = n.bod[r].cast(e.SceneMap.instance.newOneWaySolids, n.verhit[r], !1, 0 == n.vervel[r] ? n.gradir[r] : n.vervel[r], 0 != n.vervel[r], Engine.Box.LAYER_ALL)),
                n.bod[r].translate(n.verhit[r], !1, n.vervel[r], !0),
                n.verhitdir[r] = null == n.verhit[r] ? 0 : n.vervel[r] < 0 ? -1 : 1,
                n.vervel[r] = null != n.verhit[r] ? 0 : n.vervel[r]
        }
        function c() {
            for (var t = 0; t < n.cou; t++) {
                var i = n.bod[t].getExtrapolation(e.SceneMap.instance.boxesSolids, n.horvel[t] + n.hordravel[t], n.vervel[t] + n.verdravel[t], !0);
                n.hordra[t] = i.x + r[t],
                n.verdra[t] = i.y + o[t],
                n.hordravel[t] = 0,
                n.verdravel[t] = 0,
                r[t] = 0,
                o[t] = 0
            }
        }
        n.hordra = [],
        n.verdra = [],
        n.horhit = [],
        n.verhit = [],
        n.horhitdir = [],
        n.verhitdir = [],
        n.makphy = a,
        n.resphy = s,
        n.movphy = l,
        n.timphy = c
    }(n = e.mol || (e.mol = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        var t = [];
        function i() {
            for (var e = 0; e < n.cou; e++)
                t[e] = null
        }
        function r() {
            for (var i = 0; i < n.cou; i++)
                if (n.verhitdir[i] == n.gradir[i]) {
                    for (var r = 0, o = n.verhit[i]; r < o.length; r++) {
                        var a = o[r],
                            s = null;
                        if (a.other.dat instanceof e.Platform && (s = a.other.dat, a.other.dat == t[i]))
                            break
                    }
                    t[i] = s,
                    null != t[i] && t[i].chi.push(n.bod[i])
                } else
                    t[i] = null
        }
        function o() {
            for (var e = 0; e < n.cou; e++)
                null != t[e] && (n.hordravel[e] += t[e].xvelmov() / Engine.Box.UNIT, n.verdravel[e] += t[e].yvelmov() / Engine.Box.UNIT)
        }
        n.respla = i,
        n.movpla = r,
        n.timpla = o
    }(n = e.mol || (e.mol = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n(n) {
            e.spr[n] = new Engine.Sprite,
            e.ani[n].spr = e.spr[n]
        }
        function t() {
            for (var n = 0; n < e.cou; n++)
                e.spr[n].ena = !0,
                e.spr[n].hor = e.bod[n].hor,
                e.spr[n].ver = e.bod[n].ver,
                e.spr[n].hormir = e.mir[n] && e.sprmir[e.typ[n]]
        }
        function i() {
            for (var n = 0; n < e.cou; n++)
                e.spr[n].hor = e.bod[n].hor,
                e.spr[n].ver = e.bod[n].ver
        }
        function r() {
            for (var n = 0; n < e.cou; n++)
                ;
        }
        function o() {
            for (var n = 0; n < e.cou; n++)
                e.spr[n].hor = e.hordra[n],
                e.spr[n].ver = e.verdra[n]
        }
        function a() {
            for (var n = 0; n < e.cou; n++)
                e.spr[n].render()
        }
        e.spr = [],
        e.sprmir = [!0],
        e.makspr = n,
        e.resspr = t,
        e.movspr = i,
        e.stespr = r,
        e.timspr = o,
        e.draspr = a
    }(n = e.mol || (e.mol = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n(n) {
            e.makidl(n)
        }
        function t() {
            for (var n = 0; n < e.cou; n++)
                e.residl(n)
        }
        function i() {
            a()
        }
        function r() {
            for (var n = 0; n < e.cou; n++)
                e.sta[n] === e.stafol && e.ovefol(n)
        }
        function o() {
            for (var n = 0; n < e.cou; n++)
                switch (e.sta[n]) {
                case e.staidl:
                    e.steidl(n);
                    break;
                case e.stawai:
                    e.stewai(n);
                    break;
                case e.stahid:
                    e.stehid(n);
                    break;
                case e.stafol:
                    e.stefol(n);
                    break;
                case e.staend:
                    e.steend(n);
                    break;
                case e.stasho:
                    e.stesho(n)
                }
        }
        function a() {
            for (var n = 0; n < e.cou; n++)
                switch (e.sta[n]) {
                case e.staidl:
                    e.linidl(n);
                    break;
                case e.stawai:
                    e.linwai(n);
                    break;
                case e.stahid:
                    e.linhid(n);
                    break;
                case e.stafol:
                    e.linfol(n);
                    break;
                case e.staend:
                    e.linend(n);
                    break;
                case e.stasho:
                    e.linsho(n)
                }
        }
        function s() {
            for (var n = 0; n < e.cou; n++)
                e.draidl(n)
        }
        e.sta = [],
        e.stanon = 0,
        e.staidl = 1,
        e.stawai = 2,
        e.stahid = 3,
        e.stafol = 4,
        e.staend = 5,
        e.stasho = 6,
        e.maksta = n,
        e.ressta = t,
        e.stasta = i,
        e.ovesta = r,
        e.stesta = o,
        e.linsta = a,
        e.drasta = s
    }(n = e.mol || (e.mol = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        var n = [];
        function t(t) {
            n[t] = -1,
            e.ani[t].spe = 1,
            e.horvel[t] = 0,
            e.sta[t] = e.staend
        }
        function i(t) {
            if (!(n[t] >= 0)) {
                var i = e.ani[t].ind;
                n[t] = 1 == i || 3 == i ? -1 : i
            }
        }
        function r(n) {
            e.ani[n].ind,
            e.setsho(n)
        }
        e.setend = t,
        e.steend = i,
        e.linend = r
    }(n = e.mol || (e.mol = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.clifol = [e.newani(10, !0, 0)];
        var t = [],
            i = [];
        function r(r) {
            n.ani[r].setcli(n.clifol[n.typ[r]]),
            n.sta[r] = n.stafol,
            t[r] = e.sig(e.pla.box.hor - n.bod[r].hor),
            n.horvel[r] = n.vel[r] * t[r],
            i[r] = !1
        }
        function o(r) {
            if (0 == n.horvel[r] || t[r] < 0 && n.bod[r].hor <= e.pla.box.hor || t[r] > 0 && n.bod[r].hor >= e.pla.box.hor) {
                i[r] = !0;
                return
            }
        }
        function a(e) {}
        function s(e) {
            i[e] && n.setend(e)
        }
        n.setfol = r,
        n.ovefol = o,
        n.stefol = a,
        n.linfol = s
    }(n = e.mol || (e.mol = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t) {
            n.ani[t].spe = 1,
            n.ani[t].setcli(n.clihid[n.typ[t]]),
            e.plasfx(n.sfxhid[n.typ[t]]),
            n.sta[t] = n.stahid
        }
        function i(t) {
            n.spr[t].hormir = n.bod[t].hor > e.pla.box.hor && n.sprmir[n.typ[t]]
        }
        function r(e) {
            n.ani[e].don && n.setfol(e)
        }
        n.clihid = [e.newani(10, !1, 0)],
        n.sfxhid = [-1],
        n.sethid = t,
        n.stehid = i,
        n.linhid = r
    }(n = e.mol || (e.mol = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.cliidl = [e.newani(10, !0, 0)];
        var t = [];
        function i(e) {
            t[e] = new Engine.Box,
            t[e].ena = t[e].dra = !0
        }
        function r(e) {
            o(e)
        }
        function o(e) {
            n.ani[e].setcli(n.cliidl[n.typ[e]]),
            n.sta[e] = n.staidl
        }
        function a(t) {
            n.spr[t].hormir = n.bod[t].hor > e.pla.box.hor && n.sprmir[n.typ[t]]
        }
        function s(i) {
            if (n.box[i].pos[1] == e.pla.box.pos[1] && !(e.pla.verhitdir <= 0))
                t[i].hei = 1,
                t[i].veroff = -t[i].hei,
                t[i].wid = Math.abs(e.pla.box.hor - n.box[i].hor),
                t[i].horoff = -t[i].wid / 2,
                t[i].hor = e.pla.box.hor + .5 * t[i].wid * (e.pla.box.hor < n.box[i].hor ? 1 : -1),
                t[i].ver = n.box[i].ver,
                null == t[i].collide(e.SceneMap.instance.boxesSolids) && null == t[i].collide(e.che.bod) && n.setwai(i)
        }
        function l(e) {
            t[e].render()
        }
        n.makidl = i,
        n.residl = r,
        n.setidl = o,
        n.steidl = a,
        n.linidl = s,
        n.draidl = l
    }(n = e.mol || (e.mol = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n(e) {}
        function t(e) {}
        function i(e) {
            return !1
        }
        function r(n) {
            e.sta[n] = e.stanon
        }
        function o(e) {}
        function a(e) {}
        e.maknon = n,
        e.resnon = t,
        e.entnon = i,
        e.setnon = r,
        e.stenon = o,
        e.linnon = a
    }(n = e.mol || (e.mol = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t) {
            n.ani[t].spe = 1,
            n.ani[t].setcli(n.clisho[n.typ[t]]),
            e.plasfx(n.sfxsho[n.typ[t]]),
            n.sta[t] = n.stasho
        }
        function i(t) {
            n.spr[t].hormir = n.bod[t].hor > e.pla.box.hor && n.sprmir[n.typ[t]]
        }
        function r(e) {
            n.ani[e].don && n.setidl(e)
        }
        n.clisho = [e.newani(10, !1, 0)],
        n.sfxsho = [-1],
        n.setsho = t,
        n.stesho = i,
        n.linsho = r
    }(n = e.mol || (e.mol = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        var n = [];
        function t(t) {
            n[t] = 0,
            e.ani[t].spe = 1,
            e.sta[t] = e.stawai
        }
        function i(t) {
            if (0 == n[t]) {
                var i = e.ani[t].ind;
                n[t] = 0 == i || 2 == i ? 0 : i
            }
        }
        function r(n) {
            e.sethid(n)
        }
        e.setwai = t,
        e.stewai = i,
        e.linwai = r
    }(n = e.mol || (e.mol = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(e) {
            n.def[n.cou] = e,
            n.makdef(n.cou),
            n.makbox(n.cou),
            n.makspr(n.cou),
            n.makcol(n.cou),
            0 == n.cou++ && Engine.System.addListenersFrom(n)
        }
        function i(t, i) {
            return e.Entity.getDefProperty(n.def[t], i)
        }
        function r() {
            n.resphy(),
            n.resbox(),
            n.resspr(),
            n.resmac()
        }
        function o() {
            n.stapla()
        }
        function a() {
            e.SceneFreezer.stoped || (n.movpla(), n.movphy())
        }
        function s() {
            if (e.SceneFreezer.stoped)
                return
        }
        function l(e, t, i) {
            n.anispr(e.dat, i)
        }
        function c() {
            e.SceneFreezer.stoped || n.stemac()
        }
        function u() {
            if (e.SceneFreezer.stoped)
                return
        }
        function d() {
            e.SceneFreezer.stoped || (n.timpla(), n.timphy())
        }
        function p() {
            n.draspr(),
            n.dracol(),
            n.drabox()
        }
        function f() {
            n.clebox(),
            n.cou = 0
        }
        n.cou = 0,
        n.def = [],
        n.mak = t,
        n.getpro = i,
        n.onReset = r,
        n.onStart = o,
        n.onMoveUpdate = a,
        n.onOverlapUpdate = s,
        n.onSetFrame = l,
        n.onStepUpdate = c,
        n.onStateLinkUpdate = u,
        n.onTimeUpdate = d,
        n.onDrawObjectsBack = p,
        n.onClearScene = f
    }(n = e.hop || (e.hop = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n(n) {
            e.box[n] = new Engine.Box,
            e.box[n].dra = !0,
            e.fra[0].applyToBox(e.box[n]),
            e.box[n].lab = 207,
            e.box[n].dat = n
        }
        function t() {
            for (var n = 0; n < e.cou; n++)
                e.box[n].ena = !0,
                e.box[n].hor = e.def[n].instance.x,
                e.box[n].ver = e.def[n].instance.y
        }
        function i() {
            for (var n = 0; n < e.cou; n++)
                e.box[n].wid = 8,
                e.box[n].horoff = -4
        }
        function r() {
            for (var n = 0; n < e.cou; n++)
                e.box[n].renderAt(e.hordrapos[n], e.verdrapos[n])
        }
        function o() {
            e.box = []
        }
        e.box = [],
        e.makbox = n,
        e.resbox = t,
        e.onAnimationLateUpdate = i,
        e.drabox = r,
        e.clebox = o
    }(n = e.hop || (e.hop = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(e) {}
        function i(e) {
            if (!n.bre[e]) {
                n.setact(e);
                return
            }
            n.box[e].ena = !1,
            n.spr[e].ena = !1
        }
        function r() {}
        e.addAction("preinit", function() {}),
        n.pow = 2.65,
        n.makcol = t,
        n.tricol = i,
        n.dracol = r
    }(n = e.hop || (e.hop = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n(n) {
            e.bre[n] = e.getpro(n, "bre"),
            e.pou[n] = e.getpro(n, "pou"),
            e.def[n].instance.x += 4
        }
        e.bre = [],
        e.pou = [],
        e.makdef = n
    }(n = e.hop || (e.hop = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.horvel = [],
        n.vervel = [],
        n.hordravel = [],
        n.verdravel = [];
        var t = [],
            i = [];
        function r() {
            for (var e = 0; e < n.cou; e++)
                n.horvel[e] = 0,
                n.vervel[e] = 0,
                n.hordravel[e] = 0,
                n.verdravel[e] = 0,
                t[e] = 0,
                i[e] = 0,
                n.hordrapos[e] = n.def[e].instance.x,
                n.verdrapos[e] = n.def[e].instance.y,
                n.horhit[e] = null,
                n.verhit[e] = null
        }
        function o() {
            for (var t = 0; t < n.cou; t++)
                n.horhit[t] = n.box[t].cast(e.SceneMap.instance.boxesSolids, null, !0, n.horvel[t], !0, Engine.Box.LAYER_ALL),
                n.box[t].translate(n.horhit[t], !0, n.horvel[t], !0),
                n.verhit[t] = n.box[t].cast(e.SceneMap.instance.boxesSolids, null, !1, n.vervel[t], !0, Engine.Box.LAYER_ALL),
                n.box[t].translate(n.verhit[t], !1, n.vervel[t], !0)
        }
        function a() {
            for (var r = 0; r < n.cou; r++) {
                var o = n.box[r].getExtrapolation(e.SceneMap.instance.boxesSolids, n.horvel[r] + n.hordravel[r], n.vervel[r] + n.verdravel[r], !0);
                n.hordrapos[r] = o.x + t[r],
                n.verdrapos[r] = o.y + i[r],
                n.hordravel[r] = 0,
                n.verdravel[r] = 0,
                t[r] = 0,
                i[r] = 0
            }
        }
        n.hordrapos = [],
        n.verdrapos = [],
        n.horhit = [],
        n.verhit = [],
        n.resphy = r,
        n.movphy = o,
        n.timphy = a
    }(n = e.hop || (e.hop = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        var t = [];
        function i() {
            for (var i = 0; i < n.cou; i++) {
                t[i] = null,
                n.box[i].ver++;
                var r = n.box[i].collide(e.SceneMap.instance.boxesSolids);
                if (n.box[i].ver--, null != r)
                    for (var o = 0, a = r; o < a.length; o++) {
                        var s = a[o];
                        if (s.other.dat instanceof e.Platform) {
                            t[i] = s.other.dat,
                            t[i].chi.push(n.box[i]);
                            break
                        }
                    }
            }
        }
        function r() {
            for (var e = 0; e < n.cou; e++)
                null != t[e] && t[e].chi.push(n.box[e])
        }
        function o() {
            for (var e = 0; e < n.cou; e++)
                null != t[e] && (n.hordravel[e] += t[e].xvelmov() / Engine.Box.UNIT, n.verdravel[e] += t[e].yvelmov() / Engine.Box.UNIT)
        }
        n.stapla = i,
        n.movpla = r,
        n.timpla = o
    }(n = e.hop || (e.hop = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(e) {
            n.spr[e] = new Engine.Sprite,
            n.ani[e] = new Utils.Animator,
            n.ani[e].enabled = !0,
            n.ani[e].owner = n.ani[e].listener = n,
            n.ani[e].fra = n.fra,
            n.ani[e].dat = e
        }
        function i() {
            for (var e = 0; e < n.cou; e++)
                n.spr[e].ena = !0,
                n.spr[e].hor = n.def[e].instance.x,
                n.spr[e].ver = n.def[e].instance.y
        }
        function r(e, t) {
            t.applyToSprite(n.spr[e])
        }
        function o() {
            for (var e = 0; e < n.cou; e++)
                n.spr[e].hor = n.hordrapos[e],
                n.spr[e].ver = n.verdrapos[e],
                n.spr[e].render()
        }
        n.texind = 0,
        n.frahor = 0,
        n.fraver = 0,
        e.addAction("configure", function() {
            n.fra = e.FrameSelector.complex("hop", e.Resources.tex[n.texind], n.frahor, n.fraver)
        }),
        n.spr = [],
        n.ani = [],
        n.makspr = t,
        n.resspr = i,
        n.anispr = r,
        n.draspr = o
    }(n = e.hop || (e.hop = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n() {
            for (var n = 0; n < e.cou; n++)
                e.setidl(n)
        }
        function t() {
            for (var n = 0; n < e.cou; n++)
                e.sta[n] == e.staact && e.linact(n)
        }
        e.sta = [],
        e.staidl = 0,
        e.staact = 1,
        e.resmac = n,
        e.stemac = t
    }(n = e.hop || (e.hop = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t) {
            n.ani[t].setcli(n.cliact),
            e.plasfx(n.sfxact),
            n.sta[t] = n.staact
        }
        function i(e) {
            n.ani[e].don && n.setidl(e)
        }
        n.cliact = e.newani(1, !1, 1, 2, 5, 6, 7, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 9, 9, 9, 9, 9, 8, 8, 8, 7, 7, 6, 6, 5, 5, 2, 2, 1),
        n.sfxact = -1,
        n.setact = t,
        n.linact = i
    }(n = e.hop || (e.hop = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            for (var e = 0; e < n.cou; e++)
                i(e)
        }
        function i(e) {
            n.ani[e].setcli(n.cliidl),
            n.sta[e] = n.staidl
        }
        n.cliidl = e.newani(2, !0, 0, 0, 0, 0, 1, 1, 1, 1, 3, 3, 3, 4, 4, 4, 3, 3, 3, 2, 2, 1, 1, 1, 1),
        n.residl = t,
        n.setidl = i
    }(n = e.hop || (e.hop = {}))
}(gam || (gam = {})),
function(e) {
    e.addAction("inidef", function() {
        e.savidd = "spabur",
        e.DEBUG_FRAME_SELECTOR = !1,
        Engine.Box.debugRender = !1,
        e.tesgri.ena = !1,
        e.goa.skiena = !1,
        e.pla.enadeb = !1
    }),
    e.addAction("inidef", function() {
        e.pla.maxsui = 48,
        e.pla.suiunl = [!0, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1, !1],
        e.pla.suicos = [0, 6, 17, 24, 34, 48, 0, 0, 0, 0, 0, 0, 58, 79, 90, 105, 130, 180, 0, 0, 0, 0, 0, 0, 220, 250, 300, 10, 10, 10, 0, 0, 0, 0, 0, 0, 1, 2, 3, 2, 6, 12, 0, 0, 0, 0, 0, 0],
        e.pla.texind[0] = 1,
        e.pla.frahor[0] = 0,
        e.pla.fraver[0] = 0,
        e.pla.texind[1] = 4,
        e.pla.frahor[1] = 0,
        e.pla.fraver[1] = 0,
        e.pla.texind[2] = 0,
        e.pla.frahor[2] = 0,
        e.pla.fraver[2] = 247
    }),
    e.addAction("inidef", function() {}),
    e.addAction("inidef", function() {
        e.levpagsiz = 16,
        e.levpag = 7,
        e.maxlev = e.levpagsiz * e.levpag * 0 + 100
    }),
    e.addAction("inidef", function() {
        e.maxtex = 6,
        e.loatex = 1,
        e.Resources.audsca = .95,
        e.Resources.bgmsca = .42,
        e.Resources.sfxsca = 1.12,
        e.maxbgm = 1,
        e.bgmvol[0] = 1.75,
        e.maxsfx = 12,
        e.sfxvol[0] = 2,
        e.sfxvol[1] = 1.7,
        e.sfxvol[2] = 1.65,
        e.sfxvol[3] = 1.35,
        e.sfxvol[4] = 6.85,
        e.sfxvol[5] = 1.1,
        e.sfxvol[6] = 1.8,
        e.sfxvol[7] = 1.25,
        e.sfxvol[8] = 1.5,
        e.sfxvol[9] = 1.8,
        e.sfxvol[10] = 1.8,
        e.sfxvol[11] = 1.55,
        e.hop.sfxact = 6,
        e.can.sfxsho[0] = 7,
        e.can.sfxsho[1] = 7,
        e.bul.sfxexp[0] = 8,
        e.bul.sfxexp[1] = 8,
        e.fro.sfxjum[0] = 9,
        e.mol.sfxhid[0] = 10,
        e.mol.sfxsho[0] = 11
    }),
    e.addAction("inidef", function() {
        e.pla.sfxjum = 0,
        e.pla.sfxlos = 5,
        e.goa.sfxgot = 1,
        e.pic.sfxgot = 2
    }),
    e.addAction("inidef", function() {
        e.maxtex = 6,
        e.loatex = 2
    }),
    e.addAction("inidef", function() {
        e.pla.cliwallan = e.newani(6, !0, 3, 4, 5, 4)
    }),
    e.addAction("inidef", function() {
        e.pat.texind = 3,
        e.pat.frahor = 0,
        e.pat.fraver = 699;
        var n = e.pat.makani;
        e.pat.makani = function(t) {
            n(t);
            var i = e.pat.fra.length / 3;
            e.pat.ani[t].off = e.Level.speedrun || e.Level.practice && !e.Level.timatt ? 2 * i : e.Level.practice && e.Level.timatt ? i : 0
        },
        e.fly.texind = 3,
        e.fly.frahor = 0,
        e.fly.fraver = 640,
        e.fly.climov = e.newani(4, !0, 0, 1, 2, 3, 4, 5, 6, 7);
        var t = e.fly.makani;
        e.fly.makani = function(n) {
            t(n);
            var i = e.fly.fra.length / 3;
            e.fly.ani[n].off = e.Level.speedrun || e.Level.practice && !e.Level.timatt ? 2 * i : e.Level.practice && e.Level.timatt ? i : 0
        };
        var i = e.fly.timspr;
        e.fly.timspr = function() {
            i();
            for (var n = 0; n < e.fly.cou; n++)
                e.fly.spr[n].hormir = !1
        },
        e.spi.texind = 3,
        e.spi.frahor = 0,
        e.spi.fraver = 662,
        e.spi.cliidl = e.newani(12, !0, 0, 1, 2, 1);
        var r = e.spi.makani;
        e.spi.makani = function(n) {
            r(n);
            var t = e.spi.fra.length / 3;
            e.spi.ani[n].off = e.Level.speedrun || e.Level.practice && !e.Level.timatt ? 2 * t : e.Level.practice && e.Level.timatt ? t : 0
        },
        e.can.texind[0] = 3,
        e.can.frahor[0] = 0,
        e.can.fraver[0] = 726,
        e.can.clinor[0] = e.newani(9, !0, 0, 1, 2, 1),
        e.can.clisho[0] = e.newani(1, !1, 2, 5, 8, 10, 10, 10, 12, 12, 12, 15, 15, 15, 15, 15, 15, 15, 12, 9),
        e.can.shofra[0] = 3,
        e.can.bulste[0] = 5;
        var o = e.can.makani;
        e.can.makani = function(n) {
            o(n);
            var t = e.can.fra[e.can.typ[n]].length / 3;
            e.can.ani[n].off = e.Level.speedrun || e.Level.practice && !e.Level.timatt ? 2 * t : e.Level.practice && e.Level.timatt ? t : 0
        },
        e.bul.texind[0] = 3,
        e.bul.frahor[0] = 0,
        e.bul.fraver[0] = 764,
        e.bul.cliact[0] = e.newani(6, !0, 2, 1, 0, 1),
        e.bul.cliexp[0] = e.newani(1, !1, 3, 4, 5, 6, 7, 8, 9);
        var a = e.bul.makani;
        e.bul.makani = function(n) {
            a(n);
            var t = e.bul.fra[e.bul.typ[n]].length / 3;
            e.bul.ani[n].off = e.Level.speedrun || e.Level.practice && !e.Level.timatt ? 2 * t : e.Level.practice && e.Level.timatt ? t : 0
        },
        e.hop.texind = 3,
        e.hop.frahor = 0,
        e.hop.fraver = 784,
        e.hop.cliidl = e.newani(2, !0, 0, 0, 0, 0, 1, 1, 1, 1, 3, 3, 3, 4, 4, 4, 3, 3, 3, 2, 2, 1, 1, 1, 1),
        e.hop.cliact = e.newani(1, !1, 1, 2, 5, 6, 7, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 9, 9, 9, 9, 9, 8, 8, 8, 7, 7, 6, 6, 5, 5, 2, 2, 1),
        e.hop.pow = 2.65,
        e.fro.texind[0] = 3,
        e.fro.frahor[0] = 0,
        e.fro.fraver[0] = 804,
        e.fro.cliidl[0] = e.newani(10, !0, 0, 1, 2, 1),
        e.fro.clipre[0] = e.newani(3, !1, 1, 2, 1, 0, 0),
        e.fro.clijum[0] = e.newani(3, !1, 3, 4, 5),
        e.fro.clifal[0] = e.newani(3, !1, 6, 7, 8),
        e.fro.clilan[0] = e.newani(3, !1, 1, 2, 1);
        var s = e.fro.makani;
        e.fro.makani = function(n) {
            s(n);
            var t = e.fro.fra[e.fro.typ[n]].length / 3;
            e.fro.ani[n].off = e.Level.speedrun || e.Level.practice && !e.Level.timatt ? 2 * t : e.Level.practice && e.Level.timatt ? t : 0
        },
        e.mol.texind[0] = 3,
        e.mol.frahor[0] = 0,
        e.mol.fraver[0] = 28,
        e.mol.sprmir[0] = !1,
        e.mol.cliidl[0] = e.newani(10, !0, 0, 1, 2, 1),
        e.mol.clihid[0] = e.newani(1, !1, 3, 4, 5, 4, 3, 1, 6),
        e.mol.clifol[0] = e.newani(3, !0, 7, 6, 8, 6),
        e.mol.clisho[0] = e.newani(1, !1, 6, 1, 3, 4, 5, 4, 3, 1);
        var l = e.mol.makani;
        e.mol.makani = function(n) {
            l(n);
            var t = e.mol.fra[e.mol.typ[n]].length / 3;
            e.mol.ani[n].off = e.Level.speedrun || e.Level.practice && !e.Level.timatt ? 2 * t : e.Level.practice && e.Level.timatt ? t : 0
        },
        e.can.texind[1] = 3,
        e.can.frahor[1] = 0,
        e.can.fraver[1] = 0,
        e.can.horvel[1] = .5,
        e.can.clinor[1] = e.newani(9, !0, 0, 1, 2, 1),
        e.can.clisho[1] = e.newani(2, !1, 4, 3, 4, 5, 2, 2, 6, 6, 6, 6, 6, 2, 2, 2, 1, 1),
        e.can.shofra[1] = 3,
        e.can.bulste[1] = 8,
        e.bul.texind[1] = 3,
        e.bul.frahor[1] = 0,
        e.bul.fraver[1] = 48,
        e.bul.cliact[1] = e.newani(6, !0, 2, 1, 0, 1),
        e.bul.cliexp[1] = e.newani(1, !1, 3, 4, 5, 6, 7, 8, 9)
    }),
    e.addAction("inidef", function() {
        Engine.Renderer.xSizeViewIdeal = 160,
        Engine.Renderer.ySizeViewIdeal = 120
    }),
    e.addAction("inidef", function() {
        e.preloa.texind = 0,
        e.preloa.frahor = 0,
        e.preloa.fraver = 833,
        e.preloa.labhor = 0,
        e.preloa.labver = -8,
        e.preloa.titena = !0,
        e.preloa.titver = 7
    }),
    e.addAction("inidef", function() {
        e.titlab.texind[0] = 0,
        e.titlab.frahor[0] = 264,
        e.titlab.fraver[0] = 1008,
        e.titlab.labver[0] = -41,
        e.titlab.labhorsca[0] = 2,
        e.titlab.labversca[0] = 2
    }),
    e.addAction("inidef", function() {
        e.pla.inpcou = 4
    }),
    e.addAction("inidef", function() {
        e.pla.inplef.texind = 2,
        e.pla.inplef.frahor = 0,
        e.pla.inplef.fraver = 833,
        e.pla.inprig.texind = 2,
        e.pla.inprig.frahor = 0,
        e.pla.inprig.fraver = 952,
        e.pla.inpjum.texind = 2,
        e.pla.inpjum.frahor = 751,
        e.pla.inpjum.fraver = 690,
        e.pla.inpact.texind = 2,
        e.pla.inpact.frahor = 236,
        e.pla.inpact.fraver = 882
    }),
    e.addAction("inidef", function() {
        e.pla.higtutmov.indlev = [1],
        e.pla.higtutmov.red = 131 / 255,
        e.pla.higtutmov.gre = 1,
        e.pla.higtutmov.blu = 78 / 255,
        e.pla.higtutmov.wid = 74,
        e.pla.higtutmov.hei = 15,
        e.pla.higtutmov.hor = 38,
        e.pla.higtutmov.ver = 39.5,
        e.pla.higtutmov.maxsiz = 17,
        e.pla.higtutmov.maxloo = 25,
        e.pla.higtutmov.spe = 30,
        e.pla.higtutmov.int = !1
    }),
    e.addAction("inidef", function() {
        e.pla.higtutjum.indlev = [2],
        e.pla.higtutjum.red = 131 / 255,
        e.pla.higtutjum.gre = 1,
        e.pla.higtutjum.blu = 78 / 255,
        e.pla.higtutjum.wid = 35,
        e.pla.higtutjum.hei = 17,
        e.pla.higtutjum.hor = 19.5,
        e.pla.higtutjum.ver = 39.5,
        e.pla.higtutjum.maxsiz = 17,
        e.pla.higtutjum.maxloo = 25,
        e.pla.higtutjum.spe = 30,
        e.pla.higtutjum.int = !1
    }),
    e.addAction("inidef", function() {
        e.pla.higtutact.indlev = [4, 5],
        e.pla.higtutact.red = 131 / 255,
        e.pla.higtutact.gre = 1,
        e.pla.higtutact.blu = 78 / 255,
        e.pla.higtutact.wid = 35,
        e.pla.higtutact.hei = 17,
        e.pla.higtutact.hor = 19.5,
        e.pla.higtutact.ver = 39.5,
        e.pla.higtutact.maxsiz = 17,
        e.pla.higtutact.maxloo = 25,
        e.pla.higtutact.spe = 30,
        e.pla.higtutact.int = !1
    }),
    e.addAction("inidef", function() {
        e.higtutres.indlev = [3],
        e.higtutres.red = 131 / 255,
        e.higtutres.gre = 1,
        e.higtutres.blu = 78 / 255,
        e.higtutres.wid = 11,
        e.higtutres.hei = 11,
        e.higtutres.hor = 5.5,
        e.higtutres.ver = 5.5,
        e.higtutres.horofftou = 2,
        e.higtutres.verofftou = 0,
        e.higtutres.maxsiz = 17,
        e.higtutres.maxloo = 25,
        e.higtutres.spe = 30,
        e.higtutres.int = !1
    }),
    e.addAction("inidef", function() {
        e.maibuthig[0].red = e.maibuthig[1].red = 131 / 255,
        e.maibuthig[0].gre = e.maibuthig[1].gre = 1,
        e.maibuthig[0].blu = e.maibuthig[1].blu = 78 / 255,
        e.maibuthig[0].wid = e.maibuthig[1].wid = 61,
        e.maibuthig[0].hei = e.maibuthig[1].hei = 15,
        e.maibuthig[0].hor = e.maibuthig[1].hor = 0,
        e.maibuthig[0].ver = e.maibuthig[1].ver = 0,
        e.maibuthig[0].maxsiz = e.maibuthig[1].maxsiz = 14,
        e.maibuthig[0].maxloo = e.maibuthig[1].maxloo = 25,
        e.maibuthig[0].spe = e.maibuthig[1].spe = 30,
        e.maibuthig[0].int = e.maibuthig[1].int = !1
    }),
    e.addAction("inidef", function() {
        e.suiunlgui.ena = !0,
        e.suiunlgui.texind = 1,
        e.suiunlgui.frahor = 0,
        e.suiunlgui.fraver = 756,
        e.suiunlgui.hidpos = 22
    }),
    e.addAction("inidef", function() {
        e.suiunlhig.wid = 22,
        e.suiunlhig.hei = 28,
        e.suiunlhig.hor = 0,
        e.suiunlhig.ver = 0,
        e.suiunlhig.maxsiz = 14,
        e.suiunlhig.maxloo = 25,
        e.suiunlhig.spe = 30,
        e.suiunlhig.int = !1
    }),
    e.addAction("inidef", function() {
        e.suipaugui.ena = !0,
        e.suipaugui.texind = 1,
        e.suipaugui.frahor = 0,
        e.suipaugui.fraver = 943
    }),
    e.addAction("inidef", function() {
        e.glaunlgui.texind = 1,
        e.glaunlgui.frahor = 688,
        e.glaunlgui.fraver = 0,
        e.glaunlgui.ena = !0
    }),
    e.addAction("inidef", function() {
        e.diaruldef.bacred = e.rgbcom(132),
        e.diaruldef.bacgre = e.rgbcom(85),
        e.diaruldef.bacblu = e.rgbcom(212),
        e.diaruldef.higred = e.rgbcom(249),
        e.diaruldef.higgre = e.rgbcom(242),
        e.diaruldef.higblu = e.rgbcom(252),
        e.diaruldef.outred = e.rgbcom(12),
        e.diaruldef.outgre = e.rgbcom(3),
        e.diaruldef.outblu = e.rgbcom(41),
        e.diaruldef.cuthig = !1,
        e.diaruldef.cutout = !1
    }),
    e.addAction("inicon", function() {})
}(gam || (gam = {})),
function(e) {
    var n;
    e.addAction("inidef", function() {}),
    e.addAction("configure", function() {
        n = e.FrameSelector.complex("levbut", e.Resources.tex[3], 0, 112),
        e.diarulloc = new e.nonrul,
        e.diarulloc.len = 1,
        e.diarulloc.inispr = function(e) {
            n[0].applyToSprite(e.arr[0])
        },
        e.diarulunl = new e.nonrul,
        e.diarulunl.len = 1,
        e.diarulunl.inispr = function(e) {
            n[1].applyToSprite(e.arr[0])
        },
        e.diarulcle = new e.nonrul,
        e.diarulcle.len = 1,
        e.diarulcle.inispr = function(e) {
            n[2].applyToSprite(e.arr[0])
        },
        e.diarulatt = new e.nonrul,
        e.diarulatt.len = 1,
        e.diarulatt.inispr = function(e) {
            n[3].applyToSprite(e.arr[0])
        },
        e.diarulcom = new e.nonrul,
        e.diarulcom.len = 1,
        e.diarulcom.inispr = function(e) {
            n[4].applyToSprite(e.arr[0])
        },
        e.diarulend = new e.nonrul,
        e.diarulend.len = 1,
        e.diarulend.inispr = function(e) {
            n[5].applyToSprite(e.arr[0])
        },
        e.diarulpra = new e.nonrul,
        e.diarulpra.len = 1,
        e.diarulpra.inispr = function(e) {
            n[6].applyToSprite(e.arr[0])
        }
    })
}(gam || (gam = {})),
function(e) {
    e.addAction("inidef", function() {
        e.speresind = [11, 18, 25, 35, 49, 59, 69, 80, 91]
    }),
    e.addAction("inidef", function() {
        e.conlevtil = function() {
            if (62 === e.Level.index && (e.mirlev = !1), e.TOUCH_PREFERRED && e.chetouasp(1.55))
                switch (e.Level.index) {
                case 10:
                case 12:
                case 20:
                case 38:
                case 42:
                case 46:
                    e.mirlev = !1;
                    break;
                case 13:
                case 15:
                case 17:
                case 19:
                case 21:
                case 25:
                case 31:
                case 37:
                case 39:
                case 47:
                    e.mirlev = !0
                }
            e.Level.index > 90 ? e.Level.speedrun || e.Level.practice && !e.Level.timatt ? (e.horofftil = 640, e.verofftil = 40) : e.Level.practice && e.Level.timatt ? (e.horofftil = 640, e.verofftil = 0) : (e.horofftil = 480, e.verofftil = 40) : e.Level.index > 79 ? e.Level.speedrun || e.Level.practice && !e.Level.timatt ? (e.horofftil = 640, e.verofftil = 0) : e.Level.practice && e.Level.timatt ? (e.horofftil = 160, e.verofftil = 0) : (e.horofftil = 160, e.verofftil = 40) : e.Level.index > 68 ? e.Level.speedrun || e.Level.practice && !e.Level.timatt ? (e.horofftil = 160, e.verofftil = 0) : e.Level.practice && e.Level.timatt ? (e.horofftil = 0, e.verofftil = 0) : (e.horofftil = 0, e.verofftil = 40) : e.Level.index > 58 ? e.Level.speedrun || e.Level.practice && !e.Level.timatt ? (e.horofftil = 480, e.verofftil = 40) : e.Level.practice && e.Level.timatt ? (e.horofftil = 640, e.verofftil = 40) : (e.horofftil = 320, e.verofftil = 40) : e.Level.index > 48 ? e.Level.speedrun || e.Level.practice && !e.Level.timatt ? (e.horofftil = 0, e.verofftil = 0) : e.Level.practice && e.Level.timatt ? (e.horofftil = 480, e.verofftil = 0) : (e.horofftil = 640, e.verofftil = 40) : e.Level.index > 34 ? e.Level.speedrun || e.Level.practice && !e.Level.timatt ? (e.horofftil = 160, e.verofftil = 40) : e.Level.practice && e.Level.timatt ? (e.horofftil = 320, e.verofftil = 40) : (e.horofftil = 640, e.verofftil = 0) : e.Level.index > 24 ? e.Level.speedrun || e.Level.practice && !e.Level.timatt ? (e.horofftil = 320, e.verofftil = 40) : e.Level.practice && e.Level.timatt ? (e.horofftil = 160, e.verofftil = 40) : (e.horofftil = 480, e.verofftil = 0) : e.Level.index > 17 ? e.Level.speedrun || e.Level.practice && !e.Level.timatt ? (e.horofftil = 0, e.verofftil = 40) : e.Level.practice && e.Level.timatt ? (e.horofftil = 480, e.verofftil = 40) : (e.horofftil = 320, e.verofftil = 0) : e.Level.index > 6 ? e.Level.speedrun || e.Level.practice && !e.Level.timatt ? (e.horofftil = 480, e.verofftil = 0) : e.Level.practice && e.Level.timatt ? (e.horofftil = 320, e.verofftil = 0) : (e.horofftil = 160, e.verofftil = 0) : e.Level.speedrun || e.Level.practice && !e.Level.timatt ? (e.horofftil = 320, e.verofftil = 0) : e.Level.practice && e.Level.timatt ? (e.horofftil = 0, e.verofftil = 40) : (e.horofftil = 0, e.verofftil = 0),
            e.Level.index > 90 ? e.Level.speedrun || e.Level.practice && !e.Level.timatt ? (e.horoffsky = 0, e.veroffsky = 0) : e.Level.practice && e.Level.timatt ? (e.horoffsky = 496, e.veroffsky = 192) : (e.horoffsky = 736, e.veroffsky = 48) : e.Level.index > 79 ? e.Level.speedrun || e.Level.practice && !e.Level.timatt ? (e.horoffsky = 496, e.veroffsky = 48) : e.Level.practice && e.Level.timatt ? (e.horoffsky = 0, e.veroffsky = 0) : (e.horoffsky = 736, e.veroffsky = 192) : e.Level.index > 68 ? e.Level.speedrun || e.Level.practice && !e.Level.timatt ? (e.horoffsky = 736, e.veroffsky = 48) : e.Level.practice && e.Level.timatt ? (e.horoffsky = 496, e.veroffsky = 48) : (e.horoffsky = 0, e.veroffsky = 0) : e.Level.index > 58 ? e.Level.speedrun || e.Level.practice && !e.Level.timatt ? (e.horoffsky = 736, e.veroffsky = 192) : e.Level.practice && e.Level.timatt ? (e.horoffsky = 736, e.veroffsky = 48) : (e.horoffsky = 496, e.veroffsky = 192) : e.Level.index > 48 ? e.Level.speedrun || e.Level.practice && !e.Level.timatt ? (e.horoffsky = 496, e.veroffsky = 192) : e.Level.practice && e.Level.timatt ? (e.horoffsky = 736, e.veroffsky = 192) : (e.horoffsky = 496, e.veroffsky = 48) : e.Level.index > 34 ? e.Level.speedrun || e.Level.practice && !e.Level.timatt ? (e.horoffsky = 0, e.veroffsky = 0) : e.Level.practice && e.Level.timatt ? (e.horoffsky = 496, e.veroffsky = 192) : (e.horoffsky = 736, e.veroffsky = 48) : e.Level.index > 24 ? e.Level.speedrun || e.Level.practice && !e.Level.timatt ? (e.horoffsky = 496, e.veroffsky = 48) : e.Level.practice && e.Level.timatt ? (e.horoffsky = 736, e.veroffsky = 48) : (e.horoffsky = 736, e.veroffsky = 192) : e.Level.index > 17 ? e.Level.speedrun || e.Level.practice && !e.Level.timatt ? (e.horoffsky = 736, e.veroffsky = 192) : e.Level.practice && e.Level.timatt ? (e.horoffsky = 0, e.veroffsky = 0) : (e.horoffsky = 496, e.veroffsky = 48) : e.Level.index > 6 ? e.Level.speedrun || e.Level.practice && !e.Level.timatt ? (e.horoffsky = 736, e.veroffsky = 48) : e.Level.practice && e.Level.timatt ? (e.horoffsky = 736, e.veroffsky = 192) : (e.horoffsky = 496, e.veroffsky = 192) : e.Level.speedrun || e.Level.practice && !e.Level.timatt ? (e.horoffsky = 496, e.veroffsky = 192) : e.Level.practice && e.Level.timatt ? (e.horoffsky = 496, e.veroffsky = 48) : (e.horoffsky = 0, e.veroffsky = 0)
        },
        e.conlevcam = function() {
            var n = Engine.Renderer.xSizeView < Engine.Renderer.ySizeView;
            if (e.TOUCH_PREFERRED) {
                if (n) {
                    switch (e.Level.index) {
                    case 1:
                    case 4:
                    case 5:
                    case 6:
                    case 7:
                    case 26:
                    case 27:
                    case 35:
                    case 36:
                    case 37:
                    case 38:
                    case 41:
                    case 42:
                    case 46:
                    case 48:
                    case 49:
                    case 50:
                    case 51:
                    case 52:
                    case 53:
                    case 54:
                    case 57:
                    case 62:
                    case 65:
                    case 66:
                    case 70:
                    case 71:
                    case 72:
                    case 73:
                    case 74:
                    case 75:
                    case 76:
                    case 78:
                    case 80:
                    case 81:
                    case 83:
                    case 85:
                    case 86:
                    case 94:
                    case 95:
                    case 97:
                        e.camoff -= 4;
                        break;
                    case 2:
                    case 3:
                    case 11:
                    case 12:
                    case 17:
                    case 19:
                    case 22:
                    case 24:
                    case 28:
                    case 30:
                    case 32:
                    case 34:
                    case 43:
                    case 44:
                    case 45:
                    case 59:
                    case 60:
                    case 61:
                    case 63:
                    case 64:
                    case 68:
                    case 69:
                    case 77:
                    case 79:
                    case 82:
                    case 84:
                    case 88:
                    case 91:
                    case 93:
                    case 99:
                    case 100:
                        e.camoff -= 8;
                        break;
                    case 9:
                        e.camoff -= -4;
                        break;
                    case 10:
                    case 16:
                        e.camoff += 0;
                        break;
                    case 13:
                    case 18:
                    case 20:
                    case 25:
                    case 31:
                    case 47:
                    case 55:
                    case 56:
                        e.camoff -= 16;
                        break;
                    case 15:
                    case 21:
                    case 23:
                    case 29:
                    case 67:
                    case 87:
                    case 89:
                    case 90:
                    case 92:
                    case 96:
                    case 98:
                        e.camoff -= 12;
                        break;
                    case 33:
                        e.camoff -= 20;
                        break;
                    case 39:
                        e.camoff -= 0
                    }
                    if (e.Level.practice)
                        switch (e.Level.index) {
                        case 1:
                        case 4:
                        case 5:
                            e.camoff += 4;
                            break;
                        case 2:
                        case 3:
                            e.camoff += 8
                        }
                    e.camoff += 4
                } else {
                    switch (e.Level.index) {
                    case 9:
                    case 11:
                    case 12:
                    case 13:
                    case 14:
                    case 15:
                    case 16:
                    case 19:
                    case 22:
                    case 24:
                    case 25:
                    case 27:
                    case 28:
                    case 37:
                    case 40:
                        e.camoff += 1;
                        break;
                    case 10:
                        e.camoff -= -1;
                        break;
                    case 20:
                    case 43:
                        e.camoff -= 2;
                        break;
                    case 26:
                    case 35:
                        e.camoff -= 4;
                        break;
                    case 44:
                        e.camoff -= 6
                    }
                    if (e.Level.speedrun || e.Level.practice)
                        switch (e.Level.index) {
                        case 9:
                        case 10:
                        case 11:
                        case 13:
                        case 16:
                        case 25:
                        case 44:
                            e.camoff -= 1;
                            break;
                        case 20:
                            e.camoff += 0;
                            break;
                        case 23:
                            e.camoff -= 2
                        }
                }
            } else if (n) {
                switch (e.Level.index) {
                case 1:
                case 4:
                case 5:
                case 6:
                case 7:
                case 8:
                case 26:
                case 27:
                case 35:
                case 36:
                case 37:
                case 38:
                case 41:
                case 42:
                case 46:
                case 48:
                case 49:
                case 50:
                case 51:
                case 52:
                case 53:
                case 54:
                case 57:
                case 62:
                case 65:
                case 66:
                case 70:
                case 71:
                case 72:
                case 73:
                case 74:
                case 75:
                case 76:
                case 78:
                case 80:
                case 81:
                case 83:
                case 85:
                case 86:
                case 94:
                case 95:
                case 97:
                    e.camoff -= 4;
                    break;
                case 2:
                case 3:
                case 11:
                case 12:
                case 17:
                case 19:
                case 22:
                case 24:
                case 28:
                case 30:
                case 32:
                case 34:
                case 43:
                case 44:
                case 45:
                case 59:
                case 60:
                case 61:
                case 63:
                case 64:
                case 68:
                case 69:
                case 77:
                case 79:
                case 82:
                case 84:
                case 88:
                case 91:
                case 93:
                case 99:
                case 100:
                    e.camoff -= 8;
                    break;
                case 9:
                case 39:
                    e.camoff -= 0;
                    break;
                case 10:
                case 16:
                    e.camoff += 0;
                    break;
                case 13:
                case 18:
                case 20:
                case 25:
                case 31:
                case 47:
                case 55:
                case 56:
                    e.camoff -= 16;
                    break;
                case 15:
                case 21:
                case 23:
                case 29:
                case 67:
                case 87:
                case 89:
                case 90:
                case 92:
                case 96:
                case 98:
                    e.camoff -= 12;
                    break;
                case 33:
                    e.camoff -= 20
                }
                if (e.Level.practice)
                    switch (e.Level.index) {
                    case 1:
                    case 4:
                    case 5:
                        e.camoff += 4;
                        break;
                    case 2:
                    case 3:
                        e.camoff += 8
                    }
                else if (e.Level.speedrun)
                    switch (e.Level.index) {
                    case 1:
                    case 4:
                    case 5:
                        e.camoff += 4;
                        break;
                    case 2:
                    case 3:
                        e.camoff += 8
                    }
                e.camoff += 4
            } else {
                switch (e.Level.index) {
                case 1:
                case 4:
                case 5:
                case 6:
                case 7:
                case 8:
                case 18:
                case 21:
                case 23:
                case 25:
                case 26:
                case 27:
                case 32:
                case 35:
                case 36:
                case 37:
                case 38:
                case 39:
                case 42:
                case 45:
                case 46:
                case 47:
                case 48:
                case 49:
                case 50:
                case 51:
                case 52:
                case 53:
                case 54:
                case 55:
                case 56:
                case 57:
                case 62:
                case 65:
                case 66:
                case 70:
                case 71:
                case 72:
                case 73:
                case 74:
                case 75:
                case 76:
                case 78:
                case 80:
                case 81:
                case 83:
                case 85:
                case 86:
                case 94:
                case 95:
                case 97:
                    e.camoff -= 4;
                    break;
                case 2:
                case 3:
                case 11:
                case 13:
                case 20:
                case 28:
                case 29:
                case 30:
                case 31:
                case 33:
                case 34:
                case 41:
                case 43:
                case 44:
                case 59:
                case 61:
                case 63:
                case 64:
                case 67:
                case 68:
                case 69:
                case 77:
                case 79:
                case 82:
                case 84:
                case 88:
                case 91:
                case 93:
                case 99:
                case 100:
                    e.camoff -= 8;
                    break;
                case 10:
                    e.camoff -= 0;
                    break;
                case 16:
                    e.camoff += 0;
                    break;
                case 87:
                case 89:
                case 90:
                case 92:
                case 96:
                case 98:
                    e.camoff -= 12
                }
                if (e.Level.practice) {
                    switch (e.Level.index) {
                    case 1:
                    case 4:
                    case 5:
                        e.camoff += 4;
                        break;
                    case 2:
                    case 3:
                        e.camoff += 8
                    }
                    e.camoff += 1
                } else if (e.Level.speedrun) {
                    switch (e.Level.index) {
                    case 1:
                    case 4:
                    case 5:
                        e.camoff += 4;
                        break;
                    case 2:
                    case 3:
                        e.camoff += 8
                    }
                    e.camoff += 1
                }
            }
            e.camoff += e.extcamoff
        }
    })
}(gam || (gam = {})),
function(e) {
    e.defRecordSpeedrunBronze = 0,
    e.defRecordSpeedrunSilver = 0,
    e.defRecordSpeedrunGold = 0,
    e.defRecordSpeedrunPlatinum = 0,
    e.addAction("inidef", function() {
        function n(n, t, i, r, o) {
            e.meddat.val[t + 12 * n] = n,
            e.meddat.top[t + 12 * n] = i,
            e.meddat.bot[t + 12 * n] = r,
            e.meddat.con[t + 12 * n] = o
        }
        e.defRecordSpeedrunBronze = 4200,
        e.defRecordSpeedrunSilver = 18e3,
        e.defRecordSpeedrunGold = 42300,
        e.defRecordSpeedrunPlatinum = 22800,
        e.defRecordSpeedrun = 46500,
        e.meddat.valind = function(e) {
            return e - 12 * Math.floor(e / 12)
        };
        var t = 100,
            i = 200,
            r = 300,
            o = 400,
            a = 0,
            s = 0;
        n(s, a++, function() {
            return "CLEAR 15 LEVELS"
        }, function() {
            return "IN NORMAL MODE"
        }, function() {
            return e.levflacoua() >= 15
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 25"
        }, function() {
            return "WITHOUT JUMPING"
        }, function() {
            return null != e.Level.instance && 25 == e.Level.index && e.goa.win && e.pla.levjumcou <= 0
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 43"
        }, function() {
            return "JUMPING JUST 1 TIME"
        }, function() {
            return null != e.Level.instance && 43 == e.Level.index && e.goa.win && e.pla.levjumcou <= 1
        }),
        n(s, a++, function() {
            return "GET 50 TIME ATTACK"
        }, function() {
            return "FLAGS"
        }, function() {
            return e.levflacoua() >= 150
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 45"
        }, function() {
            return "WITHOUT JUMPING"
        }, function() {
            return null != e.Level.instance && 45 == e.Level.index && e.goa.win && e.pla.levjumcou <= 0
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 57 JUMPING"
        }, function() {
            return "3 TIMES OR LESS"
        }, function() {
            return null != e.Level.instance && 57 == e.Level.index && e.goa.win && e.pla.levjumcou <= 3
        }),
        n(s, a++, function() {
            return "CLEAR " + (e.speresind[1] - 1) + " SPEEDRUN LEVELS"
        }, function() {
            return "IN LESS THAN " + e.LevelTimer.getTextValue(e.defRecordSpeedrunBronze)
        }, function() {
            return null != e.Level.instance && e.Level.speedrun && e.goa.win && e.Level.index == e.speresind[1] - 1 && e.Level.countStepsSpeedrun <= e.defRecordSpeedrunBronze
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 61 JUMPING"
        }, function() {
            return "2 TIMES OR LESS"
        }, function() {
            return null != e.Level.instance && 61 == e.Level.index && e.goa.win && e.pla.levjumcou <= 2
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 65 WITHOUT"
        }, function() {
            return "YOUR JETPACK OR JUMPING"
        }, function() {
            return null != e.Level.instance && 65 == e.Level.index && e.goa.win && 0 == e.pla.levjumcou && 0 == e.pla.levbrucou
        }),
        n(s, a++, function() {
            return "GET " + t + " COINS"
        }, function() {
            return e.goa.gamcou >= t ? "" : "- " + (t - e.goa.gamcou) + " LEFT -"
        }, function() {
            return e.goa.gamcou >= t
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 66"
        }, function() {
            return "JUMPING JUST 1 TIME"
        }, function() {
            return null != e.Level.instance && 66 == e.Level.index && e.goa.win && e.pla.levjumcou <= 1
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 76"
        }, function() {
            return "JUMPING JUST 1 TIME"
        }, function() {
            return null != e.Level.instance && 76 == e.Level.index && e.goa.win && e.pla.levjumcou <= 1
        }),
        a = 0,
        n(s = 1, a++, function() {
            return "CLEAR 40 LEVELS"
        }, function() {
            return "IN NORMAL MODE"
        }, function() {
            return e.levflacoua() >= 40
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 14 JUMPING"
        }, function() {
            return "2 TIMES OR LESS"
        }, function() {
            return null != e.Level.instance && 14 == e.Level.index && e.goa.win && e.pla.levjumcou <= 2
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 29 JUMPING"
        }, function() {
            return "2 TIMES OR LESS"
        }, function() {
            return null != e.Level.instance && 29 == e.Level.index && e.goa.win && e.pla.levjumcou <= 2
        }),
        n(s, a++, function() {
            return "GET 100 TIME ATTACK"
        }, function() {
            return "FLAGS"
        }, function() {
            return e.levflacoua() >= 200
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 56"
        }, function() {
            return "JUMPING 5 TIMES OR LESS"
        }, function() {
            return null != e.Level.instance && 56 == e.Level.index && e.goa.win && e.pla.levjumcou <= 5
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 59"
        }, function() {
            return "WITHOUT JUMPING"
        }, function() {
            return null != e.Level.instance && 59 == e.Level.index && e.goa.win && e.pla.levjumcou <= 0
        }),
        n(s, a++, function() {
            return "CLEAR " + (e.speresind[4] - 1) + " SPEEDRUN LEVELS"
        }, function() {
            return "IN LESS THAN " + e.LevelTimer.getTextValue(e.defRecordSpeedrunSilver)
        }, function() {
            return null != e.Level.instance && e.Level.speedrun && e.goa.win && e.Level.index == e.speresind[4] - 1 && e.Level.countStepsSpeedrun <= e.defRecordSpeedrunSilver
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 67"
        }, function() {
            return "WITHOUT JUMPING"
        }, function() {
            return null != e.Level.instance && 67 == e.Level.index && e.goa.win && e.pla.levjumcou <= 0
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 74 JUMPING"
        }, function() {
            return "2 TIMES OR LESS"
        }, function() {
            return null != e.Level.instance && 74 == e.Level.index && e.goa.win && e.pla.levjumcou <= 2
        }),
        n(s, a++, function() {
            return "GET " + i + " COINS"
        }, function() {
            return e.goa.gamcou >= i ? "" : "- " + (i - e.goa.gamcou) + " LEFT -"
        }, function() {
            return e.goa.gamcou >= i
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 96"
        }, function() {
            return "JUMPING 3 TIMES OR LESS"
        }, function() {
            return null != e.Level.instance && 96 == e.Level.index && e.goa.win && e.pla.levjumcou <= 3
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 99"
        }, function() {
            return "WITHOUT JUMPING"
        }, function() {
            return null != e.Level.instance && 99 == e.Level.index && e.goa.win && e.pla.levjumcou <= 0
        }),
        a = 0,
        n(s = 2, a++, function() {
            return "CLEAR NORMAL MODE"
        }, function() {
            return ""
        }, function() {
            return e.levflacoua() >= 100
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 16"
        }, function() {
            return "JUMPING 1 TIME"
        }, function() {
            return null != e.Level.instance && 16 == e.Level.index && e.goa.win && e.pla.levjumcou <= 1
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 20"
        }, function() {
            return "JUMPING 1 TIME"
        }, function() {
            return null != e.Level.instance && 20 == e.Level.index && e.goa.win && e.pla.levjumcou <= 1
        }),
        n(s, a++, function() {
            return "CLEAR TIME ATTACK MODE"
        }, function() {
            return ""
        }, function() {
            return e.levflacoua() >= 300
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 23"
        }, function() {
            return "WITHOUT JUMPING"
        }, function() {
            return null != e.Level.instance && 23 == e.Level.index && e.goa.win && e.pla.levjumcou <= 0
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 31"
        }, function() {
            return "WITHOUT JUMPING"
        }, function() {
            return null != e.Level.instance && 31 == e.Level.index && e.goa.win && e.pla.levjumcou <= 0
        }),
        n(s, a++, function() {
            return "CLEAR SPEEDRUN MODE"
        }, function() {
            return "IN LESS THAN " + e.LevelTimer.getTextValue(e.defRecordSpeedrunGold)
        }, function() {
            return 0 != e.recordSpeedrun && e.recordSpeedrun <= e.defRecordSpeedrunGold || null != e.Level.instance && e.Level.speedrun && e.goa.win && e.Level.index == e.maxlev && e.Level.countStepsSpeedrun <= e.defRecordSpeedrunGold
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 33 JUMPING"
        }, function() {
            return "3 TIMES OR LESS"
        }, function() {
            return null != e.Level.instance && 33 == e.Level.index && e.goa.win && e.pla.levjumcou <= 3
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 44 JUMPING"
        }, function() {
            return "4 TIMES OR LESS"
        }, function() {
            return null != e.Level.instance && 44 == e.Level.index && e.goa.win && e.pla.levjumcou <= 4
        }),
        n(s, a++, function() {
            return "GET " + r + " COINS"
        }, function() {
            return e.goa.gamcou >= r ? "" : "- " + (r - e.goa.gamcou) + " LEFT -"
        }, function() {
            return e.goa.gamcou >= r
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 93 WITH 5"
        }, function() {
            return "JUMPS AND NO JETPACK"
        }, function() {
            return null != e.Level.instance && 93 == e.Level.index && e.goa.win && e.pla.levjumcou <= 5 && e.pla.levbrucou <= 0
        }),
        n(s, a++, function() {
            return "CLEAR LEVEL 100 WITH 2"
        }, function() {
            return "JUMPS AND 2 JETPACK USES"
        }, function() {
            return null != e.Level.instance && 100 == e.Level.index && e.goa.win && e.pla.levjumcou <= 2 && e.pla.levbrucou <= 2
        }),
        a = 0,
        n(s = 3, a++, function() {
            return "GET ALL BRONZE, SILVER,"
        }, function() {
            return "AND GOLD MEDALS"
        }, function() {
            return e.meddat.medcou(0) == e.meddat.maxmed(0) && e.meddat.medcou(1) == e.meddat.maxmed(1) && e.meddat.medcou(2) == e.meddat.maxmed(2)
        }),
        n(s, a++, function() {
            return "GET " + o + " COINS"
        }, function() {
            return e.goa.gamcou >= o ? "" : "- " + (o - e.goa.gamcou) + " LEFT -"
        }, function() {
            return e.goa.gamcou >= o
        }),
        n(s, a++, function() {
            return "PRACTICE LEVEL 10 UNDER " + e.LevelTimer.getTextValue(159)
        }, function() {
            return "WITH INVINCIBILITY GLASSES ON"
        }, function() {
            return e.meddat.glaunl() && null != e.Level.instance && 10 == e.Level.index && e.goa.win && (e.LevelRealTimer.ste <= 159 || "2.65" == e.LevelTimer.getTextValue(e.LevelTimer.ste))
        }),
        n(s, a++, function() {
            return "PRACTICE LEVEL 37 UNDER " + e.LevelTimer.getTextValue(138)
        }, function() {
            return "WITH INVINCIBILITY GLASSES ON"
        }, function() {
            return e.meddat.glaunl() && null != e.Level.instance && 37 == e.Level.index && e.goa.win && (e.LevelRealTimer.ste <= 138 || "2.30" == e.LevelTimer.getTextValue(e.LevelTimer.ste))
        }),
        n(s, a++, function() {
            return "PRACTICE LEVEL 39 UNDER " + e.LevelTimer.getTextValue(132)
        }, function() {
            return "WITH INVINCIBILITY GLASSES ON"
        }, function() {
            return e.meddat.glaunl() && null != e.Level.instance && 39 == e.Level.index && e.goa.win && (e.LevelRealTimer.ste <= 132 || "2.20" == e.LevelTimer.getTextValue(e.LevelTimer.ste))
        }),
        n(s, a++, function() {
            return "PRACTICE LEVEL 42 UNDER " + e.LevelTimer.getTextValue(132)
        }, function() {
            return "WITH INVINCIBILITY GLASSES ON"
        }, function() {
            return e.meddat.glaunl() && null != e.Level.instance && 42 == e.Level.index && e.goa.win && (e.LevelRealTimer.ste <= 132 || "2.20" == e.LevelTimer.getTextValue(e.LevelTimer.ste))
        }),
        n(s, a++, function() {
            return "PRACTICE LEVEL 47 UNDER " + e.LevelTimer.getTextValue(180)
        }, function() {
            return "WITH INVINCIBILITY GLASSES ON"
        }, function() {
            return e.meddat.glaunl() && null != e.Level.instance && 47 == e.Level.index && e.goa.win && (e.LevelRealTimer.ste <= 180 || "3.00" == e.LevelTimer.getTextValue(e.LevelTimer.ste))
        }),
        n(s, a++, function() {
            return "PRACTICE LEVEL 52 UNDER " + e.LevelTimer.getTextValue(153)
        }, function() {
            return "WITH INVINCIBILITY GLASSES ON"
        }, function() {
            return e.meddat.glaunl() && null != e.Level.instance && 52 == e.Level.index && e.goa.win && (e.LevelRealTimer.ste <= 153 || "2.55" == e.LevelTimer.getTextValue(e.LevelTimer.ste))
        }),
        n(s, a++, function() {
            return "PRACTICE LEVEL 87 UNDER " + e.LevelTimer.getTextValue(117)
        }, function() {
            return "WITH INVINCIBILITY GLASSES ON"
        }, function() {
            return e.meddat.glaunl() && null != e.Level.instance && 87 == e.Level.index && e.goa.win && (e.LevelRealTimer.ste <= 117 || "1.95" == e.LevelTimer.getTextValue(e.LevelTimer.ste))
        }),
        n(s, a++, function() {
            return "PRACTICE LEVEL 89 UNDER " + e.LevelTimer.getTextValue(111)
        }, function() {
            return "WITH INVINCIBILITY GLASSES ON"
        }, function() {
            return e.meddat.glaunl() && null != e.Level.instance && 89 == e.Level.index && e.goa.win && (e.LevelRealTimer.ste <= 111 || "1.85" == e.LevelTimer.getTextValue(e.LevelTimer.ste))
        }),
        n(s, a++, function() {
            return "PRACTICE LEVEL 92 UNDER " + e.LevelTimer.getTextValue(190.8)
        }, function() {
            return "WITH INVINCIBILITY GLASSES ON"
        }, function() {
            return e.meddat.glaunl() && null != e.Level.instance && 92 == e.Level.index && e.goa.win && (e.LevelRealTimer.ste <= 190.8 || "3.18" == e.LevelTimer.getTextValue(e.LevelTimer.ste))
        }),
        n(s, a++, function() {
            return "CLEAR SPEEDRUN UNDER " + e.LevelTimer.getTextValue(e.defRecordSpeedrunPlatinum)
        }, function() {
            return "WITH INVINCIBILITY GLASSES ON"
        }, function() {
            return 0 != e.recordSpeedrunGlasses && e.recordSpeedrunGlasses <= e.defRecordSpeedrunPlatinum || e.Level.glawasact && null != e.Level.instance && e.Level.speedrun && e.goa.win && e.Level.index == e.maxlev && e.Level.countStepsSpeedrun <= e.defRecordSpeedrunPlatinum
        })
    })
}(gam || (gam = {})),
function(e) {
    var n,
        t;
    t = n = e.pla || (e.pla = {}),
    e.addAction("inidef", function() {
        t.levstenor[1] = 75,
        t.levstehar[1] = 45,
        t.levstenor[2] = 85,
        t.levstehar[2] = 60,
        t.levstenor[3] = 110,
        t.levstehar[3] = 75,
        t.levstenor[4] = 140,
        t.levstehar[4] = 100,
        t.levstenor[5] = 185,
        t.levstehar[5] = 105,
        t.levstenor[6] = 160,
        t.levstehar[6] = 120,
        t.levstenor[7] = 180,
        t.levstehar[7] = 130,
        t.levstenor[8] = 255,
        t.levstehar[8] = 175,
        t.levstenor[9] = 170,
        t.levstehar[9] = 135,
        t.levstenor[10] = 340,
        t.levstehar[10] = 295,
        t.levstenor[11] = 405,
        t.levstehar[11] = 295,
        t.levstenor[12] = 265,
        t.levstehar[12] = 210,
        t.levstenor[13] = 360,
        t.levstehar[13] = 275,
        t.levstenor[14] = 195,
        t.levstehar[14] = 145,
        t.levstenor[15] = 400,
        t.levstehar[15] = 340,
        t.levstenor[16] = 175,
        t.levstehar[16] = 140,
        t.levstenor[17] = 235,
        t.levstehar[17] = 195,
        t.levstenor[18] = 180,
        t.levstehar[18] = 140,
        t.levstenor[19] = 225,
        t.levstehar[19] = 205,
        t.levstenor[20] = 225,
        t.levstehar[20] = 200,
        t.levstenor[21] = 145,
        t.levstehar[21] = 125,
        t.levstenor[22] = 295,
        t.levstehar[22] = 215,
        t.levstenor[23] = 270,
        t.levstehar[23] = 250,
        t.levstenor[24] = 160,
        t.levstehar[24] = 135,
        t.levstenor[25] = 170,
        t.levstehar[25] = 145,
        t.levstenor[26] = 240,
        t.levstehar[26] = 180,
        t.levstenor[27] = 310,
        t.levstehar[27] = 255,
        t.levstenor[28] = 305,
        t.levstehar[28] = 230,
        t.levstenor[29] = 330,
        t.levstehar[29] = 170,
        t.levstenor[30] = 315,
        t.levstehar[30] = 225,
        t.levstenor[31] = 180,
        t.levstehar[31] = 150,
        t.levstenor[32] = 180,
        t.levstehar[32] = 125,
        t.levstenor[33] = 395,
        t.levstehar[33] = 350,
        t.levstenor[34] = 590,
        t.levstehar[34] = 440,
        t.levstenor[35] = 150,
        t.levstehar[35] = 120,
        t.levstenor[36] = 230,
        t.levstehar[36] = 165,
        t.levstenor[37] = 270,
        t.levstehar[37] = 190,
        t.levstenor[38] = 260,
        t.levstehar[38] = 215,
        t.levstenor[39] = 340,
        t.levstehar[39] = 225,
        t.levstenor[40] = 175,
        t.levstehar[40] = 140,
        t.levstenor[41] = 270,
        t.levstehar[41] = 185,
        t.levstenor[42] = 310,
        t.levstehar[42] = 265,
        t.levstenor[43] = 435,
        t.levstehar[43] = 335,
        t.levstenor[44] = 710,
        t.levstehar[44] = 600,
        t.levstenor[45] = 160,
        t.levstehar[45] = 135,
        t.levstenor[46] = 405,
        t.levstehar[46] = 330,
        t.levstenor[47] = 330,
        t.levstehar[47] = 280,
        t.levstenor[48] = 345,
        t.levstehar[48] = 260,
        t.levstenor[49] = 170,
        t.levstehar[49] = 135,
        t.levstenor[50] = 300,
        t.levstehar[50] = 250,
        t.levstenor[51] = 245,
        t.levstehar[51] = 195,
        t.levstenor[52] = 255,
        t.levstehar[52] = 220,
        t.levstenor[53] = 295,
        t.levstehar[53] = 235,
        t.levstenor[54] = 325,
        t.levstehar[54] = 270,
        t.levstenor[55] = 245,
        t.levstehar[55] = 215,
        t.levstenor[56] = 435,
        t.levstehar[56] = 365,
        t.levstenor[57] = 245,
        t.levstehar[57] = 210,
        t.levstenor[58] = 450,
        t.levstehar[58] = 330,
        t.levstenor[59] = 220,
        t.levstehar[59] = 195,
        t.levstenor[60] = 150,
        t.levstehar[60] = 130,
        t.levstenor[61] = 255,
        t.levstehar[61] = 205,
        t.levstenor[62] = 230,
        t.levstehar[62] = 200,
        t.levstenor[63] = 305,
        t.levstehar[63] = 290,
        t.levstenor[64] = 295,
        t.levstehar[64] = 250,
        t.levstenor[65] = 250,
        t.levstehar[65] = 210,
        t.levstenor[66] = 270,
        t.levstehar[66] = 230,
        t.levstenor[67] = 320,
        t.levstehar[67] = 240,
        t.levstenor[68] = 540,
        t.levstehar[68] = 360,
        t.levstenor[69] = 185,
        t.levstehar[69] = 145,
        t.levstenor[70] = 210,
        t.levstehar[70] = 145,
        t.levstenor[71] = 245,
        t.levstehar[71] = 190,
        t.levstenor[72] = 310,
        t.levstehar[72] = 245,
        t.levstenor[73] = 300,
        t.levstehar[73] = 215,
        t.levstenor[74] = 250,
        t.levstehar[74] = 220,
        t.levstenor[75] = 265,
        t.levstehar[75] = 200,
        t.levstenor[76] = 230,
        t.levstehar[76] = 190,
        t.levstenor[77] = 295,
        t.levstehar[77] = 245,
        t.levstenor[78] = 350,
        t.levstehar[78] = 265,
        t.levstenor[79] = 255,
        t.levstehar[79] = 180,
        t.levstenor[80] = 325,
        t.levstehar[80] = 250,
        t.levstenor[81] = 190,
        t.levstehar[81] = 170,
        t.levstenor[82] = 195,
        t.levstehar[82] = 155,
        t.levstenor[83] = 155,
        t.levstehar[83] = 130,
        t.levstenor[84] = 275,
        t.levstehar[84] = 235,
        t.levstenor[85] = 200,
        t.levstehar[85] = 165,
        t.levstenor[86] = 195,
        t.levstehar[86] = 160,
        t.levstenor[87] = 380,
        t.levstehar[87] = 300,
        t.levstenor[88] = 190,
        t.levstehar[88] = 165,
        t.levstenor[89] = 255,
        t.levstehar[89] = 220,
        t.levstenor[90] = 310,
        t.levstehar[90] = 235,
        t.levstenor[91] = 200,
        t.levstehar[91] = 170,
        t.levstenor[92] = 390,
        t.levstehar[92] = 310,
        t.levstenor[93] = 395,
        t.levstehar[93] = 325,
        t.levstenor[94] = 275,
        t.levstehar[94] = 240,
        t.levstenor[95] = 285,
        t.levstehar[95] = 240,
        t.levstenor[96] = 335,
        t.levstehar[96] = 295,
        t.levstenor[97] = 220,
        t.levstehar[97] = 165,
        t.levstenor[98] = 320,
        t.levstehar[98] = 310,
        t.levstenor[99] = 230,
        t.levstehar[99] = 165,
        t.levstenor[100] = 245,
        t.levstehar[100] = 190
    })
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t) {
            n.def[n.cou] = t,
            n.def[n.cou].instance.x += .5 * e.SceneMap.instance.xSizeTile,
            n.def[n.cou].instance.y -= 0 * e.SceneMap.instance.ySizeTile,
            n.makspr(n.cou),
            n.makani(n.cou),
            0 == n.cou++ && Engine.System.addListenersFrom(e.fla)
        }
        function i(t, i) {
            return e.Entity.getDefProperty(n.def[t], i)
        }
        function r() {
            n.resspr(),
            n.resani()
        }
        function o() {
            if (e.SceneFreezer.stoped)
                return
        }
        function a(e, t, i) {
            n.fraani(e.dat, i)
        }
        function s() {
            if (e.SceneFreezer.stoped)
                return
        }
        function l() {
            if (e.SceneFreezer.stoped)
                return
        }
        function c() {
            n.draspr()
        }
        function u() {
            n.cou = 0
        }
        n.preserved = !1,
        n.def = [],
        n.cou = 0,
        n.mak = t,
        n.getpro = i,
        n.onReset = r,
        n.onMoveUpdate = o,
        n.onSetFrame = a,
        n.onStepUpdate = s,
        n.onTimeUpdate = l,
        n.onDrawObjects = c,
        n.onClearScene = u
    }(n = e.fla || (e.fla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        var t;
        function i(e) {
            n.ani[e] = new Utils.Animator,
            n.ani[e].owner = n.ani[e].listener = n,
            n.ani[e].dat = e
        }
        function r() {
            for (var e = 0; e < n.cou; e++)
                n.ani[e].setcli(t)
        }
        function o(e, t) {
            t.applyToSprite(n.spr[e])
        }
        n.ani = [],
        e.addAction("configure", function() {
            n.fra = e.FrameSelector.complex("fla", e.Resources.tex[3], 286, 613),
            t = new Utils.Animation("cli", !0, n.fra, 6, [1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2], null)
        }),
        n.makani = i,
        n.resani = r,
        n.fraani = o
    }(n = e.fla || (e.fla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n(n) {
            e.spr[n] = new Engine.Sprite,
            e.spr[n].ena = !0
        }
        function t() {
            for (var n = 0; n < e.cou; n++)
                e.spr[n].ena = !0,
                e.spr[n].hor = e.def[n].instance.x,
                e.spr[n].ver = e.def[n].instance.y
        }
        function i() {
            for (var n = 0; n < e.cou; n++)
                e.spr[n].render()
        }
        e.spr = [],
        e.makspr = n,
        e.resspr = t,
        e.draspr = i
    }(n = e.fla || (e.fla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            n.box = [],
            n.cou = 0
        }
        function i(e) {
            n.def[n.cou] = e,
            n.def[n.cou].instance.y -= 8,
            n.conbox(n.cou),
            n.conspr(n.cou),
            0 == n.cou++ && Engine.System.addListenersFrom(n)
        }
        function r(t, i) {
            return e.Entity.getDefProperty(n.def[t], i)
        }
        function o() {
            n.resbox(),
            n.resspr()
        }
        function a() {}
        function s() {
            if (e.SceneFreezer.stoped)
                return
        }
        function l() {
            if (e.SceneFreezer.stoped)
                return
        }
        function c() {
            if (e.SceneFreezer.stoped)
                return
        }
        function u() {
            if (e.SceneFreezer.stoped)
                return
        }
        function d() {
            if (e.SceneFreezer.stoped)
                return
        }
        function p() {
            n.draspr(),
            n.drabox()
        }
        n.cou = 0,
        n.onClearScene = t,
        n.def = [],
        n.mak = i,
        n.getpro = r,
        n.onReset = o,
        n.onStart = a,
        n.onMoveUpdate = s,
        n.onOverlapUpdate = l,
        n.onStepUpdate = c,
        n.onStateLinkUpdate = u,
        n.onTimeUpdate = d,
        n.onDrawObjects = p
    }(n = e.las || (e.las = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t) {
            n.box[t] = new Engine.Box,
            n.box[t].dra = !0,
            n.box[t].hor = n.def[t].instance.x,
            n.box[t].ver = n.def[t].instance.y,
            n.box[t].dat = t,
            n.box[t].ind = 374,
            e.SceneMap.instance.newOneWaySolids.push(n.box[t])
        }
        function i() {
            for (var e = 0; e < n.cou; e++)
                n.box[e].ena = !0
        }
        function r() {
            for (var e = 0; e < n.cou; e++)
                n.box[e].ena = !1,
                n.spr[e].ena = !1
        }
        function o() {
            for (var e = 0; e < n.cou; e++)
                n.box[e].render()
        }
        n.box = [],
        n.conbox = t,
        n.resbox = i,
        n.tri = r,
        n.drabox = o
    }(n = e.las || (e.las = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t) {
            n.spr[t] = new Engine.Sprite,
            n.spr[t].hor = n.def[t].instance.x,
            n.spr[t].ver = n.def[t].instance.y,
            n.spr[t].setFull(!0, !1, e.Resources.tex[3], 8, 8, 0, 0, 8 + 8 * n.getpro(t, "ind"), 896, 8, 8)
        }
        function i() {
            for (var e = 0; e < n.cou; e++)
                n.spr[e].ena = !0
        }
        function r() {
            for (var e = 0; e < n.cou; e++)
                n.spr[e].render()
        }
        n.spr = [],
        n.conspr = t,
        n.resspr = i,
        n.draspr = r
    }(n = e.las || (e.las = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            n.box = [],
            n.cou = 0
        }
        function i(e) {
            n.makdef(n.cou, e),
            n.makbox(n.cou),
            n.makspr(n.cou),
            n.maktak(n.cou),
            0 == n.cou++ && Engine.System.addListenersFrom(n)
        }
        function r() {
            n.resbox(),
            n.resphy(),
            n.resspr(),
            n.respla()
        }
        function o() {
            n.begtak()
        }
        function a() {
            e.SceneFreezer.stoped || (n.movphy(), n.movpla())
        }
        function s() {
            if (e.SceneFreezer.stoped)
                return
        }
        function l() {
            if (e.SceneFreezer.stoped)
                return
        }
        function c() {
            e.SceneFreezer.stoped || (n.timpla(), n.timphy(), n.timspr())
        }
        function u() {
            23 == e.Level.index || 32 == e.Level.index ? n.dratak() : (n.draspr(), n.dratak(), n.drabox())
        }
        function d() {
            e.SceneFreezer.stoped || 23 != e.Level.index && 32 != e.Level.index || (n.draspr(), n.drabox())
        }
        function p() {
            e.SceneFreezer.stoped && (23 == e.Level.index || 32 == e.Level.index) && (n.draspr(), n.drabox())
        }
        n.preserved = !1,
        n.cou = 0,
        n.onClearScene = t,
        n.mak = i,
        n.onReset = r,
        n.onStart = o,
        n.onMoveUpdate = a,
        n.onOverlapUpdate = s,
        n.onStepUpdate = l,
        n.onTimeUpdate = c,
        n.onDrawObjectsBack = u,
        n.onDrawBackPlayerUnpaused = d,
        n.onDrawBackPlayerPaused = p
    }(n = e.pic || (e.pic = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n(n) {
            e.box[n] = new Engine.Box,
            e.box[n].dra = !0,
            e.box[n].hor = e.def[n].instance.x,
            e.box[n].ver = e.def[n].instance.y,
            e.fra[e.ind[n] > 2 ? 3 : e.ind[n]].applyToBox(e.box[n]),
            e.box[n].dat = n
        }
        function t() {
            for (var n = 0; n < e.cou; n++)
                e.box[n].ena = !0,
                e.box[n].hor = e.def[n].instance.x,
                e.box[n].ver = e.def[n].instance.y
        }
        function i() {
            for (var n = 0; n < e.cou; n++)
                e.box[n].renderAt(e.hordrapos[n], e.verdrapos[n])
        }
        e.box = [],
        e.makbox = n,
        e.resbox = t,
        e.drabox = i
    }(n = e.pic || (e.pic = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(e, t) {
            n.def[e] = t,
            n.def[e].instance.x += 4,
            n.ind[e] = i(e, "ind")
        }
        function i(t, i) {
            return e.Entity.getDefProperty(n.def[t], i)
        }
        n.def = [],
        n.ind = [],
        n.makdef = t,
        n.getpro = i
    }(n = e.pic || (e.pic = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        var t = 3,
            i = .1;
        n.horvel = [],
        n.vervel = [],
        n.grasca = [],
        n.gradir = [],
        n.hordravel = [],
        n.verdravel = [];
        var r = [],
            o = [];
        function a() {
            for (var e = 0; e < n.cou; e++)
                n.horvel[e] = 0,
                n.vervel[e] = 0,
                n.grasca[e] = 1,
                n.gradir[e] = 1,
                n.hordravel[e] = 0,
                n.verdravel[e] = 0,
                r[e] = 0,
                o[e] = 0,
                n.hordrapos[e] = n.def[e].instance.x,
                n.verdrapos[e] = n.def[e].instance.y,
                n.horhit[e] = null,
                n.verhit[e] = null,
                n.horhitdir[e] = 0,
                n.verhitdir[e] = 0
        }
        function s() {
            for (var r = 0; r < n.cou; r++)
                n.horhit[r] = n.box[r].cast(e.SceneMap.instance.boxesSolids, null, !0, n.horvel[r], !0, Engine.Box.LAYER_ALL),
                n.box[r].translate(n.horhit[r], !0, n.horvel[r], !0),
                n.horhitdir[r] = null == n.horhit[r] ? 0 : n.horvel[r] < 0 ? -1 : 1,
                n.vervel[r] += i * n.grasca[r] * n.gradir[r],
                n.vervel[r] = Math.abs(n.vervel[r]) > t ? e.dir(n.vervel[r]) * t : n.vervel[r],
                n.verhit[r] = n.box[r].cast(e.SceneMap.instance.boxesSolids, null, !1, 0 == n.vervel[r] ? n.gradir[r] : n.vervel[r], 0 != n.vervel[r], Engine.Box.LAYER_ALL),
                n.vervel[r] > 0 && (n.verhit[r] = n.box[r].cast(e.SceneMap.instance.newOneWaySolids, n.verhit[r], !1, 0 == n.vervel[r] ? n.gradir[r] : n.vervel[r], 0 != n.vervel[r], Engine.Box.LAYER_ALL)),
                n.box[r].translate(n.verhit[r], !1, n.vervel[r], !0),
                n.verhitdir[r] = null == n.verhit[r] ? 0 : n.vervel[r] < 0 ? -1 : 1,
                n.vervel[r] = null != n.verhit[r] ? 0 : n.vervel[r]
        }
        function l() {
            for (var t = 0; t < n.cou; t++) {
                var i = n.box[t].getExtrapolation(e.SceneMap.instance.boxesSolids, n.horvel[t] + n.hordravel[t], n.vervel[t] + n.verdravel[t], !0);
                n.hordrapos[t] = i.x + r[t],
                n.verdrapos[t] = i.y + o[t],
                n.hordravel[t] = 0,
                n.verdravel[t] = 0,
                r[t] = 0,
                o[t] = 0
            }
        }
        n.hordrapos = [],
        n.verdrapos = [],
        n.horhit = [],
        n.verhit = [],
        n.horhitdir = [],
        n.verhitdir = [],
        n.resphy = a,
        n.movphy = s,
        n.timphy = l
    }(n = e.pic || (e.pic = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        var t = [];
        function i() {
            for (var e = 0; e < n.cou; e++)
                t[e] = null
        }
        function r() {
            for (var i = 0; i < n.cou; i++)
                if (n.verhitdir[i] == n.gradir[i]) {
                    for (var r = 0, o = n.verhit[i]; r < o.length; r++) {
                        var a = o[r],
                            s = null;
                        if (a.other.dat instanceof e.Platform && (s = a.other.dat, a.other.dat == t[i]))
                            break
                    }
                    t[i] = s,
                    null != t[i] && t[i].chi.push(n.box[i])
                } else
                    t[i] = null
        }
        function o() {
            for (var e = 0; e < n.cou; e++)
                null != t[e] && (n.hordravel[e] += t[e].xvelmov() / Engine.Box.UNIT, n.verdravel[e] += t[e].yvelmov() / Engine.Box.UNIT)
        }
        n.respla = i,
        n.movpla = r,
        n.timpla = o
    }(n = e.pic || (e.pic = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(e) {
            n.spr[e] = new Engine.Sprite,
            n.spr[e].ena = !0,
            n.fra[n.ind[e]].applyToSprite(n.spr[e])
        }
        function i() {
            for (var e = 0; e < n.cou; e++)
                n.spr[e].ena = !0,
                n.spr[e].hor = n.def[e].instance.x,
                n.spr[e].ver = n.def[e].instance.y
        }
        function r() {
            for (var e = 0; e < n.cou; e++)
                n.spr[e].hor = n.hordrapos[e],
                n.spr[e].ver = n.verdrapos[e]
        }
        function o() {
            for (var e = 0; e < n.cou; e++)
                n.spr[e].render()
        }
        e.addAction("configure", function() {
            n.fra = e.FrameSelector.complex("pic", e.Resources.tex[3], 254, 235)
        }),
        n.spr = [],
        n.makspr = t,
        n.resspr = i,
        n.timspr = r,
        n.draspr = o
    }(n = e.pic || (e.pic = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        var t,
            i,
            r = [],
            o = [];
        function a(n) {
            r[n] = new e.SimpleAnimator,
            o[n] = new e.SimpleAnimator
        }
        function s() {
            for (var i = 0; i < n.cou; i++)
                (4 == e.Level.index || 5 == e.Level.index) && (o[i].trigger(t, n.spr[i].hor, n.spr[i].ver - 13), o[i].sprite.ena = !0)
        }
        function l(t) {
            e.plasfx(n.sfxgot),
            n.box[t].ena = !1,
            n.spr[t].ena = !1,
            r[t].trigger(n.cli, n.spr[t].hor, n.spr[t].ver - 4.5),
            o[t].trigger(i, 0, 0)
        }
        function c() {
            for (var e = 0; e < n.cou; e++)
                r[e].render()
        }
        n.sfxgot = -1,
        e.addAction("configure", function() {
            var r = e.FrameSelector.complex("pic", e.Resources.tex[3], 0, 618);
            n.cli = new Utils.Animation("cli", !1, r, 1, [0, 1, 2, 3, 4, 5, 6, 7], null),
            r = e.FrameSelector.complex("picarr", e.Resources.tex[3], 0, 594),
            i = new Utils.Animation("cli", !1, r, 1, [0], null),
            t = new Utils.Animation("cli", !0, r, 3, [1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2], null)
        }),
        n.maktak = a,
        n.begtak = s,
        n.tak = l,
        n.dratak = c
    }(n = e.pic || (e.pic = {}))
}(gam || (gam = {})),
function(e) {
    var n,
        t;
    t = n = e.pla || (e.pla = {}),
    e.addAction("inidef", function() {
        t.mak = function(n) {
            t.def = n,
            t.makdef(),
            t.makphy(),
            t.makani(),
            t.makinp(),
            t.makcam(),
            t.makspe(),
            t.maktex(),
            t.makdeb(),
            t.maksta(),
            Engine.System.addListenersFrom(e.pla)
        },
        t.onReset = function() {
            t.resphy(),
            t.respla(),
            t.rescam(),
            t.resani(),
            t.resinp(),
            t.resspr(),
            t.resspe(),
            t.respic(),
            t.reshop(),
            t.restex(),
            t.resoil(),
            t.ressta()
        },
        t.onOverlapUpdate = function() {
            e.SceneFreezer.stoped || (t.ovefal(), t.ovehop(), t.ovepic())
        },
        t.onStepUpdate = function() {
            t.stedeb(),
            e.SceneFreezer.stoped || (t.steinp(), t.stespe(), t.steoil(), t.stesta(), t.stespr())
        };
        var n = e.goa.onDrawGoal;
        e.goa.onDrawGoal = function() {},
        t.onDrawPlayerUnpaused = function() {
            e.SceneFreezer.stoped || (t.dratex(), n(), t.drasmo(), t.draspr(), t.drabru(), t.dralos(), t.draspe(), t.mov && t.draoil(), t.draphy())
        },
        t.onDrawPlayerPaused = function() {
            e.SceneFreezer.stoped && (t.dratex(), n(), t.drasmo(), t.draspr(), t.drabru(), t.dralos(), t.draspe(), t.mov && t.draoil(), t.draphy())
        },
        t.linasc = function() {
            if (!(t.entlos() || t.entbru())) {
                if (t.entlan()) {
                    t.enainp();
                    return
                }
                if (!t.entfly() && t.entfal())
                    return
            }
        },
        t.linfal = function() {
            if (!(t.entlos() || t.entbru() || t.stecoy-- > 0 && t.entjum() || t.entasc()) && !t.entfly() && t.entlan()) {
                t.enainp();
                return
            }
        },
        t.linidl = function() {
            if (t.entlos() || t.entbru() || t.entasc() || t.entfal(!0) || !t.entjum() && t.entwal())
                return
        },
        t.linjum = function() {
            if (!(t.entlos() || t.entbru())) {
                if (t.entlan()) {
                    t.enainp();
                    return
                }
                if (!t.entfly() && t.entfal())
                    return
            }
        },
        t.linlan = function() {
            if (!(t.entlos() || t.entbru() || t.entasc() || t.entfal(!0) || t.entjum()) && !t.entwal() && t.endlan()) {
                t.setidl();
                return
            }
        },
        t.linwal = function() {
            if (t.entlos() || t.entbru() || t.entasc() || t.entfal(!0) || !t.entjum() && t.entidl())
                return
        },
        t.setextsuilev = function() {
            t.anibru.animator.off = t.sui * t.suioff,
            t.anibru.animator.setCurrentFrame()
        }
    })
}(gam || (gam = {})),
function(e) {
    var n,
        t,
        i,
        r;
    r = i = (t = n = e.pla || (e.pla = {})).inpact || (t.inpact = {}),
    e.addAction("inidef", function() {
        var n = new Engine.Sprite;
        n.ena = n.pin = !0,
        r.dratou = function() {
            var i = r.inp.down ? 1 : 0;
            i += (t.amm, 2),
            r.fra[i].applyToSprite(r.sprtou),
            r.sprtou.render(),
            n.hor = r.sprtou.hor + 20.5,
            n.ver = r.sprtou.ver + 32 + 12,
            n.hormir = t.spr.hormir,
            n.alp = (t.amm, 1),
            n.red = n.gre = n.blu = r.inp.down ? 1.2 : 1,
            t.fra[38 + t.sui * t.suioff + (e.datpro[e.REWACT] ? .5 * t.suioff : 0)].applyToSprite(n),
            n.renderAt(n.hor, n.ver - (r.inp.down ? 1 : 0))
        }
    })
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        e.addAction("configure", function() {
            t = e.FrameSelector.complex("plaoil", e.Resources.tex[2], 254, 222)
        });
        var t,
            i = new Engine.Sprite;
        i.ena = !1;
        var r = 600,
            o = .075,
            a = .075;
        function s() {
            n.protyp = 1,
            n.oilcou = r,
            i.setRGBA(1, 1, 1, 0)
        }
        function l() {
            if (n.oilcou += n.verhitdir == n.gradir ? 1 : 0, n.oilcou = n.oilcou > r ? r : n.oilcou, n.oilcou == r) {
                i.alp -= a,
                i.alp = i.alp < 0 ? 0 : i.alp;
                return
            }
            i.alp += o,
            i.alp = i.alp > 1 ? 1 : i.alp
        }
        function c() {
            t[Math.floor(n.oilcou / r * (t.length - 1))].applyToSprite(i),
            i.hor = n.hordra,
            i.ver = n.verdra - 12;
            var e = 0;
            switch (n.sta) {
            case n.staidl:
                e = 3 == n.ani.ind ? 1 : n.ani.ind;
                break;
            case n.stawal:
                if (0 == n.walcli)
                    switch (n.ani.ind) {
                    case 1:
                        e--;
                        break;
                    case 3:
                        e++
                    }
                else
                    switch (n.ani.ind) {
                    case 0:
                        e++;
                        break;
                    case 2:
                        e--
                    }
                break;
            default:
                e++
            }
            i.ver += e * (n.spr.vermir ? -1 : 1),
            i.ver += n.spr.vermir ? 18 : 0,
            i.render()
        }
        n.resoil = s,
        n.steoil = l,
        n.draoil = c
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            n.amm = 0
        }
        function i() {
            var t = n.box.collide(e.pic.box);
            if (null != t)
                for (var i = 0, o = t; i < o.length; i++)
                    r(o[i].other.dat)
        }
        function r(t) {
            e.pic.tak(t),
            n.amm += e.pic.ind[t]
        }
        n.respic = t,
        n.ovepic = i
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n() {}
        function t() {
            e.gifind = -1
        }
        function i() {
            if (!e.spr.ena)
                return
        }
        function r() {}
        e.mirmap = !1,
        e.makspe = n,
        e.resspe = t,
        e.stespe = i,
        e.draspe = r
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n,
        t;
    (t = n = e.pla || (e.pla = {})).stafly = 7,
    t.stabru = 8,
    t.stastu = 9,
    t.stashr = 10,
    t.stagro = 11,
    e.addAction("init", function() {
        t.maksta = function() {
            t.makbru(),
            t.maklos()
        },
        t.ressta = function() {
            t.sta = 0,
            t.residl(),
            t.resjum(),
            t.resbru(),
            t.reslos()
        },
        t.linsta = function() {
            switch (t.sta) {
            case t.staasc:
                t.linasc();
                break;
            case t.stafal:
                t.linfal();
                break;
            case t.staidl:
                t.linidl();
                break;
            case t.stajum:
                t.linjum();
                break;
            case t.stalan:
                t.linlan();
                break;
            case t.stawal:
                t.linwal();
                break;
            case t.stafly:
                t.linfly();
                break;
            case t.stabru:
                t.linbru()
            }
        },
        t.stesta = function() {
            switch (t.sta) {
            case t.stajum:
                t.stejum();
                break;
            case t.stalos:
                t.stelos();
                break;
            case t.stafly:
                t.stefly();
                break;
            case t.stabru:
                t.stebru()
            }
        }
    })
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.levbrucou = 0,
        n.gambrucou = 0,
        e.addAction("loadgame", function() {
            n.gambrucou = e.loanum("brucou", 0)
        }),
        e.addAction("savegame", function() {
            n.gambrucou += n.levbrucou,
            n.levbrucou = 0,
            e.savnumarr("brucou", [n.gambrucou])
        }),
        n.clibru = e.newani(4, !0, 10, 11, 12, 11);
        var t,
            i = e.newani(1, !1, 20, 21, 22, 23, 24, 25, 26);
        n.clibrurig = e.newani(1, !1, 27, 28, 29, 30, 31, 32, 33);
        var r = 5.5;
        function o() {
            n.anibru = new e.SimpleAnimator,
            n.anibru.animator.fra = n.fra,
            (t = new e.Emission.Emitter(e.SparkParticle, 60)).sizeEmission = 0,
            t.emissionSteps = 1
        }
        function a() {
            n.anibru.animator.off = n.sui * n.suioff,
            t.x = n.box.hor,
            t.y = n.box.ver,
            t.sizeEmission = 0,
            n.levbrucou = 0
        }
        function s() {
            if (n.mov && n.inpact.cou > 0 && n.spr.ena) {
                var i = n.box.cast(e.SceneMap.instance.boxesSolids, null, !0, n.spr.hormir ? -1 : 1, !1, Engine.Box.LAYER_ALL);
                return n.levbrucou++, n.inpact.cou = 0, n.ani.setcli(n.clibru), e.Resources.sfx[3].extraGain.gain.value = 1, e.Resources.sfx[3].play(), n.horvel = r * (n.spr.hormir ? -1 : 1), n.vervel = null == i ? 0 : n.vervel, n.graact = null == i ? 0 : n.vervel, n.inpmov = !1, n.enamir = !1, n.horhit = null, n.verhit = null, t.x = n.box.hor, t.y = n.box.ver, t.sizeEmission = 1, n.sta = n.stabru, !0
            }
            return !1
        }
        function l() {
            t.x = n.box.hor,
            t.y = n.box.ver,
            n.horvel = r * (n.spr.hormir ? -1 : 1)
        }
        function c() {
            if (n.entlos()) {
                t.sizeEmission = 0,
                e.Resources.sfx[3].extraGain.gain.value = 0;
                return
            }
            (null != n.horhit || null != n.verhit || n.hoptri) && (n.anibru.sprite.ena = !0, n.anibru.trigger(n.spr.hormir ? i : n.clibrurig, n.box.hor + (n.spr.hormir ? -4.5 : 4.5), n.box.ver - 4), t.sizeEmission = 0, e.Resources.sfx[3].extraGain.gain.value = 0, e.Resources.sfx[4].play(), e.LevelShake2.instance.start(1), e.LevelShake2.sca(.6), n.horvel = 0, n.inpmov = !0, n.enamir = !0, n.graact = 1, n.setfal())
        }
        function u() {
            t.particles.forEach(function(e) {
                return e.sprite.render()
            })
        }
        function d() {
            n.anibru.render()
        }
        n.makbru = o,
        n.resbru = a,
        n.entbru = s,
        n.stebru = l,
        n.linbru = c,
        n.drasmo = u,
        n.drabru = d
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n = function(n) {
        function t(e) {
            var t = n.call(this, e) || this;
            return t.support = !1, t.parentRelative = !1, t.sprite.setRGBA(1, 1, 1, 1), t
        }
        return __extends(t, n), Object.defineProperty(t.prototype, "xRange", {
            get: function() {
                return e.range(-5, 5)
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "yRange", {
            get: function() {
                return e.range(-3, 3)
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "xRangeVel", {
            get: function() {
                return 0
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "yRangeVel", {
            get: function() {
                return e.range(-.6, -.8)
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "xRangeAccel", {
            get: function() {
                return 0
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "yRangeAccel", {
            get: function() {
                return e.range(.004, .008)
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(t.prototype, "rangeLife", {
            get: function() {
                return e.range(20, 30)
            },
            enumerable: !1,
            configurable: !0
        }), t.prototype.emitt = function(t) {
            n.prototype.emitt.call(this, t),
            this.lifeTotal = this.countLife,
            this.spriteIndex = 0,
            e.pla.fra[35 + e.pla.sui * e.pla.suioff].applyToSprite(this.sprite)
        }, t.prototype.onStepUpdate = function() {
            n.prototype.onStepUpdate.call(this),
            !e.SceneFreezer.stoped && this.enabled && 0 == this.spriteIndex && this.countLife < .55 * this.lifeTotal && (e.pla.fra[36 + e.pla.sui * e.pla.suioff].applyToSprite(this.sprite), this.spriteIndex = 1)
        }, t.prototype.onTimeUpdate = function() {
            if (n.prototype.onTimeUpdate.call(this), !e.SceneFreezer.stoped && this.enabled) {
                var t = this.countLife - Engine.System.deltaTime;
                t > 0 ? this.sprite.setRGBA(1, 1, 1, t / this.lifeTotal) : this.sprite.setRGBA(1, 1, 1, 0)
            }
        }, t.prototype.onDrawParticles = function() {}, t.prototype.onDrawParticlesSpark = function() {}, t
    }(e.Emission.SimpleParticle);
    e.SparkParticle = n
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n() {
            return !1
        }
        function t() {
            e.oilcou -= 2,
            e.oilcou = e.oilcou < 0 ? 0 : e.oilcou,
            e.vervel = e.protyp < 2 ? e.vervel : -8 * e.gradir
        }
        function i() {
            !e.entlos() && (e.inpjum.dow() && e.oilcou > 0 || (e.horvel = 0, e.inpmov = !0, e.graact = 1, e.setfal()))
        }
        e.entfly = n,
        e.stefly = t,
        e.linfly = i
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        var t,
            i;
        function r() {
            (t = new Engine.Sprite).ena = !0,
            t.setRGBA(1, 1, 1, .6)
        }
        function o() {
            i = 0,
            n.fratex[i].applyToSprite(t)
        }
        function a() {
            i != n.amm && (i = n.amm, n.fratex[i].applyToSprite(t)),
            t.ena = n.spr.ena && n.mov,
            t.hor = n.hordra;
            var e = -12;
            switch (n.sta) {
            case n.staidl:
                e += 3 == n.ani.ind ? 1 : n.ani.ind;
                break;
            case n.stawal:
                if (0 == n.walcli)
                    switch (n.ani.ind) {
                    case 1:
                        e--;
                        break;
                    case 3:
                        e++
                    }
                else
                    switch (n.ani.ind) {
                    case 0:
                        e++;
                        break;
                    case 2:
                        e--
                    }
                break;
            case n.stalan:
                e += 2 == n.ani.ind ? 1 : n.ani.ind + 1;
                break;
            case n.staasc:
            case n.stafal:
            case n.stajum:
            case n.stabru:
                e += 1
            }
            switch (n.sui) {
            case 2:
            case 6:
                e--;
                break;
            case 3:
            case 4:
            case 5:
            case 8:
            case 9:
            case 10:
                e--,
                e--
            }
            t.ver = n.verdra + e * (n.spr.vermir ? -1 : 1),
            t.ver -= n.spr.vermir ? 3 : 0,
            t.render()
        }
        e.addAction("loabui", function() {
            n.fratex = e.FrameSelector.complex("platex", e.Resources.tex[1], 172, 1008)
        }),
        n.maktex = r,
        n.restex = o,
        n.dratex = a
    }(n = e.pla || (e.pla = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t) {
            n.def[n.cou] = t,
            n.def[n.cou].instance.x += .5 * e.SceneMap.instance.xSizeTile,
            n.def[n.cou].instance.y -= 0 * e.SceneMap.instance.ySizeTile,
            n.makspr(n.cou),
            n.makani(n.cou),
            0 == n.cou++ && Engine.System.addListenersFrom(e.roc)
        }
        function i(t, i) {
            return e.Entity.getDefProperty(n.def[t], i)
        }
        function r() {
            n.resspr(),
            n.resani()
        }
        function o() {
            if (e.SceneFreezer.stoped)
                return
        }
        function a(e, t, i) {
            n.fraani(e.dat, i)
        }
        function s() {
            if (e.SceneFreezer.stoped)
                return
        }
        function l() {
            if (e.SceneFreezer.stoped)
                return
        }
        function c() {
            n.draspr()
        }
        function u() {
            n.cou = 0
        }
        n.preserved = !1,
        n.def = [],
        n.cou = 0,
        n.mak = t,
        n.getpro = i,
        n.onReset = r,
        n.onMoveUpdate = o,
        n.onSetFrame = a,
        n.onStepUpdate = s,
        n.onTimeUpdate = l,
        n.onDrawObjects = c,
        n.onClearScene = u
    }(n = e.roc || (e.roc = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        var t;
        function i(e) {
            n.ani[e] = new Utils.Animator,
            n.ani[e].owner = n.ani[e].listener = n,
            n.ani[e].dat = e
        }
        function r() {
            for (var e = 0; e < n.cou; e++)
                n.ani[e].setcli(t)
        }
        function o(e, t) {
            t.applyToSprite(n.spr[e])
        }
        n.ani = [],
        e.addAction("configure", function() {
            n.fra = e.FrameSelector.complex("roc", e.Resources.tex[3], 392, 610),
            t = new Utils.Animation("cli", !0, n.fra, 6, [0, 0], null)
        }),
        n.makani = i,
        n.resani = r,
        n.fraani = o
    }(n = e.roc || (e.roc = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(e) {
        function n(n) {
            e.spr[n] = new Engine.Sprite,
            e.spr[n].ena = !0
        }
        function t() {
            for (var n = 0; n < e.cou; n++)
                e.spr[n].ena = !0,
                e.spr[n].hor = e.def[n].instance.x,
                e.spr[n].ver = e.def[n].instance.y
        }
        function i() {
            for (var n = 0; n < e.cou; n++)
                e.spr[n].render()
        }
        e.spr = [],
        e.makspr = n,
        e.resspr = t,
        e.draspr = i
    }(n = e.roc || (e.roc = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            n.cou = 0
        }
        function i(t, i, r, o) {
            n.off[n.cou] = e.bul.cou,
            e.bul.mak(t, i, r, o),
            e.bul.mak(t, i, r, o),
            e.bul.mak(t, i, r, o),
            0 == n.cou++ && Engine.System.addListenersFrom(n)
        }
        function r(t, i, r, o, a, s, l, c, u) {
            e.bul.setsho(n.off[t] + 0, i, r, o, a, s, l, c, u),
            e.bul.setsho(n.off[t] + 1, i, r, !o, a, s, l, c, u),
            e.bul.setsho(n.off[t] + 2, i, r, o, a, l, -s, c, u)
        }
        function o(t) {
            e.bul.dra(n.off[t] + 0),
            e.bul.dra(n.off[t] + 1),
            e.bul.dra(n.off[t] + 2)
        }
        n.preserved = !1,
        n.cou = 0,
        n.off = [],
        n.onClearScene = t,
        n.mak = i,
        n.setsho = r,
        n.dra = o
    }(n = e.tribul || (e.tribul = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t) {
            e.Level.practice || e.Level.speedrun || (n.def = t, n.def.instance.x += .5 * e.SceneMap.instance.xSizeTile, n.def.instance.y -= 0 * e.SceneMap.instance.ySizeTile, n.def.instance.y -= 1, n.makspr(), n.makani(), Engine.System.addListenersFrom(e.tutbrj))
        }
        function i(t, i) {
            return e.Entity.getDefProperty(n.def[t], i)
        }
        function r() {
            n.resspr()
        }
        function o() {
            n.begspr(),
            n.begani()
        }
        function a() {
            if (e.SceneFreezer.stoped)
                return
        }
        function s(e, t, i) {
            n.fraani(i)
        }
        function l() {
            e.SceneFreezer.stoped || n.stespr()
        }
        function c() {
            e.SceneFreezer.stoped || n.timspr()
        }
        function u() {
            n.draspr()
        }
        function d() {}
        n.preserved = !1,
        n.mak = t,
        n.getpro = i,
        n.onReset = r,
        n.onStart = o,
        n.onMoveUpdate = a,
        n.onSetFrame = s,
        n.onStepUpdate = l,
        n.onTimeUpdate = c,
        n.onDrawSceneFill = u,
        n.onClearScene = d
    }(n = e.tutbrj || (e.tutbrj = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            n.ani = new Utils.Animator,
            n.ani.owner = n.ani.listener = n
        }
        function i() {
            n.ani.off = 12,
            n.ani.setcli(n.cliidl)
        }
        function r(e) {
            e.applyToSprite(n.spr)
        }
        e.addAction("configure", function() {
            n.fra = e.FrameSelector.complex("tutbrj", e.Resources.tex[5], 0, 302),
            n.cliidl = new Utils.Animation("cli", !1, n.fra, 10, [2, 2], null),
            n.cligot = new Utils.Animation("cli", !1, n.fra, 10, [3, 3], null),
            n.clijum = new Utils.Animation("cli", !1, n.fra, 4, [4, 4, 4, 3, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2], null)
        }),
        n.makani = t,
        n.begani = i,
        n.fraani = r
    }(n = e.tutbrj || (e.tutbrj = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.spr = new Engine.Sprite,
        n.spr.ena = !0;
        var t,
            i,
            r,
            o,
            a = new Engine.Sprite;
        a.ena = !0;
        var s = new Engine.Sprite;
        s.ena = !0;
        var l = new Engine.Sprite,
            c = new Engine.Sprite,
            u = 95,
            d = 0,
            p = 0;
        function f() {
            u = 95,
            u += -19,
            d = u + -80 - 4 - 1 + 1,
            p = -6.5,
            a.hor = n.def.instance.x,
            a.ver = n.def.instance.y,
            n.fra[13].applyToSprite(a),
            s.hor = n.def.instance.x,
            s.ver = n.def.instance.y,
            n.fra[17].applyToSprite(s),
            n.spr.hor = n.def.instance.x,
            n.spr.ver = n.def.instance.y,
            (t = new e.SimpleAnimator).animator.fra = e.pla.fra,
            r = new e.SimpleAnimator,
            (o = new e.SimpleAnimator).animator.fra = e.pla.fra,
            (i = new e.Emission.Emitter(e.SparkParticle, 60)).sizeEmission = 0,
            i.emissionSteps = 1,
            e.LevelShake3.init(),
            e.pic.fra[1].applyToSprite(l),
            e.pla.fratex[1].applyToSprite(c)
        }
        n.makspr = f;
        var h = 0,
            g = 0;
        function $() {
            h = 0,
            g = 0,
            c.ena = !1,
            i.x = t.sprite.hor,
            i.y = t.sprite.ver,
            i.sizeEmission = 0
        }
        n.resspr = $;
        var v = 0,
            m = 0,
            _ = 0,
            x = 0,
            S = 8;
        function A() {
            t.animator.off = 0,
            t.trigger(e.pla.cliidl, n.def.instance.x + d, n.def.instance.y + p),
            _ = 0,
            x = 0,
            r.sprite.ena = !1,
            o.sprite.ena = !1,
            E()
        }
        n.begspr = A;
        var y = 0;
        function E() {
            l.ena = !0,
            l.hor = n.def.instance.x + u - 61,
            l.ver = n.def.instance.y + p - 30,
            v = n.def.instance.x + d,
            m = n.def.instance.y + p,
            y = 0,
            g = 0,
            h = 0
        }
        function b() {
            switch (h) {
            case 0:
                if (L.red = L.gre = L.blu = 1, L.alp = .35, 10 != ++g)
                    break;
                h = 1;
                break;
            case 1:
                if (y += .1, l.ver += y, l.ver < m)
                    break;
                l.ver = m,
                t.animator.setcli(e.pla.cliwal),
                _ = .8,
                v = n.def.instance.x + d + 28 + 3,
                h = 2;
                break;
            case 2:
                if (l.ena && t.sprite.hor >= n.def.instance.x + d + 16 && (L.red = L.gre = L.blu = 1, L.alp = 1, l.ena = !1, c.ena = !0, r.sprite.ena = !0, r.trigger(e.pic.cli, l.hor, l.ver - 4.5), n.ani.setcli(n.cligot)), t.sprite.hor < v)
                    break;
                t.sprite.hor = v,
                t.animator.setcli(e.pla.cliidl),
                g = 0,
                h = 3;
                break;
            case 3:
                if (25 != ++g)
                    break;
                t.animator.setcli(e.pla.cliasc),
                x = -1.9,
                g = 0,
                h = 6;
                break;
            case 6:
                if (x += .1, 33 != ++g)
                    break;
                L.red = L.gre = L.blu = 1.3,
                L.alp = 1,
                t.animator.setcli(e.pla.clibru),
                c.ena = !1,
                _ = 2.2,
                x = 0,
                v += 49 + S,
                i.x = t.sprite.hor,
                i.y = t.sprite.ver - 3,
                i.sizeEmission = 1,
                n.ani.setcli(n.clijum),
                g = 0,
                h = 7;
                break;
            case 7:
                if (3 == n.ani.ind && (L.red = L.gre = L.blu = 1, L.alp = 1), 5 == n.ani.ind && (L.red = L.gre = L.blu = 1, L.alp = .35), i.x = t.sprite.hor, i.y = t.sprite.ver - 3, t.sprite.hor + _ < v)
                    break;
                v = v - 90 - 10,
                t.sprite.hor = v,
                v += 16,
                h = 8;
                break;
            case 8:
                if (i.x = t.sprite.hor, i.y = t.sprite.ver - 3, t.sprite.hor + _ < v)
                    break;
                n.ani.setcli(n.cliidl),
                t.sprite.hor = v,
                m = n.def.instance.y + p,
                t.animator.setcli(e.pla.cliasc),
                x = 0,
                o.sprite.ena = !0,
                o.trigger(e.pla.clibrurig, t.sprite.hor + 4, t.sprite.ver - 4),
                i.sizeEmission = 0,
                e.LevelShake3.instance.start(1),
                h = 9;
                break;
            case 9:
                if (x += .1, t.sprite.ver + x < m)
                    break;
                t.sprite.ver = m,
                t.animator.setcli(e.pla.clilan),
                h = 10;
                break;
            case 10:
                if (!t.animator.don)
                    break;
                t.animator.setcli(e.pla.cliidl),
                g = 0,
                h = 11;
                break;
            case 11:
                if (4 != ++g)
                    break;
                E(),
                v = t.sprite.hor
            }
            t.sprite.hor += _,
            t.sprite.hor = t.sprite.hor > v ? v : t.sprite.hor,
            t.sprite.ver += x,
            t.sprite.ver = t.sprite.ver > m ? m : t.sprite.ver
        }
        function w() {}
        function T() {
            t.animator.off != e.pla.ani.off && (t.animator.off = e.pla.ani.off, t.animator.setCurrentFrame(), o.animator.off = e.pla.sui * e.pla.suioff, o.animator.setCurrentFrame()),
            e.SceneFreezer.stoped,
            a.renderOff(e.LevelShake3.position),
            i.particles.forEach(function(n) {
                return n.sprite.renderOff(e.LevelShake3.position)
            }),
            t.sprite.renderOffHorRigExt(_, x, v, m, e.LevelShake3.position),
            c.renderOff(e.LevelShake3.position),
            o.sprite.renderOff(e.LevelShake3.position),
            s.render(),
            n.spr.render(),
            L.hor = n.def.instance.x - 30 - 20 + 10 - 6,
            L.ver = n.def.instance.y - 20 + .5 + 10 - 6 + 1 + 15 - 5 - 2,
            7 == h && n.ani.ind < 3 && L.ver--,
            e.pla.fra[38 + e.pla.sui * e.pla.suioff + (e.datpro[e.REWACT] ? .5 * e.pla.suioff : 0)].applyToSprite(L),
            L.ena = !0,
            L.render()
        }
        n.stespr = b,
        n.timspr = w,
        n.draspr = T;
        var L = new Engine.Sprite;
        function R() {
            var n = -12;
            if (t.animator.animation == e.pla.cliidl)
                n += 3 == t.animator.ind ? 1 : t.animator.ind;
            else if (t.animator.animation == e.pla.cliwal)
                switch (t.animator.ind) {
                case 1:
                    n--;
                    break;
                case 3:
                    n++
                }
            else
                t.animator.animation == e.pla.clilan ? n += 2 == t.animator.ind ? 1 : t.animator.ind + 1 : t.animator.animation == e.pla.clibru && (n += 1);
            var i = t.sprite.hor + _ * Engine.System.stepExtrapolation * (e.SceneFreezer.stoped ? 0 : 1);
            i = i > v ? v : i;
            var r = t.sprite.ver + x * Engine.System.stepExtrapolation * (e.SceneFreezer.stoped ? 0 : 1);
            switch (r = r > m ? m : r, e.pla.sui) {
            case 2:
            case 6:
                n--;
                break;
            case 3:
            case 4:
            case 5:
            case 8:
            case 9:
            case 10:
                n--,
                n--
            }
            c.hor = i,
            c.ver = r + n
        }
        n.dranum = R
    }(n = e.tutbrj || (e.tutbrj = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t) {
            e.Level.practice || e.Level.speedrun || (n.def = t, n.def.instance.x += .5 * e.SceneMap.instance.xSizeTile, n.def.instance.y -= 0 * e.SceneMap.instance.ySizeTile, n.def.instance.y -= 1, n.makspr(), n.makani(), Engine.System.addListenersFrom(e.tutbru))
        }
        function i(t, i) {
            return e.Entity.getDefProperty(n.def[t], i)
        }
        function r() {
            n.resspr()
        }
        function o() {
            n.begspr(),
            n.begani()
        }
        function a() {
            if (e.SceneFreezer.stoped)
                return
        }
        function s(e, t, i) {
            n.fraani(i)
        }
        function l() {
            e.SceneFreezer.stoped || n.stespr()
        }
        function c() {
            e.SceneFreezer.stoped || n.timspr()
        }
        function u() {
            n.draspr()
        }
        function d() {}
        n.preserved = !1,
        n.mak = t,
        n.getpro = i,
        n.onReset = r,
        n.onStart = o,
        n.onMoveUpdate = a,
        n.onSetFrame = s,
        n.onStepUpdate = l,
        n.onTimeUpdate = c,
        n.onDrawSceneFill = u,
        n.onClearScene = d
    }(n = e.tutbru || (e.tutbru = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            n.ani = new Utils.Animator,
            n.ani.owner = n.ani.listener = n
        }
        function i() {
            n.ani.off = 12,
            n.ani.setcli(n.cliidl)
        }
        function r(e) {
            e.applyToSprite(n.spr)
        }
        e.addAction("configure", function() {
            n.fra = e.FrameSelector.complex("tutbru", e.Resources.tex[5], 0, 302),
            n.cliidl = new Utils.Animation("cli", !1, n.fra, 10, [2, 2], null),
            n.cligot = new Utils.Animation("cli", !1, n.fra, 10, [3, 3], null),
            n.clijum = new Utils.Animation("cli", !1, n.fra, 4, [4, 4, 4, 3, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2], null)
        }),
        n.makani = t,
        n.begani = i,
        n.fraani = r
    }(n = e.tutbru || (e.tutbru = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.spr = new Engine.Sprite,
        n.spr.ena = !0;
        var t,
            i,
            r,
            o,
            a = new Engine.Sprite;
        a.ena = !0;
        var s = new Engine.Sprite;
        s.ena = !0;
        var l = new Engine.Sprite,
            c = new Engine.Sprite,
            u = 0,
            d = 0,
            p = 0;
        function f() {
            u = 95,
            u += -19,
            d = u + -80 - 4 - 1 + 1,
            p = -6.5,
            a.hor = n.def.instance.x,
            a.ver = n.def.instance.y,
            n.fra[12].applyToSprite(a),
            s.hor = n.def.instance.x,
            s.ver = n.def.instance.y,
            n.fra[17].applyToSprite(s),
            n.spr.hor = n.def.instance.x,
            n.spr.ver = n.def.instance.y,
            (t = new e.SimpleAnimator).animator.fra = e.pla.fra,
            r = new e.SimpleAnimator,
            (o = new e.SimpleAnimator).animator.fra = e.pla.fra,
            (i = new e.Emission.Emitter(e.SparkParticle, 60)).sizeEmission = 0,
            i.emissionSteps = 1,
            e.LevelShake3.init(),
            e.pic.fra[1].applyToSprite(l),
            e.pla.fratex[1].applyToSprite(c)
        }
        e.addAction("configure", function() {}),
        n.makspr = f;
        var h = 0,
            g = 0;
        function $() {
            h = 0,
            g = 0,
            c.ena = !1,
            i.x = t.sprite.hor,
            i.y = t.sprite.ver,
            i.sizeEmission = 0
        }
        n.resspr = $;
        var v = 0,
            m = 0,
            _ = 0,
            x = 0;
        function S() {
            t.animator.off = 0,
            t.trigger(e.pla.cliidl, n.def.instance.x + d, n.def.instance.y + p),
            _ = 0,
            x = 0,
            r.sprite.ena = !1,
            o.sprite.ena = !1,
            y()
        }
        n.begspr = S;
        var A = 0;
        function y() {
            l.ena = !0,
            l.hor = n.def.instance.x + u - 65 + 2 + 1 + 1,
            l.ver = n.def.instance.y + p - 30,
            v = n.def.instance.x + d,
            m = n.def.instance.y + p,
            A = 0,
            g = 0,
            h = 0
        }
        function E() {
            switch (h) {
            case 0:
                if (T.red = T.gre = T.blu = 1, T.alp = .35, 10 != ++g)
                    break;
                h = 1;
                break;
            case 1:
                if (A += .1, l.ver += A, l.ver < m)
                    break;
                l.ver = m,
                t.animator.setcli(e.pla.cliwal),
                _ = .8,
                v = n.def.instance.x + d + 28,
                h = 2;
                break;
            case 2:
                if (l.ena && t.sprite.hor >= n.def.instance.x + d + 16 && (T.red = T.gre = T.blu = 1, T.alp = 1, l.ena = !1, c.ena = !0, r.sprite.ena = !0, r.trigger(e.pic.cli, l.hor, l.ver - 4.5), n.ani.setcli(n.cligot)), t.sprite.hor < n.def.instance.x + d + 18 + 2)
                    break;
                t.animator.setcli(e.pla.cliasc),
                x = -1.9,
                v += 11,
                h = 3;
                break;
            case 3:
                if ((x += .1) < 0)
                    break;
                m -= 8,
                h = 4;
                break;
            case 4:
                if (x += .1, t.sprite.ver + x < m)
                    break;
                t.sprite.ver = m,
                t.animator.setcli(e.pla.clilan),
                h = 5;
                break;
            case 5:
                if (!t.animator.don)
                    break;
                t.animator.setcli(e.pla.cliidl),
                g = 0,
                h = 6;
                break;
            case 6:
                if (30 != ++g)
                    break;
                T.red = T.gre = T.blu = 1.3,
                T.alp = 1,
                t.animator.setcli(e.pla.clibru),
                c.ena = !1,
                _ = 2.2,
                v += 49,
                i.x = t.sprite.hor,
                i.y = t.sprite.ver - 3,
                i.sizeEmission = 1,
                n.ani.setcli(n.clijum),
                g = 0,
                h = 7;
                break;
            case 7:
                if (3 == n.ani.ind && (T.red = T.gre = T.blu = 1, T.alp = 1), 5 == n.ani.ind && (T.red = T.gre = T.blu = 1, T.alp = .35), i.x = t.sprite.hor, i.y = t.sprite.ver - 3, t.sprite.hor + _ < v)
                    break;
                g = 0,
                v = v - 90 - 10,
                t.sprite.hor = v,
                v += 16,
                h = 8;
                break;
            case 8:
                if (i.x = t.sprite.hor, i.y = t.sprite.ver - 3, t.sprite.hor + _ < v)
                    break;
                n.ani.setcli(n.cliidl),
                t.sprite.hor = v,
                m = n.def.instance.y + p,
                t.animator.setcli(e.pla.cliasc),
                x = 0,
                o.sprite.ena = !0,
                o.trigger(e.pla.clibrurig, t.sprite.hor + 4, t.sprite.ver - 4),
                i.sizeEmission = 0,
                e.LevelShake3.instance.start(1),
                h = 9;
                break;
            case 9:
                if (x += .1, t.sprite.ver + x < m)
                    break;
                t.sprite.ver = m,
                t.animator.setcli(e.pla.clilan),
                h = 10;
                break;
            case 10:
                if (!t.animator.don)
                    break;
                t.animator.setcli(e.pla.cliidl),
                g = 0,
                h = 11;
                break;
            case 11:
                if (4 != ++g)
                    break;
                y(),
                v = t.sprite.hor
            }
            t.sprite.hor += _,
            t.sprite.hor = t.sprite.hor > v ? v : t.sprite.hor,
            t.sprite.ver += x,
            t.sprite.ver = t.sprite.ver > m ? m : t.sprite.ver
        }
        function b() {}
        function w() {
            t.animator.off != e.pla.ani.off && (t.animator.off = e.pla.ani.off, t.animator.setCurrentFrame(), o.animator.off = e.pla.sui * e.pla.suioff, o.animator.setCurrentFrame()),
            e.SceneFreezer.stoped,
            a.renderOff(e.LevelShake3.position),
            i.particles.forEach(function(n) {
                return n.sprite.renderOff(e.LevelShake3.position)
            }),
            t.sprite.renderOffHorRigExt(_, x, v, m, e.LevelShake3.position),
            c.renderOff(e.LevelShake3.position),
            o.sprite.renderOff(e.LevelShake3.position),
            s.render(),
            n.spr.render(),
            T.hor = n.def.instance.x - 30 - 20 + 10 - 6,
            T.ver = n.def.instance.y - 20 + .5 + 10 - 6 + 1 + 15 - 5 - 2,
            7 == h && n.ani.ind < 3 && T.ver--,
            e.pla.fra[38 + e.pla.sui * e.pla.suioff + (e.datpro[e.REWACT] ? .5 * e.pla.suioff : 0)].applyToSprite(T),
            T.ena = !0,
            T.render()
        }
        n.stespr = E,
        n.timspr = b,
        n.draspr = w;
        var T = new Engine.Sprite;
        function L() {
            var n = -12;
            if (t.animator.animation == e.pla.cliidl)
                n += 3 == t.animator.ind ? 1 : t.animator.ind;
            else if (t.animator.animation == e.pla.cliwal)
                switch (t.animator.ind) {
                case 1:
                    n--;
                    break;
                case 3:
                    n++
                }
            else
                t.animator.animation == e.pla.clilan ? n += 2 == t.animator.ind ? 1 : t.animator.ind + 1 : t.animator.animation == e.pla.clibru && (n += 1);
            var i = t.sprite.hor + _ * Engine.System.stepExtrapolation * (e.SceneFreezer.stoped ? 0 : 1);
            i = i > v ? v : i;
            var r = t.sprite.ver + x * Engine.System.stepExtrapolation * (e.SceneFreezer.stoped ? 0 : 1);
            switch (r = r > m ? m : r, e.pla.sui) {
            case 2:
            case 6:
                n--;
                break;
            case 3:
            case 4:
            case 5:
            case 8:
            case 9:
            case 10:
                n--,
                n--
            }
            c.hor = i,
            c.ver = r + n
        }
        n.dranum = L
    }(n = e.tutbru || (e.tutbru = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t) {
            e.Level.practice || e.Level.speedrun || (n.def = t, n.def.instance.x += .5 * e.SceneMap.instance.xSizeTile, n.def.instance.y -= 0 * e.SceneMap.instance.ySizeTile, n.def.instance.y -= 3 - (e.TOUCH_PREFERRED ? 2 : 0), n.makspr(), n.makani(), Engine.System.addListenersFrom(e.tutjum))
        }
        function i(t, i) {
            return e.Entity.getDefProperty(n.def[t], i)
        }
        function r() {
            n.resspr()
        }
        function o() {
            n.begspr(),
            n.begani()
        }
        function a() {
            if (e.SceneFreezer.stoped)
                return
        }
        function s(e, t, i) {
            n.fraani(i)
        }
        function l() {
            e.SceneFreezer.stoped || n.stespr()
        }
        function c() {
            if (e.SceneFreezer.stoped)
                return
        }
        function u() {
            n.draspr()
        }
        function d() {}
        n.preserved = !1,
        n.mak = t,
        n.getpro = i,
        n.onReset = r,
        n.onStart = o,
        n.onMoveUpdate = a,
        n.onSetFrame = s,
        n.onStepUpdate = l,
        n.onTimeUpdate = c,
        n.onDrawObjects = u,
        n.onClearScene = d
    }(n = e.tutjum || (e.tutjum = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            n.ani = new Utils.Animator,
            n.ani.owner = n.ani.listener = n
        }
        function i() {
            n.ani.off = 6,
            n.ani.setcli(n.cliidl)
        }
        function r(e) {
            e.applyToSprite(n.spr)
        }
        e.addAction("configure", function() {
            n.fra = e.FrameSelector.complex("tutjum", e.Resources.tex[5], 0, 738),
            n.cliidl = new Utils.Animation("cli", !1, n.fra, 10, [1, 1], null),
            n.clijum = new Utils.Animation("cli", !1, n.fra, 5, [2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], null)
        }),
        n.makani = t,
        n.begani = i,
        n.fraani = r
    }(n = e.tutjum || (e.tutjum = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.spr = new Engine.Sprite,
        n.spr.ena = !0;
        var t,
            i = new Engine.Sprite;
        function r() {
            i.hor = n.def.instance.x,
            i.ver = n.def.instance.y,
            n.fra[6].applyToSprite(i),
            n.spr.hor = n.def.instance.x,
            n.spr.ver = n.def.instance.y,
            (t = new e.SimpleAnimator).animator.fra = e.pla.fra
        }
        i.ena = !0,
        e.addAction("configure", function() {}),
        n.makspr = r;
        var o = 0,
            a = 0,
            s = 0;
        function l() {
            o = 0,
            s = 0,
            a = 0,
            p = t.sprite.ver
        }
        n.resspr = l;
        var c = -14.5;
        function u() {
            t.animator.off = 0,
            t.trigger(e.pla.cliidl, n.def.instance.x + 42.5 - 18 - 2 + 0, n.def.instance.y + c),
            t.sprite.hormir = !0
        }
        function d() {
            switch (o) {
            case 0:
                if (40 != ++a)
                    break;
                t.animator.setcli(e.pla.cliasc),
                n.ani.setcli(n.clijum),
                s = -1.82,
                o = 1;
                break;
            case 2:
                t.animator.don && (t.animator.setcli(e.pla.cliidl), a = 0, o = 0)
            }
            s += .1,
            t.sprite.ver += s,
            t.sprite.ver > n.def.instance.y + c && (t.sprite.ver = n.def.instance.y + c, s = 0, 1 == o && (t.animator.setcli(e.pla.clilan), n.ani.setcli(n.cliidl), o = 2))
        }
        n.begspr = u,
        n.stespr = d;
        var p = 0;
        function f() {
            t.animator.off != e.pla.ani.off && (t.animator.off = e.pla.ani.off, t.animator.setCurrentFrame()),
            p = t.sprite.ver,
            t.sprite.ver += s * Engine.System.stepExtrapolation * (e.SceneFreezer.stoped ? 0 : 1),
            t.sprite.ver > n.def.instance.y + c && (t.sprite.ver = n.def.instance.y + c),
            i.render(),
            t.render(),
            n.spr.render(),
            t.sprite.ver = p
        }
        n.draspr = f
    }(n = e.tutjum || (e.tutjum = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t) {
            e.Level.practice || e.Level.speedrun || (n.def = t, n.def.instance.x += .5 * e.SceneMap.instance.xSizeTile, n.def.instance.y -= 0 * e.SceneMap.instance.ySizeTile - 0, n.def.instance.y -= 2 - (e.TOUCH_PREFERRED ? 2 : 0), n.makspr(), n.makani(), Engine.System.addListenersFrom(e.tutres))
        }
        function i(t, i) {
            return e.Entity.getDefProperty(n.def[t], i)
        }
        function r() {
            n.resspr()
        }
        function o() {
            n.begspr(),
            n.begani()
        }
        function a() {
            if (e.SceneFreezer.stoped)
                return
        }
        function s(e, t, i) {
            n.fraani(i)
        }
        function l() {
            e.SceneFreezer.stoped || n.stespr()
        }
        function c() {
            if (e.SceneFreezer.stoped)
                return
        }
        function u() {
            n.draspr()
        }
        function d() {}
        n.preserved = !1,
        n.mak = t,
        n.getpro = i,
        n.onReset = r,
        n.onStart = o,
        n.onMoveUpdate = a,
        n.onSetFrame = s,
        n.onStepUpdate = l,
        n.onTimeUpdate = c,
        n.onDrawObjects = u,
        n.onClearScene = d
    }(n = e.tutres || (e.tutres = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            n.ani = new Utils.Animator,
            n.ani.owner = n.ani.listener = n
        }
        function i() {
            n.ani.off = 0,
            n.ani.setcli(n.cliidl)
        }
        function r(e) {
            e.applyToSprite(n.spr)
        }
        e.addAction("configure", function() {
            n.fra = e.FrameSelector.complex("tutres", e.Resources.tex[5], 344, 652),
            n.cliidl = new Utils.Animation("cli", !1, n.fra, 10, [1, 1], null),
            n.clijum = new Utils.Animation("cli", !1, n.fra, 5, [2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], null)
        }),
        n.makani = t,
        n.begani = i,
        n.fraani = r
    }(n = e.tutres || (e.tutres = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.spr = new Engine.Sprite,
        n.spr.ena = !0;
        var t,
            i,
            r,
            o,
            a,
            s,
            l,
            c = new Engine.Sprite;
        c.ena = !0;
        var u = new Engine.Sprite;
        u.ena = !0;
        var d = !1;
        e.addAction("configure", function() {
            l = e.FrameSelector.complex("arrtutres", e.Resources.tex[5], 512, 840),
            r = new Utils.Animation("cli", !0, l, 3, [7, 6, 5, 4, 3, 2, 1, 2, 3, 4, 5, 6], null)
        });
        var p = 0,
            f = 18,
            h = f + 14 - 1,
            g = 0,
            $ = 0,
            v = -15.5,
            m = v + 8;
        function _() {
            d = !0,
            n.def.instance.y += d ? 2 : 0,
            g = f + (p = d ? 13 : 0),
            $ = h + p,
            c.hor = n.def.instance.x,
            c.ver = n.def.instance.y,
            n.fra[d ? 0 : 4].applyToSprite(c),
            n.fra[d ? 3 : 7].applyToSprite(u),
            n.spr.hor = n.def.instance.x,
            n.spr.ver = n.def.instance.y,
            (t = new e.SimpleAnimator).animator.fra = e.pla.fra,
            i = new e.SimpleAnimator,
            o = new e.SimpleAnimator,
            u.hor = n.def.instance.x,
            u.ver = n.def.instance.y,
            (a = new e.Emission.Emitter(e.goa.coipar2, 8)).sizeEmission = 4,
            (s = new e.Emission.Emitter(e.goaildpar, 60)).emissionSteps = 3
        }
        n.makspr = _;
        var x = 0,
            S = 0,
            A = 0;
        function y() {
            x = 0,
            A = 0,
            S = 0,
            T = t.sprite.hor,
            L = t.sprite.ver,
            u.alp = 0,
            R = 0
        }
        function E() {
            t.animator.off = 0,
            t.trigger(e.pla.cliwal, n.def.instance.x + g, n.def.instance.y + v),
            i.trigger(r, n.def.instance.x - 12.5 - 1 - 1 + (d ? 13 : 0), n.def.instance.y - 16),
            o.trigger(e.goa.anispr, n.def.instance.x + 29.5 + 2 - 1 + p, n.def.instance.y - 16 - 3 - 2 + 1),
            o.animator.off = 0,
            o.animator.setCurrentFrame(),
            a.x = o.sprite.hor,
            a.y = o.sprite.ver,
            s.x = o.sprite.hor,
            s.y = o.sprite.ver + .5,
            s.sizeEmission = 1
        }
        function b() {
            switch (x) {
            case 0:
                if (t.sprite.hor < n.def.instance.x + g + 6 ? 8 : 0)
                    break;
                t.animator.setcli(e.pla.cliasc),
                x = 1;
                break;
            case 1:
                if (t.sprite.ver < n.def.instance.y + m)
                    break;
                t.animator.setcli(e.pla.clilan),
                x = 2;
                break;
            case 2:
                if (!t.animator.don)
                    break;
                t.animator.setcli(e.pla.cliidl),
                S = 0,
                x = 3;
                break;
            case 3:
                if (7 != ++S)
                    break;
                n.ani.setcli(n.clijum),
                x = 4;
                break;
            case 4:
                u.alp += 1 * e.SceneFade.DEFAULT,
                u.alp > 1 && (u.alp = 1, t.sprite.hor = n.def.instance.x + g, t.sprite.ver = n.def.instance.y + v, t.animator.setcli(e.pla.cliidl), o.animator.off = 0, o.animator.setCurrentFrame(), a.onReset(), a.particles.forEach(function(e) {
                    return e.onReset()
                }), s.sizeEmission = 1, S = 0, x = 5);
                break;
            case 5:
                if (u.alp -= 1 * e.SceneFade.DEFAULT, u.alp < 0) {
                    if (u.alp = 0, ++S < 5)
                        break;
                    t.animator.setcli(e.pla.cliwal),
                    x = 0
                }
            }
            t.sprite.hor += w * (x < 4 ? 1 : 0),
            t.sprite.hor > n.def.instance.x + $ && (t.sprite.hor = n.def.instance.x + $),
            A += .1,
            t.sprite.ver += A,
            t.sprite.ver > n.def.instance.y + (x > 0 && x < 5 ? m : v) && (t.sprite.ver = n.def.instance.y + (x > 0 && x < 5 ? m : v), A = 0),
            t.sprite.hor > n.def.instance.x + g + 6 && 0 == o.animator.off && (o.animator.off = 8, o.animator.setCurrentFrame(), a.emittChunk(), s.sizeEmission = 0)
        }
        n.resspr = y,
        n.begspr = E,
        n.stespr = b;
        var w = .6,
            T = 0,
            L = 0,
            R = 0;
        function D() {
            switch (T = t.sprite.hor, t.sprite.hor += w * (x < 4 ? 1 : 0) * Engine.System.stepExtrapolation * (e.SceneFreezer.stoped ? 0 : 1), t.sprite.hor > n.def.instance.x + $ && (t.sprite.hor = n.def.instance.x + $), L = t.sprite.ver, t.sprite.ver += A * Engine.System.stepExtrapolation * (e.SceneFreezer.stoped ? 0 : 1), t.sprite.ver > n.def.instance.y + (x > 0 && x < 5 ? m : v) && (t.sprite.ver = n.def.instance.y + (x > 0 && x < 5 ? m : v)), R = u.alp, x) {
            case 4:
                u.alp += 1 * e.SceneFade.DEFAULT * Engine.System.stepExtrapolation * (e.SceneFreezer.stoped ? 0 : 1),
                u.alp > 1 && (u.alp = 1);
                break;
            case 5:
                u.alp -= 1 * e.SceneFade.DEFAULT * Engine.System.stepExtrapolation * (e.SceneFreezer.stoped ? 0 : 1),
                u.alp < 0 && (u.alp = 0)
            }
        }
        function U() {
            t.animator.off != e.pla.ani.off && (t.animator.off = e.pla.ani.off, t.animator.setCurrentFrame()),
            D(),
            c.render();
            for (var r = 0; r < s.particles.length; r++)
                s.particles[r].sprite.render();
            o.render(),
            a.particles.forEach(function(e) {
                return e.sprite.render()
            }),
            t.render(),
            n.spr.render(),
            i.render(),
            u.render(),
            t.sprite.hor = T,
            t.sprite.ver = L,
            u.alp = R
        }
        n.draspr = U
    }(n = e.tutres || (e.tutres = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t(t) {
            e.Level.practice || e.Level.speedrun || (n.def = t, n.def.instance.x += .5 * e.SceneMap.instance.xSizeTile, n.def.instance.y -= 0, n.makspr(), n.makani(), Engine.System.addListenersFrom(e.tutwal))
        }
        function i(t, i) {
            return e.Entity.getDefProperty(n.def[t], i)
        }
        function r() {
            n.resspr()
        }
        function o() {
            n.begspr(),
            n.begani()
        }
        function a() {
            if (e.SceneFreezer.stoped)
                return
        }
        function s(e, t, i) {
            null != i && void 0 != i && n.fraani(i)
        }
        function l() {
            e.SceneFreezer.stoped || n.stespr()
        }
        function c() {
            e.SceneFreezer.stoped || n.timspr()
        }
        function u() {
            n.draspr()
        }
        function d() {}
        n.preserved = !1,
        n.mak = t,
        n.getpro = i,
        n.onReset = r,
        n.onStart = o,
        n.onMoveUpdate = a,
        n.onSetFrame = s,
        n.onStepUpdate = l,
        n.onTimeUpdate = c,
        n.onDrawObjects = u,
        n.onClearScene = d
    }(n = e.tutwal || (e.tutwal = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        function t() {
            n.ani = new Utils.Animator,
            n.ani.owner = n.ani.listener = n
        }
        function i() {
            n.ani.off = 8,
            n.ani.setcli(n.cliidl)
        }
        function r(e) {
            e.applyToSprite(n.spr)
        }
        e.addAction("configure", function() {
            n.fra = e.FrameSelector.complex("tutwal", e.Resources.tex[5], 0, 790),
            n.cliidl = new Utils.Animation("cli", !0, n.fra, 10, [1, 1], null),
            n.clirig = new Utils.Animation("cli", !0, n.fra, 10, [3, 3], null),
            n.clilef = new Utils.Animation("cli", !0, n.fra, 10, [2, 2], null)
        }),
        n.makani = t,
        n.begani = i,
        n.fraani = r
    }(n = e.tutwal || (e.tutwal = {}))
}(gam || (gam = {})),
function(e) {
    var n;
    !function(n) {
        n.spr = new Engine.Sprite,
        n.spr.ena = !0;
        var t,
            i = new Engine.Sprite;
        i.ena = !0;
        var r = 0,
            o = 0,
            a = !1;
        function s() {
            i.hor = n.def.instance.x,
            i.ver = n.def.instance.y,
            n.fra[8].applyToSprite(i),
            n.spr.hor = n.def.instance.x,
            n.spr.ver = n.def.instance.y,
            (t = new e.SimpleAnimator).animator.fra = e.pla.fra
        }
        function l() {
            r = 0,
            o = 0,
            u = 0,
            c = 0,
            a = !1,
            t.sprite.hormir = !1
        }
        e.addAction("configure", function() {}),
        n.makspr = s,
        n.resspr = l;
        var c = 0,
            u = 0;
        function d() {
            t.animator.off = 0,
            t.trigger(e.pla.cliidl, n.def.instance.x, n.def.instance.y - 14.5),
            c = n.def.instance.x
        }
        function p() {
            switch (r) {
            case 0:
                if (++o < 30)
                    break;
                o = 0,
                a = !a,
                t.animator.setcli(e.pla.cliwal),
                n.ani.setcli(a ? n.clirig : n.clilef),
                u = .6 * (a ? 1 : -1),
                c = a ? n.def.instance.x + 19.5 : n.def.instance.x - 19.5,
                t.sprite.hormir = !a,
                r = 1;
                break;
            case 1:
                t.sprite.hor += u;
                var i = a ? t.sprite.hor < c : t.sprite.hor > c;
                if (i)
                    break;
                t.sprite.hor = a ? n.def.instance.x - 17.5 : n.def.instance.x + 17.5,
                c = n.def.instance.x,
                r = 2;
                break;
            case 2:
                t.sprite.hor += u;
                var i = a ? t.sprite.hor < c : t.sprite.hor > c;
                if (i)
                    break;
                t.sprite.hor = n.def.instance.x,
                n.ani.setcli(n.cliidl),
                t.animator.setcli(e.pla.cliidl),
                u = 0,
                o = 0,
                r = 3;
                break;
            case 3:
                if (++o < 20)
                    break;
                o = 0,
                r = 0
            }
        }
        function f() {}
        function h() {
            t.animator.off != e.pla.ani.off && (t.animator.off = e.pla.ani.off, t.animator.setCurrentFrame()),
            i.render(),
            a ? t.sprite.renderOffHorRigExtSin(u, c) : t.sprite.renderOffHorLefExtSin(u, c),
            n.spr.render()
        }
        n.begspr = d,
        n.stespr = p,
        n.timspr = f,
        n.draspr = h
    }(n = e.tutwal || (e.tutwal = {}))
}(gam || (gam = {}));
