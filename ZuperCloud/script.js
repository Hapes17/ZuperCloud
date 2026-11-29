// =========================================
// KONSTANTA & DATA SIMULASI CLOUD
// =========================================
const TOTAL_QUOTA = 500 * 1024 * 1024 * 1024; // 500 GB
const DONUT_CIRCUMFERENCE = 2 * Math.PI * 56; // r = 56

let cloudItems = [
    {
        id: "fld-1",
        parentId: null,
        name: "Project Server & Jaringan",
        type: "folder",
        ext: "DIR",
        sizeBytes: 0,
        updatedAt: "29 Nov 2026",
        starred: true,
        shared: false,
        trashed: false
    },
    {
        id: "fld-2",
        parentId: null,
        name: "Backup Galeri HP",
        type: "folder",
        ext: "DIR",
        sizeBytes: 0,
        updatedAt: "28 Nov 2026",
        starred: false,
        shared: true,
        trashed: false
    },
    {
        id: "file-1",
        parentId: null,
        name: "Arsitektur_Private_Cloud.pdf",
        type: "pdf",
        ext: "PDF",
        sizeBytes: 6.4 * 1024 * 1024,
        updatedAt: "29 Nov 2026",
        starred: true,
        shared: true,
        trashed: false
    },
    {
        id: "file-2",
        parentId: null,
        name: "Backup_Container_Proxmox.tar.gz",
        type: "archive",
        ext: "GZ",
        sizeBytes: 24.5 * 1024 * 1024 * 1024,
        updatedAt: "27 Nov 2026",
        starred: false,
        shared: false,
        trashed: false
    },
    {
        id: "file-3",
        parentId: null,
        name: "Demo_ZuperCloud_4K.mp4",
        type: "video",
        ext: "MP4",
        sizeBytes: 18.2 * 1024 * 1024 * 1024,
        updatedAt: "26 Nov 2026",
        starred: false,
        shared: true,
        trashed: false
    },
    {
        id: "file-4",
        parentId: null,
        name: "Desain_UI_Dashboard.png",
        type: "image",
        ext: "PNG",
        sizeBytes: 4.8 * 1024 * 1024,
        updatedAt: "29 Nov 2026",
        starred: true,
        shared: false,
        trashed: false
    },
    {
        id: "file-5",
        parentId: "fld-1",
        name: "Skema_Database_MariaDB.sql",
        type: "doc",
        ext: "SQL",
        sizeBytes: 1.4 * 1024 * 1024,
        updatedAt: "29 Nov 2026",
        starred: false,
        shared: false,
        trashed: false
    },
    {
        id: "file-6",
        parentId: "fld-2",
        name: "Foto_Liburan_01.jpg",
        type: "image",
        ext: "JPG",
        sizeBytes: 3.9 * 1024 * 1024,
        updatedAt: "25 Nov 2026",
        starred: true,
        shared: false,
        trashed: false
    }
];

let state = {
    navFilter: "all",
    catFilter: "all",
    currentFolderId: null,
    selectedId: null,
    viewMode: "grid",
    sortBy: "default",
    searchQuery: "",
    modalMode: null, // 'newFolder' | 'rename'
    modalTargetId: null,
    contextTargetId: null
};

// =========================================
// ELEMEN DOM
// =========================================
const $ = (id) => document.getElementById(id);

