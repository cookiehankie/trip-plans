/**
 * Daily Route Map — Decoupled, reusable dummy component powered by Observable Plot.
 *
 * Pure data-driven presentational contract:
 *   const map = createDailyRouteMap(container, {
 *     data,               // Declarative JSON dataset (overview, days, points, roads, regions, ...)
 *     state,              // Optional initial or controlled state: { day, variants, stop }
 *     controlled: false,  // When true, parent owns state and calls map.setState(nextState)
 *     showHeader: false,  // Render built-in title/subtitle header (for standalone usage)
 *     showMapLink: true,  // Show a Google Maps link for the selected stop coordinates
 *     onChange(nextState, meta) {} // Emitted on user interaction
 *   });
 *
 * Controller API:
 *   map.setData(nextData)
 *   map.setState(partialState)
 *   map.getState()
 *   map.refresh()
 *   map.destroy()
 */

import * as Plot from '../vendor/plot/plot.js';

const DEFAULT_MODES = {
  drive: {
    label: '前往下一站',
    color: 'var(--drm-drive)',
    dash: null,
    borderStyle: 'solid',
    width: 3.4,
    order: 1,
    background: true
  },
  rail: {
    label: '轨交 / 单轨连线',
    color: 'var(--drm-rail)',
    dash: null,
    borderStyle: 'solid',
    width: 3.4,
    order: 2,
    background: false
  },
  return: {
    label: '返回住宿',
    color: 'var(--drm-return)',
    dash: '7 5',
    borderStyle: 'dashed',
    width: 2.6,
    order: 3,
    background: true
  },
  optional: {
    label: '碎石 / 可选支路',
    color: 'var(--drm-optional)',
    dash: '2 5',
    borderStyle: 'dotted',
    width: 3.0,
    order: 4,
    background: true
  },
  walk: {
    label: '步行衔接',
    color: 'var(--drm-walk)',
    dash: '3 4',
    borderStyle: 'dotted',
    width: 2.5,
    order: 5,
    background: false
  },
  flight: {
    label: '航班方向',
    color: 'var(--drm-flight)',
    dash: '9 6',
    borderStyle: 'dashed',
    width: 2.3,
    order: 6,
    background: false
  }
};

function mergeModes(customModes) {
  const merged = {};
  for (const [k, v] of Object.entries(DEFAULT_MODES)) {
    merged[k] = { ...v };
  }
  if (customModes && typeof customModes === 'object') {
    for (const [k, v] of Object.entries(customModes)) {
      if (v && typeof v === 'object') {
        merged[k] = { ...(merged[k] || { label: k, color: 'var(--drm-drive)', dash: null, borderStyle: 'solid', width: 3, order: 9, background: true }), ...v };
      }
    }
  }
  return merged;
}

function formatClusterBadge(members, isHub) {
  if (isHub) return 'H';
  const nums = members
    .map(m => Number(m.number))
    .filter(n => Number.isFinite(n))
    .sort((a, b) => a - b);
  if (nums.length <= 1) return members[0]?.number || '1';
  if (nums.length === 2) return `${nums[0]}/${nums[1]}`;
  const isConsecutive = nums[nums.length - 1] - nums[0] === nums.length - 1;
  return isConsecutive ? `${nums[0]}-${nums[nums.length - 1]}` : `${nums[0]}+`;
}

function roadFeature(road) {
  return { type: 'Feature', properties: {}, geometry: road.geometry };
}

function extractRoadCoords(road) {
  const geom = road && road.geometry;
  if (!geom || !Array.isArray(geom.coordinates)) return [];
  if (geom.type === 'LineString') return geom.coordinates;
  if (geom.type === 'MultiLineString') return geom.coordinates.flat();
  return [];
}

