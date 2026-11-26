Chart.defaults.font.family = "'Poppins', sans-serif";
// Sharkship Dashboard App Scripts
document.addEventListener("DOMContentLoaded", () => {
  // Sidebar Interactive Behavior
  const sidebar = document.getElementById("sidebar");
  const toggleBtn = document.getElementById("sidebar-toggle-btn");
  const sidebarTextElements = document.querySelectorAll(".sidebar-text");
  const logoExpanded = document.getElementById("logo-expanded");
  const logoCollapsed = document.getElementById("logo-collapsed");
  const chevronIcon = document.getElementById("toggle-chevron");
  
  let isPinned = false; // Whether user clicked the toggle button to lock expanded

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
      if (isPinned) return; // don't collapse if pinned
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

  // Hover to expand / collapse
  if (sidebar) {
    sidebar.addEventListener("mouseenter", () => {
      setSidebarState(true);
    });
    sidebar.addEventListener("mouseleave", () => {
      setSidebarState(false);
    });
  }

  // Toggle button click for manual override
  if (toggleBtn) {
    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      isPinned = !isPinned;
      setSidebarState(isPinned);
    });
  }

  // Initialize in collapsed state with hover open
  setSidebarState(false);

  // Quick Filter Tabs
  const tabs = document.querySelectorAll(".dash-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => {
        t.className = "dash-tab px-6 py-2.5 text-sm font-semibold text-[#174fa3] hover:text-[#0f3c80] hover:bg-white/50 rounded-xl transition-all cursor-pointer";
      });
      tab.className = "dash-tab px-8 py-2.5 text-sm font-bold bg-[#174fa3] text-white rounded-xl shadow-md transition-all cursor-pointer";
    });
  });

  // Mobile number copy buttons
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

  // Interactive India Map Tooltip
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

  // Initialize Charts
  initBusinessOverviewChart();
  initZoneOverviewChart();
  initCourierChart();
});

// 1. Business Overview Chart (Chart.js)
function initBusinessOverviewChart() {
  const ctx = document.getElementById("businessChart");
  if (!ctx) return;

  new Chart(ctx, {
    data: {
      labels: ["20/11/2026", "21/11/2026", "24/11/2026", "26/11/2026"],
      datasets: [
        {
          type: "line",
          label: "Orders Trend",
          data: [4, 1, 1, 1],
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
          label: "Daily Orders",
          data: [4, 1, 1, 1],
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
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "#0f172a",
          titleFont: { size: 13, weight: "bold", family: "Poppins" },
          bodyFont: { size: 13, family: "Poppins" },
          padding: 10,
          cornerRadius: 8
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            font: { size: 12, weight: "600", family: "Poppins" },
            color: "#64748b"
          }
        },
        y: {
          min: 0,
          max: 4,
          ticks: {
            stepSize: 1,
            font: { size: 12, weight: "600", family: "Poppins" },
            color: "#64748b"
          },
          grid: {
            color: "#f1f5f9",
            drawBorder: false
          }
        }
      }
    }
  });
}

// 2. Zone Overview Donut Chart
function initZoneOverviewChart() {
  const ctx = document.getElementById("zoneChart");
  if (!ctx) return;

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

  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Rest Of India: 4"],
      datasets: [{
        data: [100],
        backgroundColor: ["#3b82f6"],
        hoverBackgroundColor: ["#2563eb"],
        borderWidth: 0,
        cutout: "68%"
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function() {
              return " Rest Of India: 4 Orders";
            }
          }
        }
      }
    },
    plugins: [centerTextPlugin]
  });
}

// 3. Courier Metrics Dot / Scatter Chart
function initCourierChart() {
  const ctx = document.getElementById("courierChart");
  if (!ctx) return;

  new Chart(ctx, {
    type: "scatter",
    data: {
      datasets: [
        {
          label: "In Transit",
          data: [{ x: 1, y: 1.0 }],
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
              return ` ${context.dataset.label}: ${context.raw.y === 0 ? "0%" : "2"}`;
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
          max: 2,
          ticks: {
            stepSize: 0.4,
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
