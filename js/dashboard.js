/* ================================================================
   DASHBOARD JAVASCRIPT — Enterprise IMS
   Chart.js configurations and dashboard logic
   ================================================================ */
'use strict';

// ── Role Switcher ──
const roleData = {
  admin: {
    name: 'Admin', avatar: 'AD', role: 'Administrator',
    kpis: [
      { label: 'Total Products',  value: 1247, icon: '📦', class: 'blue',  trend: '+12', trendType: 'positive', accentClass: '' },
      { label: 'Total Warehouses', value: 8,   icon: '🏭', class: 'blue',  trend: '+1',  trendType: 'positive', accentClass: '' },
      { label: 'Total Suppliers', value: 94,   icon: '🤝', class: 'gold',  trend: '+5',  trendType: 'positive', accentClass: 'gold-accent' },
      { label: 'Total Orders',    value: 3820, icon: '🛒', class: 'green', trend: '+8%', trendType: 'positive', accentClass: 'green-accent' },
      { label: 'Revenue (₹L)',    value: 486,  icon: '💰', class: 'green', trend: '+23%',trendType: 'positive', accentClass: 'green-accent' },
      { label: 'Inventory Value', value: 234,  icon: '📊', class: 'blue',  trend: '+4%', trendType: 'positive', accentClass: '' },
      { label: 'Low Stock Alerts',value: 23,   icon: '⚠️', class: 'red',   trend: '+7',  trendType: 'negative', accentClass: 'red-accent' },
      { label: 'Pending POs',     value: 41,   icon: '📋', class: 'gold',  trend: '-3',  trendType: 'positive', accentClass: 'gold-accent' },
    ]
  },
  warehouse: {
    name: 'R. Kumar', avatar: 'WM', role: 'Warehouse Manager',
    kpis: [
      { label: 'My Warehouses',   value: 3,    icon: '🏭', class: 'blue',  trend: '',    trendType: 'neutral',  accentClass: '' },
      { label: 'Total Stock',     value: 28430,icon: '📦', class: 'blue',  trend: '+2%', trendType: 'positive', accentClass: '' },
      { label: 'Low Stock Items', value: 14,   icon: '⚠️', class: 'red',   trend: '+4',  trendType: 'negative', accentClass: 'red-accent' },
      { label: 'Transfers Today', value: 7,    icon: '🔄', class: 'gold',  trend: '',    trendType: 'neutral',  accentClass: 'gold-accent' },
      { label: 'Capacity Used %', value: 73,   icon: '📏', class: 'green', trend: '+3%', trendType: 'neutral',  accentClass: 'green-accent' },
      { label: 'Pending Approvals',value: 5,   icon: '✅', class: 'gold',  trend: '',    trendType: 'neutral',  accentClass: 'gold-accent' },
      { label: 'Stock Movements', value: 142,  icon: '📈', class: 'blue',  trend: 'Today',trendType: 'neutral', accentClass: '' },
      { label: 'Overstock Alerts',value: 3,    icon: '🔴', class: 'red',   trend: '',    trendType: 'neutral',  accentClass: 'red-accent' },
    ]
  },
  supplier: {
    name: 'S. Mehta', avatar: 'SP', role: 'Supplier',
    kpis: [
      { label: 'My Orders',       value: 18,   icon: '📋', class: 'blue',  trend: '+3',  trendType: 'positive', accentClass: '' },
      { label: 'Delivered',       value: 142,  icon: '✅', class: 'green', trend: 'Total',trendType: 'positive',accentClass: 'green-accent' },
      { label: 'In Transit',      value: 5,    icon: '🚚', class: 'gold',  trend: '',    trendType: 'neutral',  accentClass: 'gold-accent' },
      { label: 'My Rating',       value: 4.7,  icon: '⭐', class: 'gold',  trend: '/5',  trendType: 'positive', accentClass: 'gold-accent' },
      { label: 'Products Listed', value: 63,   icon: '📦', class: 'blue',  trend: '',    trendType: 'neutral',  accentClass: '' },
      { label: 'Pending Payment', value: 3,    icon: '💳', class: 'red',   trend: '',    trendType: 'negative', accentClass: 'red-accent' },
      { label: 'Avg Delivery Days',value: 3.2, icon: '📅', class: 'green', trend: '-0.3',trendType: 'positive', accentClass: 'green-accent' },
      { label: 'Cancelled POs',   value: 2,    icon: '❌', class: 'red',   trend: 'This Month',trendType: 'neutral',accentClass: 'red-accent' },
    ]
  },
  exec: {
    name: 'P. Sharma', avatar: 'IE', role: 'Inventory Executive',
    kpis: [
      { label: 'Total SKUs',      value: 1247, icon: '🏷️', class: 'blue',  trend: '',    trendType: 'neutral',  accentClass: '' },
      { label: 'Stock-In Today',  value: 234,  icon: '📥', class: 'green', trend: 'Units',trendType: 'positive',accentClass: 'green-accent' },
      { label: 'Stock-Out Today', value: 187,  icon: '📤', class: 'red',   trend: 'Units',trendType: 'neutral',  accentClass: 'red-accent' },
      { label: 'Adjustments',     value: 12,   icon: '🔧', class: 'gold',  trend: 'Today',trendType: 'neutral', accentClass: 'gold-accent' },
      { label: 'Low Stock Items', value: 23,   icon: '⚠️', class: 'red',   trend: 'Reorder',trendType: 'negative',accentClass: 'red-accent' },
      { label: 'Audit Pending',   value: 4,    icon: '📝', class: 'gold',  trend: '',    trendType: 'neutral',  accentClass: 'gold-accent' },
      { label: 'Inventory Value', value: 2340, icon: '💰', class: 'green', trend: '₹L',  trendType: 'positive', accentClass: 'green-accent' },
      { label: 'Expired Items',   value: 0,    icon: '🗓️', class: 'green', trend: '✓',   trendType: 'positive', accentClass: 'green-accent' },
    ]
  },
  customer: {
    name: 'A. Gupta', avatar: 'CU', role: 'Customer',
    kpis: [
      { label: 'My Orders',       value: 34,   icon: '🛒', class: 'blue',  trend: 'Total',trendType: 'neutral',  accentClass: '' },
      { label: 'Active Orders',   value: 3,    icon: '⏳', class: 'gold',  trend: '',    trendType: 'neutral',  accentClass: 'gold-accent' },
      { label: 'Delivered',       value: 29,   icon: '✅', class: 'green', trend: '',    trendType: 'positive', accentClass: 'green-accent' },
      { label: 'In Shipment',     value: 2,    icon: '🚚', class: 'blue',  trend: '',    trendType: 'neutral',  accentClass: '' },
      { label: 'Total Spent (₹K)',value: 147,  icon: '💰', class: 'green', trend: '',    trendType: 'positive', accentClass: 'green-accent' },
      { label: 'Returns',         value: 1,    icon: '↩️', class: 'red',   trend: '',    trendType: 'neutral',  accentClass: 'red-accent' },
      { label: 'Pending Review',  value: 5,    icon: '⭐', class: 'gold',  trend: '',    trendType: 'neutral',  accentClass: 'gold-accent' },
      { label: 'Saved Items',     value: 12,   icon: '🔖', class: 'blue',  trend: '',    trendType: 'neutral',  accentClass: '' },
    ]
  }
};