function createSkeleton(container) {
  container.replaceChildren();
  const root = document.createElement('div');
  root.className = 'drm-root';
  root.innerHTML = `
    <div class="drm-header" hidden>
      <h3 class="drm-title"></h3>
      <span class="drm-subtitle"></span>
    </div>
    <div class="drm-toolbar">
      <label class="drm-field drm-day-field">
        <span class="drm-day-label">日期</span>
        <select class="drm-select drm-day-select"></select>
      </label>
      <div class="drm-nav-group">
        <button type="button" class="drm-btn drm-prev-btn">← 前一天</button>
        <button type="button" class="drm-btn drm-next-btn">后一天 →</button>
      </div>
      <label class="drm-field drm-variant-field" hidden>
        <span class="drm-variant-label">当天路线方案</span>
        <select class="drm-select drm-variant-select"></select>
      </label>
    </div>
    <div class="drm-summary" aria-live="polite">
      <h4 class="drm-view-title"></h4>
      <div class="drm-facts">
        <span class="drm-fact-miles"></span>
        <span class="drm-fact-stay"></span>
      </div>
    </div>
    <div class="drm-stage">
      <div class="drm-canvas"></div>
      <span class="drm-north" aria-hidden="true">↑ 北</span>
    </div>
    <div class="drm-legend" aria-label="图例"></div>
    <div class="drm-stops" aria-label="按顺序查看每天停靠点"></div>
    <div class="drm-detail-card" aria-live="polite">
      <div class="drm-detail-main">
        <div class="drm-detail-head">
          <strong class="drm-selected-title"></strong>
          <span class="drm-selected-time" hidden></span>
        </div>
        <span class="drm-selected-desc"></span>
      </div>
      <a class="drm-map-link" target="_blank" rel="noopener" hidden>Google Maps ↗</a>
    </div>
    <div class="drm-footer">
      <div class="drm-caption"></div>
      <details class="drm-source" hidden>
        <summary class="drm-source-summary"></summary>
        <div class="drm-source-body"></div>
      </details>
    </div>
  `;
  container.appendChild(root);
  return root;
}

