Chart.defaults.font.family = "'Poppins', sans-serif";

// Sharkship Dashboard App - Multi-Store & Dynamic Time Periods
const SHARKSHIP_DATA = {
  "1": {
    "name": "Store 01 (EVOC LAB)",
    "shortName": "Store 01",
    "avatar": "01",
    "avatarBg": "bg-[#e5a000]",
    "productPrice": 499,
    "periods": {
      "today": {
        "label": "Today",
        "dateRange": "30.11.2026",
        "totalOrders": 18,
        "revenue": "\u20b9 8,982",
        "growthRevenue": "+100% vs past day",
        "avgShipping": "\u20b9 104.5",
        "minShipping": "Min: \u20b954.00",
        "deliveryCount": 14,
        "growthDelivery": "78% vs past day",
        "shipments": {
          "toProcess": 1,
          "readyToShip": 4,
          "inTransit": 3,
          "outForDelivery": 5,
          "delivered": 14,
          "rto": 2
        },
        "ndr": {
          "order": 2,
          "reattempted": 1,
          "delivered": 1,
          "returned": 1
        },
        "courier": {
          "total": 18,
          "delivered": 14,
          "returned": 2,
          "deliveryPercent": "77.8%",
          "inTransit": 3
        }
      },
      "7days": {
        "label": "Last 7 Days",
        "dateRange": "24.11.2026 - 30.11.2026",
        "totalOrders": 126,
        "revenue": "\u20b9 62,874",
        "growthRevenue": "+14.2% vs prev week",
        "avgShipping": "\u20b9 104.5",
        "minShipping": "Min: \u20b954.00",
        "deliveryCount": 92,
        "growthDelivery": "73% vs prev week",
        "shipments": {
          "toProcess": 2,
          "readyToShip": 18,
          "inTransit": 12,
          "outForDelivery": 24,
          "delivered": 92,
          "rto": 34
        },
        "ndr": {
          "order": 8,
          "reattempted": 6,
          "delivered": 4,
          "returned": 4
        },
        "courier": {
          "total": 126,
          "delivered": 92,
          "returned": 34,
          "deliveryPercent": "73.0%",
          "inTransit": 12
        }
      },
      "30days": {
        "label": "Last 30 Days",
        "dateRange": "01.11.2026 - 30.11.2026",
        "totalOrders": 543,
        "revenue": "\u20b9 2,70,957",
        "growthRevenue": "+18.5% vs prev month",
        "avgShipping": "\u20b9 104.5",
        "minShipping": "Min: \u20b954.00",
        "deliveryCount": 396,
        "growthDelivery": "73% vs prev month",
        "shipments": {
          "toProcess": 7,
          "readyToShip": 72,
          "inTransit": 28,
          "outForDelivery": 100,
          "delivered": 396,
          "rto": 146
        },
        "ndr": {
          "order": 32,
          "reattempted": 24,
          "delivered": 16,
          "returned": 16
        },
        "courier": {
          "total": 543,
          "delivered": 396,
          "returned": 146,
          "deliveryPercent": "72.9%",
          "inTransit": 28
        }
      },
      "60days": {
        "label": "Last 60 Days",
        "dateRange": "01.10.2026 - 30.11.2026",
        "totalOrders": 1086,
        "revenue": "\u20b9 5,41,914",
        "growthRevenue": "+100% vs past period",
        "avgShipping": "\u20b9 104.5",
        "minShipping": "Min: \u20b954.00",
        "deliveryCount": 792,
        "growthDelivery": "72.9% completion",
        "shipments": {
          "toProcess": 14,
          "readyToShip": 145,
          "inTransit": 56,
          "outForDelivery": 201,
          "delivered": 792,
          "rto": 293
        },
        "ndr": {
          "order": 64,
          "reattempted": 48,
          "delivered": 32,
          "returned": 32
        },
        "courier": {
          "total": 1086,
          "delivered": 792,
          "returned": 293,
          "deliveryPercent": "72.9%",
          "inTransit": 56
        }
      }
    }
  },
  "2": {
    "name": "Store 02 (YOUTH RC)",
    "shortName": "Store 02",
    "avatar": "02",
    "avatarBg": "bg-[#008060]",
    "productPrice": 599,
    "periods": {
      "today": {
        "label": "Today",
        "dateRange": "30.11.2026",
        "totalOrders": 42,
        "revenue": "\u20b9 25,158",
        "growthRevenue": "+100% vs past day",
        "avgShipping": "\u20b9 112.0",
        "minShipping": "Min: \u20b962.00",
        "deliveryCount": 34,
        "growthDelivery": "81% vs past day",
        "shipments": {
          "toProcess": 3,
          "readyToShip": 5,
          "inTransit": 1,
          "outForDelivery": 4,
          "delivered": 34,
          "rto": 6
        },
        "ndr": {
          "order": 3,
          "reattempted": 2,
          "delivered": 1,
          "returned": 1
        },
        "courier": {
          "total": 42,
          "delivered": 34,
          "returned": 6,
          "deliveryPercent": "81.0%",
          "inTransit": 1
        }
      },
      "7days": {
        "label": "Last 7 Days",
        "dateRange": "24.11.2026 - 30.11.2026",
        "totalOrders": 299,
        "revenue": "\u20b9 1,79,101",
        "growthRevenue": "+24.5% vs prev week",
        "avgShipping": "\u20b9 112.0",
        "minShipping": "Min: \u20b962.00",
        "deliveryCount": 242,
        "growthDelivery": "81% vs prev week",
        "shipments": {
          "toProcess": 8,
          "readyToShip": 25,
          "inTransit": 2,
          "outForDelivery": 15,
          "delivered": 242,
          "rto": 57
        },
        "ndr": {
          "order": 15,
          "reattempted": 10,
          "delivered": 6,
          "returned": 6
        },
        "courier": {
          "total": 299,
          "delivered": 242,
          "returned": 57,
          "deliveryPercent": "80.9%",
          "inTransit": 2
        }
      },
      "30days": {
        "label": "Last 30 Days",
        "dateRange": "01.11.2026 - 30.11.2026",
        "totalOrders": 1282,
        "revenue": "\u20b9 7,67,918",
        "growthRevenue": "+31.2% vs prev month",
        "avgShipping": "\u20b9 112.0",
        "minShipping": "Min: \u20b962.00",
        "deliveryCount": 1038,
        "growthDelivery": "81% vs prev month",
        "shipments": {
          "toProcess": 28,
          "readyToShip": 107,
          "inTransit": 3,
          "outForDelivery": 63,
          "delivered": 1038,
          "rto": 243
        },
        "ndr": {
          "order": 64,
          "reattempted": 42,
          "delivered": 24,
          "returned": 24
        },
        "courier": {
          "total": 1282,
          "delivered": 1038,
          "returned": 243,
          "deliveryPercent": "81.0%",
          "inTransit": 3
        }
      },
      "60days": {
        "label": "Last 60 Days",
        "dateRange": "01.10.2026 - 30.11.2026",
        "totalOrders": 2564,
        "revenue": "\u20b9 15,35,836",
        "growthRevenue": "+33.8% vs prev period",
        "avgShipping": "\u20b9 112.0",
        "minShipping": "Min: \u20b962.00",
        "deliveryCount": 2077,
        "growthDelivery": "81% completion",
        "shipments": {
          "toProcess": 56,
          "readyToShip": 214,
          "inTransit": 6,
          "outForDelivery": 126,
          "delivered": 2077,
          "rto": 487
        },
        "ndr": {
          "order": 128,
          "reattempted": 86,
          "delivered": 48,
          "returned": 48
        },
        "courier": {
          "total": 2564,
          "delivered": 2077,
          "returned": 487,
          "deliveryPercent": "81.0%",
          "inTransit": 6
        }
      },
      "90days": {
        "label": "Last 90 Days",
        "dateRange": "01.09.2026 - 30.11.2026",
        "totalOrders": 3847,
        "revenue": "\u20b9 20,88,713",
        "growthRevenue": "+34.1% vs past 90 days",
        "avgShipping": "\u20b9 112.0",
        "minShipping": "Min: \u20b962.00",
        "deliveryCount": 3116,
        "growthDelivery": "81% completion",
        "shipments": {
          "toProcess": 84,
          "readyToShip": 322,
          "inTransit": 9,
          "outForDelivery": 189,
          "delivered": 3116,
          "rto": 731
        },
        "ndr": {
          "order": 192,
          "reattempted": 128,
          "delivered": 72,
          "returned": 72
        },
        "courier": {
          "total": 3847,
          "delivered": 3116,
          "returned": 731,
          "deliveryPercent": "81.0%",
          "inTransit": 9
        }
      }
    }
  },
  "3": {
    "name": "Store 03 (Dropdash Prime)",
    "shortName": "Store 03",
    "avatar": "03",
    "avatarBg": "bg-[#2c6ecb]",
    "productPrice": 499,
    "periods": {
      "today": {
        "label": "Today",
        "dateRange": "30.11.2026",
        "totalOrders": 28,
        "revenue": "\u20b9 13,972",
        "growthRevenue": "+100% vs past day",
        "avgShipping": "\u20b9 98.0",
        "minShipping": "Min: \u20b948.00",
        "deliveryCount": 23,
        "growthDelivery": "82% vs past day",
        "shipments": {
          "toProcess": 2,
          "readyToShip": 2,
          "inTransit": 2,
          "outForDelivery": 3,
          "delivered": 23,
          "rto": 3
        },
        "ndr": {
          "order": 2,
          "reattempted": 1,
          "delivered": 1,
          "returned": 1
        },
        "courier": {
          "total": 28,
          "delivered": 23,
          "returned": 3,
          "deliveryPercent": "82.1%",
          "inTransit": 2
        }
      },
      "7days": {
        "label": "Last 7 Days",
        "dateRange": "24.11.2026 - 30.11.2026",
        "totalOrders": 197,
        "revenue": "\u20b9 98,303",
        "growthRevenue": "+11.5% vs prev week",
        "avgShipping": "\u20b9 98.0",
        "minShipping": "Min: \u20b948.00",
        "deliveryCount": 164,
        "growthDelivery": "83% vs prev week",
        "shipments": {
          "toProcess": 5,
          "readyToShip": 4,
          "inTransit": 6,
          "outForDelivery": 14,
          "delivered": 164,
          "rto": 33
        },
        "ndr": {
          "order": 10,
          "reattempted": 7,
          "delivered": 4,
          "returned": 4
        },
        "courier": {
          "total": 197,
          "delivered": 164,
          "returned": 33,
          "deliveryPercent": "83.2%",
          "inTransit": 6
        }
      },
      "30days": {
        "label": "Last 30 Days",
        "dateRange": "01.11.2026 - 30.11.2026",
        "totalOrders": 846,
        "revenue": "\u20b9 4,22,154",
        "growthRevenue": "+100% vs past 30 days",
        "avgShipping": "\u20b9 98.0",
        "minShipping": "Min: \u20b948.00",
        "deliveryCount": 702,
        "growthDelivery": "83% completion",
        "shipments": {
          "toProcess": 12,
          "readyToShip": 17,
          "inTransit": 23,
          "outForDelivery": 61,
          "delivered": 702,
          "rto": 142
        },
        "ndr": {
          "order": 42,
          "reattempted": 28,
          "delivered": 18,
          "returned": 18
        },
        "courier": {
          "total": 846,
          "delivered": 702,
          "returned": 142,
          "deliveryPercent": "83.0%",
          "inTransit": 23
        }
      },
      "60days": {
        "label": "Last 60 Days",
        "dateRange": "01.10.2026 - 30.11.2026",
        "totalOrders": 1692,
        "revenue": "\u20b9 8,44,308",
        "growthRevenue": "+15.0% vs prev period",
        "avgShipping": "\u20b9 98.0",
        "minShipping": "Min: \u20b948.00",
        "deliveryCount": 1404,
        "growthDelivery": "83% completion",
        "shipments": {
          "toProcess": 24,
          "readyToShip": 34,
          "inTransit": 46,
          "outForDelivery": 122,
          "delivered": 1404,
          "rto": 284
        },
        "ndr": {
          "order": 84,
          "reattempted": 56,
          "delivered": 36,
          "returned": 36
        },
        "courier": {
          "total": 1692,
          "delivered": 1404,
          "returned": 284,
          "deliveryPercent": "83.0%",
          "inTransit": 46
        }
      }
    }
  }
};