let currentRole = 'admin';
let charts = {};

function renderKPIs(role) {
  const data = roleData[role];
  const grid = document.getElementById('kpiGrid');
  if (!grid) return;
  grid.innerHTML = data.kpis.map(k => `
    <div class="dash-kpi-card ${k.accentClass}">
      <div class="dash-kpi-top">
        <div class="dash-kpi-icon ${k.class}">${k.icon}</div>
        <div class="dash-kpi-trend ${k.trendType}">${k.trend}</div>
      </div>
      <div class="dash-kpi-value" data-counter data-target="${k.value}" ${k.label.includes('%') || k.label.includes('Rating') ? 'data-decimals="1"' : ''}>${k.value.toLocaleString()}</div>
      <div class="dash-kpi-label">${k.label}</div>
    </div>
  `).join('');
  // Animate counters
  grid.querySelectorAll('[data-counter]').forEach(el => {
    const target = parseFloat(el.dataset.target);
    const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();
    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = decimals > 0 ? (eased * target).toFixed(decimals) : Math.floor(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
  // Update sidebar user
  const avatar = document.getElementById('sidebarAvatar');
  const name = document.getElementById('sidebarName');
  const roleEl = document.getElementById('sidebarRole');
  if (avatar) avatar.textContent = data.avatar;
  if (name) name.textContent = data.name;
  if (roleEl) roleEl.textContent = data.role;
}

// ── Chart.js Configurations ──
const chartColors = {
  blue: 'rgba(37,99,235,0.85)',
  blueLight: 'rgba(37,99,235,0.15)',
  red: 'rgba(192,57,43,0.85)',
  redLight: 'rgba(192,57,43,0.15)',
  green: 'rgba(16,185,129,0.85)',
  greenLight: 'rgba(16,185,129,0.15)',
  gold: 'rgba(245,158,11,0.85)',
  goldLight: 'rgba(245,158,11,0.15)',
  purple: 'rgba(139,92,246,0.85)',
};

const defaultOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: {
        font: { family: 'Inter', size: 12 },
        color: '#6b7280',
        padding: 16,
        usePointStyle: true,
        pointStyleWidth: 10,
      }
    },
    tooltip: {
      backgroundColor: 'rgba(15,32,68,0.95)',
      titleColor: '#fff',
      bodyColor: 'rgba(255,255,255,0.75)',
      borderColor: 'rgba(37,99,235,0.4)',
      borderWidth: 1,
      padding: 12,
      cornerRadius: 10,
      titleFont: { family: 'Inter', size: 13, weight: '700' },
      bodyFont: { family: 'Inter', size: 12 },
    }
  },
  scales: {
    x: {
      grid: { color: 'rgba(0,0,0,0.04)', drawBorder: false },
      ticks: { color: '#9ca3af', font: { family: 'Inter', size: 11 } }
    },
    y: {
      grid: { color: 'rgba(0,0,0,0.04)', drawBorder: false },
      ticks: { color: '#9ca3af', font: { family: 'Inter', size: 11 } }
    }
  }
};

