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

    var target = toggleTarget();
    var icon, label, ariaLabel;

    // PC 图标：显示器 + 底座
    var svgPC = '<svg class="hn-dt-ico" viewBox="0 0 22 18" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="2.5" y="2" width="17" height="11.5" rx="1.2"/>' +
      '<path d="M8 15.5 L 14 15.5"/>' +
      '<path d="M10 13.5 L 10 15.5 M 12 13.5 L 12 15.5"/>' +
      '<rect x="3.8" y="3.5" width="14.4" height="8.4" rx="0.6"/>' +
      '<path d="M5.5 5.5 L 10 5.5"/>' +
      '</svg>';

    // Mobile 图标：圆角手机 + 屏内小圆点
    var svgMobile = '<svg class="hn-dt-ico" viewBox="0 0 14 22" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="1.5" y="1.5" width="11" height="19" rx="2"/>' +
      '<rect x="2.8" y="3.5" width="8.4" height="15" rx="0.8"/>' +
      '<circle cx="7" cy="18.5" r="0.5" fill="currentColor"/>' +
      '</svg>';

    // Auto 图标：显示器 + 手机 并排（表示自动选择最佳）
    var svgAuto = '<svg class="hn-dt-ico" viewBox="0 0 28 18" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="2" y="2" width="14" height="10" rx="1"/>' +
      '<path d="M6.5 14 L 11.5 14"/>' +
      '<rect x="18" y="4" width="7" height="12" rx="1.2"/>' +
      '<path d="M20.2 5.8 L 22.8 5.8"/>' +
      '<path d="M21.5 13.5 L 21.5 13.5"/>' +
      '</svg>';

    if (target === 'pc') {
      icon = svgPC;
      label = '桌面';
      ariaLabel = '切换到桌面版';
    } else if (target === 'mobile') {
      icon = svgMobile;
      label = '手机';
      ariaLabel = '切换到手机版';
    } else {
      icon = svgAuto;
      label = '自动';
      ariaLabel = '自动检测';
    }

    btn.setAttribute('aria-label', ariaLabel);
    btn.innerHTML = icon + '<span class="hn-dt-label">' + label + '</span>';

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();

      var cur = currentDisplayMode();
      var html = document.documentElement;
      var forced = html.getAttribute('data-force-device');

      if (forced === 'mobile') {
        localStorage.setItem(STORAGE_KEY, 'pc');
      } else if (forced === 'pc') {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, cur === 'mobile' ? 'pc' : 'mobile');
      }

      applyDeviceClass();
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
