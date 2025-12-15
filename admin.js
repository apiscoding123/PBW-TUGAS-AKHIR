console.log("ADMIN.JS FINAL LOADED");

/* ============================
   STORAGE KEYS
============================ */
const KEY_PASS = "admin_password";
const KEY_BOOK = "bookingList";
const KEY_STOK_KONSOL = "stokKonsol";
const KEY_STOK_MENU = "stokMenu";

/* ============================
   DEFAULT STORAGE
============================ */
function ensureDefaults() {
    if (!localStorage.getItem(KEY_PASS)) {
        localStorage.setItem(KEY_PASS, "admin123");
    }
    if (!localStorage.getItem(KEY_BOOK)) {
        localStorage.setItem(KEY_BOOK, JSON.stringify([]));
    }
    if (!localStorage.getItem(KEY_STOK_KONSOL)) {
        localStorage.setItem(KEY_STOK_KONSOL, JSON.stringify({
            ps4: true,
            ps5: true,
            ns: true
        }));
    }
    if (!localStorage.getItem(KEY_STOK_MENU)) {
        localStorage.setItem(KEY_STOK_MENU, JSON.stringify({
            pizza: true,
            boba: true,
            kentang: true
        }));
    }
}

/* ============================
   LOGIN SYSTEM
============================ */
function initAuth() {
    ensureDefaults();

    const logged = sessionStorage.getItem("isAdminLogged");

    if (logged === "1") {
        document.getElementById("loginWrapper").classList.add("hidden");
        document.getElementById("root").classList.remove("hidden");
        refreshAll();
    } else {
        document.getElementById("loginWrapper").classList.remove("hidden");
        document.getElementById("root").classList.add("hidden");
    }
}

function performLogin() {
    const pass = document.getElementById("loginPassword").value;
    const realPass = localStorage.getItem(KEY_PASS);

    if (pass === realPass) {
        sessionStorage.setItem("isAdminLogged", "1");
        initAuth();
    } else {
        alert("Password salah!");
    }
}

function logout() {
    sessionStorage.removeItem("isAdminLogged");
    initAuth();
}

/* ============================
   NAVIGATION (switch view)
============================ */
function switchView(view, el) {
    document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
    el.classList.add("active");

    document.querySelectorAll("[id^='view-']").forEach(v => v.classList.add("hidden"));
    document.getElementById(`view-${view}`).classList.remove("hidden");
}

/* ============================
   SAVE STOK KONSOL
============================ */
function saveStokKonsol() {
    const data = {
        ps4: document.getElementById("stok_ps4").checked,
        ps5: document.getElementById("stok_ps5").checked,
        ns: document.getElementById("stok_ns").checked
    };
    localStorage.setItem(KEY_STOK_KONSOL, JSON.stringify(data));
    refreshSidebar();
    alert("Stok konsol disimpan!");
}

/* ============================
   SAVE STOK MENU
============================ */
function saveStokMenu() {
    const data = {
        pizza: document.getElementById("stok_pizza").checked,
        boba: document.getElementById("stok_boba").checked,
        kentang: document.getElementById("stok_kentang").checked
    };
    localStorage.setItem(KEY_STOK_MENU, JSON.stringify(data));
    refreshSidebar();
    alert("Stok menu disimpan!");
}

/* ============================
   REFRESH DASHBOARD
============================ */
function refreshDashboard() {
    const list = JSON.parse(localStorage.getItem(KEY_BOOK));
    document.getElementById("statTotal").textContent = list.length;

    const stokMenu = JSON.parse(localStorage.getItem(KEY_STOK_MENU));
    document.getElementById("statMenuHabis").textContent =
        Object.values(stokMenu).filter(v => v === false).length;

    const stokKonsol = JSON.parse(localStorage.getItem(KEY_STOK_KONSOL));
    document.getElementById("statKonsolHabis").textContent =
        Object.values(stokKonsol).filter(v => v === false).length;
}

/* ============================
   REFRESH SIDEBAR STATUS
============================ */
function refreshSidebar() {
    const stokK = JSON.parse(localStorage.getItem(KEY_STOK_KONSOL));
    const stokM = JSON.parse(localStorage.getItem(KEY_STOK_MENU));

    const konsolArea = document.getElementById("statusKonsolArea");
    const menuArea = document.getElementById("statusMenuArea");

    konsolArea.innerHTML = `
        <div>PlayStation 4: <b>${stokK.ps4 ? "Tersedia" : "Habis"}</b></div>
        <div>PlayStation 5: <b>${stokK.ps5 ? "Tersedia" : "Habis"}</b></div>
        <div>Nintendo Switch: <b>${stokK.ns ? "Tersedia" : "Habis"}</b></div>
    `;

    menuArea.innerHTML = `
        <div>Pizza Mini: <b>${stokM.pizza ? "Tersedia" : "Habis"}</b></div>
        <div>Boba Drink: <b>${stokM.boba ? "Tersedia" : "Habis"}</b></div>
        <div>Kentang Goreng: <b>${stokM.kentang ? "Tersedia" : "Habis"}</b></div>
    `;
}

/* ============================
   BOOKING CRUD
============================ */
let editingID = null;

