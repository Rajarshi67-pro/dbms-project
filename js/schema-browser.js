/* ================================================================
   SCHEMA BROWSER JAVASCRIPT
   ================================================================ */
'use strict';

const schemaData = {
  tables: [
    {
      name: 'USERS',
      category: 'auth',
      description: 'System users with authentication and role information',
      columns: [
        { name: 'USER_ID',       type: 'NUMBER',        constraints: 'PRIMARY KEY',          nullable: false },
        { name: 'FULL_NAME',     type: 'VARCHAR2(100)',  constraints: 'NOT NULL',              nullable: false },
        { name: 'EMAIL',         type: 'VARCHAR2(150)',  constraints: 'UNIQUE NOT NULL',       nullable: false },
        { name: 'PASSWORD_HASH', type: 'VARCHAR2(255)',  constraints: 'NOT NULL',              nullable: false },
        { name: 'PHONE',         type: 'VARCHAR2(20)',   constraints: '',                      nullable: true },
        { name: 'ROLE',          type: 'VARCHAR2(20)',   constraints: "CHECK IN ('ADMIN','USER')", nullable: true },
        { name: 'STATUS',        type: 'VARCHAR2(20)',   constraints: "DEFAULT 'ACTIVE'",      nullable: true },
        { name: 'CREATED_AT',    type: 'DATE',           constraints: 'DEFAULT SYSDATE',       nullable: true },
      ],
      related: ['ORDERS', 'AUDIT_LOGS'],
      sequences: ['USER_SEQ'],
    },
    {
      name: 'PRODUCTS',
      category: 'inventory',
      description: 'Master product catalog with SKU, barcode, pricing and stock information',
      columns: [
        { name: 'PRODUCT_ID',   type: 'NUMBER',        constraints: 'PRIMARY KEY',            nullable: false },
        { name: 'PRODUCT_NAME', type: 'VARCHAR2(200)', constraints: 'NOT NULL',               nullable: false },
        { name: 'CATEGORY_ID',  type: 'NUMBER',        constraints: 'FK → PRODUCT_CATEGORIES',nullable: true },
        { name: 'SKU',          type: 'VARCHAR2(100)', constraints: 'UNIQUE',                 nullable: true },
        { name: 'BARCODE',      type: 'VARCHAR2(100)', constraints: 'UNIQUE',                 nullable: true },
        { name: 'DESCRIPTION',  type: 'VARCHAR2(500)', constraints: '',                       nullable: true },
        { name: 'UNIT_PRICE',   type: 'NUMBER(12,2)',  constraints: '',                       nullable: true },
        { name: 'STOCK_QTY',    type: 'NUMBER',        constraints: 'DEFAULT 0',              nullable: true },
        { name: 'REORDER_LEVEL',type: 'NUMBER',        constraints: 'DEFAULT 10',             nullable: true },
        { name: 'WAREHOUSE_ID', type: 'NUMBER',        constraints: 'FK → WAREHOUSES',        nullable: true },
        { name: 'CREATED_AT',   type: 'DATE',          constraints: 'DEFAULT SYSDATE',        nullable: true },
      ],
      related: ['PRODUCT_CATEGORIES', 'WAREHOUSES', 'STOCK_MOVEMENTS', 'ORDER_ITEMS', 'PRODUCT_SUPPLIERS', 'INVENTORY_ALERTS', 'DEMAND_FORECASTS'],
      sequences: ['PRODUCT_SEQ'],
    },
    {
      name: 'PRODUCT_CATEGORIES',
      category: 'inventory',
      description: 'Product category hierarchy for organizing the product catalog',
      columns: [
        { name: 'CATEGORY_ID',  type: 'NUMBER',        constraints: 'PRIMARY KEY', nullable: false },
        { name: 'CATEGORY_NAME',type: 'VARCHAR2(100)', constraints: 'NOT NULL',    nullable: false },
      ],
      related: ['PRODUCTS'],
      sequences: ['CATEGORY_SEQ'],
    },
    {
      name: 'WAREHOUSES',
      category: 'warehouse',
      description: 'Warehouse locations with manager and contact information',
      columns: [
        { name: 'WAREHOUSE_ID',   type: 'NUMBER',        constraints: 'PRIMARY KEY', nullable: false },
        { name: 'WAREHOUSE_NAME', type: 'VARCHAR2(100)', constraints: 'NOT NULL',    nullable: false },
        { name: 'LOCATION',       type: 'VARCHAR2(200)', constraints: '',            nullable: true },
        { name: 'MANAGER_NAME',   type: 'VARCHAR2(100)', constraints: '',            nullable: true },
        { name: 'CONTACT_NUMBER', type: 'VARCHAR2(20)',  constraints: '',            nullable: true },
        { name: 'CREATED_AT',     type: 'DATE',          constraints: 'DEFAULT SYSDATE', nullable: true },
      ],
      related: ['PRODUCTS', 'STOCK_TRANSFERS'],
      sequences: ['WAREHOUSE_SEQ'],
    },
    {
      name: 'SUPPLIERS',
      category: 'supplier',
      description: 'Supplier master with contact, location, and performance rating',
      columns: [
        { name: 'SUPPLIER_ID',   type: 'NUMBER',        constraints: 'PRIMARY KEY', nullable: false },
        { name: 'SUPPLIER_NAME', type: 'VARCHAR2(150)', constraints: 'NOT NULL',    nullable: false },
        { name: 'EMAIL',         type: 'VARCHAR2(150)', constraints: '',            nullable: true },
        { name: 'PHONE',         type: 'VARCHAR2(20)',  constraints: '',            nullable: true },
        { name: 'ADDRESS',       type: 'VARCHAR2(300)', constraints: '',            nullable: true },
        { name: 'CITY',          type: 'VARCHAR2(100)', constraints: '',            nullable: true },
        { name: 'COUNTRY',       type: 'VARCHAR2(100)', constraints: '',            nullable: true },
        { name: 'RATING',        type: 'NUMBER(2,1)',   constraints: '',            nullable: true },
        { name: 'CREATED_AT',    type: 'DATE',          constraints: 'DEFAULT SYSDATE', nullable: true },
      ],
      related: ['PURCHASE_ORDERS', 'PRODUCT_SUPPLIERS'],
      sequences: ['SUPPLIER_SEQ'],
    },
    {
      name: 'PURCHASE_ORDERS',
      category: 'purchase',
      description: 'Purchase orders from suppliers with approval workflow tracking',
      columns: [
        { name: 'PURCHASE_ORDER_ID', type: 'NUMBER',       constraints: 'PRIMARY KEY',  nullable: false },
        { name: 'SUPPLIER_ID',       type: 'NUMBER',       constraints: 'FK → SUPPLIERS',nullable: true },
        { name: 'ORDER_DATE',        type: 'DATE',         constraints: 'DEFAULT SYSDATE',nullable: true },
        { name: 'EXPECTED_DELIVERY', type: 'DATE',         constraints: '',             nullable: true },
        { name: 'STATUS',            type: 'VARCHAR2(50)', constraints: '',             nullable: true },
      ],
      related: ['SUPPLIERS', 'PURCHASE_ORDER_ITEMS'],
      sequences: ['PURCHASE_ORDER_SEQ'],
    },
    {
      name: 'PURCHASE_ORDER_ITEMS',
      category: 'purchase',
      description: 'Line items for each purchase order with quantity and pricing',
      columns: [
        { name: 'ITEM_ID',           type: 'NUMBER',        constraints: 'PRIMARY KEY',           nullable: false },
        { name: 'PURCHASE_ORDER_ID', type: 'NUMBER',        constraints: 'FK → PURCHASE_ORDERS',  nullable: true },
        { name: 'PRODUCT_ID',        type: 'NUMBER',        constraints: 'FK → PRODUCTS',         nullable: true },
        { name: 'QUANTITY',          type: 'NUMBER',        constraints: '',                      nullable: true },
        { name: 'UNIT_PRICE',        type: 'NUMBER(12,2)',  constraints: '',                      nullable: true },
      ],
      related: ['PURCHASE_ORDERS', 'PRODUCTS'],
      sequences: [],
    },
    {
      name: 'ORDERS',
      category: 'sales',
      description: 'Customer orders with status tracking and total amount',
      columns: [
        { name: 'ORDER_ID',     type: 'NUMBER',        constraints: 'PRIMARY KEY',  nullable: false },
        { name: 'USER_ID',      type: 'NUMBER',        constraints: 'FK → USERS',   nullable: true },
        { name: 'ORDER_DATE',   type: 'DATE',          constraints: 'DEFAULT SYSDATE', nullable: true },
        { name: 'STATUS',       type: 'VARCHAR2(50)',  constraints: '',             nullable: true },
        { name: 'TOTAL_AMOUNT', type: 'NUMBER(12,2)', constraints: '',             nullable: true },
      ],
      related: ['USERS', 'ORDER_ITEMS', 'SHIPMENTS'],
      sequences: ['ORDER_SEQ'],
    },
    {
      name: 'ORDER_ITEMS',
      category: 'sales',
      description: 'Line items for each customer order',
      columns: [
        { name: 'ORDER_ITEM_ID', type: 'NUMBER',       constraints: 'PRIMARY KEY',    nullable: false },
        { name: 'ORDER_ID',      type: 'NUMBER',       constraints: 'FK → ORDERS',    nullable: true },
        { name: 'PRODUCT_ID',    type: 'NUMBER',       constraints: 'FK → PRODUCTS',  nullable: true },
        { name: 'QUANTITY',      type: 'NUMBER',       constraints: '',               nullable: true },
        { name: 'UNIT_PRICE',    type: 'NUMBER(12,2)', constraints: '',               nullable: true },
      ],
      related: ['ORDERS', 'PRODUCTS'],
      sequences: ['ORDER_ITEM_SEQ'],
    },
    {
      name: 'SHIPMENTS',
      category: 'sales',
      description: 'Shipment tracking for customer orders',
      columns: [
        { name: 'SHIPMENT_ID',     type: 'NUMBER',        constraints: 'PRIMARY KEY',  nullable: false },
        { name: 'ORDER_ID',        type: 'NUMBER',        constraints: 'FK → ORDERS',  nullable: true },
        { name: 'SHIPMENT_DATE',   type: 'DATE',          constraints: '',             nullable: true },
        { name: 'DELIVERY_DATE',   type: 'DATE',          constraints: '',             nullable: true },
        { name: 'STATUS',          type: 'VARCHAR2(50)',  constraints: '',             nullable: true },
        { name: 'TRACKING_NUMBER', type: 'VARCHAR2(100)', constraints: '',             nullable: true },
      ],
      related: ['ORDERS'],
      sequences: [],
    },
    {
      name: 'STOCK_MOVEMENTS',
      category: 'inventory',
      description: 'All stock-in and stock-out movements; auto-updates PRODUCTS.STOCK_QTY via trigger',
      columns: [
        { name: 'MOVEMENT_ID',   type: 'NUMBER',        constraints: 'PRIMARY KEY',         nullable: false },
        { name: 'PRODUCT_ID',    type: 'NUMBER',        constraints: 'FK → PRODUCTS',       nullable: true },
        { name: 'MOVEMENT_TYPE', type: 'VARCHAR2(20)',  constraints: "CHECK IN ('IN','OUT')",nullable: false },
        { name: 'QUANTITY',      type: 'NUMBER',        constraints: '',                    nullable: true },
        { name: 'MOVEMENT_DATE', type: 'DATE',          constraints: 'DEFAULT SYSDATE',     nullable: true },
        { name: 'REMARKS',       type: 'VARCHAR2(300)', constraints: '',                    nullable: true },
      ],
      related: ['PRODUCTS'],
      sequences: ['STOCK_MOVEMENT_SEQ'],
      triggers: ['TRG_STOCK_UPDATE → auto-updates PRODUCTS.STOCK_QTY'],
    },
    {
      name: 'STOCK_TRANSFERS',
      category: 'warehouse',
      description: 'Inventory transfer records between warehouses',
      columns: [
        { name: 'TRANSFER_ID',     type: 'NUMBER',       constraints: 'PRIMARY KEY',         nullable: false },
        { name: 'FROM_WAREHOUSE',  type: 'NUMBER',       constraints: 'FK → WAREHOUSES',     nullable: true },
        { name: 'TO_WAREHOUSE',    type: 'NUMBER',       constraints: 'FK → WAREHOUSES',     nullable: true },
        { name: 'PRODUCT_ID',      type: 'NUMBER',       constraints: 'FK → PRODUCTS',       nullable: true },
        { name: 'QUANTITY',        type: 'NUMBER',       constraints: '',                    nullable: true },
        { name: 'TRANSFER_DATE',   type: 'DATE',         constraints: 'DEFAULT SYSDATE',     nullable: true },
        { name: 'STATUS',          type: 'VARCHAR2(50)', constraints: '',                    nullable: true },
      ],
      related: ['WAREHOUSES', 'PRODUCTS'],
      sequences: [],
    },
    {
      name: 'INVENTORY_ALERTS',
      category: 'alerts',
      description: 'Auto-generated alerts for low stock, overstock, and expiry events',
      columns: [
        { name: 'ALERT_ID',   type: 'NUMBER',        constraints: 'PRIMARY KEY',   nullable: false },
        { name: 'PRODUCT_ID', type: 'NUMBER',        constraints: 'FK → PRODUCTS', nullable: true },
        { name: 'ALERT_TYPE', type: 'VARCHAR2(50)',  constraints: '',              nullable: true },
        { name: 'MESSAGE',    type: 'VARCHAR2(300)', constraints: '',              nullable: true },
        { name: 'ALERT_DATE', type: 'DATE',          constraints: 'DEFAULT SYSDATE', nullable: true },
      ],
      related: ['PRODUCTS'],
      sequences: ['INVENTORY_ALERT_SEQ'],
      triggers: ['TRG_LOW_STOCK → fires when STOCK_QTY < REORDER_LEVEL'],
    },
    {
      name: 'DEMAND_FORECASTS',
      category: 'forecast',
      description: 'AI-generated demand forecasts per product per month from FastAPI microservice',
      columns: [
        { name: 'FORECAST_ID',     type: 'NUMBER',       constraints: 'PRIMARY KEY',   nullable: false },
        { name: 'PRODUCT_ID',      type: 'NUMBER',       constraints: 'FK → PRODUCTS', nullable: true },
        { name: 'FORECAST_MONTH',  type: 'VARCHAR2(20)', constraints: '',              nullable: true },
        { name: 'PREDICTED_DEMAND',type: 'NUMBER',       constraints: '',              nullable: true },
        { name: 'GENERATED_ON',    type: 'DATE',         constraints: 'DEFAULT SYSDATE', nullable: true },
      ],
      related: ['PRODUCTS'],
      sequences: [],
    },
    {
      name: 'AUDIT_LOGS',
      category: 'admin',
      description: 'Comprehensive audit trail for all user actions and system events',
      columns: [
        { name: 'LOG_ID',      type: 'NUMBER',        constraints: 'PRIMARY KEY', nullable: false },
        { name: 'USER_ID',     type: 'NUMBER',        constraints: 'FK → USERS', nullable: true },
        { name: 'ACTION',      type: 'VARCHAR2(200)', constraints: '',           nullable: true },
        { name: 'ACTION_DATE', type: 'DATE',          constraints: 'DEFAULT SYSDATE', nullable: true },
      ],
      related: ['USERS'],
      sequences: [],
    },
    {
      name: 'PRODUCT_SUPPLIERS',
      category: 'supplier',
      description: 'Many-to-many relationship between products and their suppliers',
      columns: [
        { name: 'PRODUCT_ID',  type: 'NUMBER', constraints: 'FK → PRODUCTS',  nullable: false },
        { name: 'SUPPLIER_ID', type: 'NUMBER', constraints: 'FK → SUPPLIERS', nullable: false },
      ],
      related: ['PRODUCTS', 'SUPPLIERS'],
      sequences: [],
    },
  ],

  views: [
    {
      name: 'INVENTORY_SUMMARY',
      definition: `SELECT P.PRODUCT_ID, P.PRODUCT_NAME, P.STOCK_QTY,
  P.REORDER_LEVEL, W.WAREHOUSE_NAME
FROM PRODUCTS P
JOIN WAREHOUSES W ON P.WAREHOUSE_ID = W.WAREHOUSE_ID`,
      description: 'Consolidated inventory view joining products with warehouse names'
    },
    {
      name: 'SUPPLIER_PERFORMANCE_VIEW',
      definition: `SELECT S.SUPPLIER_ID, S.SUPPLIER_NAME, S.RATING,
  COUNT(PO.PURCHASE_ORDER_ID) AS TOTAL_ORDERS,
  SUM(CASE WHEN PO.STATUS = 'DELIVERED' THEN 1 ELSE 0 END) AS DELIVERED,
  ROUND(SUM(CASE WHEN PO.STATUS = 'DELIVERED' THEN 1 ELSE 0 END) * 100.0
        / NULLIF(COUNT(PO.PURCHASE_ORDER_ID),0), 2) AS DELIVERY_RATE_PCT
FROM SUPPLIERS S
LEFT JOIN PURCHASE_ORDERS PO ON S.SUPPLIER_ID = PO.SUPPLIER_ID
GROUP BY S.SUPPLIER_ID, S.SUPPLIER_NAME, S.RATING`,
      description: 'Supplier performance metrics with delivery rate calculation'
    },
    {
      name: 'SALES_ANALYTICS_VIEW',
      definition: `SELECT TO_CHAR(O.ORDER_DATE,'YYYY-MM') AS MONTH,
  COUNT(O.ORDER_ID) AS TOTAL_ORDERS,
  SUM(O.TOTAL_AMOUNT) AS MONTHLY_REVENUE,
  COUNT(DISTINCT O.USER_ID) AS UNIQUE_CUSTOMERS
FROM ORDERS O
WHERE O.STATUS = 'DELIVERED'
GROUP BY TO_CHAR(O.ORDER_DATE,'YYYY-MM')
ORDER BY 1`,
      description: 'Monthly sales analytics with revenue and customer metrics'
    },
  ],

  triggers: [
    {
      name: 'TRG_STOCK_UPDATE',
      table: 'STOCK_MOVEMENTS',
      event: 'AFTER INSERT',
      description: 'Automatically updates PRODUCTS.STOCK_QTY when stock movements are recorded',
      code: `CREATE OR REPLACE TRIGGER TRG_STOCK_UPDATE
AFTER INSERT ON STOCK_MOVEMENTS
FOR EACH ROW
BEGIN
  IF :NEW.MOVEMENT_TYPE = 'IN' THEN
    UPDATE PRODUCTS
    SET STOCK_QTY = STOCK_QTY + :NEW.QUANTITY
    WHERE PRODUCT_ID = :NEW.PRODUCT_ID;
  ELSIF :NEW.MOVEMENT_TYPE = 'OUT' THEN
    UPDATE PRODUCTS
    SET STOCK_QTY = STOCK_QTY - :NEW.QUANTITY
    WHERE PRODUCT_ID = :NEW.PRODUCT_ID;
  END IF;
END;
/`
    },
    {
      name: 'TRG_LOW_STOCK',
      table: 'PRODUCTS',
      event: 'AFTER UPDATE OF STOCK_QTY',
      description: 'Fires when product stock drops below reorder level, inserts into INVENTORY_ALERTS',
      code: `CREATE OR REPLACE TRIGGER TRG_LOW_STOCK
AFTER UPDATE OF STOCK_QTY ON PRODUCTS
FOR EACH ROW
WHEN (NEW.STOCK_QTY < NEW.REORDER_LEVEL)
BEGIN
  INSERT INTO INVENTORY_ALERTS (
    ALERT_ID, PRODUCT_ID, ALERT_TYPE, MESSAGE, ALERT_DATE
  ) VALUES (
    INVENTORY_ALERT_SEQ.NEXTVAL,
    :NEW.PRODUCT_ID,
    'LOW STOCK',
    'Product stock below reorder level',
    SYSDATE
  );
END;
/`
    },
  ],
};

