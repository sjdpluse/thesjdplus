/*
 * Portfolio interactions — Sajad Ali Mohammadi
 * Page loader, Barba page transitions, Locomotive smooth scroll + GSAP ScrollTrigger,
 * magnetic buttons, floating work cursor, filters, footer effects and the contact form.
 * Structure follows the reference project (res-design/dennissnellenberg.com).
 */
(function () {
  "use strict";

  gsap.registerPlugin(ScrollTrigger);

  var $ = window.jQuery;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SITE = window.SITE || {};

  var scroll = null; // current Locomotive instance
  var scroller = null; // current [data-scroll-container]
  var root = null; // current <main data-barba="container">
  var scrollDead = true;

  var wide = function () { return window.innerWidth > 540; };
  var rq = function (sel) { return root ? root.querySelector(sel) : null; };
  var rqa = function (sel) { return root ? root.querySelectorAll(sel) : []; };
  var $r = function (sel) { return $(root).find(sel); };

  /* ------------------------------------------------------------------ */
  /* Loader animations                                                    */
  /* ------------------------------------------------------------------ */

  function bottomHeight() { return wide() ? "10vh" : "5vh"; }

  // First visit on the home page: greetings in several languages
  function initLoaderHome() {
    var onceIn = rqa(".once-in");

    if (reduced) {
      gsap.set(".loading-screen", { top: "-100%" });
      scroll.start();
      return;
    }

    var tl = gsap.timeline();

    tl.set(".loading-screen", { top: "0" });
    tl.set(onceIn, { y: wide() ? "50vh" : "10vh" });
    tl.set(".loading-words", { opacity: 0, y: -50 });
    tl.set(".loading-words .active", { display: "none" });
    tl.set(".loading-words .home-active, .loading-words .home-active-last", { display: "block", opacity: 0 });
    tl.set(".loading-words .home-active-first", { opacity: 1 });
    tl.set(".loading-screen .rounded-div-wrap.bottom", { height: bottomHeight() });
    tl.set("html", { cursor: "wait" });
    tl.call(function () { scroll.stop(); });

    tl.to(".loading-words", { duration: 0.8, opacity: 1, y: -50, ease: "Power4.easeOut", delay: 0.5 });

    tl.to(
      ".loading-words .home-active",
      { duration: 0.01, opacity: 1, stagger: 0.15, ease: "none", onStart: homeActive },
      "=-.4"
    );

    function homeActive() {
      gsap.to(".loading-words .home-active", { duration: 0.01, opacity: 0, stagger: 0.15, ease: "none", delay: 0.15 });
    }

    tl.to(".loading-words .home-active-last", { duration: 0.01, opacity: 1, delay: 0.15 });
    tl.to(".loading-screen", { duration: 0.8, top: "-100%", ease: "Power4.easeInOut", delay: 0.2 });
    tl.to(".loading-screen .rounded-div-wrap.bottom", { duration: 1, height: "0vh", ease: "Power4.easeInOut" }, "=-.8");
    tl.to(".loading-words", { duration: 0.3, opacity: 0, ease: "linear" }, "=-.8");
    tl.set(".loading-screen", { top: "calc(-100%)" });
    tl.set(".loading-screen .rounded-div-wrap.bottom", { height: "0vh" });
    tl.to(onceIn, { duration: 1.5, y: "0vh", stagger: 0.07, ease: "Expo.easeOut", clearProps: true }, "=-.8");
    tl.set("html", { cursor: "auto" }, "=-1.2");
    tl.call(function () { scroll.start(); });
  }

  // First visit on any other page: the page name, then the screen lifts
  function initLoader() {
    var onceIn = rqa(".once-in");

    if (reduced) {
      gsap.set(".loading-screen", { top: "-100%" });
      return;
    }

    var tl = gsap.timeline();

    tl.set(".loading-screen", { top: "0" });
    tl.set(onceIn, { y: wide() ? "50vh" : "10vh" });
    tl.set(".loading-words", { opacity: 1, y: -50 });
    tl.set(".loading-screen .rounded-div-wrap.bottom", { height: bottomHeight() });
    tl.set("html", { cursor: "wait" });

    tl.to(".loading-screen", { duration: 0.8, top: "-100%", ease: "Power4.easeInOut", delay: 0.5 });
    tl.to(".loading-screen .rounded-div-wrap.bottom", { duration: 1, height: "0vh", ease: "Power4.easeInOut" }, "=-.8");
    tl.to(".loading-words", { duration: 0.3, opacity: 0, ease: "linear" }, "=-.8");
    tl.set(".loading-screen", { top: "calc(-100%)" });
    tl.set(".loading-screen .rounded-div-wrap.bottom", { height: "0vh" });
    tl.to(onceIn, { duration: 1, y: "0vh", stagger: 0.05, ease: "Expo.easeOut", clearProps: "true" }, "=-.8");
    tl.set("html", { cursor: "auto" }, "=-.8");
  }

  // Page transition: curtain comes in
  function pageTransitionIn() {
    var tl = gsap.timeline();

    tl.call(function () { if (scroll && !scrollDead) scroll.stop(); });
    tl.set(".loading-screen", { top: "100%" });
    tl.set(".loading-words", { opacity: 0, y: 0 });
    tl.set("html", { cursor: "wait" });
    tl.set(".loading-screen .rounded-div-wrap.bottom", { height: bottomHeight() });

    tl.to(".loading-screen", { duration: 0.5, top: "0%", ease: "Power4.easeIn" });
    tl.to(".loading-screen .rounded-div-wrap.top", { duration: 0.4, height: "10vh", ease: "Power4.easeIn" }, "=-.5");
    tl.to(".loading-words", { duration: 0.8, opacity: 1, y: -50, ease: "Power4.easeOut", delay: 0.05 });
    tl.set(".loading-screen .rounded-div-wrap.top", { height: "0vh" });
    tl.to(".loading-screen", { duration: 0.8, top: "-100%", ease: "Power3.easeInOut" }, "=-.2");
    tl.to(".loading-words", { duration: 0.6, opacity: 0, ease: "linear" }, "=-.8");
    tl.to(".loading-screen .rounded-div-wrap.bottom", { duration: 0.85, height: "0", ease: "Power3.easeInOut" }, "=-.6");
    tl.set("html", { cursor: "auto" }, "=-0.6");
    tl.set(".loading-screen .rounded-div-wrap.bottom", { height: bottomHeight() });
    tl.set(".loading-screen", { top: "100%" });
    tl.set(".loading-words", { opacity: 0 });
  }

  // Page transition: new content slides up
  function pageTransitionOut(next) {
    var items = next.container.querySelectorAll(".once-in");
    var tl = gsap.timeline();

    tl.set(items, { y: wide() ? "50vh" : "20vh" });
    tl.call(function () { if (scroll) { scroll.start(); scrollDead = false; } }, null, 0.9);
    tl.to(items, { duration: 1, y: "0vh", stagger: 0.05, ease: "Expo.easeOut", delay: 0.8, clearProps: "true" });
  }

  /* ------------------------------------------------------------------ */
  /* Barba                                                                */
  /* ------------------------------------------------------------------ */

  function delay(n) {
    return new Promise(function (done) { setTimeout(done, n || 2000); });
  }

  // Wait (max 2.2s) for the font and the hero video, so nothing jumps while the curtain lifts
  function mediaReady() {
    var jobs = [];
    if (document.fonts && document.fonts.ready) jobs.push(document.fonts.ready);
    var v = rq(".hero-video");
    if (v && v.readyState < 2) {
      jobs.push(new Promise(function (done) {
        v.addEventListener("loadeddata", done, { once: true });
        v.addEventListener("error", done, { once: true });
      }));
    }
    return Promise.race([Promise.all(jobs), delay(2200)]);
  }

  function killScroll() {
    if (scroll && !scrollDead) {
      try { scroll.destroy(); } catch (e) { /* already gone */ }
    }
    scrollDead = true;
  }

  function closeNav() {
    $(".btn-hamburger, .btn-menu").removeClass("active");
    $("main").removeClass("nav-active");
  }

  function initNextWord(data) {
    // swap the loader words so the curtain shows the name of the page we're going to
    var dom = new DOMParser().parseFromString(data.next.html, "text/html");
    var next = dom.querySelector(".loading-words");
    var live = document.querySelector(".loading-words");
    if (next && live) live.innerHTML = next.innerHTML;
  }

  function initPageTransitions() {
    barba.hooks.before(function () { document.documentElement.classList.add("is-transitioning"); });

    barba.hooks.after(function () {
      document.documentElement.classList.remove("is-transitioning");
      if (scroll) scroll.update();
      ScrollTrigger.refresh();
    });

    barba.hooks.leave(closeNav);

    barba.hooks.afterEnter(function (data) {
      window.scrollTo(0, 0);
      initCookieViews();
      var m = /<title>([\s\S]*?)<\/title>/i.exec(data.next.html || "");
      if (m) document.title = $("<textarea/>").html(m[1]).text();
    });

    barba.init({
      sync: true,
      debug: false,
      timeout: 7000,
      prevent: function (o) {
        var h = (o.el && o.el.getAttribute && o.el.getAttribute("href")) || "";
        return /^(mailto|tel|sms):/i.test(h) || (o.el && o.el.hasAttribute && o.el.hasAttribute("download"));
      },
      transitions: [
        {
          name: "default",
          once: function (data) {
            initSmoothScroll(data.next.container);
            scroll.stop();
            initScript();
            initCookieViews();
            var home = data.next.namespace === "home";
            mediaReady().then(function () {
              if (home) initLoaderHome();
              else { initLoader(); scroll.start(); }
            });
          },
          leave: async function (data) {
            pageTransitionIn(data.current);
            await delay(495);
            data.current.container.remove();
          },
          enter: async function (data) {
            pageTransitionOut(data.next);
            initNextWord(data);
          },
          beforeEnter: async function (data) {
            ScrollTrigger.getAll().forEach(function (t) { t.kill(); });
            killScroll();
            initSmoothScroll(data.next.container);
            scroll.stop(); // locked until the curtain has opened (see pageTransitionOut)
            initScript();
          },
        },
      ],
    });
  }

  /* ------------------------------------------------------------------ */
  /* Smooth scroll + ScrollTrigger bridge                                 */
  /* ------------------------------------------------------------------ */

  var refreshBound = false;
  var resizeBound = false;
  var updating = false;

  // Locomotive.update() can re-trigger ScrollTrigger which re-triggers update(): guard against recursion
  function safeUpdate() {
    if (updating || !scroll || scrollDead) return;
    updating = true;
    try { scroll.update(); } finally { updating = false; }
  }

  function initSmoothScroll(container) {
    root = container;
    scroller = container.querySelector("[data-scroll-container]");

    // Keep one consistent, eased scroll profile on every route, including Home and Work.
    scroll = new LocomotiveScroll({
      el: scroller,
      smooth: !reduced,
      lerp: 0.075,
      multiplier: 0.9,
    });
    scrollDead = false;

    scroll.on("scroll", function (args) {
      ScrollTrigger.update();
      var y = args && args.scroll ? args.scroll.y : window.pageYOffset;
      $(container).toggleClass("scrolled", y > window.innerHeight * 0.3);
    });

    ScrollTrigger.scrollerProxy(scroller, {
      scrollTop: function (value) {
        return arguments.length ? scroll.scrollTo(value, 0, 0) : scroll.scroll.instance.scroll.y;
      },
      getBoundingClientRect: function () {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
      },
      // Locomotive doesn't transform the container on touch devices, so pin with position: fixed there
      pinType: scroller.style.transform ? "transform" : "fixed",
    });

    ScrollTrigger.defaults({ scroller: scroller });

    // keep a single scrollbar after navigating
    var bars = document.querySelectorAll(".c-scrollbar");
    if (bars.length > 1) bars[0].remove();

    if (!refreshBound) {
      refreshBound = true;
      ScrollTrigger.addEventListener("refresh", safeUpdate);
    }
    if (!resizeBound) {
      resizeBound = true;
      window.addEventListener("resize", safeUpdate, { passive: true });
    }

    ScrollTrigger.refresh();
  }

  /* ------------------------------------------------------------------ */
  /* Everything that runs on each page                                    */
  /* ------------------------------------------------------------------ */

  function initCVPreview() {
    var trigger = rq(".cv-preview-button");
    var modal = rq(".cv-preview-modal");
    if (!trigger || !modal || modal.getAttribute("data-cv-initialized") === "true") return;

    modal.setAttribute("data-cv-initialized", "true");
    var dialog = modal.querySelector(".cv-preview-dialog");
    var closeButton = modal.querySelector(".cv-preview-close");
    var previewImage = modal.querySelector(".cv-preview-image");

    // The local WebP is requested as soon as About is rendered and decoded before it is shown.
    if (previewImage) {
      previewImage.addEventListener("load", function () { modal.classList.add("image-ready"); }, { once: true });
      if (previewImage.complete && previewImage.naturalWidth) {
        modal.classList.add("image-ready");
      } else if (previewImage.decode) {
        previewImage.decode().then(function () {
          modal.classList.add("image-ready");
        }).catch(function () {});
      }
    }

    function openPreview() {
      modal.inert = false;
      modal.setAttribute("aria-hidden", "false");
      modal.classList.add("is-open");
      document.body.classList.add("cv-modal-open");
      if (scroll && !scrollDead) scroll.stop();
      window.requestAnimationFrame(function () {
        if (closeButton) closeButton.focus({ preventScroll: true });
        else if (dialog) dialog.focus({ preventScroll: true });
      });
    }

    function closePreview() {
      if (!modal.classList.contains("is-open")) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      modal.inert = true;
      document.body.classList.remove("cv-modal-open");
      if (scroll && !scrollDead) scroll.start();
      trigger.focus({ preventScroll: true });
    }

    trigger.addEventListener("click", openPreview);
    modal.querySelectorAll("[data-cv-close]").forEach(function (button) {
      button.addEventListener("click", closePreview);
    });

    modal.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        event.preventDefault();
        closePreview();
        return;
      }
      if (event.key !== "Tab") return;

      var focusable = Array.prototype.slice.call(
        modal.querySelectorAll('a[href], button:not([disabled])')
      ).filter(function (el) { return el.offsetParent !== null; });
      if (!focusable.length) return;

      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  function initScript() {
    initWindowInnerheight();
    initCheckTouchDevice();
    initHamburgerNav();
    initMagneticButtons();
    initStickyCursorWithDelay();
    initVisualFilter();
    initScrolltriggerNav();
    initScrollLetters();
    initTricksWords();
    initContactForm();
    initCVPreview();
    initTimeZone();
    initYear();
    initCredits();
    initLazyLoad();
    initPlayVideoInview();
    initScrolltriggerAnimations();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        initCredits();
        if (scroll && !scrollDead) scroll.update();
        ScrollTrigger.refresh();
      });
    }
  }

  function initWindowInnerheight() {
    // https://css-tricks.com/the-trick-to-viewport-units-on-mobile/
    var set = function () { document.documentElement.style.setProperty("--vh", window.innerHeight * 0.01 + "px"); };
    set();
    $r(".btn-hamburger").on("click", set);
  }

  var touchBound = false;
  function initCheckTouchDevice() {
    var apply = function () {
      var touch = "ontouchstart" in window || navigator.maxTouchPoints;
      $("main").toggleClass("touch", !!touch).toggleClass("no-touch", !touch);
    };
    apply();
    if (!touchBound) { touchBound = true; $(window).on("resize", apply); }
  }

  /* ---------- hamburger menu ---------- */

  var escBound = false;
  function initHamburgerNav() {
    var toggles = $r(".btn-hamburger, .btn-menu");

    toggles.on("click", function () {
      if (toggles.hasClass("active")) {
        toggles.removeClass("active");
        $(root).removeClass("nav-active");
        scroll.start();
      } else {
        toggles.addClass("active");
        $(root).addClass("nav-active");
        scroll.stop();
      }
    });

    $r(".fixed-nav-back").on("click", function () {
      toggles.removeClass("active");
      $(root).removeClass("nav-active");
      scroll.start();
    });

    if (!escBound) {
      escBound = true;
      $(document).on("keydown", function (e) {
        if (e.key === "Escape" && root && $(root).hasClass("nav-active")) {
          $(".btn-hamburger, .btn-menu").removeClass("active");
          $(root).removeClass("nav-active");
          if (scroll && !scrollDead) scroll.start();
        }
      });
    }
  }

  /* ---------- magnetic buttons + fill/colour hover ---------- */

  function initMagneticButtons() {
    var magnets = rqa(".magnetic");

    if (window.innerWidth > 540 && !reduced) {
      magnets.forEach(function (magnet) {
        magnet.addEventListener("mousemove", moveMagnet);
        magnet.addEventListener("mouseleave", function (event) {
          gsap.to(event.currentTarget, 1.5, { x: 0, y: 0, ease: Elastic.easeOut });
          gsap.to($(this).find(".btn-text"), 1.5, { x: 0, y: 0, ease: Elastic.easeOut });
        });
      });
    }

    function moveMagnet(event) {
      var el = event.currentTarget;
      var b = el.getBoundingClientRect();
      var s = parseFloat(el.getAttribute("data-strength")) || 20;
      var st = parseFloat(el.getAttribute("data-strength-text")) || 10;

      gsap.to(el, 1.5, {
        x: ((event.clientX - b.left) / el.offsetWidth - 0.5) * s,
        y: ((event.clientY - b.top) / el.offsetHeight - 0.5) * s,
        rotate: "0.001deg",
        ease: Power4.easeOut,
      });
      gsap.to($(this).find(".btn-text"), 1.5, {
        x: ((event.clientX - b.left) / el.offsetWidth - 0.5) * st,
        y: ((event.clientY - b.top) / el.offsetHeight - 0.5) * st,
        rotate: "0.001deg",
        ease: Power4.easeOut,
      });
    }

    $r(".btn-click.magnetic").on("mouseenter", function () {
      var fill = $(this).find(".btn-fill");
      var change = $(this).find(".btn-text-inner.change");
      if (fill.length) gsap.to(fill, 0.6, { startAt: { y: "76%" }, y: "0%", ease: Power2.easeInOut });
      if (change.length) gsap.to(change, 0.3, { startAt: { color: "#1C1D20" }, color: "#FFFFFF", ease: Power3.easeIn });
      $(this.parentNode).removeClass("not-active");
    });

    $r(".btn-click.magnetic").on("mouseleave", function () {
      var fill = $(this).find(".btn-fill");
      var change = $(this).find(".btn-text-inner.change");
      if (fill.length) gsap.to(fill, 0.6, { y: "-76%", ease: Power2.easeInOut });
      if (change.length) gsap.to(change, 0.3, { color: "#1C1D20", ease: Power3.easeOut, delay: 0.3 });
      $(this.parentNode).removeClass("not-active");
    });
  }

  /* ---------- sticky cursor with delay (floating image / View bubble) ---------- */

  var cursor = { image: null, btn: null, span: null };
  var mouse = { x: 0, y: 0 };
  var pos = { image: { x: 0, y: 0 }, btn: { x: 0, y: 0 }, span: { x: 0, y: 0 } };
  var cursorBound = false;

  function tickCursor() {
    if (cursor.image) {
      pos.image.x += (mouse.x - pos.image.x) / 12;
      pos.image.y += (mouse.y - pos.image.y) / 12;
      gsap.set(cursor.image, { css: { left: pos.image.x, top: pos.image.y } });
    }
    if (cursor.btn) {
      pos.btn.x += (mouse.x - pos.btn.x) / 7;
      pos.btn.y += (mouse.y - pos.btn.y) / 7;
      gsap.set(cursor.btn, { css: { left: pos.btn.x, top: pos.btn.y } });
    }
    if (cursor.span) {
      pos.span.x += (mouse.x - pos.span.x) / 6;
      pos.span.y += (mouse.y - pos.span.y) / 6;
      gsap.set(cursor.span, { css: { left: pos.span.x, top: pos.span.y } });
    }
  }

  function initStickyCursorWithDelay() {
    cursor.image = rq(".mouse-pos-list-image");
    cursor.btn = rq(".mouse-pos-list-btn");
    cursor.span = rq(".mouse-pos-list-span");

    if (!cursorBound) {
      cursorBound = true;
      document.addEventListener("mousemove", function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
      gsap.ticker.add(tickCursor);
    }

    var all = $r(".mouse-pos-list-image, .mouse-pos-list-btn, .mouse-pos-list-span");

    $r(".mouse-pos-list-image-wrap a").on("mouseenter", function () { all.addClass("active"); });
    $r(".mouse-pos-list-image-wrap a").on("mouseleave", function () { all.removeClass("active"); });

    var tiles = $r(".single-tile-wrap a, .mouse-pos-list-archive a, .next-case-btn");
    var bubbles = $r(".mouse-pos-list-btn, .mouse-pos-list-span");
    tiles.on("mouseenter", function () { bubbles.addClass("active-big"); });
    tiles.on("mouseleave", function () { bubbles.removeClass("active-big"); });

    $(root).on("mousedown", function () { bubbles.addClass("pressed"); });
    $(root).on("mouseup", function () { bubbles.removeClass("pressed"); });

    // slide the floating image strip to the hovered row
    $r(".mouse-pos-list-image-wrap li.visible").on("mouseenter", function () {
      var rows = $r(".mouse-pos-list-image-wrap li.visible");
      var index = rows.index($(this));
      var count = $r(".mouse-pos-list-image li.visible").length;

      gsap.to($r(".float-image-wrap"), {
        y: (index * 100) / (count * -1) + "%",
        duration: 0.6,
        ease: Power2.easeInOut,
      });

      $r(".mouse-pos-list-image.active .mouse-pos-list-image-bounce")
        .addClass("active")
        .delay(400)
        .queue(function (next) {
          $(this).removeClass("active");
          next();
        });
    });

    $r(".archive-work-grid li").on("mouseenter", function () {
      $r(".mouse-pos-list-btn").addClass("hover").delay(100).queue(function (next) {
        $(this).removeClass("hover");
        next();
      });
    });
  }

  /* ---------- Work page: category filter + rows/columns switch ---------- */

  function initVisualFilter() {
    var lists = ".mouse-pos-list-image li, .mouse-pos-list-image-wrap li, .work-tiles li";

    function setFilter(btn, cls) {
      if (btn.hasClass("active")) return;

      // fade out, jump to top, fade in (same timing as the reference)
      $r(".work-tiles li, .work-items li").addClass("tile-fade-out");
      scroll.stop();
      setTimeout(function () {
        $r(".work-tiles li, .work-items li").removeClass("tile-fade-out").addClass("tile-fade-in");
        scroll.scrollTo("top", { offset: 0, duration: 700, easing: [0.7, 0.0, 0.35, 1.0], disableLerp: true });
      }, 300);
      setTimeout(function () {
        $r(".work-tiles li, .work-items li").removeClass("tile-fade-in");
        scroll.update();
        ScrollTrigger.refresh();
        scroll.start();
      }, 700);
      setTimeout(function () { scroll.update(); }, 1000);

      $r(".toggle-row .btn-normal").removeClass("active").addClass("not-active");
      btn.addClass("active").removeClass("not-active");

      setTimeout(function () {
        var all = $r(lists);
        if (cls) {
          all.removeClass("visible");
          $r(lists.split(",").map(function (s) { return s.trim() + "." + cls; }).join(", ")).addClass("visible");
        } else {
          all.addClass("visible");
        }
      }, 300);
    }

    $r(".all-btn").on("click", function () { setFilter($(this), null); });
    $r(".management-btn").on("click", function () { setFilter($(this), "management"); });
    $r(".development-btn").on("click", function () { setFilter($(this), "development"); });
    $r(".design-btn").on("click", function () { setFilter($(this), "design"); });
    $r(".education-btn").on("click", function () { setFilter($(this), "education"); });

    // rows <-> columns
    $r(".grid-row .btn").on("click", function () {
      if ($(this).hasClass("active")) return;
      $r(".grid-fade").addClass("grid-fade-out");
      scroll.stop();
      scroll.scrollTo("top", { offset: 0, duration: 700, easing: [0.7, 0.0, 0.35, 1.0], disableLerp: true });
      setTimeout(function () { $r(".grid-fade").removeClass("grid-fade-out").addClass("grid-fade-in"); }, 300);
      setTimeout(function () {
        $r(".grid-fade").removeClass("grid-fade-in");
        scroll.update();
        ScrollTrigger.refresh();
        scroll.start();
      }, 700);
    });

    function setView(btn, view) {
      if (btn.hasClass("active")) return;
      $r(".grid-row .btn-normal").removeClass("active").addClass("not-active");
      Cookies.set("view", view, { expires: 14 });
      btn.addClass("active").removeClass("not-active");
      setTimeout(function () {
        $r(".grid-" + (view === "rows" ? "columns" : "rows") + "-part").removeClass("visible");
        $r(".grid-" + view + "-part").addClass("visible");
      }, 300);
    }
    $r(".grid-row .rows-btn").on("click", function () { setView($(this), "rows"); });
    $r(".grid-row .columns-btn").on("click", function () { setView($(this), "columns"); });

    // keyboard access for the div-buttons
    $r(".toggle-row .btn-click, .grid-row .btn-click").on("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this.click(); }
    });
  }

  function initCookieViews() {
    if (!root) return;
    if (Cookies.get("view") === "columns") {
      $r(".grid-row .rows-btn").removeClass("active").addClass("not-active");
      $r(".grid-row .columns-btn").addClass("active").removeClass("not-active");
      $r(".grid-rows-part").removeClass("visible");
      $r(".grid-columns-part").addClass("visible");
      if (scroll && !scrollDead) scroll.update();
      ScrollTrigger.refresh();
    }
  }

  /* ---------- scroll-linked behaviour ---------- */

  // adds .scrolled to <main> after 30% of the viewport -> the round Menu button pops in
  function initScrolltriggerNav() {
    ScrollTrigger.create({
      start: "top -30%",
      onUpdate: function () { $(root).addClass("scrolled"); },
      onLeaveBack: function () { $(root).removeClass("scrolled"); },
    });
  }

  var rollResize = [];
  var rollObservers = [];
  var rolls = [];
  function initScrollLetters() {
    // Big name scrolls forever; reverses direction when you scroll back up
    rollResize.forEach(function (fn) { window.removeEventListener("resize", fn); });
    rollObservers.forEach(function (o) { o.disconnect(); });
    rollResize = [];
    rollObservers = [];

    rolls = [roll(".big-name .name-wrap", { duration: 18 }), roll(".rollingText02", { duration: 10 }, true)];
    initScrollDirection();
  }

  function initScrollDirection() {
    var direction = 1;
    ScrollTrigger.create({
      trigger: scroller,
      onUpdate: function (self) {
        if (self.direction !== direction) {
          direction *= -1;
          gsap.to(rolls, { timeScale: direction, overwrite: true });
        }
      },
    });
  }

  // Infinite horizontal marquee: element + one clone side by side, tweened by -100%
  function roll(targets, vars, reverse) {
    vars = vars || {};
    vars.ease || (vars.ease = "none");

    var tl = gsap.timeline({
      repeat: -1,
      onReverseComplete: function () { if (this.duration()) this.totalTime(this.rawTime() + this.duration() * 10); },
    });
    var elements = gsap.utils.toArray(targets).filter(function (el) { return root && root.contains(el); });
    if (!elements.length) return tl; // nothing to roll on this page
    var clones = elements.map(function (el) {
      var clone = el.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      el.parentNode.appendChild(clone);
      return clone;
    });
    var positionClones = function () {
      elements.forEach(function (el, i) {
        gsap.set(clones[i], {
          position: "absolute",
          overwrite: false,
          top: el.offsetTop,
          left: el.offsetLeft + (reverse ? -el.offsetWidth : el.offsetWidth),
        });
      });
    };
    positionClones();
    elements.forEach(function (el, i) {
      tl.to([el, clones[i]], Object.assign({ xPercent: reverse ? 100 : -100 }, vars), 0);
    });

    // Re-measure whenever the real width can change: window resize, the web font arriving, page load.
    // (Measuring before the font loaded is what makes the clone overlap the name and hides the "—".)
    var onResize = function () {
      var time = tl.totalTime();
      tl.totalTime(0);
      positionClones();
      tl.totalTime(time);
    };
    window.addEventListener("resize", onResize);
    rollResize.push(onResize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(onResize);
    window.addEventListener("load", onResize, { once: true });
    if ("ResizeObserver" in window) {
      var ro = new ResizeObserver(onResize);
      elements.forEach(function (el) { ro.observe(el); });
      rollObservers.push(ro);
    }

    return tl;
  }

  // Splits .span-lines text into masked words (© T.RICKS technique, as in the reference)
  function initTricksWords() {
    rqa(".span-lines").forEach(function (el) {
      if (el.getAttribute("data-split")) return;
      el.setAttribute("data-split", "1");
      el.innerHTML = el.innerHTML.replace(
        /(^|<\/?[^>]+>|\s+)([^\s<]+)/g,
        '$1<span class="span-line"><span class="span-line-inner">$2</span></span>'
      );
    });
  }

  /* ---------- contact form ---------- */

  function initContactForm() {
    $r(".field").on("input", function () {
      $(this).parent().toggleClass("not-empty", this.value.trim().length > 0);
    });
    $r(".field").on("focusout", function () {
      $(this).parent().toggleClass("not-empty", $(this).val() !== "");
    }).trigger("focusout");

    var form = rq("#contact-form");
    if (!form) return;

    // service chips (multi-select)
    $r(".service-chip").on("click", function () {
      var on = !$(this).hasClass("active");
      $(this).toggleClass("active", on).attr("aria-pressed", on ? "true" : "false");
      $(this).closest(".form-col").toggleClass("not-empty", $r(".service-chip.active").length > 0);
    });

    var box = rq("#form-alert");
    function note(msg, ok) {
      box.hidden = false;
      box.classList.toggle("alert-success", !!ok);
      box.querySelector("p").textContent = msg;
      if (scroll && !scrollDead) scroll.update();
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = {};
      new FormData(form).forEach(function (v, k) { d[k] = String(v).trim(); });

      if (d.website) return; // honeypot
      d.services = $r(".service-chip.active").map(function () { return $(this).data("value"); }).get().join(", ");
      if (!d.name || !/^\S+@\S+\.\S+$/.test(d.email) || d.message.length < 3) {
        note("Please add your name, a valid email and a short message.");
        return;
      }

      if (SITE.web3formsKey) {
        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: SITE.web3formsKey,
            subject: "New portfolio message from " + d.name,
            name: d.name, email: d.email, organization: d.organization || "-",
            services: d.services || "-", message: d.message,
          }),
        })
          .then(function (r) { return r.json(); })
          .then(function (j) {
            if (!j.success) throw new Error(j.message || "failed");
            barba.go("/contact/success/");
          })
          .catch(function () { note("Something went wrong. Please try again or email me directly."); });
        return;
      }

      // No form service configured yet: hand the message to the visitor's email app
      note("Your email app should open with the message ready to send.", true);
      window.location.href =
        "mailto:" + SITE.email +
        "?subject=" + encodeURIComponent("Portfolio message from " + d.name) +
        "&body=" + encodeURIComponent(
          d.message + "\n\n— " + d.name + " (" + d.email + ")" +
          (d.organization ? "\nOrganisation: " + d.organization : "") +
          (d.services ? "\nLooking for: " + d.services : "")
        );
    });
  }

  /* ---------- footer clock, year, credits ---------- */

  var clockTimer = null;
  function initTimeZone() {
    var spans = rqa(".js-time");
    clearInterval(clockTimer);
    if (!spans.length) return;

    var fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: SITE.timeZone || "Asia/Kabul",
      hour: "2-digit", minute: "2-digit", hour12: true,
    });
    var tick = function () {
      var t = fmt.format(new Date()) + " AFT";
      spans.forEach(function (el) { el.textContent = t; });
    };
    tick();
    clockTimer = setInterval(tick, 1000);
  }

  function initYear() {
    $r(".js-year").text(new Date().getFullYear());
  }

  // The "© Portfolio of Sajad Ali Mohammadi" hover needs the real text widths
  function initCredits() {
    var el = rq(".btn-left-top");
    if (!el) return;
    var cb = el.querySelector(".code-by");
    var first = el.querySelector(".dennis-span");
    var rest = el.querySelector(".snellenberg");
    var wrap = el.querySelector(".dennis");
    if (!cb || !first || !rest || !wrap) return;
    var pad = parseFloat(getComputedStyle(wrap).paddingLeft) || 0;
    el.style.setProperty("--cb-w", cb.offsetWidth + "px");
    el.style.setProperty("--dn-w", pad + first.offsetWidth + 2 + "px");
    el.style.setProperty("--sn-w", rest.offsetWidth + 6 + "px");
  }

  /* ---------- media ---------- */

  function initLazyLoad() {
    // Note: no `container` option — it would make <main> the observer root (and main has no height)
    new LazyLoad({
      elements_selector: ".lazy",
      thresholds: "400px 0px",
      callback_loaded: function () { if (scroll && !scrollDead) scroll.update(); },
    });
  }

  function initPlayVideoInview(scrollTriggerOnly) {
    // only play videos while they're on screen
    if (!scrollTriggerOnly) rqa("video[autoplay]").forEach(function (video) {
      if (!("IntersectionObserver" in window)) return;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
          else video.pause();
        });
      }, { threshold: 0.02 });
      io.observe(video);
    });

    gsap.utils.toArray(".playpauze").forEach(function (div) {
      if (!root || !root.contains(div)) return;
      var video = div.querySelector("video");
      var play = function () { var p = video.play(); if (p && p.catch) p.catch(function () {}); };
      ScrollTrigger.create({
        scroller: scroller,
        trigger: video,
        start: "0% 120%",
        end: "100% -20%",
        onEnter: play,
        onEnterBack: play,
        onLeave: function () { video.pause(); },
        onLeaveBack: function () { video.pause(); },
      });
    });
  }

  /* ---------- scrub / reveal animations ---------- */

  var desktopState = true;
  var bpBound = false;
  function isDesktop() { return window.innerWidth > 720; }

  // Crossing the 720px breakpoint (rotating a tablet, resizing a window) rebuilds the scroll effects
  function rebuildTriggers() {
    ScrollTrigger.getAll().forEach(function (t) { t.kill(true); });
    initScrolltriggerNav();
    initScrollDirection();
    initScrolltriggerAnimations();
    initPlayVideoInview(true);
    ScrollTrigger.refresh();
  }

  function initScrolltriggerAnimations() {
    if (!bpBound) {
      bpBound = true;
      var timer;
      window.addEventListener("resize", function () {
        clearTimeout(timer);
        timer = setTimeout(function () {
          if (root && !scrollDead && isDesktop() !== desktopState) rebuildTriggers();
        }, 250);
      }, { passive: true });
    }

    // Footer + hamburger: the button's outline fades in as the footer arrives
    $r(".footer-wrap").each(function () {
      gsap.timeline({
        scrollTrigger: { trigger: this, start: "50% 100%", end: "100% 120%", scrub: 0 },
      }).from($r(".btn-hamburger .btn-click"), { boxShadow: "0px 0px 0px 0px rgb(0, 0, 0)", ease: "none" });
    });

    // Intro headline: words rise up one after another
    $r(".span-lines.animate").each(function () {
      var words = $(this).find(".span-line-inner");
      if (!words.length) return;
      gsap.timeline({
        scrollTrigger: { trigger: this, toggleActions: "play none none reset", start: "0% 100%", end: "100% 0%" },
      }).from(words, { y: "100%", stagger: 0.01, ease: "power3.out", duration: 1, delay: 0 });
    });

    // Fade in
    $r(".fade-in.animate").each(function () {
      gsap.timeline({
        scrollTrigger: { trigger: this, toggleActions: "play none none reset", start: "0% 110%", end: "100% 0%" },
      }).from(this, { y: "2em", opacity: 0, ease: "expo.out", duration: 1.75, delay: 0 });
    });

    // Credential cards / service columns
    $r(".credential-card, .about-services .row:nth-child(2) .flex-col").each(function () {
      gsap.from(this, {
        y: 40, opacity: 0, duration: 1, ease: "expo.out",
        scrollTrigger: { trigger: this, start: "0% 100%", toggleActions: "play none none reset" },
      });
    });

    // Plain width check instead of ScrollTrigger.matchMedia(): matchMedia contexts survive page
    // transitions and skip re-running, which silently dropped the footer effects after navigating.
    desktopState = isDesktop();
    if (desktopState) {

        // Header arrow turns while the header scrolls away
        $r(".home-header").each(function () {
          if (!$(this).find(".arrow").length) return;
          gsap.timeline({
            scrollTrigger: { trigger: this, start: "100% 100%", end: "100% 0%", scrub: 0 },
          }).to($(this).find(".arrow"), { rotate: 90, ease: "none" }, 0);
        });

        // Footer: rounded edge flattens + arrow straightens
        $r(".footer-footer-wrap").each(function () {
          var tl = gsap.timeline({
            scrollTrigger: { trigger: this, start: "0% 100%", end: "100% 100%", scrub: 0 },
          });
          tl.to($r(".footer-rounded-div .rounded-div-wrap"), { height: 0, ease: "none" }, 0);
          if ($r("footer .arrow").length) tl.from($r("footer .arrow"), { rotate: 15, ease: "none" }, 0);
        });

        // About: arrow beside the portrait
        $r(".about-image .single-about-image").each(function () {
          gsap.timeline({
            scrollTrigger: { trigger: this, start: "15% 100%", end: "100% 0%", scrub: 0 },
          }).to($r(".about-image .arrow"), { rotate: 60, ease: "none" }, 0);
        });

        // About: background fades from white to light grey
        $r(".about-services").each(function () {
          var targets = $r(".about-header, .line-globe, .about-image, .about-services");
          var tl = gsap.timeline({
            scrollTrigger: { trigger: this, start: "-25% 100%", end: "100% 100%", scrub: 0 },
          });
          tl.set(targets, { backgroundColor: "#FFFFFF" });
          tl.to(targets, { backgroundColor: "#E9EAEB", ease: "none" });
        });

        // Globe in the header spins with the page
        if ($r(".digital-ball .globe").length) {
          gsap.timeline({
            scrollTrigger: { trigger: root, start: "100% 100%", end: "100% 0%", scrub: 0 },
          }).to($r(".digital-ball .globe"), { ease: "none", rotate: 90 });
        }
    } else {

        $r(".footer-wrap").each(function () {
          gsap.timeline({
            scrollTrigger: { trigger: this, start: "0% 100%", end: "100% 100%", scrub: 0 },
          }).to($r(".footer-rounded-div .rounded-div-wrap"), { height: 0, ease: "none" }, 0);
        });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Go                                                                    */
  /* ------------------------------------------------------------------ */

  initPageTransitions();
})();
