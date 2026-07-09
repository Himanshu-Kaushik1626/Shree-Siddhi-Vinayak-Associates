/* ================================================
   ADMIN PANEL JS – Shri Siddhi Vinayak Associates
   ================================================ */

// ===== CONFIG =====
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'ssva@2026';  // Change this password!
const STORAGE_KEY = 'ssva_properties_v2';

// ===== DEFAULT PROPERTIES (loaded if localStorage is empty) =====
const defaultProperties = [
  {
    id: 1,
    type: 'plot',
    badge: 'Hot Deal',
    title: 'Yamuna Authority Plots (60m – 300m) – Sec 18',
    location: 'YEIDA Sector 18, Near Jewar Airport',
    price: '₹65 Lakh - 2.70 Cr',
    priceNote: 'varies by size',
    photo: 'images/plot_site_1.png',
    status: 'available',
    features: [
      { icon: 'fas fa-ruler-combined', text: '60m / 90m / 120m / 162m / 200m / 300m' },
      { icon: 'fas fa-map-marker-alt', text: 'Premium Sector 18' },
      { icon: 'fas fa-road', text: 'Excellent Connectivity' },
    ]
  },
  {
    id: 2,
    type: 'plot',
    badge: 'Premium Listings',
    title: 'Large Authority Plots (300m – 4000m) – Sec 20',
    location: 'YEIDA Sector 20, Yamuna Expressway',
    price: '₹1.70 Cr - 32.00 Cr',
    priceNote: 'varies by size',
    photo: 'images/plot_site_3.png',
    status: 'available',
    features: [
      { icon: 'fas fa-ruler-combined', text: '300m / 500m / 1000m / 2000m / 4000m' },
      { icon: 'fas fa-crown', text: 'Ultra Premium Location' },
      { icon: 'fas fa-file-signature', text: 'Direct Authority Approved' },
    ]
  },
  {
    id: 3,
    type: 'plot',
    badge: 'Best Investment',
    title: 'Yamuna Authority Plots (120m & 162m) – Sec 17',
    location: 'YEIDA Sector 17, Near Airport',
    price: '₹1.05 Cr - 1.60 Cr',
    priceNote: 'varies by size',
    photo: 'images/plot_site_2.png',
    status: 'available',
    features: [
      { icon: 'fas fa-ruler-combined', text: '120 Sq.Mtr & 162 Sq.Mtr' },
      { icon: 'fas fa-plane', text: 'Close to Jewar Airport' },
      { icon: 'fas fa-road', text: 'Direct Expressway Access' },
    ]
  },
  {
    id: 4,
    type: 'plot',
    badge: 'RERA Registered',
    title: 'Registered 7% Kisan Kota Semi-Commercial',
    location: 'Niloni Mirzapur, Gr. Noida',
    price: '₹60,000 - 1.2 Lakh',
    priceNote: 'per sq mtr',
    photo: 'images/plot_kisan_registered.png',
    status: 'available',
    features: [
      { icon: 'fas fa-store', text: 'Semi-Commercial Plots' },
      { icon: 'fas fa-file-contract', text: '100% Registered & Verified' },
      { icon: 'fas fa-map', text: 'Depends on Village & Sizes' },
    ]
  },
  {
    id: 5,
    type: 'plot',
    badge: 'Limited Stock',
    title: 'Unregistered 7% Kisan Kota (Naksha 11)',
    location: 'Niloni Mirzapur, Greater Noida',
    price: '₹30,000 - 50,000',
    priceNote: 'per sq mtr',
    photo: 'images/plot_kisan_unregistered.png',
    status: 'available',
    features: [
      { icon: 'fas fa-map-marked-alt', text: 'Naksha 11 Approved' },
      { icon: 'fas fa-store', text: 'Semi-Commercial Use' },
      { icon: 'fas fa-percent', text: 'High Appreciation Potential' },
    ]
  },
  {
    id: 6,
    type: 'plot',
    badge: 'New Launch',
    title: 'Yamuna Authority Plots – Sec 16 & 22D',
    location: 'YEIDA Sector 16 & 22D',
    price: '₹1.10 Cr - 1.70 Cr',
    priceNote: 'varies by size',
    photo: 'images/plot_authority_sec16.png',
    status: 'available',
    features: [
      { icon: 'fas fa-ruler-combined', text: '120 Sq.Mtr & 162 Sq.Mtr' },
      { icon: 'fas fa-network-wired', text: 'Sector 16 & 22D Locations' },
      { icon: 'fas fa-check-circle', text: 'Clear Title Registry' },
    ]
  }
];

// ===== STATE =====
let properties = [];
let deleteTargetId = null;
let soldTargetId = null;
let isLoggedIn = false;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  checkSession();
  loadProperties();
});