const els = {
    appShell: document.querySelector(".app-shell"),
    sidebar: $("sidebar"),
    sidebarOverlay: $("sidebarOverlay"),
    menuToggleBtn: $("menuToggleBtn"),
    closeSidebarBtn: $("closeSidebarBtn"),
    navLinks: document.querySelectorAll(".nav-link"),
    catCards: document.querySelectorAll(".cat-card"),
    btnUploadTrigger: $("btnUploadTrigger"),
    btnNewFolder: $("btnNewFolder"),
    fileInput: $("fileInput"),
    globalDropOverlay: $("globalDropOverlay"),
    searchInput: $("searchInput"),
    btnThemeToggle: $("btnThemeToggle"),
    btnToggleInspector: $("btnToggleInspector"),
    inspectorPanel: $("inspectorPanel"),
    inspectorOverview: $("inspectorOverview"),
    inspectorDetail: $("inspectorDetail"),
    breadcrumbContainer: $("breadcrumbContainer"),
    sectionTitle: $("sectionTitle"),
    itemCountBadge: $("itemCountBadge"),
    btnEmptyTrash: $("btnEmptyTrash"),
    sortSelect: $("sortSelect"),
    btnGridView: $("btnGridView"),
    btnListView: $("btnListView"),
    fileContainer: $("fileContainer"),
    emptyState: $("emptyState"),
    badgeStarred: $("badgeStarred"),
    badgeTrash: $("badgeTrash"),
    // Storage UI
    miniStorageFill: $("miniStorageFill"),
    miniStorageText: $("miniStorageText"),
    miniStoragePct: $("miniStoragePct"),
    donutArc: $("donutArc"),
    donutPercent: $("donutPercent"),
    storageBreakdown: $("storageBreakdown"),
    countAll: $("countAll"),
    countImage: $("countImage"),
    countDoc: $("countDoc"),
    countVideo: $("countVideo"),
    countArchive: $("countArchive"),
    // Inspector Detail
    btnCloseDetail: $("btnCloseDetail"),
    detailThumbBox: $("detailThumbBox"),
    detailName: $("detailName"),
    detailTypeBadge: $("detailTypeBadge"),
    btnDetailOpen: $("btnDetailOpen"),
    btnDetailDownload: $("btnDetailDownload"),
    btnDetailRename: $("btnDetailRename"),
    detailShareToggle: $("detailShareToggle"),
    shareLinkBox: $("shareLinkBox"),
    detailShareUrl: $("detailShareUrl"),
    btnCopyShareUrl: $("btnCopyShareUrl"),
    detailSize: $("detailSize"),
    detailDate: $("detailDate"),
    detailLocation: $("detailLocation"),
    detailStatus: $("detailStatus"),
    btnDetailDelete: $("btnDetailDelete"),
    // Context Menu
    contextMenu: $("contextMenu"),
    // Modals & Widgets
    inputModal: $("inputModal"),
    inputModalTitle: $("inputModalTitle"),
    inputModalLabel: $("inputModalLabel"),
    modalTextInput: $("modalTextInput"),
    btnCloseInputModal: $("btnCloseInputModal"),
    btnCancelInputModal: $("btnCancelInputModal"),
    btnConfirmInputModal: $("btnConfirmInputModal"),
    previewModal: $("previewModal"),
    previewTitle: $("previewTitle"),
    previewSubtitle: $("previewSubtitle"),
    previewStage: $("previewStage"),
    btnClosePreview: $("btnClosePreview"),
    btnModalShare: $("btnModalShare"),
    btnModalDownload: $("btnModalDownload"),
    uploadWidget: $("uploadWidget"),
    uwPercent: $("uwPercent"),
    uwBar: $("uwBar"),
    uwFileName: $("uwFileName"),
    toastContainer: $("toastContainer")
};