// ── Render Schema Browser ──
function renderSchemaBrowser() {
  const container = document.getElementById('schemaTables');
  if (!container) return;
  renderTables(schemaData.tables);
}

function renderTables(tables) {
  const container = document.getElementById('schemaTables');
  if (!container) return;

  const categoryColors = {
    auth: 'badge-blue', inventory: 'badge-green', warehouse: 'badge-purple',
    supplier: 'badge-gold', purchase: 'badge-red', sales: 'badge-blue',
    alerts: 'badge-red', forecast: 'badge-purple', admin: 'badge-gray',
  };

  container.innerHTML = tables.map(t => `
    <div class="schema-card" data-table="${t.name}" data-category="${t.category}">
      <div class="schema-card-header" onclick="toggleTableDetail('${t.name}')">
        <div class="schema-card-left">
          <div class="schema-table-icon">🗄️</div>
          <div>
            <div class="schema-table-name">${t.name}</div>
            <div class="schema-table-meta">${t.columns.length} columns · ${t.related.length} relations</div>
          </div>
        </div>
        <div class="schema-card-right">
          <span class="badge ${categoryColors[t.category] || 'badge-gray'}">${t.category}</span>
          <span class="schema-expand-icon" id="expand-${t.name}">▼</span>
        </div>
      </div>
      <div class="schema-detail" id="detail-${t.name}" style="display:none">
        <p class="schema-desc">${t.description}</p>
        <div class="table-wrapper" style="margin: 1rem 0">
          <table>
            <thead>
              <tr>
                <th>Column</th>
                <th>Data Type</th>
                <th>Constraints</th>
                <th>Nullable</th>
              </tr>
            </thead>
            <tbody>
              ${t.columns.map(c => `
                <tr>
                  <td><span class="font-mono text-sm" style="color:var(--blue-700);font-weight:700">${c.name}</span></td>
                  <td><span class="badge badge-green font-mono">${c.type}</span></td>
                  <td><span style="font-size:0.82rem;color:var(--gray-600)">${c.constraints || '—'}</span></td>
                  <td><span class="badge ${c.nullable ? 'badge-gray' : 'badge-blue'}">${c.nullable ? 'NULL' : 'NOT NULL'}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        ${t.related.length ? `
          <div class="schema-relations">
            <div class="schema-relations-title">🔗 Related Tables:</div>
            <div class="flex gap-1" style="flex-wrap:wrap;margin-top:0.5rem">
              ${t.related.map(r => `<a href="#" onclick="searchTable('${r}'); return false" class="badge badge-blue" style="cursor:pointer">${r}</a>`).join('')}
            </div>
          </div>
        ` : ''}
        ${t.triggers ? `
          <div class="schema-relations" style="margin-top:0.75rem">
            <div class="schema-relations-title">⚡ Triggers:</div>
            ${t.triggers.map(tr => `<div style="font-size:0.82rem;color:var(--red-600);margin-top:0.4rem;font-family:var(--font-mono)">${tr}</div>`).join('')}
          </div>
        ` : ''}
        ${t.sequences && t.sequences.length ? `
          <div class="schema-relations" style="margin-top:0.75rem">
            <div class="schema-relations-title">🔢 Sequences:</div>
            <div style="font-size:0.82rem;color:var(--gray-600);font-family:var(--font-mono);margin-top:0.4rem">${t.sequences.join(', ')}</div>
          </div>
        ` : ''}
        <div style="display:flex;gap:0.75rem;margin-top:1rem">
          <button onclick="copyTableSQL('${t.name}')" class="btn btn-sm" style="background:var(--blue-700);color:#fff">📋 Copy CREATE SQL</button>
          <button onclick="copyTableSQL('${t.name}', 'select')" class="btn btn-sm" style="background:var(--gray-700);color:#fff">📊 Copy SELECT</button>
        </div>
      </div>
    </div>
  `).join('');
}

window.toggleTableDetail = function(name) {
  const detail = document.getElementById(`detail-${name}`);
  const icon = document.getElementById(`expand-${name}`);
  if (!detail) return;
  const isOpen = detail.style.display !== 'none';
  detail.style.display = isOpen ? 'none' : 'block';
  if (icon) icon.style.transform = isOpen ? '' : 'rotate(180deg)';
};

window.searchTable = function(name) {
  const input = document.querySelector('.search-bar input');
  if (input) { input.value = name; input.dispatchEvent(new Event('input')); }
};

window.copyTableSQL = function(name, type = 'create') {
  const table = schemaData.tables.find(t => t.name === name);
  if (!table) return;
  let sql;
  if (type === 'create') {
    const cols = table.columns.map(c =>
      `    ${c.name.padEnd(20)} ${c.type}${c.constraints ? ' ' + c.constraints : ''}`
    ).join(',\n');
    sql = `CREATE TABLE ${name} (\n${cols}\n);`;
  } else {
    sql = `SELECT ${table.columns.map(c => c.name).join(', ')}\nFROM ${name};`;
  }
  navigator.clipboard.writeText(sql).then(() => alert('SQL copied to clipboard!'));
};

// ── Filter by category ──
window.filterSchema = function(category) {
  const filtered = category === 'all' ? schemaData.tables : schemaData.tables.filter(t => t.category === category);
  renderTables(filtered);
};

// ── Search ──
function initSchemaSearch() {
  const input = document.getElementById('schemaSearch');
  if (!input) return;
  input.addEventListener('input', () => {
    const q = input.value.toLowerCase();
    const filtered = schemaData.tables.filter(t =>
      t.name.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.columns.some(c => c.name.toLowerCase().includes(q))
    );
    renderTables(filtered);
  });
}

// ── Render Views ──
function renderViews() {
  const container = document.getElementById('viewsList');
  if (!container) return;
  container.innerHTML = schemaData.views.map(v => `
    <div class="card" style="margin-bottom:1rem">
      <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:0.75rem">
        <div class="card-icon card-icon-purple" style="width:36px;height:36px;font-size:1rem">👁</div>
        <div>
          <div style="font-weight:700;color:var(--gray-900);font-size:0.95rem">${v.name}</div>
          <div style="font-size:0.8rem;color:var(--gray-500)">${v.description}</div>
        </div>
      </div>
      <div class="code-block">
        <div class="code-header">
          <div class="code-dots"><div class="code-dot"></div><div class="code-dot"></div><div class="code-dot"></div></div>
          <span class="code-filename">${v.name}.sql</span>
          <button class="code-copy-btn">Copy</button>
        </div>
        <div class="code-body"><pre><code>${highlightSQL(v.definition)}</code></pre></div>
      </div>
    </div>
  `).join('');
}

// ── Render Triggers ──
function renderTriggers() {
  const container = document.getElementById('triggersList');
  if (!container) return;
  container.innerHTML = schemaData.triggers.map(tr => `
    <div class="card" style="margin-bottom:1rem">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:0.75rem;flex-wrap:wrap;gap:0.5rem">
        <div>
          <div style="font-weight:800;color:var(--gray-900);font-size:0.95rem;font-family:var(--font-mono)">${tr.name}</div>
          <div style="font-size:0.8rem;color:var(--gray-500);margin-top:0.25rem">${tr.description}</div>
        </div>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap">
          <span class="badge badge-red">${tr.event}</span>
          <span class="badge badge-blue">ON ${tr.table}</span>
        </div>
      </div>
      <div class="code-block">
        <div class="code-header">
          <div class="code-dots"><div class="code-dot"></div><div class="code-dot"></div><div class="code-dot"></div></div>
          <span class="code-filename">${tr.name.toLowerCase()}.sql</span>
          <button class="code-copy-btn">Copy</button>
        </div>
        <div class="code-body"><pre><code>${highlightSQL(tr.code)}</code></pre></div>
      </div>
    </div>
  `).join('');
}

// ── SQL Syntax Highlighter ──
function highlightSQL(sql) {
  const keywords = ['CREATE','OR','REPLACE','TABLE','TRIGGER','VIEW','SELECT','FROM','WHERE','JOIN','ON','GROUP BY','ORDER BY','LEFT','INNER','INSERT','INTO','UPDATE','SET','DELETE','BEGIN','END','IF','ELSIF','THEN','FOR EACH ROW','AFTER','BEFORE','VALUES','AS','BY','AND','OR','NOT','NULL','DEFAULT','PRIMARY KEY','FOREIGN KEY','REFERENCES','UNIQUE','CHECK','IN','COUNT','SUM','ROUND','NULLIF','WHEN'];
  const types = ['NUMBER','VARCHAR2','DATE','CHAR','CLOB','BLOB','TIMESTAMP','INTEGER','FLOAT'];

  let result = sql
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

  // Comments
  result = result.replace(/--.*/g, m => `<span class="sql-comment">${m}</span>`);
  // Strings
  result = result.replace(/'[^']*'/g, m => `<span class="sql-string">${m}</span>`);
  // Types
  types.forEach(t => {
    result = result.replace(new RegExp(`\\b${t}\\b`, 'g'), `<span class="sql-type">${t}</span>`);
  });
  // Keywords
  keywords.forEach(k => {
    result = result.replace(new RegExp(`\\b${k}\\b`, 'gi'), m => `<span class="sql-keyword">${m.toUpperCase()}</span>`);
  });
  // Numbers
  result = result.replace(/\b(\d+)\b/g, '<span class="sql-number">$1</span>');

  return result;
}

window.highlightSQL = highlightSQL;

document.addEventListener('DOMContentLoaded', () => {
  renderSchemaBrowser();
  renderViews();
  renderTriggers();
  initSchemaSearch();
  // Re-init copy buttons after dynamic render
  setTimeout(() => {
    if (window.initCopyButtons) initCopyButtons();
    else {
      document.querySelectorAll('.code-copy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const code = btn.closest('.code-block')?.querySelector('code')?.innerText || '';
          navigator.clipboard.writeText(code).then(() => {
            btn.textContent = '✓ Copied!'; btn.style.color = '#34d399';
            setTimeout(() => { btn.textContent = 'Copy'; btn.style.color = ''; }, 2000);
          });
        });
      });
    }
  }, 500);
});