document.addEventListener("DOMContentLoaded", async () => {
  // Wait for DB data to load (falls back to hardcoded if it fails)
  if (window._sharkshipDBReady) {
    try { await window._sharkshipDBReady; } catch(e) { /* fallback data used */ }
  }

  let currentStoreId = 1;
  let currentPeriod = "60days";

  // Load saved store/period from localStorage
  const savedStore = localStorage.getItem("sharkship_store_id");
  if (savedStore && SHARKSHIP_DATA[savedStore]) {
    currentStoreId = parseInt(savedStore, 10);
  }

  const savedPeriod = localStorage.getItem("sharkship_period");
  if (savedPeriod && SHARKSHIP_DATA[currentStoreId].periods[savedPeriod]) {
    currentPeriod = savedPeriod;
  } else {
    // Default period per store
    currentPeriod = currentStoreId === 2 ? "90days" : (currentStoreId === 3 ? "30days" : "60days");
  }

  // 1. Sidebar Interactive Behavior (Hover expand + pin)
  const sidebar = document.getElementById("sidebar");
  const toggleBtn = document.getElementById("sidebar-toggle-btn");
  const sidebarTextElements = document.querySelectorAll(".sidebar-text");
  const logoExpanded = document.getElementById("logo-expanded");
  const logoCollapsed = document.getElementById("logo-collapsed");
  const chevronIcon = document.getElementById("toggle-chevron");
  
  let isPinned = false;

  function setSidebarState(expanded) {
    if (expanded) {
      sidebar.classList.remove("w-[72px]");
      sidebar.classList.add("w-[260px]", "shadow-2xl");
      sidebarTextElements.forEach(el => {
        el.classList.remove("hidden", "opacity-0");
        el.classList.add("opacity-100");
      });
      if (logoExpanded) logoExpanded.classList.remove("hidden");
      if (logoCollapsed) logoCollapsed.classList.add("hidden");
      if (chevronIcon) chevronIcon.style.transform = "rotate(0deg)";
    } else {
      if (isPinned) return;
      sidebar.classList.remove("w-[260px]", "shadow-2xl");
      sidebar.classList.add("w-[72px]");
      sidebarTextElements.forEach(el => {
        el.classList.add("hidden", "opacity-0");
        el.classList.remove("opacity-100");
      });
      if (logoExpanded) logoExpanded.classList.add("hidden");
      if (logoCollapsed) logoCollapsed.classList.remove("hidden");
      if (chevronIcon) chevronIcon.style.transform = "rotate(180deg)";
    }
  }

  if (sidebar) {
    sidebar.addEventListener("mouseenter", () => setSidebarState(true));
    sidebar.addEventListener("mouseleave", () => setSidebarState(false));
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      isPinned = !isPinned;
      setSidebarState(isPinned);
    });
  }
  setSidebarState(false);

  // 2. Dropdown Toggles (Store Switcher & Date Filter)
  const storeProfileBtn = document.getElementById("store-profile-btn");
  const storeDropdownMenu = document.getElementById("store-dropdown-menu");
  const dateFilterBtn = document.getElementById("date-filter-btn");
  const dateFilterMenu = document.getElementById("date-filter-menu");

  if (storeProfileBtn && storeDropdownMenu) {
    storeProfileBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      storeDropdownMenu.classList.toggle("hidden");
      if (dateFilterMenu) dateFilterMenu.classList.add("hidden");
    });
  }

  if (dateFilterBtn && dateFilterMenu) {
    dateFilterBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      dateFilterMenu.classList.toggle("hidden");
      if (storeDropdownMenu) storeDropdownMenu.classList.add("hidden");
    });
  }

  // Close dropdowns on outside click or ESC
  document.addEventListener("click", (e) => {
    if (storeDropdownMenu && !storeDropdownMenu.contains(e.target) && !storeProfileBtn.contains(e.target)) {
      storeDropdownMenu.classList.add("hidden");
    }
    if (dateFilterMenu && !dateFilterMenu.contains(e.target) && !dateFilterBtn.contains(e.target)) {
      dateFilterMenu.classList.add("hidden");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (storeDropdownMenu) storeDropdownMenu.classList.add("hidden");
      if (dateFilterMenu) dateFilterMenu.classList.add("hidden");
    }
  });

  // 3. Dynamic Store Dropdown & Selection Handlers
  function renderStoreDropdown() {
    if (!storeDropdownMenu) return;
    const entries = Object.entries(SHARKSHIP_DATA);
    storeDropdownMenu.innerHTML = entries.map(([id, st]) => {
      const isSelected = String(id) === String(currentStoreId);
      const sub = st.name.includes('(') ? st.name.split('(')[1].replace(')', '') : (st.shortName || '');
      return `
        <button type="button" data-store="${id}" class="store-select-btn w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#f1f5f9] transition-colors text-left">
          <div class="flex items-center gap-2.5">
            <span class="w-7 h-7 rounded-full ${st.avatarBg || 'bg-[#e5a000]'} text-white flex items-center justify-center text-[11px] font-bold">${st.avatar || String(id).padStart(2, '0')}</span>
            <div>
              <div class="font-semibold text-[#0f172a] text-xs">${st.name}</div>
              ${sub ? `<div class="text-[11px] text-[#64748b]">${sub}</div>` : ''}
            </div>
          </div>
          <span class="store-check-${id} ${isSelected ? '' : 'hidden'} text-[#174fa3] font-bold text-sm">✓</span>
        </button>`;
    }).join('');
  }

  renderStoreDropdown();

  if (storeDropdownMenu) {
    storeDropdownMenu.addEventListener("click", (e) => {
      const btn = e.target.closest(".store-select-btn");
      if (!btn) return;
      const storeId = parseInt(btn.dataset.store, 10);
      if (SHARKSHIP_DATA[storeId]) {
        currentStoreId = storeId;
        localStorage.setItem("sharkship_store_id", currentStoreId);
        const availPeriods = Object.keys(SHARKSHIP_DATA[currentStoreId].periods || {});
        const preferred = currentStoreId === 2 ? "90days" : (currentStoreId === 3 ? "30days" : "60days");
        currentPeriod = availPeriods.includes(preferred) ? preferred : (availPeriods[0] || "today");
        localStorage.setItem("sharkship_period", currentPeriod);
        storeDropdownMenu.classList.add("hidden");
        renderStoreDropdown();
        updateSharkshipUI();
      }
    });
  }

  // 4. Date Period Selection Handlers
  document.querySelectorAll(".date-period-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const period = btn.dataset.period;
      const store = SHARKSHIP_DATA[currentStoreId];
      if (store && store.periods[period]) {
        currentPeriod = period;
        localStorage.setItem("sharkship_period", currentPeriod);
        if (dateFilterMenu) dateFilterMenu.classList.add("hidden");
        updateSharkshipUI();
      }
    });
  });

  // 5. Update UI with Active Store & Active Period
  function updateSharkshipUI() {
    const store = SHARKSHIP_DATA[currentStoreId] || SHARKSHIP_DATA[1];
    
    // Check if current period is valid for this store
    if (!store.periods[currentPeriod]) {
      currentPeriod = Object.keys(store.periods)[0];
    }
    const pData = store.periods[currentPeriod];

    // A. Header Store Profile Info
    const headerAvatar = document.getElementById("header-store-avatar");
    const headerName = document.getElementById("header-store-name");
    const headerSub = document.getElementById("header-store-sub");
    if (headerAvatar) {
      headerAvatar.className = `w-8 h-8 rounded-full ${store.avatarBg} text-white flex items-center justify-center text-xs font-bold shadow-sm`;
      headerAvatar.textContent = store.avatar;
    }
    if (headerName) headerName.textContent = store.shortName;
    if (headerSub) headerSub.textContent = store.name.split("(")[1]?.replace(")", "") || store.name;

    // B. Checkmarks in Store Dropdown
    Object.keys(SHARKSHIP_DATA).forEach(id => {
      const chk = document.querySelector(`.store-check-${id}`);
      if (chk) chk.classList.toggle("hidden", String(id) !== String(currentStoreId));
    });

    // C. 90 Days option visibility (only for Store 02)
    const opt90 = document.getElementById("opt-90days");
    if (opt90) opt90.classList.toggle("hidden", currentStoreId !== 2);

    // D. Selected Date Text
    const dateText = document.getElementById("selected-date-text");
    if (dateText) {
      dateText.textContent = `${pData.label} (${pData.dateRange})`;
    }

    // Highlight active period in menu
    document.querySelectorAll(".date-period-btn").forEach(btn => {
      const isActive = btn.dataset.period === currentPeriod;
      btn.classList.toggle("bg-[#f1f5f9]", isActive);
      btn.classList.toggle("text-[#174fa3]", isActive);
    });

    // E. 4 Top KPI Cards
    const isToday = currentPeriod === "today";
    const metricOrderLabel = document.getElementById("metric-order-label");
    const metricOrderVal = document.getElementById("metric-order-val");
    const metricRevenueLabel = document.getElementById("metric-revenue-label");
    const metricRevenueVal = document.getElementById("metric-revenue-val");
    const metricShippingVal = document.getElementById("metric-shipping-val");
    const metricDeliveryLabel = document.getElementById("metric-delivery-label");
    const metricDeliveryVal = document.getElementById("metric-delivery-val");
    const metricDeliveryGrowth = document.getElementById("metric-delivery-growth");

    if (metricOrderLabel) metricOrderLabel.textContent = isToday ? "Today's Order" : "Total Orders";
    if (metricOrderVal) metricOrderVal.textContent = `${pData.totalOrders.toLocaleString()} Orders`;

    if (metricRevenueLabel) metricRevenueLabel.textContent = isToday ? "Today's Revenue" : "Revenue";
    if (metricRevenueVal) metricRevenueVal.textContent = pData.revenue;

    if (metricShippingVal) metricShippingVal.textContent = pData.avgShipping;

    if (metricDeliveryLabel) metricDeliveryLabel.textContent = isToday ? "Today's Delivery" : "Delivered";
    if (metricDeliveryVal) metricDeliveryVal.textContent = pData.deliveryCount.toLocaleString();
    if (metricDeliveryGrowth) metricDeliveryGrowth.textContent = pData.growthDelivery;

    // F. Shipments Details (6 boxes)
    const s = pData.shipments;
    const elToProcess = document.getElementById("shipment-to-process");
    const elReady = document.getElementById("shipment-ready");
    const elTransit = document.getElementById("shipment-in-transit");
    const elOut = document.getElementById("shipment-out-delivery");
    const elDelivered = document.getElementById("shipment-delivered");
    const elRto = document.getElementById("shipment-rto");

    if (elToProcess) elToProcess.textContent = s.toProcess.toLocaleString();
    if (elReady) elReady.textContent = s.readyToShip.toLocaleString();
    if (elTransit) elTransit.textContent = s.inTransit.toLocaleString();
    if (elOut) elOut.textContent = s.outForDelivery.toLocaleString();
    if (elDelivered) elDelivered.textContent = s.delivered.toLocaleString();
    if (elRto) elRto.textContent = s.rto.toLocaleString();

    // G. NDR Details (4 boxes)
    const ndr = pData.ndr;
    const elNdrOrder = document.getElementById("ndr-order");
    const elNdrReatt = document.getElementById("ndr-reattempted");
    const elNdrDeliv = document.getElementById("ndr-delivered");
    const elNdrRet = document.getElementById("ndr-returned");

    if (elNdrOrder) elNdrOrder.textContent = ndr.order.toLocaleString();
    if (elNdrReatt) elNdrReatt.textContent = ndr.reattempted.toLocaleString();
    if (elNdrDeliv) elNdrDeliv.textContent = ndr.delivered.toLocaleString();
    if (elNdrRet) elNdrRet.textContent = ndr.returned.toLocaleString();

    // H. Courier Metrics
    const c = pData.courier;
    const cTotal = document.getElementById("courier-total");
    const cDeliv = document.getElementById("courier-delivered");
    const cRet = document.getElementById("courier-returned");
    const cPct = document.getElementById("courier-percent");

    if (cTotal) cTotal.textContent = c.total.toLocaleString();
    if (cDeliv) cDeliv.textContent = c.delivered.toLocaleString();
    if (cRet) cRet.textContent = c.returned.toLocaleString();
    if (cPct) cPct.textContent = c.deliveryPercent;

    // Legend
    const lTotal = document.getElementById("legend-total");
    const lTransit = document.getElementById("legend-in-transit");
    const lDeliv = document.getElementById("legend-delivered");
    const lRet = document.getElementById("legend-returned");
    const lPct = document.getElementById("legend-percent");

    if (lTotal) lTotal.textContent = c.total.toLocaleString();
    if (lTransit) lTransit.textContent = c.inTransit.toLocaleString();
    if (lDeliv) lDeliv.textContent = c.delivered.toLocaleString();
    if (lRet) lRet.textContent = c.returned.toLocaleString();
    if (lPct) lPct.textContent = c.deliveryPercent;

    // Re-render charts for the new store and period
    updateCharts(pData);
  }

  // 6. Chart.js initializations & updates
  let businessChart = null;
  let zoneChart = null;
  let courierChart = null;

  function updateCharts(pData) {
    // A. Business Overview Chart
    const bCtx = document.getElementById("businessChart");
    if (bCtx) {
      const bMax = Math.ceil(pData.totalOrders / 3);
      const ordersData = [
        Math.round(pData.totalOrders * 0.35),
        Math.round(pData.totalOrders * 0.22),
        Math.round(pData.totalOrders * 0.25),
        Math.round(pData.totalOrders * 0.18)
      ];

      if (businessChart) {
        businessChart.data.datasets[0].data = ordersData;
        businessChart.data.datasets[1].data = ordersData;
        businessChart.options.scales.y.max = Math.max(...ordersData) * 1.25;
        businessChart.update();
      } else {
        businessChart = new Chart(bCtx, {
          data: {
            labels: ["Period W1", "Period W2", "Period W3", "Period W4"],
            datasets: [
              {
                type: "line",
                label: "Orders Trend",
                data: ordersData,
                borderColor: "#0284c7",
                borderWidth: 2.5,
                pointBackgroundColor: "#ffffff",
                pointBorderColor: "#0284c7",
                pointBorderWidth: 2.5,
                pointRadius: 5,
                pointHoverRadius: 7,
                tension: 0.35,
                order: 1
              },
              {
                type: "bar",
                label: "Orders",
                data: ordersData,
                backgroundColor: "#dbeafe",
                hoverBackgroundColor: "#bfdbfe",
                borderRadius: 6,
                barThickness: 38,
                order: 2
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { grid: { display: false }, ticks: { font: { size: 12, weight: "600", family: "Poppins" }, color: "#64748b" } },
              y: { ticks: { font: { size: 12, weight: "600", family: "Poppins" }, color: "#64748b" }, grid: { color: "#f1f5f9", drawBorder: false } }
            }
          }
        });
      }
    }

    // B. Zone Overview Chart
    const zCtx = document.getElementById("zoneChart");
    if (zCtx) {
      if (zoneChart) {
        zoneChart.data.datasets[0].data = [pData.totalOrders];
        zoneChart.update();
      } else {
        const centerTextPlugin = {
          id: "centerText",
          beforeDraw: function(chart) {
            const width = chart.width;
            const height = chart.height;
            const ctx = chart.ctx;
            ctx.restore();
            ctx.font = "bold 15px 'Poppins', sans-serif";
            ctx.textBaseline = "middle";
            ctx.textAlign = "center";
            ctx.fillStyle = "#0f172a";
            ctx.fillText("Zone", width / 2, height / 2 - 10);
            ctx.fillText("Overview", width / 2, height / 2 + 12);
            ctx.save();
          }
        };

        zoneChart = new Chart(zCtx, {
          type: "doughnut",
          data: {
            labels: [`Rest Of India: ${pData.totalOrders}`],
            datasets: [{
              data: [pData.totalOrders],
              backgroundColor: ["#3b82f6"],
              hoverBackgroundColor: ["#2563eb"],
              borderWidth: 0,
              cutout: "68%"
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } }
          },
          plugins: [centerTextPlugin]
        });
      }
    }

    // C. Courier Metrics Scatter Chart
    const cCtx = document.getElementById("courierChart");
    if (cCtx) {
      const inTransitVal = pData.shipments.inTransit;
      const pctVal = parseFloat(pData.courier.deliveryPercent) || 75.0;

      if (courierChart) {
        courierChart.data.datasets[0].data = [{ x: 1, y: inTransitVal }];
        courierChart.data.datasets[1].data = [{ x: 1, y: 0 }];
        courierChart.options.scales.y.max = Math.max(inTransitVal * 1.5, 5);
        courierChart.update();
      } else {
        courierChart = new Chart(cCtx, {
          type: "scatter",
          data: {
            datasets: [
              {
                label: "In Transit",
                data: [{ x: 1, y: inTransitVal }],
                backgroundColor: "#ec4899",
                pointRadius: 7,
                pointHoverRadius: 9
              },
              {
                label: "Delivery %",
                data: [{ x: 1, y: 0 }],
                backgroundColor: "#14b8a6",
                pointRadius: 7,
                pointHoverRadius: 9
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: {
                callbacks: {
                  label: function(context) {
                    return ` ${context.dataset.label}: ${context.raw.y === 0 ? pData.courier.deliveryPercent : inTransitVal}`;
                  }
                }
              }
            },
            scales: {
              x: {
                type: "linear",
                position: "bottom",
                min: 0,
                max: 2,
                ticks: {
                  callback: function(val) {
                    if (val === 1) return "Amazon ATS";
                    return "";
                  },
                  font: { size: 13, weight: "700", family: "Poppins" },
                  color: "#334155"
                },
                grid: {
                  drawBorder: false,
                  color: function(context) {
                    if (context.tick.value === 1) return "#cbd5e1";
                    return "transparent";
                  }
                }
              },
              y: {
                min: 0,
                max: Math.max(inTransitVal * 1.5, 5),
                ticks: {
                  font: { size: 12, weight: "600", family: "Poppins" },
                  color: "#64748b"
                },
                grid: {
                  color: "#f8fafc",
                  drawBorder: false
                }
              }
            }
          }
        });
      }
    }
  }

  // 7. Quick Filter Tabs
  const tabs = document.querySelectorAll(".dash-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => {
        t.className = "dash-tab px-6 py-2.5 text-sm font-semibold text-[#174fa3] hover:text-[#0f3c80] hover:bg-white/50 rounded-xl transition-all cursor-pointer";
      });
      tab.className = "dash-tab px-8 py-2.5 text-sm font-bold bg-[#174fa3] text-white rounded-xl shadow-md transition-all cursor-pointer";
    });
  });

  // 8. Mobile number copy buttons
  document.querySelectorAll(".copy-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const num = e.currentTarget.dataset.phone;
      if (num) {
        navigator.clipboard.writeText(num).then(() => {
          const original = e.currentTarget.innerHTML;
          e.currentTarget.innerHTML = `<span class="text-xs text-emerald-600 font-bold">✓ Copied</span>`;
          setTimeout(() => {
            e.currentTarget.innerHTML = original;
          }, 1500);
        });
      }
    });
  });

  // 9. Interactive India Map Tooltip
  const tooltip = document.getElementById("map-tooltip");
  const statePaths = document.querySelectorAll(".state-path");
  statePaths.forEach(path => {
    path.addEventListener("mouseenter", (e) => {
      const name = path.getAttribute("data-name") || "State";
      const orders = path.getAttribute("data-orders") || "0";
      if (tooltip) {
        tooltip.innerHTML = `<div class="text-[13px] font-bold">${name}</div><div class="text-xs text-slate-300">${orders} ${orders === "1" ? "Order" : "Orders"}</div>`;
        tooltip.style.display = "block";
      }
    });
    path.addEventListener("mousemove", (e) => {
      if (tooltip) {
        tooltip.style.left = (e.pageX + 14) + "px";
        tooltip.style.top = (e.pageY - 28) + "px";
      }
    });
    path.addEventListener("mouseleave", () => {
      if (tooltip) tooltip.style.display = "none";
    });
  });

  // Initial render
  updateSharkshipUI();
});