// =========================================
// HELPER FUNCTIONS
// =========================================
function formatBytes(bytes) {
    if (!bytes) return "—";
    const units = ["B", "KB", "MB", "GB", "TB"];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${(bytes / Math.pow(1024, i)).toFixed(i >= 2 ? 1 : 0)} ${units[i]}`;
}

function getExt(name) {
    const parts = name.split(".");
    return parts.length > 1 ? parts.pop().toUpperCase().slice(0, 4) : "FILE";
}

function detectType(name) {
    const ext = name.split(".").pop().toLowerCase();
    if (["jpg", "jpeg", "png", "gif", "webp", "svg"].includes(ext)) return "image";
    if (ext === "pdf") return "pdf";
    if (["doc", "docx", "txt", "sql", "xls", "xlsx", "ppt", "pptx", "md"].includes(ext)) return "doc";
    if (["mp4", "mkv", "mov", "avi", "webm"].includes(ext)) return "video";
    return "archive";
}

function getIcon(type) {
    const icons = {
        folder: "fa-solid fa-folder",
        image: "fa-regular fa-image",
        pdf: "fa-regular fa-file-pdf",
        doc: "fa-regular fa-file-lines",
        video: "fa-solid fa-film",
        archive: "fa-regular fa-file-zipper"
    };
    return icons[type] || "fa-regular fa-file";
}

function getToday() {
    return new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
}

function showToast(msg) {
    const div = document.createElement("div");
    div.className = "toast";
    div.innerHTML = `<i class="fa-solid fa-circle-check"></i><span>${msg}</span>`;
    els.toastContainer.appendChild(div);
    setTimeout(() => {
        div.style.opacity = "0";
        div.style.transform = "translateX(20px)";
        div.style.transition = "all 0.25s ease";
        setTimeout(() => div.remove(), 250);
    }, 2600);
}

// =========================================
// UPDATE ANALITIK & STORAGE DONUT
// =========================================
function updateAnalytics() {
    const active = cloudItems.filter(i => !i.trashed);
    const activeFiles = active.filter(i => i.type !== "folder");
    const starredCount = active.filter(i => i.starred).length;
    const trashCount = cloudItems.filter(i => i.trashed).length;

    els.badgeStarred.textContent = starredCount;
    els.badgeTrash.textContent = trashCount;
    els.badgeTrash.classList.toggle("hidden", trashCount === 0);

    const groups = {
        image: { label: "Gambar & Foto", color: "#38bdf8", bytes: 0, count: 0 },
        doc: { label: "Dokumen & PDF", color: "#818cf8", bytes: 0, count: 0 },
        video: { label: "Video & Media", color: "#fbbf24", bytes: 0, count: 0 },
        archive: { label: "Arsip & Sistem", color: "#94a3b8", bytes: 0, count: 0 }
    };

    let totalBytes = 0;
    activeFiles.forEach(f => {
        totalBytes += f.sizeBytes;
        const key = f.type === "pdf" ? "doc" : (groups[f.type] ? f.type : "archive");
        groups[key].bytes += f.sizeBytes;
        groups[key].count++;
    });

    const pct = Math.min((totalBytes / TOTAL_QUOTA) * 100, 100);
    els.miniStorageFill.style.width = `${Math.max(pct, 2)}%`;
    els.miniStorageText.textContent = `${formatBytes(totalBytes)} / 500 GB`;
    els.miniStoragePct.textContent = `${pct.toFixed(1)}%`;

    // SVG Donut Animation
    const offset = DONUT_CIRCUMFERENCE - (pct / 100) * DONUT_CIRCUMFERENCE;
    els.donutArc.style.strokeDashoffset = offset;
    els.donutPercent.textContent = `${pct.toFixed(1)}%`;

    // Category Counts
    els.countAll.textContent = `${active.length} item`;
    els.countImage.textContent = `${groups.image.count} file`;
    els.countDoc.textContent = `${groups.doc.count} file`;
    els.countVideo.textContent = `${groups.video.count} file`;
    els.countArchive.textContent = `${groups.archive.count} file`;

    // Breakdown list in right panel
    els.storageBreakdown.innerHTML = Object.values(groups).map(g => `
        <div class="bd-item">
            <div class="bd-left">
                <span class="bd-dot" style="background:${g.color}"></span>
                <span>${g.label}</span>
            </div>
            <span class="bd-size">${formatBytes(g.bytes)}</span>
        </div>
    `).join("");
}

// =========================================
// RENDER BREADCRUMB, FILE LIST & INSPEKTOR
// =========================================
function renderBreadcrumbs() {
    els.breadcrumbContainer.innerHTML = "";
    if (state.navFilter !== "all" || state.catFilter !== "all" || state.searchQuery) return;

    const path = [];
    let curr = state.currentFolderId;
    while (curr) {
        const folder = cloudItems.find(i => i.id === curr);
        if (!folder) break;
        path.unshift(folder);
        curr = folder.parentId;
    }

    const rootBtn = document.createElement("button");
    rootBtn.className = "crumb-btn";
    rootBtn.textContent = "Cloud Utama";
    rootBtn.onclick = () => { state.currentFolderId = null; state.selectedId = null; renderAll(); };
    els.breadcrumbContainer.appendChild(rootBtn);

    path.forEach(folder => {
        const sep = document.createElement("span");
        sep.innerHTML = `<i class="fa-solid fa-chevron-right" style="font-size:0.65rem"></i>`;
        els.breadcrumbContainer.appendChild(sep);

        const btn = document.createElement("button");
        btn.className = "crumb-btn";
        btn.textContent = folder.name;
        btn.onclick = () => { state.currentFolderId = folder.id; state.selectedId = null; renderAll(); };
        els.breadcrumbContainer.appendChild(btn);
    });
}

function getVisibleItems() {
    const q = state.searchQuery.trim().toLowerCase();

    let list = cloudItems.filter(item => {
        if (state.navFilter === "trash") {
            if (!item.trashed) return false;
        } else {
            if (item.trashed) return false;
        }

        if (q) return item.name.toLowerCase().includes(q);

        if (state.catFilter !== "all") {
            if (item.type === "folder") return false;
            if (state.catFilter === "doc") return item.type === "doc" || item.type === "pdf";
            return item.type === state.catFilter;
        }

        if (state.navFilter === "all") return item.parentId === state.currentFolderId;
        if (state.navFilter === "starred") return item.starred;
        if (state.navFilter === "shared") return item.shared;
        if (state.navFilter === "recent") return item.type !== "folder";
        return true;
    });

    list.sort((a, b) => {
        if (state.sortBy === "name") return a.name.localeCompare(b.name);
        if (state.sortBy === "size") return b.sizeBytes - a.sizeBytes;
        if (a.type === "folder" && b.type !== "folder") return -1;
        if (a.type !== "folder" && b.type === "folder") return 1;
        return 0;
    });

    return list;
}

function renderInspector() {
    const item = cloudItems.find(i => i.id === state.selectedId && !i.trashed);

    if (!item) {
        els.inspectorOverview.classList.remove("hidden");
        els.inspectorDetail.classList.add("hidden");
        return;
    }

    els.inspectorOverview.classList.add("hidden");
    els.inspectorDetail.classList.remove("hidden");

    els.detailThumbBox.className = `detail-thumb-box pv-${item.type}`;
    els.detailThumbBox.innerHTML = item.previewUrl
        ? `<img src="${item.previewUrl}" alt="${item.name}">`
        : `<i class="${getIcon(item.type)}"></i>`;

    els.detailName.textContent = item.name;
    els.detailTypeBadge.textContent = item.ext || item.type;
    els.detailSize.textContent = item.type === "folder" ? "Folder" : formatBytes(item.sizeBytes);
    els.detailDate.textContent = item.updatedAt;

    const parent = cloudItems.find(i => i.id === item.parentId);
    els.detailLocation.textContent = parent ? parent.name : "Cloud Utama";
    els.detailStatus.textContent = item.shared ? "Publik Aktif" : "Pribadi";

    els.detailShareToggle.checked = item.shared;
    els.shareLinkBox.classList.toggle("hidden", !item.shared);
    els.detailShareUrl.value = `https://cloud.Zuper.id/s/${item.id}`;
}

