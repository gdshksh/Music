/* ==========================================================================
   和声笔记 · 设备模式切换（统一版）
   - 已统一 PC/Mobile 为同一套响应式 HTML
   - 按钮不跳 URL，而是通过 CSS 强制切换布局
   - 用户偏好存 localStorage
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'hn.device-pref';
  var THRESHOLD = 1180; // 与 style.css 主要断点对齐

  var MOBILE_UA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|IeMobile/i;

  function shouldBeMobile() {
    if (MOBILE_UA.test(navigator.userAgent)) return true;
    if (window.innerWidth <= THRESHOLD) return true;
    return false;
  }

  function getPref() {
    var v = localStorage.getItem(STORAGE_KEY);
    if (v === 'pc' || v === 'mobile') return v;
    return 'auto';
  }

  function applyDeviceClass() {
    var pref = getPref();
    var html = document.documentElement;

    if (pref === 'pc') {
      html.setAttribute('data-force-device', 'pc');
    } else if (pref === 'mobile') {
      html.setAttribute('data-force-device', 'mobile');
    } else {
      html.removeAttribute('data-force-device');
    }
  }

  // 根据 data-force-device 决定"当前按钮要切到什么"
  // 无强制时看屏幕实际宽度
  function toggleTarget() {
    var html = document.documentElement;
    var forced = html.getAttribute('data-force-device');
    if (forced === 'mobile') return 'pc';
    if (forced === 'pc') return 'auto'; // 桌面强制 → 切回自动
    // 自动模式下：如果当前屏幕像手机，切桌面；反之切手机
    return shouldBeMobile() ? 'pc' : 'mobile';
  }

  function currentDisplayMode() {
    var html = document.documentElement;
    var forced = html.getAttribute('data-force-device');
    if (forced) return forced;
    return shouldBeMobile() ? 'mobile' : 'pc';
  }

  function buildToggle() {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'hnDeviceToggle';
    btn.className = 'hn-device-toggle';
    btn.setAttribute('role', 'button');
    btn.setAttribute('aria-label', '切换设备模式');

    var target = toggleTarget();
    var label, iconSvg;
    if (target === 'pc') {
      label = '🖥️ 桌面';
      btn.setAttribute('aria-label', '强制桌面版');
    } else if (target === 'mobile') {
      label = '📱 手机';
      btn.setAttribute('aria-label', '强制手机版');
    } else {
      label = '🖥️ 自动';
      btn.setAttribute('aria-label', '自动检测');
    }

    btn.innerHTML = label;

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();

      var cur = currentDisplayMode();
      var html = document.documentElement;
      var forced = html.getAttribute('data-force-device');

      if (forced === 'mobile') {
        // 手机强制 → 切桌面强制
        localStorage.setItem(STORAGE_KEY, 'pc');
      } else if (forced === 'pc') {
        // 桌面强制 → 切回自动
        localStorage.removeItem(STORAGE_KEY);
      } else {
        // 自动模式
        localStorage.setItem(STORAGE_KEY, cur === 'mobile' ? 'pc' : 'mobile');
      }

      applyDeviceClass();
      // 更新按钮文字
      var newBtn = buildToggle();
      btn.replaceWith(newBtn);
    });

    return btn;
  }

  function insertToggle() {
    if (document.getElementById('hnDeviceToggle')) return;

    var btn = buildToggle();
    var anchor;

    // 优先插到 .home-nav__cta 前面（首页 + 章节页都有 home-nav）
    anchor = document.querySelector('.home-nav__cta');
    if (anchor) {
      anchor.parentNode.insertBefore(btn, anchor);
      return;
    }

    // fallback：home-nav__inner 末尾
    anchor = document.querySelector('.home-nav__inner');
    if (anchor) {
      anchor.appendChild(btn);
      return;
    }

    // 章节页 fallback：nav-toggle 后面
    anchor = document.querySelector('.nav-toggle');
    if (anchor) {
      anchor.parentNode.insertBefore(btn, anchor.nextSibling);
      return;
    }
  }

  // --- 启动 ---
  function init() {
    applyDeviceClass();
    insertToggle();

    window.addEventListener('resize', function () {
      // 无强制时，resize 重算（但不强制切换）
      if (!document.documentElement.getAttribute('data-force-device')) {
        // 只更新按钮状态
        var existing = document.getElementById('hnDeviceToggle');
        if (existing) {
          var newBtn = buildToggle();
          existing.replaceWith(newBtn);
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.HN_Device = {
    getPref: getPref,
    apply: applyDeviceClass,
    current: currentDisplayMode,
    toggle: function () { document.getElementById('hnDeviceToggle').click(); }
  };
})();