function checkSession() {
  if (sessionStorage.getItem('ssva_admin') === 'true') {
    isLoggedIn = true;
    showDashboard();
  }
}

// ===== LOGIN =====
function handleLogin(e) {
  e.preventDefault();
  const user = document.getElementById('adminUser').value.trim();
  const pass = document.getElementById('adminPass').value;
  const errEl = document.getElementById('loginError');
  const btn = document.getElementById('loginBtn');

  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
  btn.disabled = true;

  setTimeout(() => {
    if (user === ADMIN_USER && pass === ADMIN_PASS) {
      isLoggedIn = true;
      sessionStorage.setItem('ssva_admin', 'true');
      errEl.classList.remove('show');
      showDashboard();
    } else {
      errEl.classList.add('show');
      btn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Login';
      btn.disabled = false;
      document.getElementById('adminPass').value = '';
    }
  }, 800);
}

function togglePass() {
  const input = document.getElementById('adminPass');
  const icon = document.getElementById('eyeIcon');
  if (input.type === 'password') {
    input.type = 'text';
    icon.className = 'fas fa-eye-slash';
  } else {
    input.type = 'password';
    icon.className = 'fas fa-eye';
  }
}

function logout() {
  sessionStorage.removeItem('ssva_admin');
  isLoggedIn = false;
  document.getElementById('adminDashboard').classList.add('hidden');
  document.getElementById('loginScreen').classList.remove('hidden');
  document.getElementById('loginForm').reset();
  showToast('Logged out successfully', 'success');
}

function showDashboard() {
  document.getElementById('loginScreen').classList.add('hidden');
  document.getElementById('adminDashboard').classList.remove('hidden');
  renderTable();
  updateStats();
}

// ===== PROPERTIES DATA =====
function loadProperties() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    properties = JSON.parse(stored);
  } else {
    properties = defaultProperties;
    saveToStorage();
  }
}

function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));
}

function getNextId() {
  return properties.length > 0 ? Math.max(...properties.map(p => p.id)) + 1 : 1;
}