function renderAll() {
    updateAnalytics();
    renderBreadcrumbs();

    const navTitles = {
        all: state.currentFolderId
            ? (cloudItems.find(i => i.id === state.currentFolderId)?.name || "Folder")
            : "Semua File",
        recent: "File Terbaru",
        starred: "File Berbintang",
        shared: "Dibagikan Publik",
        trash: "Sampah"
    };

    const catTitles = { image: "Semua Gambar", doc: "Semua Dokumen", video: "Semua Video", archive: "Arsip & Sistem" };

    els.sectionTitle.textContent = state.searchQuery
        ? `Pencarian: "${state.searchQuery}"`
        : (state.catFilter !== "all" ? catTitles[state.catFilter] : navTitles[state.navFilter]);

    const items = getVisibleItems();
    els.itemCountBadge.textContent = `${items.length} item`;
    els.btnEmptyTrash.classList.toggle("hidden", state.navFilter !== "trash" || items.length === 0);

    els.fileContainer.className = state.viewMode === "grid" ? "file-grid" : "file-list";
    els.fileContainer.innerHTML = "";

    if (items.length === 0) {
        els.emptyState.classList.remove("hidden");
    } else {
        els.emptyState.classList.add("hidden");
        items.forEach(item => {
            const card = document.createElement("article");
            card.className = `file-card ${state.selectedId === item.id ? "selected" : ""}`;

            const previewInner = item.previewUrl
                ? `<img src="${item.previewUrl}" alt="${item.name}">`
                : `<i class="${getIcon(item.type)} big-icon"></i>`;

            const quickBtns = state.navFilter === "trash"
                ? `
                    <button class="float-btn" title="Pulihkan" data-act="restore"><i class="fa-solid fa-rotate-left"></i></button>
                    <button class="float-btn del" title="Hapus Permanen" data-act="purge"><i class="fa-solid fa-xmark"></i></button>
                  `
                : `
                    <button class="float-btn ${item.starred ? "starred" : ""}" title="Bintang" data-act="star">
                        <i class="${item.starred ? "fa-solid" : "fa-regular"} fa-star"></i>
                    </button>
                    <button class="float-btn del" title="Hapus" data-act="trash">
                        <i class="fa-regular fa-trash-can"></i>
                    </button>
                  `;

            card.innerHTML = `
                <div class="card-preview pv-${item.type}">
                    ${previewInner}
                    <span class="ext-badge">${item.ext}</span>
                    <div class="card-floating-bar ${item.starred ? "has-star" : ""}">
                        ${quickBtns}
                    </div>
                </div>
                <div class="card-body">
                    <h4 title="${item.name}">${item.name}</h4>
                    <div class="card-meta">
                        <span class="mono">${item.type === "folder" ? "Folder" : formatBytes(item.sizeBytes)}</span>
                        <span>${item.shared ? '<span class="shared-dot"><i class="fa-solid fa-link"></i> Publik</span>' : item.updatedAt}</span>
                    </div>
                </div>
            `;

            // Klik 1x = Pilih item & tampilkan di Inspector
            card.addEventListener("click", (e) => {
                const actBtn = e.target.closest("[data-act]");
                if (actBtn) {
                    e.stopPropagation();
                    runItemAction(actBtn.dataset.act, item.id);
                    return;
                }
                state.selectedId = item.id;
                renderAll();
                if (window.innerWidth <= 1180) {
                    els.inspectorPanel.classList.add("mobile-open");
                }
            });

            // Klik 2x = Buka Folder atau Lightbox Preview
            card.addEventListener("dblclick", () => openItem(item));

            // Klik Kanan = Context Menu
            card.addEventListener("contextmenu", (e) => {
                e.preventDefault();
                if (item.trashed) return;
                state.selectedId = item.id;
                state.contextTargetId = item.id;
                renderAll();
                showContextMenu(e.clientX, e.clientY);
            });

            els.fileContainer.appendChild(card);
        });
    }

    renderInspector();
}