const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function initCharts() {
  Chart.defaults.font.family = 'Inter';

  // ── Monthly Sales Chart ──
  const salesCtx = document.getElementById('salesChart');
  if (salesCtx) {
    charts.sales = new Chart(salesCtx, {
      type: 'bar',
      data: {
        labels: months,
        datasets: [{
          label: 'Revenue (₹L)',
          data: [28, 35, 32, 41, 38, 47, 43, 52, 48, 58, 62, 71],
          backgroundColor: months.map((_, i) => i === 11 ? chartColors.blue : 'rgba(37,99,235,0.7)'),
          borderRadius: 6,
          borderSkipped: false,
        }, {
          label: 'Orders',
          data: [180, 220, 195, 260, 240, 310, 285, 340, 315, 380, 410, 460],
          backgroundColor: chartColors.redLight,
          borderColor: chartColors.red,
          borderWidth: 2,
          type: 'line',
          tension: 0.4,
          fill: true,
          yAxisID: 'y1',
          pointBackgroundColor: chartColors.red,
          pointRadius: 4,
        }]
      },
      options: {
        ...defaultOptions,
        scales: {
          x: defaultOptions.scales.x,
          y: { ...defaultOptions.scales.y, position: 'left' },
          y1: {
            position: 'right',
            grid: { drawOnChartArea: false },
            ticks: { color: '#9ca3af', font: { family: 'Inter', size: 11 } }
          }
        }
      }
    });
  }

  // ── Inventory Trend (Line) ──
  const invCtx = document.getElementById('inventoryChart');
  if (invCtx) {
    const gradient = invCtx.getContext('2d').createLinearGradient(0, 0, 0, 220);
    gradient.addColorStop(0, 'rgba(37,99,235,0.35)');
    gradient.addColorStop(1, 'rgba(37,99,235,0.01)');
    charts.inventory = new Chart(invCtx, {
      type: 'line',
      data: {
        labels: months,
        datasets: [{
          label: 'Stock Value (₹L)',
          data: [210, 225, 218, 240, 235, 252, 248, 265, 255, 272, 268, 284],
          borderColor: chartColors.blue,
          backgroundColor: gradient,
          tension: 0.4,
          fill: true,
          pointBackgroundColor: chartColors.blue,
          pointRadius: 5,
          pointHoverRadius: 8,
          borderWidth: 3,
        }, {
          label: 'Reorder Points',
          data: [50,50,50,50,50,50,50,50,50,50,50,50],
          borderColor: 'rgba(192,57,43,0.5)',
          borderDash: [6,4],
          tension: 0,
          fill: false,
          pointRadius: 0,
          borderWidth: 2,
        }]
      },
      options: { ...defaultOptions }
    });
  }

  // ── Product Demand (Doughnut) ──
  const demandCtx = document.getElementById('demandChart');
  if (demandCtx) {
    charts.demand = new Chart(demandCtx, {
      type: 'doughnut',
      data: {
        labels: ['Electronics', 'Clothing', 'Food & Beverage', 'Machinery', 'Furniture', 'Chemicals'],
        datasets: [{
          data: [28, 22, 18, 15, 10, 7],
          backgroundColor: [
            'rgba(37,99,235,0.85)', 'rgba(192,57,43,0.85)', 'rgba(16,185,129,0.85)',
            'rgba(245,158,11,0.85)', 'rgba(139,92,246,0.85)', 'rgba(6,182,212,0.85)'
          ],
          borderWidth: 3,
          borderColor: '#ffffff',
          hoverOffset: 8,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              font: { family: 'Inter', size: 11 },
              color: '#6b7280',
              padding: 12,
              usePointStyle: true,
              pointStyleWidth: 8,
            }
          },
          tooltip: defaultOptions.plugins.tooltip,
        }
      }
    });
  }

  // ── Warehouse Utilization (Radar) ──
  const warehouseCtx = document.getElementById('warehouseChart');
  if (warehouseCtx) {
    charts.warehouse = new Chart(warehouseCtx, {
      type: 'radar',
      data: {
        labels: ['WH-Delhi', 'WH-Mumbai', 'WH-Bangalore', 'WH-Chennai', 'WH-Hyderabad', 'WH-Pune', 'WH-Kolkata', 'WH-Ahmedabad'],
        datasets: [{
          label: 'Utilization %',
          data: [78, 85, 62, 91, 73, 67, 88, 55],
          borderColor: chartColors.blue,
          backgroundColor: 'rgba(37,99,235,0.15)',
          pointBackgroundColor: chartColors.blue,
          pointRadius: 5,
          borderWidth: 2,
        }, {
          label: 'Target %',
          data: [80, 80, 80, 80, 80, 80, 80, 80],
          borderColor: chartColors.red,
          backgroundColor: 'rgba(192,57,43,0.05)',
          borderDash: [5,4],
          pointRadius: 0,
          borderWidth: 2,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: defaultOptions.plugins.legend, tooltip: defaultOptions.plugins.tooltip },
        scales: {
          r: {
            grid: { color: 'rgba(0,0,0,0.06)' },
            ticks: { color: '#9ca3af', font: { size: 10, family: 'Inter' }, backdropColor: 'transparent', stepSize: 20 },
            pointLabels: { color: '#6b7280', font: { size: 10, family: 'Inter' } },
            min: 0, max: 100,
          }
        }
      }
    });
  }

  // ── Supplier Performance (Horizontal Bar) ──
  const supplierCtx = document.getElementById('supplierChart');
  if (supplierCtx) {
    charts.supplier = new Chart(supplierCtx, {
      type: 'bar',
      data: {
        labels: ['TechSource Ltd', 'GlobalSupply Co', 'PrimeParts Inc', 'SwiftLogistics', 'EcoGoods Corp', 'MegaDistrib'],
        datasets: [{
          label: 'On-Time Delivery %',
          data: [94, 87, 91, 78, 96, 82],
          backgroundColor: [
            'rgba(16,185,129,0.85)', 'rgba(37,99,235,0.85)', 'rgba(16,185,129,0.85)',
            'rgba(245,158,11,0.85)', 'rgba(16,185,129,0.85)', 'rgba(37,99,235,0.85)'
          ],
          borderRadius: 5,
          borderSkipped: false,
        }]
      },
      options: {
        ...defaultOptions,
        indexAxis: 'y',
        scales: {
          x: { ...defaultOptions.scales.x, max: 100, ticks: { ...defaultOptions.scales.x.ticks, callback: v => v + '%' } },
          y: { ...defaultOptions.scales.y }
        }
      }
    });
  }

  // ── Revenue Trend (Area) ──
  const revenueCtx = document.getElementById('revenueChart');
  if (revenueCtx) {
    const ctx2d = revenueCtx.getContext('2d');
    const grad1 = ctx2d.createLinearGradient(0, 0, 0, 200);
    grad1.addColorStop(0, 'rgba(37,99,235,0.5)');
    grad1.addColorStop(1, 'rgba(37,99,235,0.01)');
    const grad2 = ctx2d.createLinearGradient(0, 0, 0, 200);
    grad2.addColorStop(0, 'rgba(192,57,43,0.4)');
    grad2.addColorStop(1, 'rgba(192,57,43,0.01)');
    charts.revenue = new Chart(revenueCtx, {
      type: 'line',
      data: {
        labels: months,
        datasets: [{
          label: 'Revenue',
          data: [28, 35, 32, 41, 38, 47, 43, 52, 48, 58, 62, 71],
          borderColor: chartColors.blue,
          backgroundColor: grad1,
          tension: 0.4, fill: true,
          pointRadius: 4, pointBackgroundColor: chartColors.blue,
          borderWidth: 2.5,
        }, {
          label: 'Expenses',
          data: [18, 22, 20, 27, 24, 31, 28, 33, 30, 37, 39, 44],
          borderColor: chartColors.red,
          backgroundColor: grad2,
          tension: 0.4, fill: true,
          pointRadius: 4, pointBackgroundColor: chartColors.red,
          borderWidth: 2.5,
        }]
      },
      options: { ...defaultOptions }
    });
  }

  // ── Forecast Chart ──
  const forecastCtx = document.getElementById('forecastChart');
  if (forecastCtx) {
    charts.forecast = new Chart(forecastCtx, {
      type: 'line',
      data: {
        labels: [...months.slice(6), 'Jan*', 'Feb*', 'Mar*', 'Apr*', 'May*', 'Jun*'],
        datasets: [{
          label: 'Actual Demand',
          data: [310, 285, 340, 315, 380, 410, null, null, null, null, null, null],
          borderColor: chartColors.blue,
          backgroundColor: 'rgba(37,99,235,0.1)',
          tension: 0.4, fill: true,
          pointRadius: 5, pointBackgroundColor: chartColors.blue,
          borderWidth: 2.5,
        }, {
          label: 'Forecast (XGBoost)',
          data: [null, null, null, null, null, 405, 435, 468, 445, 492, 518, 541],
          borderColor: chartColors.gold,
          borderDash: [6, 4],
          backgroundColor: 'rgba(245,158,11,0.08)',
          tension: 0.4, fill: true,
          pointRadius: 5, pointBackgroundColor: chartColors.gold,
          borderWidth: 2.5,
        }, {
          label: 'Upper Bound',
          data: [null,null,null,null,null, 425, 460, 495, 472, 520, 548, 575],
          borderColor: 'rgba(245,158,11,0.3)',
          borderDash: [3, 3],
          tension: 0.4, fill: false,
          pointRadius: 0, borderWidth: 1.5,
        }, {
          label: 'Lower Bound',
          data: [null,null,null,null,null, 385, 410, 441, 418, 464, 488, 507],
          borderColor: 'rgba(245,158,11,0.3)',
          borderDash: [3, 3],
          tension: 0.4, fill: '-1',
          backgroundColor: 'rgba(245,158,11,0.04)',
          pointRadius: 0, borderWidth: 1.5,
        }]
      },
      options: { ...defaultOptions }
    });
  }
}