// ===== PANEL NAVIGATION =====
function showPanel(name) {
  document.querySelectorAll('.panel').forEach(p => p.classList.add('hidden'));
  document.getElementById('panel-' + name).classList.remove('hidden');
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const navEl = document.getElementById('nav-' + name);
  if (navEl) navEl.classList.add('active');
  const titles = { properties: 'Property Listings', add: 'Add New Property' };
  document.getElementById('pageTitle').textContent = titles[name] || name;
  if (name === 'properties') { renderTable(); updateStats(); }
  if (name === 'add') {
    const editId = document.getElementById('editId').value;
    if (!editId) resetForm();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const main = document.querySelector('.admin-main');
  const backdrop = document.getElementById('sidebarBackdrop');
  const isMobile = window.innerWidth <= 1024;

  if (isMobile) {
    sidebar.classList.toggle('open');
    if (backdrop) backdrop.classList.toggle('visible', sidebar.classList.contains('open'));
  } else {
    sidebar.classList.toggle('closed');
    main.classList.toggle('full-width');
  }
}

function closeSidebarOnMobile() {
  if (window.innerWidth <= 1024) {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    sidebar.classList.remove('open');
    if (backdrop) backdrop.classList.remove('visible');
  }
}

// ===== RENDER TABLE =====
function renderTable() {
  const tbody = document.getElementById('propTableBody');
  const emptyState = document.getElementById('emptyState');

  if (properties.length === 0) {
    tbody.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }
  emptyState.classList.add('hidden');

  tbody.innerHTML = properties.map(p => {
    const imgCell = p.photo
      ? `<img src="${p.photo}" alt="${p.title}" class="table-img" onerror="this.parentElement.innerHTML='<div class=\\'table-img-placeholder\\'><i class=\\'fas fa-image\\'></i></div>'" />`
      : `<div class="table-img-placeholder"><i class="fas fa-image"></i></div>`;

    const statusBadge = p.status === 'sold'
      ? `<span class="status-badge status-sold"><i class="fas fa-tag"></i> Sold Out</span>`
      : `<span class="status-badge status-available"><i class="fas fa-check"></i> Available</span>`;

    const typeLabel = { plot: 'Authority Plot', agricultural: 'Agriculture', commercial: 'Commercial' }[p.type] || p.type;

    const soldBtn = p.status === 'sold'
      ? `<button class="action-btn unsold" onclick="openSoldModal(${p.id})" title="Mark as Available"><i class="fas fa-undo"></i></button>`
      : `<button class="action-btn sold" onclick="openSoldModal(${p.id})" title="Mark as Sold Out"><i class="fas fa-tag"></i></button>`;

    return `
      <tr>
        <td>${imgCell}</td>
        <td><strong>${p.title}</strong>${p.badge ? `<br><span style="color:var(--gold);font-size:0.75rem">${p.badge}</span>` : ''}</td>
        <td><i class="fas fa-map-marker-alt" style="color:var(--gold);margin-right:5px"></i>${p.location}</td>
        <td><strong style="color:var(--gold)">${p.price}</strong>${p.priceNote ? `<br><span style="color:var(--gray);font-size:0.78rem">${p.priceNote}</span>` : ''}</td>
        <td><span class="type-badge">${typeLabel}</span></td>
        <td>${statusBadge}</td>
        <td>
          <div class="action-btns">
            <button class="action-btn edit" onclick="editProperty(${p.id})" title="Edit"><i class="fas fa-edit"></i></button>
            ${soldBtn}
            <button class="action-btn delete" onclick="openDeleteModal(${p.id})" title="Delete"><i class="fas fa-trash-alt"></i></button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function updateStats() {
  const total = properties.length;
  const available = properties.filter(p => p.status === 'available').length;
  const sold = properties.filter(p => p.status === 'sold').length;
  document.getElementById('panelStats').innerHTML = `
    <div class="stat-pill"><i class="fas fa-home"></i> Total: <strong>${total}</strong></div>
    <div class="stat-pill"><i class="fas fa-check-circle"></i> Available: <strong style="color:#10b981">${available}</strong></div>
    <div class="stat-pill"><i class="fas fa-tag"></i> Sold Out: <strong style="color:#ef4444">${sold}</strong></div>
  `;
}

// ===== PHOTO UPLOAD =====
function handlePhotoUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) {
    showToast('Photo too large! Max size: 5MB', 'error');
    return;
  }
  const reader = new FileReader();
  reader.onload = (ev) => {
    const data = ev.target.result;
    document.getElementById('photoData').value = data;
    const preview = document.getElementById('photoPreview');
    const placeholder = document.getElementById('uploadPlaceholder');
    preview.src = data;
    preview.classList.remove('hidden');
    placeholder.classList.add('hidden');
    showToast('Photo uploaded! ✅', 'success');
  };
  reader.readAsDataURL(file);
}

// ===== SAVE PROPERTY =====
function saveProperty(e) {
  e.preventDefault();
  const editId = document.getElementById('editId').value;
  const btn = document.getElementById('saveBtn');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
  btn.disabled = true;

  const photo = document.getElementById('photoData').value || 'images/property_plot.png';
  const f1icon = document.getElementById('feat1icon').value;
  const f1text = document.getElementById('feat1text').value.trim();
  const f2icon = document.getElementById('feat2icon').value;
  const f2text = document.getElementById('feat2text').value.trim();
  const f3icon = document.getElementById('feat3icon').value;
  const f3text = document.getElementById('feat3text').value.trim();
  const features = [];
  if (f1text) features.push({ icon: f1icon, text: f1text });
  if (f2text) features.push({ icon: f2icon, text: f2text });
  if (f3text) features.push({ icon: f3icon, text: f3text });

  const propData = {
    title: document.getElementById('propTitle').value.trim(),
    type: document.getElementById('propType').value,
    location: document.getElementById('propLocation').value.trim(),
    price: document.getElementById('propPrice').value.trim(),
    priceNote: document.getElementById('propPriceNote').value.trim(),
    badge: document.getElementById('propBadge').value.trim(),
    photo: photo,
    features: features,
    status: 'available',
  };

  setTimeout(() => {
    if (editId) {
      const idx = properties.findIndex(p => p.id === parseInt(editId));
      if (idx !== -1) {
        propData.id = parseInt(editId);
        propData.status = properties[idx].status; // preserve status
        properties[idx] = propData;
        showToast('Property updated successfully! ✅', 'success');
      }
    } else {
      propData.id = getNextId();
      properties.push(propData);
      showToast('Property added to website! ✅', 'success');
    }
    saveToStorage();
    btn.innerHTML = '<i class="fas fa-save"></i> Save Property';
    btn.disabled = false;
    resetForm();
    showPanel('properties');
  }, 600);
}

function resetForm() {
  document.getElementById('propertyForm').reset();
  document.getElementById('editId').value = '';
  document.getElementById('photoData').value = '';
  document.getElementById('photoPreview').classList.add('hidden');
  document.getElementById('uploadPlaceholder').classList.remove('hidden');
  document.getElementById('photoPreview').src = '';
  document.getElementById('formTitle').innerHTML = '<i class="fas fa-plus-circle"></i> Add New Property';
  document.getElementById('saveBtn').innerHTML = '<i class="fas fa-save"></i> Save Property';
}

// ===== EDIT PROPERTY =====
function editProperty(id) {
  const prop = properties.find(p => p.id === id);
  if (!prop) return;

  document.getElementById('editId').value = id;
  document.getElementById('propTitle').value = prop.title;
  document.getElementById('propType').value = prop.type;
  document.getElementById('propLocation').value = prop.location;
  document.getElementById('propPrice').value = prop.price;
  document.getElementById('propPriceNote').value = prop.priceNote || '';
  document.getElementById('propBadge').value = prop.badge || '';

  if (prop.photo && !prop.photo.startsWith('images/')) {
    document.getElementById('photoData').value = prop.photo;
    document.getElementById('photoPreview').src = prop.photo;
    document.getElementById('photoPreview').classList.remove('hidden');
    document.getElementById('uploadPlaceholder').classList.add('hidden');
  } else {
    document.getElementById('photoData').value = prop.photo || '';
  }

  if (prop.features && prop.features[0]) {
    document.getElementById('feat1icon').value = prop.features[0].icon;
    document.getElementById('feat1text').value = prop.features[0].text;
  }
  if (prop.features && prop.features[1]) {
    document.getElementById('feat2icon').value = prop.features[1].icon;
    document.getElementById('feat2text').value = prop.features[1].text;
  }
  if (prop.features && prop.features[2]) {
    document.getElementById('feat3icon').value = prop.features[2].icon;
    document.getElementById('feat3text').value = prop.features[2].text;
  }

  document.getElementById('formTitle').innerHTML = '<i class="fas fa-edit"></i> Edit Property';
  showPanel('add');
  showToast('Editing property...', 'success');
}

// ===== DELETE =====
function openDeleteModal(id) {
  deleteTargetId = id;
  document.getElementById('deleteModal').classList.remove('hidden');
}
function closeDeleteModal() {
  deleteTargetId = null;
  document.getElementById('deleteModal').classList.add('hidden');
}
function confirmDelete() {
  if (!deleteTargetId) return;
  properties = properties.filter(p => p.id !== deleteTargetId);
  saveToStorage();
  closeDeleteModal();
  renderTable();
  updateStats();
  showToast('Property deleted from website 🗑️', 'error');
  deleteTargetId = null;
}

// ===== SOLD OUT =====
function openSoldModal(id) {
  soldTargetId = id;
  const prop = properties.find(p => p.id === id);
  const isSold = prop && prop.status === 'sold';
  document.getElementById('soldModalTitle').textContent = isSold ? 'Mark as Available?' : 'Mark as Sold Out?';
  document.getElementById('soldModalDesc').innerHTML = isSold
    ? `This property will be shown as <strong>AVAILABLE</strong> again on the website.`
    : `This property will be shown as <strong>SOLD OUT</strong> on the website.`;
  document.getElementById('confirmSoldBtn').textContent = isSold ? 'Yes, Mark Available' : 'Yes, Mark Sold Out';
  document.getElementById('soldModal').classList.remove('hidden');
}
function closeSoldModal() {
  soldTargetId = null;
  document.getElementById('soldModal').classList.add('hidden');
}
function confirmSold() {
  if (!soldTargetId) return;
  const idx = properties.findIndex(p => p.id === soldTargetId);
  if (idx !== -1) {
    const isSold = properties[idx].status === 'sold';
    properties[idx].status = isSold ? 'available' : 'sold';
    if (!isSold) properties[idx].badge = 'SOLD OUT';
    else properties[idx].badge = properties[idx].badge === 'SOLD OUT' ? '' : properties[idx].badge;
    saveToStorage();
    closeSoldModal();
    renderTable();
    updateStats();
    const msg = isSold ? 'Marked as Available! ✅' : 'Marked as Sold Out! 🏷️';
    showToast(msg, isSold ? 'success' : 'warning');
  }
  soldTargetId = null;
}

// ===== TOAST =====
function showToast(msg, type = 'success') {
  const toast = document.getElementById('adminToast');
  const icons = { success: '✅', error: '❌', warning: '⚠️' };
  toast.textContent = (icons[type] || '') + ' ' + msg;
  toast.className = 'admin-toast show ' + type;
  setTimeout(() => { toast.className = 'admin-toast hidden'; }, 3000);
}

// ===== CLOSE MODALS ON OVERLAY CLICK =====
document.getElementById('deleteModal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('deleteModal')) closeDeleteModal();
});
document.getElementById('soldModal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('soldModal')) closeSoldModal();
});

console.log('%cShri Siddhi Vinayak Associates 🕉 – Admin Panel', 'color:#d4a017;font-size:16px;font-weight:bold;');
