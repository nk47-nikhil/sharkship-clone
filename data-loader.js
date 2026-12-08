/* sharkship-data-loader.js
   Fetches store/period data from Turso DB via /api/query proxy.
   Builds SHARKSHIP_DATA dynamically, keeping hardcoded data as fallback. */

(function () {
  'use strict';

  async function tursoQuery(sql) {
    const body = { requests: [
      { type: 'execute', stmt: { sql } },
      { type: 'close' }
    ]};
    const isLocal = location.protocol === 'file:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1' || location.hostname.endsWith('.local');
    const hasLocalCreds = typeof TURSO_URL !== 'undefined' && TURSO_URL && typeof TURSO_TOKEN !== 'undefined' && TURSO_TOKEN;
    const endpoint = (isLocal && hasLocalCreds)
      ? TURSO_URL.replace('libsql://', 'https://') + '/v2/pipeline'
      : '/api/query';
    const headers = { 'Content-Type': 'application/json' };
    if (isLocal && hasLocalCreds) {
      headers['Authorization'] = 'Bearer ' + TURSO_TOKEN;
    }
    const r = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(body)
    });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json();
    const res = j.results[0].response.result;
    const cols = res.cols.map(c => c.name);
    return res.rows.map(row => {
      const obj = {};
      row.forEach((cell, i) => { obj[cols[i]] = cell.value; });
      return obj;
    });
  }

  async function loadSharkshipFromTurso() {
    try {
      const [stores, periods] = await Promise.all([
        tursoQuery('SELECT * FROM sharkship_stores ORDER BY id'),
        tursoQuery('SELECT * FROM sharkship_periods ORDER BY id')
      ]);

      if (!stores.length) {
        console.log('[Turso] No sharkship stores found, using fallback.');
        return;
      }

      /* group periods by store_id */
      const periodsByStore = {};
      periods.forEach(p => {
        (periodsByStore[p.store_id] = periodsByStore[p.store_id] || []).push(p);
      });

      const newData = {};
      stores.forEach(s => {
        const storePeriods = periodsByStore[s.id] || [];
        const periodsObj = {};
        storePeriods.forEach(p => {
          periodsObj[p.period_key] = {
            label: p.label,
            dateRange: p.date_range,
            totalOrders: parseInt(p.total_orders) || 0,
            revenue: p.revenue || '₹ 0',
            growthRevenue: p.growth_revenue || '+0%',
            avgShipping: p.avg_shipping || '₹ 0',
            minShipping: p.min_shipping || 'Min: ₹0',
            deliveryCount: parseInt(p.delivery_count) || 0,
            growthDelivery: p.growth_delivery || '0%',
            shipments: {
              toProcess: parseInt(p.ship_to_process) || 0,
              readyToShip: parseInt(p.ship_ready) || 0,
              inTransit: parseInt(p.ship_in_transit) || 0,
              outForDelivery: parseInt(p.ship_out_for_delivery) || 0,
              delivered: parseInt(p.ship_delivered) || 0,
              rto: parseInt(p.ship_rto) || 0
            },
            ndr: {
              order: parseInt(p.ndr_order) || 0,
              reattempted: parseInt(p.ndr_reattempted) || 0,
              delivered: parseInt(p.ndr_delivered) || 0,
              returned: parseInt(p.ndr_returned) || 0
            },
            courier: {
              total: parseInt(p.courier_total) || 0,
              delivered: parseInt(p.courier_delivered) || 0,
              returned: parseInt(p.courier_returned) || 0,
              deliveryPercent: p.courier_delivery_percent || '0%',
              inTransit: parseInt(p.courier_in_transit) || 0
            }
          };
        });

        newData[s.id] = {
          name: s.name,
          shortName: s.short_name || s.name,
          avatar: s.avatar || String(s.id).padStart(2, '0'),
          avatarBg: s.avatar_bg || 'bg-[#e5a000]',
          productPrice: parseInt(s.product_price) || 499,
          periods: periodsObj
        };
      });

      /* Replace SHARKSHIP_DATA contents */
      Object.keys(SHARKSHIP_DATA).forEach(k => delete SHARKSHIP_DATA[k]);
      Object.assign(SHARKSHIP_DATA, newData);

      console.log('[Turso] Loaded ' + stores.length + ' sharkship stores, ' + periods.length + ' periods');
    } catch (e) {
      console.warn('[Turso] Sharkship load failed, using fallback data:', e);
    }
  }

  /* Fire async load — data replaces SHARKSHIP_DATA before DOMContentLoaded
     finishes if network is fast enough, otherwise hardcoded is used initially */
  window._sharkshipDBReady = loadSharkshipFromTurso();
})();