export function createDailyRouteMap(container, props = {}) {
  if (!container || container.nodeType !== 1) {
    throw new TypeError('createDailyRouteMap requires a valid DOM container element.');
  }

  let data = props.data || {};
  let controlled = Boolean(props.controlled);
  let showHeader = Boolean(props.showHeader);
  let showMapLink = props.showMapLink !== false;
  let onChange = typeof props.onChange === 'function' ? props.onChange : null;

  let modes = mergeModes(data.modes);
  let hubSet = new Set(Array.isArray(data.hubIds) ? data.hubIds : []);
  let allDayIds = [];
  let plotView = null;
  let activeView = null;
  let lastRenderGroups = [];
  let disposed = false;

  const root = createSkeleton(container);
  const el = {
    header: root.querySelector('.drm-header'),
    title: root.querySelector('.drm-title'),
    subtitle: root.querySelector('.drm-subtitle'),
    dayLabel: root.querySelector('.drm-day-label'),
    daySelect: root.querySelector('.drm-day-select'),
    prevBtn: root.querySelector('.drm-prev-btn'),
    nextBtn: root.querySelector('.drm-next-btn'),
    variantField: root.querySelector('.drm-variant-field'),
    variantLabel: root.querySelector('.drm-variant-label'),
    variantSelect: root.querySelector('.drm-variant-select'),
    viewTitle: root.querySelector('.drm-view-title'),
    factMiles: root.querySelector('.drm-fact-miles'),
    factStay: root.querySelector('.drm-fact-stay'),
    canvas: root.querySelector('.drm-canvas'),
    north: root.querySelector('.drm-north'),
    legend: root.querySelector('.drm-legend'),
    stops: root.querySelector('.drm-stops'),
    selectedTitle: root.querySelector('.drm-selected-title'),
    selectedTime: root.querySelector('.drm-selected-time'),
    selectedDesc: root.querySelector('.drm-selected-desc'),
    mapLink: root.querySelector('.drm-map-link'),
    caption: root.querySelector('.drm-caption'),
    source: root.querySelector('.drm-source'),
    sourceSummary: root.querySelector('.drm-source-summary'),
    sourceBody: root.querySelector('.drm-source-body')
  };

  let state = {
    day: null,
    variants: {},
    stop: 0
  };

  function rebuildIndexes() {
    modes = mergeModes(data.modes);
    hubSet = new Set(Array.isArray(data.hubIds) ? data.hubIds : []);
    const days = Array.isArray(data.days) ? data.days : [];
    allDayIds = [];
    if (data.overview) allDayIds.push(data.overview.id || 'overview');
    for (const d of days) allDayIds.push(d.date);
  }

  function normalizeState(input) {
    const overviewId = data.overview ? (data.overview.id || 'overview') : null;
    const defaultDay = overviewId || allDayIds[0] || '';
    const candidateDay = input && typeof input.day === 'string' && allDayIds.includes(input.day)
      ? input.day
      : defaultDay;
    const variants = input && input.variants && typeof input.variants === 'object'
      ? { ...input.variants }
      : {};
    const stop = input && Number.isInteger(input.stop) && input.stop >= 0 ? input.stop : 0;
    return { day: candidateDay, variants, stop };
  }

  function resolveView(st = state) {
    const overviewId = data.overview ? (data.overview.id || 'overview') : null;
    if (overviewId && st.day === overviewId) {
      return { ...data.overview, isOverview: true };
    }
    const days = Array.isArray(data.days) ? data.days : [];
    const dayObj = days.find(d => d.date === st.day) || days[0];
    if (!dayObj || !Array.isArray(dayObj.views) || !dayObj.views.length) {
      return { id: 'empty', title: '', miles: '', stay: '', legs: [], stops: [], isOverview: false };
    }
    const preferred = st.variants[dayObj.date];
    const found = dayObj.views.find(v => v.id === preferred) || dayObj.views[0];
    return { ...found, isOverview: false };
  }

  function populateStaticChrome() {
    el.header.hidden = !showHeader;
    if (showHeader) {
      el.title.textContent = data.title || '每日路线图';
      el.subtitle.textContent = data.subtitle || '';
      el.subtitle.hidden = !data.subtitle;
    }
    el.dayLabel.textContent = data.dayLabel || '日期';
    el.variantLabel.textContent = data.variantLabel || '当天路线方案';
    el.prevBtn.textContent = data.prevLabel || '← 前一天';
    el.nextBtn.textContent = data.nextLabel || '后一天 →';
    el.north.textContent = data.northLabel || '↑ 北';

    el.daySelect.replaceChildren();
    if (data.overview) {
      const opt = document.createElement('option');
      opt.value = data.overview.id || 'overview';
      opt.textContent = data.overview.optionLabel || data.overviewOptionLabel || '全程概览';
      el.daySelect.appendChild(opt);
    }
    for (const d of (data.days || [])) {
      const opt = document.createElement('option');
      opt.value = d.date;
      opt.textContent = d.label ? `${d.date} · ${d.label}` : d.date;
      el.daySelect.appendChild(opt);
    }

    if (data.sourceNote) {
      el.source.hidden = false;
      el.sourceSummary.textContent = data.sourceSummary || '地图数据来源与口径说明';
      el.sourceBody.textContent = data.sourceNote;
    } else {
      el.source.hidden = true;
    }
  }

  function buildNodes(view) {
    const points = data.points || {};
    const shortNames = data.shortNames || {};
    const names = data.names || {};
    const overrides = view.labelOverrides || {};
    const unique = [];
    const seen = new Map();
    let seq = 1;

    (view.stops || []).forEach((s, idx) => {
      const pt = points[s.id];
      if (!Array.isArray(pt) || pt.length < 2) return;
      if (seen.has(s.id)) {
        seen.get(s.id).visits.push({ ...s, stopIndex: idx });
        return;
      }
      const isHub = hubSet.has(s.id);
      const node = {
        id: s.id,
        x: pt[0],
        y: pt[1],
        hotel: isHub,
        label: overrides[s.id] || shortNames[s.id] || names[s.id] || s.label,
        number: isHub ? 'H' : String(seq++),
        visits: [{ ...s, stopIndex: idx }]
      };
      unique.push(node);
      seen.set(s.id, node);
    });

    return unique;
  }

  function computeDomain(roads, nodes) {
    const coords = [];
    for (const r of roads) {
      for (const c of extractRoadCoords(r)) coords.push(c);
    }
    for (const n of nodes) {
      coords.push([n.x, n.y]);
    }
    if (!coords.length) {
      return { type: 'MultiPoint', coordinates: [[-115, 36], [-110, 39]] };
    }
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const p of coords) {
      if (p[0] < minX) minX = p[0];
      if (p[0] > maxX) maxX = p[0];
      if (p[1] < minY) minY = p[1];
      if (p[1] > maxY) maxY = p[1];
    }
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    const dx = Math.max(0.013, (maxX - minX) * 1.18);
    const dy = Math.max(0.011, (maxY - minY) * 1.24);
    return {
      type: 'MultiPoint',
      coordinates: [[cx - dx / 2, cy - dy / 2], [cx + dx / 2, cy + dy / 2]]
    };
  }

  function buildPlotOptions(width) {
    const view = activeView;
    const roadMap = data.roads || {};
    const roads = (view.legs || []).map(k => roadMap[k]).filter(Boolean);
    const nodes = buildNodes(view);
    const domain = computeDomain(roads, nodes);
    const corners = domain.coordinates;
    const selectedId = view.stops?.[state.stop]?.id;
    const isOverview = Boolean(view.isOverview);
    const xspan = Math.max(1e-6, corners[1][0] - corners[0][0]);
    const yspan = Math.max(1e-6, corners[1][1] - corners[0][1]);
    const local = xspan < 0.13;
    const cosLat = Math.max(0.25, Math.cos(((corners[0][1] + corners[1][1]) * Math.PI) / 360));
    const geoAspect = yspan / (xspan * cosLat);
    const height = Math.round(
      Math.max(width < 460 ? 245 : 285, Math.min(width < 460 ? 395 : 465, width * geoAspect + 56))
    );

    const marks = [];

    // 1. Background geographic regions (e.g. states)
    const regions = Array.isArray(data.regions) ? data.regions : [];
    if (regions.length) {
      marks.push(
        Plot.geo(regions, {
          fill: 'var(--drm-land)',
          stroke: 'var(--drm-land-stroke)',
          strokeWidth: 1.1,
          clip: true
        })
      );
    }

    // 2. Muted network context (all background roads across the trip)
    const bgRoads = Object.values(roadMap).filter(r => {
      const m = modes[r.mode];
      return m ? m.background !== false : !['flight', 'rail', 'walk'].includes(r.mode);
    });
    if (bgRoads.length) {
      marks.push(
        Plot.geo(bgRoads.map(roadFeature), {
          stroke: 'var(--drm-network)',
          strokeWidth: 1.1,
          strokeOpacity: 0.14,
          clip: true
        })
      );
    }

    // 3. Region labels (only on wider zoom levels)
    const regionLabels = Array.isArray(data.regionLabels) ? data.regionLabels : [];
    if (!local && regionLabels.length) {
      const visibleRegionLabels = regionLabels.filter(
        d => d.x > corners[0][0] && d.x < corners[1][0] && d.y > corners[0][1] && d.y < corners[1][1]
      );
      if (visibleRegionLabels.length) {
        marks.push(
          Plot.text(visibleRegionLabels, {
            x: 'x',
            y: 'y',
            text: 't',
            fill: '#8b9296',
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: '0.08em',
            dy: 0,
            clip: true
          })
        );
      }
    }

    // 4. Active route legs sorted by mode layering order
    const modeKeys = Object.keys(modes).sort((a, b) => (modes[a].order || 9) - (modes[b].order || 9));
    for (const modeKey of modeKeys) {
      const matching = roads.filter(r => r.mode === modeKey);
      if (!matching.length) continue;
      const spec = modes[modeKey];
      marks.push(
        Plot.geo(matching.map(roadFeature), {
          stroke: spec.color,
          strokeWidth: spec.width || 3,
          strokeDasharray: spec.dash || null,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          clip: true
        })
      );
    }

    // 5. Deterministic clustering in route order (prevents cluster jitter when clicking stops)
    const plotW = Math.max(120, width - 84);
    const plotH = Math.max(120, height - 84);
    const pixDist = (a, b) => Math.hypot(((a.x - b.x) / xspan) * plotW, ((a.y - b.y) / yspan) * plotH);
    const groups = [];
    for (const node of nodes) {
      const near = groups.find(g => g.hotel === node.hotel && pixDist(g, node) < 25);
      if (near) {
        near.members.push(node);
        near.number = formatClusterBadge(near.members, near.hotel);
      } else {
        groups.push({ ...node, members: [node] });
      }
    }

    // Mark selection
    for (const g of groups) {
      g.isSelected = g.members.some(m => m.id === selectedId);
    }

    const unselectedCircles = groups.filter(g => !g.isSelected && !g.hotel);
    const unselectedHubs = groups.filter(g => !g.isSelected && g.hotel);
    const selectedCircles = groups.filter(g => g.isSelected && !g.hotel);
    const selectedHubs = groups.filter(g => g.isSelected && g.hotel);
    const selectedGroup = groups.filter(g => g.isSelected);

    // Track exact dot mark order so bindMarkerClicks maps 1:1 with rendered g[aria-label="dot"] groups
    lastRenderGroups = [];

    const titleFn = d =>
      d.members
        .map(m => m.visits.map(s => s.label + (s.time ? ' · ' + s.time : '')).join('\n'))
        .join('\n');

    // Unselected circles
    if (unselectedCircles.length) {
      lastRenderGroups.push({ items: unselectedCircles, interactive: true });
      marks.push(
        Plot.dot(unselectedCircles, {
          x: 'x',
          y: 'y',
          r: { value: d => (d.members.length > 1 ? 14 : 10.5), scale: null },
          fill: '#fffdf7',
          stroke: 'var(--drm-drive)',
          strokeWidth: 2,
          tip: true,
          title: titleFn,
          clip: true
        })
      );
    }

    // Unselected hubs (squares)
    if (unselectedHubs.length) {
      lastRenderGroups.push({ items: unselectedHubs, interactive: true });
      marks.push(
        Plot.dot(unselectedHubs, {
          x: 'x',
          y: 'y',
          symbol: 'square',
          r: 10.5,
          fill: '#fffdf7',
          stroke: 'var(--drm-navy)',
          strokeWidth: 2,
          tip: true,
          title: titleFn,
          clip: true
        })
      );
    }

    // Unselected marker numbers / H glyphs
    const unselectedAll = [...unselectedCircles, ...unselectedHubs];
    if (unselectedAll.length) {
      marks.push(
        Plot.text(unselectedAll, {
          x: 'x',
          y: 'y',
          text: 'number',
          fontSize: d => (d.number.length >= 3 ? 9.5 : 11),
          fontWeight: 700,
          fill: 'var(--drm-ink)',
          clip: true
        })
      );
    }

    // Selected marker halo + marker + white glyph ALWAYS on top
    if (selectedGroup.length) {
      lastRenderGroups.push({ items: selectedGroup, interactive: false });
      marks.push(
        Plot.dot(selectedGroup, {
          x: 'x',
          y: 'y',
          symbol: d => (d.hotel ? 'square' : 'circle'),
          r: { value: d => (d.members.length > 1 ? 19.5 : 17.5), scale: null },
          fill: 'var(--drm-accent)',
          fillOpacity: 0.24,
          stroke: 'none',
          clip: true
        })
      );
    }

    if (selectedCircles.length) {
      lastRenderGroups.push({ items: selectedCircles, interactive: true });
      marks.push(
        Plot.dot(selectedCircles, {
          x: 'x',
          y: 'y',
          r: { value: d => (d.members.length > 1 ? 15 : 13), scale: null },
          fill: 'var(--drm-accent)',
          stroke: '#ffffff',
          strokeWidth: 2.5,
          tip: true,
          title: titleFn,
          clip: true
        })
      );
    }

    if (selectedHubs.length) {
      lastRenderGroups.push({ items: selectedHubs, interactive: true });
      marks.push(
        Plot.dot(selectedHubs, {
          x: 'x',
          y: 'y',
          symbol: 'square',
          r: 12.5,
          fill: 'var(--drm-accent)',
          stroke: '#ffffff',
          strokeWidth: 2.5,
          tip: true,
          title: titleFn,
          clip: true
        })
      );
    }

    if (selectedGroup.length) {
      marks.push(
        Plot.text(selectedGroup, {
          x: 'x',
          y: 'y',
          text: 'number',
          fontSize: d => (d.number.length >= 3 ? 9.5 : 11),
          fontWeight: 700,
          fill: '#ffffff',
          clip: true
        })
      );
    }

    // 6. Smart label selection & collision avoidance (constant numeric dx/dy buckets for Observable Plot)
    let keepSet;
    if (Array.isArray(view.labelIds) && view.labelIds.length) {
      keepSet = new Set(view.labelIds);
    } else if (isOverview) {
      keepSet = new Set(nodes.map(n => n.id));
    } else {
      keepSet = new Set(nodes.filter(n => n.hotel).map(n => n.id));
    }
    if (selectedId) keepSet.add(selectedId);

    const allNodePx = nodes.map(n => ({
      id: n.id,
      px: ((n.x - corners[0][0]) / xspan) * plotW,
      py: (1 - (n.y - corners[0][1]) / yspan) * plotH
    }));

    const visibleLabels = nodes
      .filter(n => keepSet.has(n.id))
      .map(n => {
        const nx = (n.x - corners[0][0]) / xspan;
        const ny = (n.y - corners[0][1]) / yspan;
        const px = nx * plotW;
        const py = (1 - ny) * plotH;
        let anchor = nx <= 0.52 ? 'start' : 'end';
        const rightCrowded = allNodePx.some(o => o.id !== n.id && o.px > px + 6 && o.px < px + 72 && Math.abs(o.py - py) < 36);
        const leftCrowded = allNodePx.some(o => o.id !== n.id && o.px < px - 6 && o.px > px - 72 && Math.abs(o.py - py) < 36);
        if (anchor === 'start' && rightCrowded && !leftCrowded && nx > 0.18) anchor = 'end';
        else if (anchor === 'end' && leftCrowded && !rightCrowded && nx < 0.82) anchor = 'start';
        const placement = ny > 0.78 ? 'below' : 'above';
        return {
          ...n,
          px,
          py,
          isSelected: n.id === selectedId,
          anchor,
          placement
        };
      });

    // Put selected label first so it keeps its preferred slot; flip colliding secondary labels
    visibleLabels.sort((a, b) => Number(b.isSelected) - Number(a.isSelected));
    const dyFor = p => (p === 'above' ? -17 : 21);
    for (let i = 1; i < visibleLabels.length; i++) {
      const cur = visibleLabels[i];
      for (let j = 0; j < i; j++) {
        const prev = visibleLabels[j];
        const distX = Math.abs(cur.px - prev.px);
        const distY = Math.abs((cur.py + dyFor(cur.placement)) - (prev.py + dyFor(prev.placement)));
        if (distX < 105 && distY < 22) {
          cur.placement = prev.placement === 'above' ? 'below' : 'above';
        }
      }
    }

    const labelBuckets = [
      { anchor: 'start', placement: 'above', dx: 15, dy: -17 },
      { anchor: 'start', placement: 'below', dx: 15, dy: 21 },
      { anchor: 'end', placement: 'above', dx: -15, dy: -17 },
      { anchor: 'end', placement: 'below', dx: -15, dy: 21 }
    ];

    for (const bucket of labelBuckets) {
      const subset = visibleLabels.filter(d => d.anchor === bucket.anchor && d.placement === bucket.placement);
      if (!subset.length) continue;
      marks.push(
        Plot.text(subset, {
          x: 'x',
          y: 'y',
          text: 'label',
          dx: bucket.dx,
          dy: bucket.dy,
          textAnchor: bucket.anchor,
          fontSize: 12,
          fontWeight: d => (d.isSelected ? 700 : 600),
          fill: d => (d.isSelected ? 'var(--drm-accent-deep)' : 'var(--drm-navy)'),
          stroke: 'var(--drm-land)',
          strokeWidth: 4,
          clip: true
        })
      );
    }

    return {
      width,
      height,
      margin: 8,
      projection: { type: 'mercator', domain, inset: 40 },
      ariaLabel: view.ariaLabel || data.ariaLabel || view.title || '路线地图',
      style: {
        background: 'transparent',
        color: 'var(--drm-ink)',
        fontFamily: 'inherit'
      },
      marks
    };
  }

  function bindMarkerClicks() {
    const svg = el.canvas.querySelector('svg');
    if (!svg || !activeView || !Array.isArray(lastRenderGroups)) return;

    const dotGroups = Array.from(svg.querySelectorAll('g[aria-label="dot"]'));
    lastRenderGroups.forEach((meta, gIdx) => {
      if (!meta.interactive) return;
      const groupEl = dotGroups[gIdx];
      if (!groupEl) return;
      const shapes = Array.from(groupEl.querySelectorAll('circle, path'));
      shapes.forEach((shape, i) => {
        const item = meta.items[i];
        if (!item) return;
        shape.classList.add('drm-marker-hit');
        shape.addEventListener('click', ev => {
          ev.stopPropagation();
          const candidateIndices = [];
          (activeView.stops || []).forEach((s, stopIdx) => {
            if (item.members.some(m => m.id === s.id)) candidateIndices.push(stopIdx);
          });
          if (!candidateIndices.length) return;
          const curPos = candidateIndices.indexOf(state.stop);
          const nextStop = curPos >= 0
            ? candidateIndices[(curPos + 1) % candidateIndices.length]
            : candidateIndices[0];
          requestStateChange({ stop: nextStop }, 'marker');
        });
      });
    });
  }

  el.canvas.addEventListener('plotrender', bindMarkerClicks);

  function renderPlot() {
    if (disposed) return;
    if (plotView) {
      plotView.update(buildPlotOptions);
    } else {
      plotView = Plot.mount(el.canvas, buildPlotOptions);
    }
  }

  function renderLegend(view) {
    el.legend.replaceChildren();
    const roadMap = data.roads || {};
    const activeModes = new Set(
      (view.legs || []).map(k => roadMap[k]?.mode).filter(Boolean)
    );
    const orderedKeys = Object.keys(modes)
      .filter(k => activeModes.has(k))
      .sort((a, b) => (modes[a].order || 9) - (modes[b].order || 9));

    for (const modeKey of orderedKeys) {
      const spec = modes[modeKey];
      const item = document.createElement('span');
      item.className = 'drm-legend-item';

      const swatch = document.createElement('i');
      swatch.className = 'drm-legend-line';
      swatch.style.borderTopColor = spec.color;
      swatch.style.borderTopStyle = spec.borderStyle || (spec.dash ? 'dashed' : 'solid');
      swatch.style.borderTopWidth = `${Math.min(3, Math.max(2, Math.round(spec.width || 3)))}px`;

      const text = document.createElement('span');
      text.textContent = spec.label;

      item.append(swatch, text);
      el.legend.appendChild(item);
    }

    const hint = document.createElement('span');
    hint.className = 'drm-legend-item drm-legend-hint';
    hint.textContent = data.stopMarkerHint || 'H 住宿 · 数字停靠点（点击地图圆点或下方标签切换）';
    el.legend.appendChild(hint);
  }

  function resolveCaption(view) {
    if (view.caption) return view.caption;
    const roadMap = data.roads || {};
    const has = m => (view.legs || []).some(k => roadMap[k]?.mode === m);
    const customCaps = data.captions || {};
    if (has('rail')) {
      return customCaps.rail || '轨交与步行段以站点连线示意；出站后按提示步行衔接。';
    }
    if (has('flight')) {
      return customCaps.flight || '虚线表示航班方向，非实际飞行航迹；可切换方案查看地面接驳段。';
    }
    return customCaps.default || '同一路段往返可能重叠，虚线用于区分回住宿路线；各日期地图自动缩放，比例尺不同。';
  }

  function renderStopDetail(view) {
    const stops = view.stops || [];
    const safeIndex = stops.length ? Math.max(0, Math.min(stops.length - 1, state.stop)) : 0;
    state.stop = safeIndex;

    const currentStop = stops[safeIndex];
    if (!currentStop) {
      el.selectedTitle.textContent = '';
      el.selectedTime.hidden = true;
      el.selectedDesc.textContent = '';
      el.mapLink.hidden = true;
      return;
    }

    el.selectedTitle.textContent = currentStop.label || '';
    if (currentStop.time) {
      el.selectedTime.textContent = currentStop.time;
      el.selectedTime.hidden = false;
    } else {
      el.selectedTime.hidden = true;
    }
    el.selectedDesc.textContent = currentStop.detail || '';

    const pt = data.points?.[currentStop.id];
    if (showMapLink && Array.isArray(pt) && pt.length >= 2) {
      const [lng, lat] = pt;
      el.mapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${lat},${lng}`)}`;
      el.mapLink.hidden = false;
    } else {
      el.mapLink.hidden = true;
    }

    const buttons = el.stops.querySelectorAll('.drm-stop-btn');
    buttons.forEach((btn, idx) => {
      btn.setAttribute('aria-pressed', String(idx === safeIndex));
    });
  }

  function renderControls(view) {
    el.daySelect.value = state.day;
    const days = Array.isArray(data.days) ? data.days : [];
    const dayObj = days.find(d => d.date === state.day);

    el.variantSelect.replaceChildren();
    const hasVariants = Boolean(dayObj && Array.isArray(dayObj.views) && dayObj.views.length > 1);
    el.variantField.hidden = !hasVariants;
    if (hasVariants) {
      for (const v of dayObj.views) {
        const opt = document.createElement('option');
        opt.value = v.id;
        opt.textContent = v.label || v.title || v.id;
        el.variantSelect.appendChild(opt);
      }
      el.variantSelect.value = view.id;
    }

    const dayIdx = allDayIds.indexOf(state.day);
    el.prevBtn.disabled = dayIdx <= 0;
    el.nextBtn.disabled = dayIdx < 0 || dayIdx >= allDayIds.length - 1;
  }

  function renderAll() {
    if (disposed) return;
    activeView = resolveView(state);
    renderControls(activeView);

    el.viewTitle.textContent = activeView.title || '';
    el.factMiles.textContent = activeView.miles || '';
    el.factMiles.hidden = !activeView.miles;

    const stayPrefix = data.stayPrefix || '住：';
    el.factStay.textContent = activeView.stay ? `${stayPrefix}${activeView.stay}` : '';
    el.factStay.hidden = !activeView.stay;

    const nodes = buildNodes(activeView);
    const nodeById = new Map(nodes.map(n => [n.id, n]));

    el.stops.replaceChildren();
    (activeView.stops || []).forEach((s, idx) => {
      if (idx > 0) {
        const arrow = document.createElement('span');
        arrow.className = 'drm-flow-arrow';
        arrow.textContent = '→';
        arrow.setAttribute('aria-hidden', 'true');
        el.stops.appendChild(arrow);
      }
      const node = nodeById.get(s.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'drm-stop-btn';
      btn.setAttribute('aria-pressed', 'false');

      const badge = document.createElement('span');
      badge.className = `drm-stop-badge${node?.hotel ? ' is-hub' : ''}`;
      badge.textContent = node ? node.number : String(idx + 1);

      const labelSpan = document.createElement('span');
      labelSpan.textContent = s.label;

      btn.append(badge, labelSpan);
      btn.addEventListener('click', () => requestStateChange({ stop: idx }, 'stop'));
      el.stops.appendChild(btn);
    });

    renderLegend(activeView);
    el.caption.textContent = resolveCaption(activeView);
    renderStopDetail(activeView);
    renderPlot();
  }

  function requestStateChange(patch, source) {
    const next = normalizeState({
      ...state,
      ...patch,
      variants: patch.variants ? { ...state.variants, ...patch.variants } : { ...state.variants }
    });
    const nextView = resolveView(next);
    const maxStop = Math.max(0, (nextView.stops || []).length - 1);
    next.stop = Math.max(0, Math.min(maxStop, next.stop));

    const prevDay = state.day;
    const prevVariant = state.variants[state.day];
    const nextVariant = next.variants[next.day];

    if (!controlled) {
      state = next;
      if (prevDay !== next.day || prevVariant !== nextVariant) {
        renderAll();
      } else {
        renderStopDetail(activeView);
        renderPlot();
      }
    }

    if (onChange) {
      onChange(
        { day: next.day, variants: { ...next.variants }, stop: next.stop },
        { source, view: nextView, selectedStop: nextView.stops?.[next.stop] || null }
      );
    }
  }

  // Event wiring
  el.daySelect.addEventListener('change', () => {
    requestStateChange({ day: el.daySelect.value, stop: 0 }, 'day');
  });

  el.variantSelect.addEventListener('change', () => {
    requestStateChange({ variants: { [state.day]: el.variantSelect.value }, stop: 0 }, 'variant');
  });

  el.prevBtn.addEventListener('click', () => {
    const idx = allDayIds.indexOf(state.day);
    if (idx > 0) requestStateChange({ day: allDayIds[idx - 1], stop: 0 }, 'prev');
  });

  el.nextBtn.addEventListener('click', () => {
    const idx = allDayIds.indexOf(state.day);
    if (idx >= 0 && idx < allDayIds.length - 1) {
      requestStateChange({ day: allDayIds[idx + 1], stop: 0 }, 'next');
    }
  });

  // Initial mount
  rebuildIndexes();
  state = normalizeState(props.state);
  populateStaticChrome();
  renderAll();

  return {
    setData(nextData) {
      if (disposed) return;
      data = nextData || {};
      rebuildIndexes();
      state = normalizeState(state);
      populateStaticChrome();
      renderAll();
    },
    setState(partial) {
      if (disposed) return;
      const prevDay = state.day;
      const prevVariant = state.variants[state.day];
      state = normalizeState({
        ...state,
        ...partial,
        variants: partial?.variants ? { ...state.variants, ...partial.variants } : { ...state.variants }
      });
      if (prevDay !== state.day || prevVariant !== state.variants[state.day]) {
        renderAll();
      } else {
        renderStopDetail(activeView);
        renderPlot();
      }
    },
    getState() {
      return { day: state.day, variants: { ...state.variants }, stop: state.stop };
    },
    refresh() {
      if (disposed || !plotView) return;
      plotView.redraw();
    },
    destroy() {
      if (disposed) return;
      disposed = true;
      el.canvas.removeEventListener('plotrender', bindMarkerClicks);
      if (plotView) {
        plotView.dispose();
        plotView = null;
      }
      container.replaceChildren();
    }
  };
}

export const mountDailyRouteMap = createDailyRouteMap;
