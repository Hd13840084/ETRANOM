/* ETRANOM V2203 — class-portrait-only visual asset policy.
 * Loaded before the application module so removed visual assets cannot break startup.
 * Gameplay, logic, data, and networking are not modified by this policy.
 */
(function (window, document) {
  'use strict';
  if (window.ETRANOM_VISUAL_ASSET_POLICY_V2203) return;
  const allowedNames = new Set([
    'apocalypse_harbinger_portrait.webp','arcane_mage_portrait.webp',
    'chaos_warrior_portrait.webp','elementalist_portrait.webp',
    'iron_bastion_portrait.webp','necromancer_portrait.webp',
    'sword_ascetic_portrait.webp','warlock_portrait.webp'
  ]);
  const placeholder = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1" height="1" viewBox="0 0 1 1"%3E%3Crect width="1" height="1" fill="%23000000" fill-opacity="0"/%3E%3C/svg%3E';
  const forcedImages = new WeakSet();
  const requestedSources = new WeakMap();
  const stats = { allowed: 0, suppressed: 0, suppressedDraws: 0, blockedCss: 0, safeDrawErrors: 0 };
  function isAllowed(value) {
    try {
      const u = new URL(String(value || ''), document.baseURI);
      if (u.origin !== new URL(document.baseURI).origin) return false;
      const parts = u.pathname.split('/').filter(Boolean);
      if (parts.length < 2 || parts[parts.length - 2] !== 'classes') return false;
      return allowedNames.has(parts[parts.length - 1]);
    } catch (_) { return false; }
  }
  const imgProto = window.HTMLImageElement && window.HTMLImageElement.prototype;
  if (imgProto) {
    const srcDesc = Object.getOwnPropertyDescriptor(imgProto, 'src');
    const nativeGetAttr = imgProto.getAttribute;
    const nativeSetAttr = imgProto.setAttribute;
    const nativeRemoveAttr = imgProto.removeAttribute;
    if (srcDesc && srcDesc.get && srcDesc.set) {
      Object.defineProperty(imgProto, 'src', {
        configurable: true, enumerable: srcDesc.enumerable,
        get() { return requestedSources.has(this) ? requestedSources.get(this) : srcDesc.get.call(this); },
        set(value) {
          const requested = String(value == null ? '' : value);
          requestedSources.set(this, requested);
          if (isAllowed(requested)) {
            stats.allowed++;
            srcDesc.set.call(this, requested);
          } else {
            stats.suppressed++;
            forcedImages.add(this);
            srcDesc.set.call(this, placeholder);
          }
        }
      });
      imgProto.getAttribute = function (name) {
        if (String(name).toLowerCase() === 'src' && requestedSources.has(this)) return requestedSources.get(this);
        return nativeGetAttr.call(this, name);
      };
      imgProto.setAttribute = function (name, value) {
        const key = String(name).toLowerCase();
        if (key === 'src') { this.src = value; return; }
        if (key === 'srcset') { stats.suppressed++; nativeSetAttr.call(this, name, ''); return; }
        return nativeSetAttr.call(this, name, value);
      };
      imgProto.removeAttribute = function (name) {
        if (String(name).toLowerCase() === 'src') {
          requestedSources.delete(this); forcedImages.delete(this);
        }
        return nativeRemoveAttr.call(this, name);
      };
    }
    function sanitizeImg(img) {
      if (!img || img.tagName !== 'IMG') return;
      const raw = nativeGetAttr.call(img, 'src');
      const set = nativeGetAttr.call(img, 'srcset');
      if (set) { nativeRemoveAttr.call(img, 'srcset'); stats.suppressed++; }
      if (raw && raw !== placeholder && !requestedSources.has(img)) img.src = raw;
    }
    function sanitizeSource(node) {
      if (!node || node.tagName !== 'SOURCE') return;
      const set = node.getAttribute('srcset');
      if (set) { node.removeAttribute('srcset'); stats.suppressed++; }
      const src = node.getAttribute('src');
      if (src) { node.removeAttribute('src'); stats.suppressed++; }
    }
    function sanitizeOtherImageHosts(node) {
      if (!node || node.nodeType !== 1) return;
      if (node.tagName === 'VIDEO' && node.hasAttribute('poster')) {
        node.removeAttribute('poster'); stats.suppressed++;
      }
      if (node.tagName === 'IMAGE') {
        const href = node.getAttribute('href') || node.getAttribute('xlink:href');
        if (href && !isAllowed(href)) {
          node.removeAttribute('href'); node.removeAttribute('xlink:href'); stats.suppressed++;
        }
      }
    }
    function sanitizeTree(node) {
      if (!node || node.nodeType !== 1) return;
      sanitizeImg(node); sanitizeSource(node); sanitizeOtherImageHosts(node);
      node.querySelectorAll && node.querySelectorAll('img,source,video,image').forEach(el => {
        sanitizeImg(el); sanitizeSource(el); sanitizeOtherImageHosts(el);
      });
    }
    document.querySelectorAll('img,source,video,image').forEach(el => {
      sanitizeImg(el); sanitizeSource(el); sanitizeOtherImageHosts(el);
    });
    if (window.MutationObserver && document.documentElement) {
      const observer = new MutationObserver(records => {
        for (const record of records) {
          if (record.type === 'attributes') sanitizeTree(record.target);
          for (const node of record.addedNodes || []) sanitizeTree(node);
        }
      });
      observer.observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['src','srcset','poster','href','xlink:href'] });
    }
  }
  // Retire CSS sprite sheets and visual backgrounds while keeping all non-image styling.
  const cssProto = window.CSSStyleDeclaration && window.CSSStyleDeclaration.prototype;
  function sanitizeCssValue(property, value) {
    const prop = String(property || '').toLowerCase();
    const val = String(value || '');
    if (!/(background|mask|list-style|border-image|content)/.test(prop) || !/url\s*\(/i.test(val)) return val;
    stats.blockedCss++;
    return val.replace(/url\s*\(\s*(['"]?)(.*?)\1\s*\)/gi, function (_m, _q, url) {
      return isAllowed(url) ? 'url("' + url.replace(/"/g, '%22') + '")' : 'none';
    });
  }
  if (cssProto && cssProto.setProperty) {
    const nativeSetProperty = cssProto.setProperty;
    cssProto.setProperty = function (name, value, priority) {
      return nativeSetProperty.call(this, name, sanitizeCssValue(name, value), priority);
    };
  }
  if (cssProto) {
    for (const prop of ['backgroundImage','background','maskImage','listStyleImage','borderImageSource']) {
      const desc = Object.getOwnPropertyDescriptor(cssProto, prop);
      if (!desc || !desc.get || !desc.set) continue;
      try {
        Object.defineProperty(cssProto, prop, {
          configurable: true, enumerable: desc.enumerable,
          get() { return desc.get.call(this); },
          set(value) { desc.set.call(this, sanitizeCssValue(prop, value)); }
        });
      } catch (_) {}
    }
  }
  // Canvas renderers may still receive a deliberately suppressed image from legacy code.
  const ctxProto = window.CanvasRenderingContext2D && window.CanvasRenderingContext2D.prototype;
  if (ctxProto && ctxProto.drawImage) {
    const nativeDrawImage = ctxProto.drawImage;
    ctxProto.drawImage = function (source, ...args) {
      if (source && forcedImages.has(source)) { stats.suppressedDraws++; return; }
      try { return nativeDrawImage.call(this, source, ...args); }
      catch (error) { if (error && (error.name === 'InvalidStateError' || error.name === 'IndexSizeError')) { stats.safeDrawErrors++; return; } throw error; }
    };
  }
  window.ETRANOM_VISUAL_ASSET_POLICY_V2203 = Object.freeze({
    mode: 'class-portraits-only', allowedPortraits: Object.freeze(Array.from(allowedNames)),
    note: 'All other image loads are replaced by a transparent placeholder. Canvas drawImage is guarded.',
    getStats: () => Object.freeze({ ...stats })
  });
})(window, document);
