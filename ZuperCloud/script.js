// =========================================
// CEK SESI LOGIN (AUTH GUARD)
// =========================================
const SESSION_KEY = "zupercloud_session";
const THEME_KEY = "zupercloud_theme";
const currentUser = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");

if (!currentUser) {
    window.location.href = "login.html";
    throw new Error("Belum login, mengalihkan ke halaman login...");
}

// Kunci penyimpanan TERPISAH untuk setiap user
const USER_FILES_KEY = `zupercloud_files_${currentUser.username}`;
const USER_QUOTA_GB = currentUser.quotaGB || 50;
const TOTAL_QUOTA = USER_QUOTA_GB * 1024 * 1024 * 1024;
const DONUT_CIRCUMFERENCE = 2 * Math.PI * 56;

// =========================================
// MUAT DATA KHUSUS USER YANG SEDANG LOGIN
// =========================================
function getToday() {
    return new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
}

function getInitialFilesForUser(user) {
    if (user.username === "admin") {
        return [
            {
                id: "fld-1",
                parentId: null,
                name: "Project Server & Jaringan",
                type: "folder",
                ext: "DIR",
                sizeBytes: 0,
                updatedAt: "30 Nov 2026",
                starred: true,
                shared: false,
                trashed: false
            },
            {
                id: "file-1",
                parentId: null,
                name: "Arsitektur_ZuperCloud.pdf",
                type: "pdf",
                ext: "PDF",
                sizeBytes: 6.4 * 1024 * 1024,
                updatedAt: "30 Nov 2026",
                starred: true,
                shared: true,
                trashed: false
            }
        ];
    }

    return [
        {
            id: `fld-home-${user.username}`,
            parentId: null,
            name: `Dokumen Pribadi (${user.username})`,
            type: "folder",
            ext: "DIR",
            sizeBytes: 0,
            updatedAt: getToday(),
            starred: false,
            shared: false,
            trashed: false
        }
    ];
}

function loadUserFiles() {
    const saved = localStorage.getItem(USER_FILES_KEY);
    if (saved) {
        try {
            return JSON.parse(saved);
        } catch {
            return getInitialFilesForUser(currentUser);
        }
    }
    const initial = getInitialFilesForUser(currentUser);
    localStorage.setItem(USER_FILES_KEY, JSON.stringify(initial));
    return initial;
}

function saveUserFiles() {
    try {
        const serializable = cloudItems.map(({ rawFile, ...rest }) => rest);
        localStorage.setItem(USER_FILES_KEY, JSON.stringify(serializable));
    } catch {
        showToast("Memori browser penuh. Preview foto besar tidak disimpan permanen.");
    }
}

let cloudItems = loadUserFiles();