// =========================================
// AKSI ITEM, UPLOAD & MODAL
// =========================================
function openItem(item) {
    if (!item || item.trashed) {
        showToast("Pulihkan item dari sampah terlebih dahulu.");
        return;
    }
    if (item.type === "folder") {
        state.navFilter = "all";
        state.catFilter = "all";
        state.currentFolderId = item.id;
        state.selectedId = null;
        syncActiveButtons();
        renderAll();
    } else {
        openPreviewLightbox(item);
    }
}

function runItemAction(action, id) {
    const item = cloudItems.find(i => i.id === id);
    if (!item) return;

    if (action === "star") {
        item.starred = !item.starred;
        showToast(item.starred ? `"${item.name}" ditandai berbintang.` : `Bintang dihapus.`);
    } else if (action === "trash") {
        item.trashed = true;
        if (state.selectedId === id) state.selectedId = null;
        showToast(`"${item.name}" dipindah ke Sampah.`);
    } else if (action === "restore") {
        item.trashed = false;
        showToast(`"${item.name}" berhasil dipulihkan.`);
    } else if (action === "purge") {
        cloudItems = cloudItems.filter(i => i.id !== id);
        showToast(`"${item.name}" dihapus permanen.`);
    } else if (action === "share") {
        item.shared = true;
        const url = `https://cloud.Zuper.id/s/${item.id}`;
        navigator.clipboard?.writeText(url).catch(() => {});
        showToast(`Link disalin: ${url}`);
    } else if (action === "rename") {
        openInputModal("rename", item.id);
        return;
    } else if (action === "open") {
        openItem(item);
        return;
    }
    renderAll();
}