// ── Period Switcher for Charts ──
function initPeriodSwitcher() {
  document.querySelectorAll('.period-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.chart-period-selector');
      group.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      // Here you'd update chart data based on period
      const period = btn.dataset.period;
      const chartId = btn.closest('.chart-card').querySelector('canvas')?.id;
      updateChartPeriod(chartId, period);
    });
  });
}

function updateChartPeriod(chartId, period) {
  const chart = charts[chartId?.replace('Chart', '')];
  if (!chart) return;
  const dataMap = {
    '7d':  { labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], sales: [8.2, 9.1, 7.8, 11.3, 10.5, 14.2, 12.8] },
    '1m':  { labels: ['W1','W2','W3','W4'], sales: [42, 51, 47, 58] },
    '1y':  { labels: months, sales: [28,35,32,41,38,47,43,52,48,58,62,71] },
    'all': { labels: ['2021','2022','2023','2024','2025'], sales: [148,215,287,356,486] },
  };
  const d = dataMap[period] || dataMap['1y'];
  if (chart.data.labels) {
    chart.data.labels = d.labels;
    chart.data.datasets[0].data = d.sales;
    chart.update('active');
  }
}

// ── Role buttons ──
function initRoleButtons() {
  document.querySelectorAll('.role-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentRole = btn.dataset.role;
      renderKPIs(currentRole);
    });
  });
}

// ── Sidebar toggle (mobile) ──
function initSidebarToggle() {
  const btn = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('dashSidebar');
  if (btn && sidebar) {
    btn.addEventListener('click', () => sidebar.classList.toggle('sidebar-open'));
    document.addEventListener('click', e => {
      if (!sidebar.contains(e.target) && !btn.contains(e.target)) {
        sidebar.classList.remove('sidebar-open');
      }
    });
  }
}

// ── Sidebar active link ──
function initSidebarLinks() {
  document.querySelectorAll('.sidebar-link').forEach(link => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
}

// ── Alert rows live animation ──
function initAlertBlink() {
  const indicators = document.querySelectorAll('.alert-indicator.critical');
  indicators.forEach(el => {
    setInterval(() => {
      el.style.opacity = el.style.opacity === '0.2' ? '1' : '0.2';
    }, 800);
  });
}

// ── Init all ──
document.addEventListener('DOMContentLoaded', () => {
  renderKPIs('admin');
  initCharts();
  initPeriodSwitcher();
  initRoleButtons();
  initSidebarToggle();
  initSidebarLinks();
  initAlertBlink();
});