function openAddBookingModal() {
    editingID = null;
    document.getElementById("modalTitle").textContent = "Tambah Booking";

    document.getElementById("m_nama").value = "";
    document.getElementById("m_tanggal").value = "";
    document.getElementById("m_jam").value = "";
    document.getElementById("m_durasi").value = 2;
    document.getElementById("m_konsol").value = "PlayStation 4";
    document.getElementById("m_status").value = "Belum Bayar";

    document.getElementById("modalBackdrop").classList.remove("hidden");
}

function openEditBookingModal(id) {
    editingID = id;
    const list = JSON.parse(localStorage.getItem(KEY_BOOK));
    const item = list.find(x => x.id === id);

    document.getElementById("modalTitle").textContent = "Edit Booking";

    document.getElementById("m_nama").value = item.nama;
    document.getElementById("m_tanggal").value = item.tanggal;
    document.getElementById("m_jam").value = item.jam;
    document.getElementById("m_durasi").value = item.durasi;
    document.getElementById("m_konsol").value = item.konsol;
    document.getElementById("m_status").value = item.status;

    document.getElementById("modalBackdrop").classList.remove("hidden");
}

function saveModalBooking() {
    const nama = document.getElementById("m_nama").value.trim();
    const tanggal = document.getElementById("m_tanggal").value;
    const jam = document.getElementById("m_jam").value;
    const durasi = document.getElementById("m_durasi").value;
    const konsol = document.getElementById("m_konsol").value;
    const status = document.getElementById("m_status").value;

    if (!nama || !tanggal || !jam) {
        alert("Harap isi semua data!");
        return;
    }

    const list = JSON.parse(localStorage.getItem(KEY_BOOK));

    if (editingID) {
        // Edit
        const idx = list.findIndex(x => x.id === editingID);
        list[idx] = { id: editingID, nama, tanggal, jam, durasi, konsol, status };
    } else {
        // New
        list.push({
            id: Date.now(),
            nama, tanggal, jam, durasi, konsol, status
        });
    }

    localStorage.setItem(KEY_BOOK, JSON.stringify(list));
    closeModal();
    refreshAll();
}

function deleteBooking(id) {
    if (!confirm("Hapus booking ini?")) return;

    let list = JSON.parse(localStorage.getItem(KEY_BOOK));
    list = list.filter(i => i.id !== id);

    localStorage.setItem(KEY_BOOK, JSON.stringify(list));
    refreshAll();
}

function closeModal() {
    document.getElementById("modalBackdrop").classList.add("hidden");
}

/* ============================
   BOOKING LIST RENDER
============================ */
function renderBookingList() {
    const list = JSON.parse(localStorage.getItem(KEY_BOOK));
    const area = document.getElementById("bookingListContainer");

    if (list.length === 0) {
        area.innerHTML = "<p class='muted'>Belum ada booking</p>";
        return;
    }

    area.innerHTML = list.map(item => `
        <div class="booking-row">
            <div>
                <b>${item.nama}</b>
                <div class="muted">${item.tanggal} | ${item.jam} (${item.durasi} jam)</div>
            </div>
            <div class="booking-actions">
                <span class="status-${item.status.replace(" ", "").toLowerCase()}">${item.status}</span>
                <button class="btn ghost" onclick="openEditBookingModal(${item.id})">Edit</button>
                <button class="btn ghost" onclick="deleteBooking(${item.id})">Hapus</button>
            </div>
        </div>
    `).join("");
}

/* ============================
   IMPORT / EXPORT JSON
============================ */
function exportData() {
    const data = {
        booking: JSON.parse(localStorage.getItem(KEY_BOOK)),
        stokKonsol: JSON.parse(localStorage.getItem(KEY_STOK_KONSOL)),
        stokMenu: JSON.parse(localStorage.getItem(KEY_STOK_MENU)),
        adminPass: localStorage.getItem(KEY_PASS)
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "backup-gamespot.json";
    a.click();
}

function importDataPrompt() {
    const inp = document.createElement("input");
    inp.type = "file";
    inp.accept = "application/json";
    inp.onchange = () => importData(inp.files[0]);
    inp.click();
}

function importData(file) {
    const reader = new FileReader();
    reader.onload = () => {
        const data = JSON.parse(reader.result);

        if (data.booking) localStorage.setItem(KEY_BOOK, JSON.stringify(data.booking));
        if (data.stokKonsol) localStorage.setItem(KEY_STOK_KONSOL, JSON.stringify(data.stokKonsol));
        if (data.stokMenu) localStorage.setItem(KEY_STOK_MENU, JSON.stringify(data.stokMenu));
        if (data.adminPass) localStorage.setItem(KEY_PASS, data.adminPass);

        refreshAll();
        alert("Data berhasil diimpor!");
    };
    reader.readAsText(file);
}

/* ============================
   PASSWORD CHANGE
============================ */
function changePassword() {
    const newPass = document.getElementById("newPass").value;
    if (newPass.length < 4) {
        alert("Minimal 4 karakter!");
        return;
    }
    localStorage.setItem(KEY_PASS, newPass);
    alert("Password berhasil diganti!");
}

/* ============================
   REFRESH ALL UI
============================ */
function refreshAll() {
    refreshDashboard();
    refreshSidebar();
    renderBookingList();
}

/* ============================
   INIT
============================ */
window.addEventListener("storage", refreshAll);
document.addEventListener("DOMContentLoaded", initAuth);