function uploadFilesWithProgress(fileList) {
    const files = Array.from(fileList);
    if (!files.length) return;

    els.uploadWidget.classList.remove("hidden");
    els.uwFileName.textContent = files.length === 1 ? files[0].name : `${files.length} file dipilih`;
    let progress = 0;

    const timer = setInterval(() => {
        progress += Math.floor(Math.random() * 24) + 14;
        if (progress >= 100) {
            progress = 100;
            clearInterval(timer);

            files.forEach(file => {
                const type = detectType(file.name);
                cloudItems.unshift({
                    id: `file-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                    parentId: state.navFilter === "all" ? state.currentFolderId : null,
                    name: file.name,
                    type,
                    ext: getExt(file.name),
                    sizeBytes: file.size,
                    updatedAt: getToday(),
                    starred: false,
                    shared: false,
                    trashed: false,
                    previewUrl: type === "image" ? URL.createObjectURL(file) : null,
                    rawFile: file
                });
            });

            setTimeout(() => {
                els.uploadWidget.classList.add("hidden");
                els.uwBar.style.width = "0%";
                renderAll();
                showToast(`${files.length} file berhasil diunggah.`);
            }, 350);
        }
        els.uwBar.style.width = `${progress}%`;
        els.uwPercent.textContent = `${progress}%`;
    }, 90);
}

// Input Modal (New Folder / Rename)
function openInputModal(mode, targetId = null) {
    state.modalMode = mode;
    state.modalTargetId = targetId;

    if (mode === "newFolder") {
        els.inputModalTitle.textContent = "Buat Folder Baru";
        els.inputModalLabel.textContent = "Nama Folder";
        els.modalTextInput.value = "";
        els.modalTextInput.placeholder = "Contoh: Backup Foto 2026";
    } else {
        const item = cloudItems.find(i => i.id === targetId);
        els.inputModalTitle.textContent = "Ubah Nama Item";
        els.inputModalLabel.textContent = "Nama Baru";
        els.modalTextInput.value = item ? item.name : "";
    }

    els.inputModal.classList.remove("hidden");
    setTimeout(() => els.modalTextInput.focus(), 40);
}

function submitInputModal() {
    const val = els.modalTextInput.value.trim();
    if (!val) {
        showToast("Nama tidak boleh kosong.");
        return;
    }

    if (state.modalMode === "newFolder") {
        cloudItems.unshift({
            id: `fld-${Date.now()}`,
            parentId: state.navFilter === "all" ? state.currentFolderId : null,
            name: val,
            type: "folder",
            ext: "DIR",
            sizeBytes: 0,
            updatedAt: getToday(),
            starred: false,
            shared: false,
            trashed: false
        });
        showToast(`Folder "${val}" dibuat.`);
    } else if (state.modalMode === "rename") {
        const item = cloudItems.find(i => i.id === state.modalTargetId);
        if (item) {
            item.name = val;
            if (item.type !== "folder") item.ext = getExt(val);
            showToast(`Nama diubah menjadi "${val}".`);
        }
    }

    els.inputModal.classList.add("hidden");
    renderAll();
}

// Lightbox Preview
function openPreviewLightbox(item) {
    els.previewTitle.textContent = item.name;
    els.previewSubtitle.textContent = `${formatBytes(item.sizeBytes)} • Diperbarui ${item.updatedAt}`;

    if (item.previewUrl) {
        els.previewStage.innerHTML = `<img src="${item.previewUrl}" alt="${item.name}">`;
    } else {
        els.previewStage.innerHTML = `
            <div class="preview-fallback">
                <i class="${getIcon(item.type)}"></i>
                <p>Siap ditampilkan secara streaming setelah terhubung ke API Server.<br>
                Format terdeteksi: <strong>${item.ext}</strong></p>
            </div>
        `;
    }
    els.previewModal.classList.remove("hidden");
}

function downloadItem(item) {
    if (!item || item.type === "folder") {
        showToast("Kompresi ZIP folder tersedia di mode backend server.");
        return;
    }
    if (item.rawFile) {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(item.rawFile);
        a.download = item.name;
        a.click();
    }
    showToast(`Mengunduh "${item.name}"...`);
}

function showContextMenu(x, y) {
    els.contextMenu.classList.remove("hidden");
    const menuW = 205;
    const menuH = 220;
    els.contextMenu.style.left = `${Math.min(x, window.innerWidth - menuW)}px`;
    els.contextMenu.style.top = `${Math.min(y, window.innerHeight - menuH)}px`;
}

function hideContextMenu() {
    els.contextMenu.classList.add("hidden");
}

function syncActiveButtons() {
    els.navLinks.forEach(b => b.classList.toggle("active", b.dataset.filter === state.navFilter));
    els.catCards.forEach(c => c.classList.toggle("active", c.dataset.cat === state.catFilter));
}

// =========================================
// EVENT LISTENERS
// =========================================
els.navLinks.forEach(btn => {
    btn.addEventListener("click", () => {
        state.navFilter = btn.dataset.filter;
        state.catFilter = "all";
        state.currentFolderId = null;
        state.selectedId = null;
        syncActiveButtons();
        renderAll();
        els.sidebar.classList.remove("open");
        els.sidebarOverlay.classList.remove("active");
    });
});

els.catCards.forEach(card => {
    card.addEventListener("click", () => {
        state.catFilter = card.dataset.cat;
        if (state.navFilter === "trash") state.navFilter = "all";
        state.selectedId = null;
        syncActiveButtons();
        renderAll();
    });
});

els.searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderAll();
});

// Shortcut Ctrl + K untuk Search
document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        els.searchInput.focus();
    }
    if (e.key === "Escape") {
        hideContextMenu();
        els.inputModal.classList.add("hidden");
        els.previewModal.classList.add("hidden");
    }
});

// Theme Switcher (Dark / Light)
els.btnThemeToggle.addEventListener("click", () => {
    const html = document.documentElement;
    const isDark = html.getAttribute("data-theme") === "dark";
    html.setAttribute("data-theme", isDark ? "light" : "dark");
    els.btnThemeToggle.innerHTML = isDark
        ? `<i class="fa-solid fa-moon"></i>`
        : `<i class="fa-solid fa-sun"></i>`;
});

// Toggle Inspector Panel
els.btnToggleInspector.addEventListener("click", () => {
    if (window.innerWidth <= 1180) {
        els.inspectorPanel.classList.toggle("mobile-open");
    } else {
        els.appShell.classList.toggle("inspector-collapsed");
    }
});

// Sort & View Toggle
els.sortSelect.addEventListener("change", (e) => { state.sortBy = e.target.value; renderAll(); });
els.btnGridView.addEventListener("click", () => {
    state.viewMode = "grid";
    els.btnGridView.classList.add("active");
    els.btnListView.classList.remove("active");
    renderAll();
});
els.btnListView.addEventListener("click", () => {
    state.viewMode = "list";
    els.btnListView.classList.add("active");
    els.btnGridView.classList.remove("active");
    renderAll();
});

// Upload & Full-Window Drag-and-Drop
els.btnUploadTrigger.addEventListener("click", () => els.fileInput.click());
els.fileInput.addEventListener("change", (e) => {
    uploadFilesWithProgress(e.target.files);
    els.fileInput.value = "";
});

let dragCounter = 0;
window.addEventListener("dragenter", (e) => {
    e.preventDefault();
    dragCounter++;
    els.globalDropOverlay.classList.remove("hidden");
});
window.addEventListener("dragover", (e) => e.preventDefault());
window.addEventListener("dragleave", () => {
    dragCounter--;
    if (dragCounter <= 0) {
        dragCounter = 0;
        els.globalDropOverlay.classList.add("hidden");
    }
});
window.addEventListener("drop", (e) => {
    e.preventDefault();
    dragCounter = 0;
    els.globalDropOverlay.classList.add("hidden");
    if (e.dataTransfer.files.length) uploadFilesWithProgress(e.dataTransfer.files);
});

// Inspector Detail Buttons
els.btnCloseDetail.addEventListener("click", () => {
    state.selectedId = null;
    els.inspectorPanel.classList.remove("mobile-open");
    renderAll();
});
els.btnDetailOpen.addEventListener("click", () => openItem(cloudItems.find(i => i.id === state.selectedId)));
els.btnDetailDownload.addEventListener("click", () => downloadItem(cloudItems.find(i => i.id === state.selectedId)));
els.btnDetailRename.addEventListener("click", () => openInputModal("rename", state.selectedId));
els.btnDetailDelete.addEventListener("click", () => runItemAction("trash", state.selectedId));

els.detailShareToggle.addEventListener("change", (e) => {
    const item = cloudItems.find(i => i.id === state.selectedId);
    if (!item) return;
    item.shared = e.target.checked;
    renderAll();
    showToast(item.shared ? "Akses publik diaktifkan." : "Akses publik dinonaktifkan.");
});

els.btnCopyShareUrl.addEventListener("click", () => {
    navigator.clipboard?.writeText(els.detailShareUrl.value).catch(() => {});
    showToast("Link publik berhasil disalin.");
});

// Context Menu Actions
els.contextMenu.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-ctx]");
    if (!btn) return;
    runItemAction(btn.dataset.ctx, state.contextTargetId);
    hideContextMenu();
});
window.addEventListener("click", hideContextMenu);

// Empty Trash & Modals
els.btnEmptyTrash.addEventListener("click", () => {
    cloudItems = cloudItems.filter(i => !i.trashed);
    state.selectedId = null;
    renderAll();
    showToast("Sampah telah dikosongkan.");
});

els.btnNewFolder.addEventListener("click", () => openInputModal("newFolder"));
els.btnCloseInputModal.addEventListener("click", () => els.inputModal.classList.add("hidden"));
els.btnCancelInputModal.addEventListener("click", () => els.inputModal.classList.add("hidden"));
els.btnConfirmInputModal.addEventListener("click", submitInputModal);
els.modalTextInput.addEventListener("keydown", (e) => { if (e.key === "Enter") submitInputModal(); });

els.btnClosePreview.addEventListener("click", () => els.previewModal.classList.add("hidden"));
els.btnModalShare.addEventListener("click", () => runItemAction("share", state.selectedId));
els.btnModalDownload.addEventListener("click", () => downloadItem(cloudItems.find(i => i.id === state.selectedId)));

// Mobile Sidebar
els.menuToggleBtn.addEventListener("click", () => {
    els.sidebar.classList.add("open");
    els.sidebarOverlay.classList.add("active");
});
els.closeSidebarBtn.addEventListener("click", () => {
    els.sidebar.classList.remove("open");
    els.sidebarOverlay.classList.remove("active");
});
els.sidebarOverlay.addEventListener("click", () => {
    els.sidebar.classList.remove("open");
    els.sidebarOverlay.classList.remove("active");
});

// Render Awal
renderAll();