let state = {
    navFilter: "all",
    catFilter: "all",
    currentFolderId: null,
    selectedId: null,
    viewMode: "grid",
    sortBy: "default",
    searchQuery: "",
    modalMode: null,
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
    btnLogout: $("btnLogout"),
    profileAvatar: $("profileAvatar"),
    profileName: $("profileName"),
    profileRole: $("profileRole"),
    inspectorQuotaTag: $("inspectorQuotaTag"),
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
    contextMenu: $("contextMenu"),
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
// INISIALISASI PROFIL & TEMA USER
// =========================================
function initUserProfileUI() {
    const initials = currentUser.fullname
        .split(" ")
        .map(word => word[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);

    if (els.profileAvatar) els.profileAvatar.textContent = initials || "US";
    if (els.profileName) els.profileName.textContent = currentUser.fullname;
    if (els.profileRole) els.profileRole.textContent = `@${currentUser.username}`;
    if (els.inspectorQuotaTag) els.inspectorQuotaTag.textContent = `KUOTA ${USER_QUOTA_GB} GB`;

    const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);
    els.btnThemeToggle.innerHTML = savedTheme === "dark"
        ? `<i class="fa-solid fa-sun"></i>`
        : `<i class="fa-solid fa-moon"></i>`;
}

// =========================================
// HELPER FUNCTIONS
// =========================================
function formatBytes(bytes) {
    if (!bytes) return "0 B";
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

function readImageAsDataURL(file) {
    return new Promise((resolve) => {
        if (file.size > 1.5 * 1024 * 1024) {
            resolve(null);
            return;
        }
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(file);
    });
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
    els.miniStorageFill.style.width = `${totalBytes > 0 ? Math.max(pct, 2) : 0}%`;
    els.miniStorageText.textContent = `${formatBytes(totalBytes)} / ${USER_QUOTA_GB} GB`;
    els.miniStoragePct.textContent = `${pct.toFixed(1)}%`;

    const offset = DONUT_CIRCUMFERENCE - (pct / 100) * DONUT_CIRCUMFERENCE;
    els.donutArc.style.strokeDashoffset = offset;
    els.donutPercent.textContent = `${pct.toFixed(1)}%`;

    els.countAll.textContent = `${active.length} item`;
    els.countImage.textContent = `${groups.image.count} file`;
    els.countDoc.textContent = `${groups.doc.count} file`;
    els.countVideo.textContent = `${groups.video.count} file`;
    els.countArchive.textContent = `${groups.archive.count} file`;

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
    rootBtn.textContent = `Ruang @${currentUser.username}`;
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
    els.detailLocation.textContent = parent ? parent.name : `/${currentUser.username}`;
    els.detailStatus.textContent = item.shared ? "Publik Aktif" : "Pribadi";

    els.detailShareToggle.checked = item.shared;
    els.shareLinkBox.classList.toggle("hidden", !item.shared);
    els.detailShareUrl.value = `https://cloud.zupercloud.id/u/${currentUser.username}/${item.id}`;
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

            card.addEventListener("dblclick", () => openItem(item));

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
        const url = `https://cloud.zupercloud.id/u/${currentUser.username}/${item.id}`;
        navigator.clipboard?.writeText(url).catch(() => {});
        showToast(`Link disalin: ${url}`);
    } else if (action === "rename") {
        openInputModal("rename", item.id);
        return;
    } else if (action === "open") {
        openItem(item);
        return;
    }
    saveUserFiles();
    renderAll();
}

async function uploadFilesWithProgress(fileList) {
    const files = Array.from(fileList);
    if (!files.length) return;

    els.uploadWidget.classList.remove("hidden");
    els.uwFileName.textContent = files.length === 1 ? files[0].name : `${files.length} file dipilih`;

    const preparedItems = [];
    for (const file of files) {
        const type = detectType(file.name);
        const previewUrl = type === "image" ? await readImageAsDataURL(file) : null;
        preparedItems.push({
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
            previewUrl,
            rawFile: file
        });
    }

    let progress = 0;
    const timer = setInterval(() => {
        progress += Math.floor(Math.random() * 25) + 18;
        if (progress >= 100) {
            progress = 100;
            clearInterval(timer);

            preparedItems.forEach(item => cloudItems.unshift(item));
            saveUserFiles();

            setTimeout(() => {
                els.uploadWidget.classList.add("hidden");
                els.uwBar.style.width = "0%";
                renderAll();
                showToast(`${files.length} file disimpan ke ruang @${currentUser.username}.`);
            }, 300);
        }
        els.uwBar.style.width = `${progress}%`;
        els.uwPercent.textContent = `${progress}%`;
    }, 80);
}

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
    saveUserFiles();
    renderAll();
}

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
    } else if (item.previewUrl) {
        const a = document.createElement("a");
        a.href = item.previewUrl;
        a.download = item.name;
        a.click();
    }
    showToast(`Mengunduh "${item.name}"...`);
}

function showContextMenu(x, y) {
    els.contextMenu.classList.remove("hidden");
    els.contextMenu.style.left = `${Math.min(x, window.innerWidth - 205)}px`;
    els.contextMenu.style.top = `${Math.min(y, window.innerHeight - 220)}px`;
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
if (els.btnLogout) {
    els.btnLogout.addEventListener("click", () => {
        localStorage.removeItem(SESSION_KEY);
        window.location.href = "login.html";
    });
}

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

els.btnThemeToggle.addEventListener("click", () => {
    const html = document.documentElement;
    const nextTheme = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", nextTheme);
    localStorage.setItem(THEME_KEY, nextTheme);
    els.btnThemeToggle.innerHTML = nextTheme === "dark"
        ? `<i class="fa-solid fa-sun"></i>`
        : `<i class="fa-solid fa-moon"></i>`;
});

els.btnToggleInspector.addEventListener("click", () => {
    if (window.innerWidth <= 1180) {
        els.inspectorPanel.classList.toggle("mobile-open");
    } else {
        els.appShell.classList.toggle("inspector-collapsed");
    }
});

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
    saveUserFiles();
    renderAll();
    showToast(item.shared ? "Akses publik diaktifkan." : "Akses publik dinonaktifkan.");
});

els.btnCopyShareUrl.addEventListener("click", () => {
    navigator.clipboard?.writeText(els.detailShareUrl.value).catch(() => {});
    showToast("Link publik berhasil disalin.");
});

els.contextMenu.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-ctx]");
    if (!btn) return;
    runItemAction(btn.dataset.ctx, state.contextTargetId);
    hideContextMenu();
});
window.addEventListener("click", hideContextMenu);

els.btnEmptyTrash.addEventListener("click", () => {
    cloudItems = cloudItems.filter(i => !i.trashed);
    state.selectedId = null;
    saveUserFiles();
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

// Jalankan Inisialisasi
initUserProfileUI();
renderAll();