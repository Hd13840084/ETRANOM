/* ETRANOM IsoCore — original isometric helpers.
   Pattern learned from public isometric RPG references (2:1 diamond
   projection, inverse picking, painter depth by x+y, viewport culling);
   implementation written for ETRANOM, no copied code or art. */
(function (root) {
  'use strict';
  var TILE_W = 128, TILE_H = 64; /* classic 2:1 diamond */

  function gridToScreen(gx, gy, originX, originY) {
    return {
      x: (originX || 0) + (gx - gy) * TILE_W / 2,
      y: (originY || 0) + (gx + gy) * TILE_H / 2
    };
  }
  function screenToGrid(sx, sy, originX, originY) {
    var dx = sx - (originX || 0), dy = sy - (originY || 0);
    return {
      x: (dx / (TILE_W / 2) + dy / (TILE_H / 2)) / 2,
      y: (dy / (TILE_H / 2) - dx / (TILE_W / 2)) / 2
    };
  }
  function depthOf(x, y, layer) { return x + y + (layer || 0); }
  function depthSort(ents) {
    return ents.slice().sort(function (a, b) {
      var da = a.depth != null ? a.depth : depthOf(a.x || 0, a.y || 0, a.layer);
      var db = b.depth != null ? b.depth : depthOf(b.x || 0, b.y || 0, b.layer);
      return da - db;
    });
  }
  function inViewport(x, y, view, pad) {
    pad = pad || 0;
    return x >= view.x - pad && x <= view.x + view.w + pad &&
           y >= view.y - pad && y <= view.y + view.h + pad;
  }
  /* Screen pixel -> world units for the follow camera. */
  function screenToWorld(sx, sy, view) {
    return {
      x: view.camx - view.vw / 2 + sx / view.scale,
      y: view.camy - view.vh / 2 + sy / view.scale
    };
  }
  function worldToScreen(wx, wy, view) {
    return {
      x: (wx - (view.camx - view.vw / 2)) * view.scale,
      y: (wy - (view.camy - view.vh / 2)) * view.scale
    };
  }
  /* A* on a square logic grid; isometric is only the projection.
     blocked(x,y) -> true for solid cells. Returns cell list or null. */
  function findPath(sx, sy, tx, ty, w, h, blocked) {
    if (sx === tx && sy === ty) return [{ x: sx, y: sy }];
    var key = function (x, y) { return y * w + x; };
    var open = [{ x: sx, y: sy, g: 0, f: Math.abs(tx - sx) + Math.abs(ty - sy), p: null }];
    var seen = {}; seen[key(sx, sy)] = open[0];
    var dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    while (open.length) {
      var bi = 0;
      for (var i = 1; i < open.length; i++) if (open[i].f < open[bi].f) bi = i;
      var cur = open.splice(bi, 1)[0];
      if (cur.x === tx && cur.y === ty) {
        var path = [], n = cur;
        while (n) { path.unshift({ x: n.x, y: n.y }); n = n.p; }
        return path;
      }
      for (var d = 0; d < 4; d++) {
        var nx = cur.x + dirs[d][0], ny = cur.y + dirs[d][1];
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        if (blocked && blocked(nx, ny) && !(nx === tx && ny === ty)) continue;
        var g = cur.g + 1, k = key(nx, ny);
        if (seen[k] && seen[k].g <= g) continue;
        var node = { x: nx, y: ny, g: g, f: g + Math.abs(tx - nx) + Math.abs(ty - ny), p: cur };
        seen[k] = node; open.push(node);
      }
    }
    return null;
  }
  /* Slide a point out of solid ellipses, keeping tangential motion. */
  function slideOut(px, py, solids) {
    solids.forEach(function (s) {
      var dx = (px - s[0]) / s[2], dy = (py - s[1]) / s[3], d = dx * dx + dy * dy;
      if (d < 1 && d > 0.0001) {
        var k = 1 / Math.sqrt(d);
        px = s[0] + (px - s[0]) * k; py = s[1] + (py - s[1]) * k;
      } else if (d <= 0.0001) { py = s[1] + s[3] + 0.005; }
    });
    return { x: px, y: py };
  }

  var api = {
    TILE_W: TILE_W, TILE_H: TILE_H,
    gridToScreen: gridToScreen, screenToGrid: screenToGrid,
    depthOf: depthOf, depthSort: depthSort, inViewport: inViewport,
    screenToWorld: screenToWorld, worldToScreen: worldToScreen,
    findPath: findPath, slideOut: slideOut
  };
  root.IsoCore = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
