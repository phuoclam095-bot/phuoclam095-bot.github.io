const PATHS = {
    LIST: '/api/get-album-list',
    DELETE: '/api/delete-album',
    EXPORT: '/api/export_filenames',
    SELECTED_PHOTOS: '/api/get-selected-photos',
    NOTES: '/api/get-album-notes',
    CLIENT: 'https://chonanhnhanh.vn/'
};

const PATH_ZIP_DOWNLOAD = '/api/download-selected-zip';
const pageSize = 20;

let adminEmail = localStorage.getItem('admin_email');
let allAlbums = [];
window.allAlbums = allAlbums;

let displayedCount = 0;
let editStoredLogoBase64 = '';
let currentLightboxPhotos = [];
let currentIndex = 0;
let currentCoverFolderId = '';

function syncAlbumsState(nextAlbums) {
    allAlbums = Array.isArray(nextAlbums) ? nextAlbums : [];
    window.allAlbums = allAlbums;
}

function handleSessionExpired(msg) {
    alert(msg || 'Phiên đăng nhập đã hết hạn hoặc không hợp lệ. Vui lòng đăng nhập lại!');
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = '/';
}

function hasValidSessionOrRedirect() {
    const isLoggedIn = localStorage.getItem('admin_is_logged_in') === 'true';
    const token = localStorage.getItem('admin_session_token');
    if (isLoggedIn && (!token || token === 'null' || token.trim() === '')) {
        localStorage.clear();
        sessionStorage.clear();
        window.location.href = '/';
        return false;
    }
    return true;
}

function getAlbumCacheKey() {
    const email = localStorage.getItem('admin_email') || adminEmail || 'default';
    return 'cache_albums_' + email;
}

function showToast(msg) {
    const t = document.getElementById('toastNotice');
    if (!t) return;
    t.innerText = msg;
    t.style.display = 'block';
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
        t.style.display = 'none';
    }, 2200);
}

function filterAlbums() {
    const kw = (document.getElementById('albumSearch')?.value || '').toLowerCase();
    renderAlbums(
        allAlbums.filter(a => (a.folderName || a.name || '').toLowerCase().includes(kw))
    );
}

function applyCurrentLang() {
    const currentLang = localStorage.getItem('preferred_lang') || 'vi';
    if (typeof applyTranslations === 'function') {
        applyTranslations(currentLang);
    }
}

function renderAlbums(albums) {
    const grid = document.getElementById('albumGrid');
    if (!grid) return;

    grid.innerHTML = '';
    displayedCount = 0;
    window._currentFilteredAlbums = albums;
    appendMoreAlbums();

    const countEl = document.getElementById('albumCount');
    if (countEl) countEl.innerText = albums.length;

    applyCurrentLang();
}

function appendMoreAlbums() {
    const grid = document.getElementById('albumGrid');
    const albums = window._currentFilteredAlbums || [];

    if (!grid || displayedCount >= albums.length) return;

    const nextBatch = albums.slice(displayedCount, displayedCount + pageSize);
    const fragment = document.createDocumentFragment();

    nextBatch.forEach((a, idx) => {
        fragment.appendChild(createAlbumCard(a, displayedCount + idx));
    });

    grid.appendChild(fragment);
    displayedCount += nextBatch.length;
    applyCurrentLang();
}

window.addEventListener('scroll', () => {
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 300) {
        appendMoreAlbums();
    }
});

function getAlbumProgressInfo(album) {
    const isEn = (
        localStorage.getItem('preferred_lang') ||
        localStorage.getItem('site_lang') ||
        'vi'
    ).toLowerCase().startsWith('en');

    const selectedCount = Number(
        album.selected_photos ??
        album.selected_count ??
        album.selectedCount ??
        0
    ) || 0;

    const isCompleted =
        album.selection_status === 'completed' ||
        album.is_completed === true ||
        (typeof album.progress_label === 'string' && album.progress_label.toLowerCase().includes('hoàn thành')) ||
        (typeof album.progress_label === 'string' && album.progress_label.startsWith('Khách đã chọn xong'));

    if (isCompleted) {
        return {
            text: isEn ? 'Completed' : 'Hoàn thành',
            statusClass: 'is-completed'
        };
    }

    if (selectedCount <= 0) {
        return {
            text: isEn ? 'Client viewing' : 'Khách đang xem',
            statusClass: 'is-empty'
        };
    }

    return {
        text: isEn ? 'Client selecting photos' : 'Khách đang chọn ảnh',
        statusClass: 'is-selecting'
    };
}

function createSlug(str) {
    if (!str) return 'album';
    return str.toString().toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[đĐ]/g, 'd')
        .replace(/([^0-9a-z])/g, '')
        .trim();
}

function toSlug(str) {
    if (!str) return '';
    return str.toString().toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[đĐ]/g, 'd')
        .replace(/([^0-9a-z])/g, '')
        .trim();
}

function createAlbumCard(album, index = 0) {
    const card = document.createElement('div');
    const id = album.folder_id || album.folderId || album.id;
    const isPriority = index < 8;
    card.className = 'album-card-vip';
    card.id = `card-${id}`;

    const folderName = album.folderName || album.name || 'VIP Album';
    const albumTitle = folderName.replace(/'/g, "\\'");

    const coverId = album.cover_image_id || album.coverImageId || album.thumbnailFileId;
    const img = coverId
        ? `https://lh3.googleusercontent.com/d/${coverId}=w450-l78-rw`
        : 'https://images.unsplash.com/photo-1542838132-e0c19b48b940?auto=format&fit=crop&w=450&q=70&fm=webp';

    const selectedCount = Number(album.selected_photos || 0);
    const totalCount = Number(album.total_photos || 0);
    const commentCount = Number(album.comments || 0);
    const pct = totalCount > 0 ? Math.min(100, Math.round((selectedCount / totalCount) * 100)) : 0;
    const progress = getAlbumProgressInfo(album);

    const localStudioSlug = localStorage.getItem('admin_studio_slug');
    const rawStudio = localStudioSlug || album.studio_slug || album.studioSlug || album.studio || 'studio';
    const studioSlug = toSlug(rawStudio);
    const albumSlug = album.album_slug || album.albumSlug || createSlug(folderName);

    const clientPageUrl = `${PATHS.CLIENT}${studioSlug}/${albumSlug}`;
    const driveFolderUrl = `https://drive.google.com/drive/folders/${id}`;

    card.innerHTML = `
        <div class="card-img-wrapper" onclick="openDirectCoverModal('${id}', '${albumTitle}')" title="Bấm để đổi ảnh bìa">
            <img src="${img}" alt="${folderName}" ${isPriority ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async" referrerpolicy="no-referrer" width="450" height="300"
                 onerror="if(!this.dataset.t1 && '${coverId || ''}'){this.dataset.t1='1';this.src='/api/thumb?id=${encodeURIComponent(coverId || '')}&sz=w450-l78-rw';}">
            <div class="cover-top-bar">
                <span class="cover-status-badge ${selectedCount > 0 ? 'has-selection' : ''}">
                    <i class="fas fa-heart me-1"></i>${pct}%
                </span>
                <span class="cover-edit-badge">
                    <i class="fas fa-camera me-1"></i>Đổi bìa
                </span>
            </div>
            <div class="cover-progress-line">
                <div class="cover-progress-fill" style="width: ${pct}%;"></div>
            </div>
        </div>

        <div class="album-card-body">
            <div class="d-flex align-items-center justify-content-between gap-2">
                <h3 class="album-vip-title" title="${folderName}">${folderName}</h3>
                <button type="button" class="btn-card-settings" onclick="openSettingsModal('${id}')" title="Cấu hình album">
                    <i class="fas fa-sliders-h"></i>
                </button>
            </div>
            <div class="album-progress-pill ${progress.statusClass}" style="margin: 6px 0 10px; font-size: 0.76rem; font-weight: 700;">
                ${progress.text}
            </div>

            <div class="stats-grid-colored">
                <div class="stat-box-item box-selected" onclick="openSelectedPhotosModal('${id}', '${albumTitle}')" title="Xem danh sách ảnh khách đã chọn">
                    <span class="stat-box-num">${selectedCount}</span>
                    <span class="stat-box-lbl" data-i18n="lbl_selected">CHỌN</span>
                </div>
                <div class="stat-box-item box-total" onclick="openDirectCoverModal('${id}', '${albumTitle}')" title="Xem toàn bộ ảnh trong album">
                    <span class="stat-box-num">${totalCount}</span>
                    <span class="stat-box-lbl" data-i18n="lbl_total">TỔNG</span>
                </div>
                <div class="stat-box-item box-note" onclick="openNoteModal('${id}', '${albumTitle}')" title="Xem ghi chú chỉnh sửa của khách">
                    <span class="stat-box-num">${commentCount}</span>
                    <span class="stat-box-lbl" data-i18n="lbl_note">GHI CHÚ</span>
                </div>
            </div>

            <div class="vip-actions-row">
                <button type="button" class="btn-act btn-act-zip" onclick="downloadSelectedZip('${id}', '${albumTitle}')" title="Tải toàn bộ ảnh đã chọn dạng file ZIP">
                    <i class="fas fa-download"></i> <span>Tải ZIP</span>
                </button>
                <button type="button" class="btn-act btn-act-link" onclick="openAlbumLinksModal('${albumTitle}', '${clientPageUrl}', '${driveFolderUrl}')" title="Lấy link gửi khách & link Drive">
                    <i class="fas fa-link"></i> <span>Link</span>
                </button>
                <button type="button" class="btn-act btn-act-copy v-export" onclick="handleExportClick('${id}', '${albumTitle}')" title="Sao chép danh sách tên file">
                    <i class="far fa-copy"></i> <span>Copy</span>
                </button>
                <button type="button" class="btn-act-del v-delete" onclick="deleteAlbum('${id}', '${albumTitle}')" title="Xóa album">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        </div>`;
    return card;
}

async function downloadSelectedZip(folderId, albumName, buttonElement) {
    const isEn = (
        localStorage.getItem('preferred_lang') ||
        localStorage.getItem('site_lang') ||
        'vi'
    ).toLowerCase().startsWith('en');

    const fallbackBtn = document.querySelector(`#card-${folderId} .btn-act-zip`);
    const btn = buttonElement || fallbackBtn || (typeof event !== 'undefined' && event?.currentTarget ? event.currentTarget : null);
    const oldBtnContent = btn ? btn.innerHTML : '';

    if (typeof JSZip === 'undefined') {
        alert(isEn
            ? 'JSZip library is missing. Please reload the page!'
            : 'Thiếu thư viện JSZip. Vui lòng tải lại trang!');
        return;
    }

    const loadingModal = document.getElementById('zipLoadingModal');
    const statusText = document.getElementById('zipStatusText');
    const setStatus = (html) => { if (statusText) statusText.innerHTML = html; };

    const safeAlbumName = albumName || (isEn ? 'album' : 'album');

    if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<span class="spinner-border spinner-border-sm me-1"></span> 0%`;
    }
    if (loadingModal) loadingModal.style.display = 'flex';
    setStatus(
        isEn
            ? `Loading selected photos list for <b>"${safeAlbumName}"</b>...`
            : `Đang lấy danh sách ảnh đã chọn của <b>"${safeAlbumName}"</b>...`
    );

    const startTime = Date.now();
    let totalBytes = 0;
    let originalCount = 0;
    let fallbackCount = 0;
    let skippedCount = 0;

    const usedNames = new Map();
    function getUniqueFileName(rawName, fallbackIndex) {
        const baseName = (rawName || `photo_${fallbackIndex + 1}.jpg`).trim() || `photo_${fallbackIndex + 1}.jpg`;
        const dotIdx = baseName.lastIndexOf('.');
        const stem = dotIdx > 0 ? baseName.slice(0, dotIdx) : baseName;
        const ext = dotIdx > 0 ? baseName.slice(dotIdx) : '';
        const key = baseName.toLowerCase();
        const count = usedNames.get(key) || 0;
        usedNames.set(key, count + 1);
        return count === 0 ? baseName : `${stem} (${count + 1})${ext}`;
    }

    async function fetchOriginalBlobById(photo, index) {
        const cleanId = String(photo.id || photo.fileId || photo.file_id || '').trim();
        if (!cleanId) return { blob: null, source: 'missing_id' };

        const customOriginalUrl = photo.downloadUrl || photo.originalUrl || '';
        const driveDownloadUrl = `https://drive.google.com/uc?export=download&id=${encodeURIComponent(cleanId)}`;
        const fallbackThumbUrl = `/api/thumb?id=${encodeURIComponent(cleanId)}&sz=w2000`;

        // 1. Thử tải file gốc theo ID
        const originalCandidates = [customOriginalUrl, driveDownloadUrl].filter(Boolean);
        for (const url of originalCandidates) {
            try {
                const resp = await fetch(url);
                if (!resp.ok) continue;
                const b = await resp.blob();
                // Tránh nhận nhầm trang HTML xác nhận/lỗi của Drive
                if (b && b.size > 0 && !String(b.type || '').includes('text/html')) {
                    return { blob: b, source: 'original' };
                }
            } catch (_) {}
        }

        // 2. Dự phòng nếu link gốc bị chặn CORS hoặc lỗi mạng tạm thời
        try {
            const rThumb = await fetch(fallbackThumbUrl);
            if (rThumb.ok) {
                const bThumb = await rThumb.blob();
                if (bThumb && bThumb.size > 0 && !String(bThumb.type || '').includes('text/html')) {
                    return { blob: bThumb, source: 'fallback' };
                }
            }
        } catch (_) {}

        return { blob: null, source: 'failed', index };
    }

    try {
        const email = encodeURIComponent(localStorage.getItem('admin_email') || adminEmail || '');
        const sToken = encodeURIComponent(localStorage.getItem('admin_session_token') || '');

        const res = await fetch(
            `${PATHS.SELECTED_PHOTOS}?folderId=${encodeURIComponent(folderId)}&adminEmail=${email}&sessionToken=${sToken}`
        );
        if (res.status === 401 || res.status === 403) {
            handleSessionExpired();
            return;
        }
        if (!res.ok) {
            throw new Error(isEn ? `Failed to fetch photo list (${res.status})` : `Không lấy được danh sách ảnh (${res.status})`);
        }

        const data = await res.json();
        const photos = Array.isArray(data) ? data : (data.photos || data.data || data.items || []);
        if (!photos.length) {
            throw new Error(
                isEn
                    ? 'No photos have been selected in this album yet!'
                    : 'Khách hàng chưa chọn bức ảnh nào trong album này!'
            );
        }

        const zip = new JSZip();
        const total = photos.length;
        let done = 0;
        const batchSize = 4; // Tải 4 ảnh gốc/lần để ổn định băng thông & RAM trình duyệt

        for (let i = 0; i < total; i += batchSize) {
            const batch = photos.slice(i, i + batchSize);
            await Promise.all(batch.map(async (p, idx) => {
                const globalIdx = i + idx;
                const fileName = getUniqueFileName(p.name, globalIdx);
                const { blob, source } = await fetchOriginalBlobById(p, globalIdx);

                if (blob && blob.size > 0) {
                    zip.file(fileName, blob);
                    totalBytes += blob.size;
                    if (source === 'original') originalCount++;
                    else if (source === 'fallback') fallbackCount++;
                } else {
                    skippedCount++;
                }

                done++;
                const pct = Math.round((done / total) * 100);
                const mb = (totalBytes / (1024 * 1024)).toFixed(1);
                if (btn) btn.innerHTML = `<span class="spinner-border spinner-border-sm me-1"></span> ${pct}%`;

                setStatus(
                    isEn
                        ? `Fetching originals <b>${done}/${total}</b> (${pct}%) • <b>${mb} MB</b><br>` +
                          `Original: <b>${originalCount}</b>` +
                          (fallbackCount ? ` • Fallback: <span style="color:#38bdf8">${fallbackCount}</span>` : '') +
                          (skippedCount ? ` • Skipped: <span style="color:#f59e0b">${skippedCount}</span>` : '') +
                          `<br><span style="opacity:0.85">You can hide this notice; ZIP will download automatically when ready.</span>`
                        : `Đang tải ảnh gốc <b>${done}/${total}</b> (${pct}%) • <b>${mb} MB</b><br>` +
                          `Ảnh gốc: <b>${originalCount}</b>` +
                          (fallbackCount ? ` • Dự phòng: <span style="color:#38bdf8">${fallbackCount}</span>` : '') +
                          (skippedCount ? ` • Bỏ qua: <span style="color:#f59e0b">${skippedCount}</span>` : '') +
                          `<br><span style="opacity:0.85">Bạn có thể ẩn thông báo này, file sẽ tự tải khi xong.</span>`
                );
            }));
        }

        const packedCount = originalCount + fallbackCount;
        if (packedCount <= 0) {
            throw new Error(
                isEn
                    ? 'Could not download any photos from this album.'
                    : 'Không tải được ảnh nào từ album này.'
            );
        }

        setStatus(
            isEn
                ? `Creating ZIP archive (${packedCount} photos)...`
                : `Đang tạo file ZIP (${packedCount} ảnh)...`
        );
        const zipBlob = await zip.generateAsync({ type: 'blob', compression: 'STORE' });

        const downloadUrl = URL.createObjectURL(zipBlob);
        const a = document.createElement('a');
        a.href = downloadUrl;
        a.download = `${safeAlbumName}_original.zip`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(downloadUrl);

        const elapsedSec = Number(((Date.now() - startTime) / 1000).toFixed(1));
        const finalMb = Number((zipBlob.size / (1024 * 1024)).toFixed(1));
        const avgMbPerPhoto = Number((finalMb / packedCount).toFixed(2));

        console.info('[ZIP Insight]', {
            album: safeAlbumName,
            totalSelected: total,
            packedTotal: packedCount,
            originalCount,
            fallbackCount,
            skippedCount,
            zipSizeMB: finalMb,
            avgPhotoMB: avgMbPerPhoto,
            durationSec: elapsedSec
        });

        if (loadingModal) loadingModal.style.display = 'none';
        showToast(
            isEn
                ? `ZIP ready: ${packedCount}/${total} photos (${finalMb} MB in ${elapsedSec}s)`
                : `Xong ZIP: ${packedCount}/${total} ảnh (${finalMb} MB trong ${elapsedSec}s)`
        );
    } catch (error) {
        console.error('[ZIP Insight] Error:', error);
        if (loadingModal) loadingModal.style.display = 'none';
        alert(
            isEn
                ? `Cannot download ZIP: ${error.message}`
                : `Không thể tải file ZIP: ${error.message}`
        );
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = oldBtnContent;
        }
    }
}
function closeZipLoading() {
    const loadingModal = document.getElementById('zipLoadingModal');
    if (loadingModal) loadingModal.style.display = 'none';
}

function openAlbumLinksModal(albumName, clientUrl, driveUrl) {
    document.getElementById('linksModalAlbumName').innerText = `Album: ${albumName}`;
    document.getElementById('inputClientLink').value = clientUrl;
    document.getElementById('inputDriveLink').value = driveUrl;
    new bootstrap.Modal(document.getElementById('albumLinksModal')).show();
}

function copyLinkText(elementId) {
    const inputEl = document.getElementById(elementId);
    if (!inputEl) return;
    inputEl.select();
    inputEl.setSelectionRange(0, 99999);
    navigator.clipboard.writeText(inputEl.value).then(() => {
        showToast("Đã sao chép liên kết vào bộ nhớ tạm!");
    }).catch(err => {
        console.error("Lỗi khi sao chép: ", err);
        showToast("Không thể sao chép liên kết!");
    });
}

async function openSelectedPhotosModal(folderId, albumName) {
    showToast("Đang tải danh sách ảnh đã chọn...");
    try {
        const email = encodeURIComponent(localStorage.getItem('admin_email') || adminEmail || '');
        const sToken = encodeURIComponent(localStorage.getItem('admin_session_token') || '');
        const res = await fetch(
            `${PATHS.SELECTED_PHOTOS}?folderId=${encodeURIComponent(folderId)}&adminEmail=${email}&sessionToken=${sToken}`
        );
        if (res.status === 401 || res.status === 403) {
            handleSessionExpired();
            return;
        }

        const data = await res.json();
        currentLightboxPhotos = Array.isArray(data) ? data : (data.photos || data.data || data.items || []);

        const infoEl = document.getElementById('selectedModalInfo');
        if (infoEl) {
            infoEl.innerText = `Album: ${albumName || 'Chi tiết'} (Đã chọn: ${currentLightboxPhotos.length} ảnh)`;
        }

        const grid = document.getElementById('selectedPhotosGrid');
        if (grid) {
            renderClientMasonry(grid, currentLightboxPhotos, 'selected');
        }

        const modalEl = document.getElementById('selectedPhotosModal');
        if (modalEl) {
            new bootstrap.Modal(modalEl).show();
        }
    } catch (e) {
        console.error("Lỗi:", e);
        showToast("Không thể tải danh sách ảnh đã chọn!");
    }
}

async function openNoteModal(folderId, albumName) {
    showToast("Đang tải ghi chú...");
    try {
        const email = encodeURIComponent(localStorage.getItem('admin_email') || '');
        const sToken = encodeURIComponent(localStorage.getItem('admin_session_token') || '');
        const res = await fetch(
            `${PATHS.NOTES}?folderId=${encodeURIComponent(folderId)}&adminEmail=${email}&sessionToken=${sToken}`
        );
        if (res.status === 401 || res.status === 403) {
            handleSessionExpired();
            return;
        }

        const data = await res.json();
        const photos = Array.isArray(data) ? data : (data.photos || data.data || []);

        document.getElementById('noteModalInfo').innerText = `Album: ${albumName}`;
        const container = document.getElementById('noteListContainer');
        container.innerHTML = '';

        photos.forEach(p => {
            const contentNote = p.note;
            if (contentNote && String(contentNote).trim() !== '') {
                const cleanPhotoId = p.id ? String(p.id).trim() : '';
                const thumbSrc = cleanPhotoId ? `/api/thumb?id=${encodeURIComponent(cleanPhotoId)}&sz=w100` : '';
                const thumbFallback = cleanPhotoId ? `https://drive.google.com/thumbnail?id=${encodeURIComponent(cleanPhotoId)}&sz=w100` : '';
                container.innerHTML += `
                    <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(0, 235, 176, 0.2); padding: 15px; border-radius: 15px; margin-bottom: 10px;">
                        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
                            <img src="${thumbSrc}" onerror="if(!this.dataset.t1 && '${thumbFallback}'){this.dataset.t1='1';this.src='${thumbFallback}';}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 8px; border: 1px solid var(--primary);" alt="${p.name || ''}">
                            <div style="font-size: 0.8rem; color: var(--primary); font-weight: 800;">📷 Tên ảnh: ${p.name}</div>
                        </div>
                        <div style="font-size: 0.9rem; color: #fff; background: rgba(0,0,0,0.3); padding: 10px; border-radius: 10px; border-left: 3px solid var(--primary);">
                            <b>Ghi chú:</b> ${contentNote}
                        </div>
                    </div>
                `;
            }
        });

        new bootstrap.Modal(document.getElementById('noteModal')).show();
    } catch (e) {
        console.error(e);
        showToast("Không thể tải ghi chú!");
    }
}

async function handleExportClick(id, name) {
    showToast("Đang trích xuất dữ liệu...");
    try {
        const res = await fetch(PATHS.EXPORT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                folderId: id,
                adminEmail: localStorage.getItem('admin_email') || '',
                sessionToken: localStorage.getItem('admin_session_token') || ''
            })
        });
        if (res.status === 401 || res.status === 403) {
            handleSessionExpired();
            return;
        }

        const data = await res.json();
        const result = Array.isArray(data) ? data[0] : data;

        if (result && result.fileNamesForCopy) {
            const formattedNames = result.fileNamesForCopy.split(',').map(n => n.trim()).join('\n');
            document.getElementById('modalInfo').innerText = `Album: ${name} (${result.selectedPhotos || 0} ảnh)`;
            document.getElementById('fileNamesOutput').value = formattedNames;
            new bootstrap.Modal(document.getElementById('exportModal')).show();
            showToast("Dữ liệu đã sẵn sàng");
        } else {
            showToast("Chưa chọn ảnh nào");
        }
    } catch (e) {
        console.error(e);
        showToast("Khách chưa chọn ảnh");
    }
}

function getExpiryTimestamp() {
    const raw = localStorage.getItem('admin_expiry');
    if (!raw) return 0;
    if (raw.includes('/')) {
        const parts = raw.split(/[\s/:]+/);
        if (parts.length >= 3) {
            return new Date(parts[2], parts[1] - 1, parts[0], parts[3] || 0, parts[4] || 0, parts[5] || 0).getTime();
        }
    }
    return parseInt(raw, 10) || 0;
}

function copyFileNames() {
    const txt = document.getElementById('fileNamesOutput')?.value;
    if (!txt) return;
    navigator.clipboard.writeText(txt.split('\n').join(',')).then(() => {
        showToast("Đã sao chép danh sách");
    });
}

async function deleteAlbum(id, name) {
    if (!confirm(`Bạn có chắc chắn muốn xóa album: "${name}" không?`)) return;

    const cardEl = document.getElementById(`card-${id}`);
    const rowEl = cardEl ? cardEl.querySelector('.vip-actions-row') : null;
    const deleteBtn = cardEl ? cardEl.querySelector('.v-delete') : null;
    const oldBtnHtml = deleteBtn ? deleteBtn.innerHTML : '';

    const restoreBtn = () => {
        if (rowEl) rowEl.classList.remove('has-deleting-btn');
        if (!deleteBtn) return;
        deleteBtn.disabled = false;
        deleteBtn.classList.remove('is-deleting');
        deleteBtn.innerHTML = oldBtnHtml;
    };

    if (rowEl) rowEl.classList.add('has-deleting-btn');
    if (deleteBtn) {
        deleteBtn.disabled = true;
        deleteBtn.classList.add('is-deleting');
        deleteBtn.innerHTML = `<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span><span>Đang xóa...</span>`;
    }

    showToast(`Đang tiến hành xóa album "${name}"...`);

    try {
        const res = await fetch(PATHS.DELETE, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                folderId: id,
                adminEmail: localStorage.getItem('admin_email') || '',
                sessionToken: localStorage.getItem('admin_session_token') || ''
            })
        });
        if (res.status === 401 || res.status === 403) {
            handleSessionExpired();
            return;
        }

        const data = await res.json();
        if (data.success) {
            syncAlbumsState(allAlbums.filter(a => (a.folder_id || a.folderId || a.id) !== id));
            localStorage.setItem(getAlbumCacheKey(), JSON.stringify(allAlbums));
            renderAlbums(allAlbums);
            showToast("Đã xóa album !");
        } else {
            alert("Xóa thất bại: " + (data.message || "Lỗi máy chủ"));
            restoreBtn();
        }
    } catch (e) {
        console.error(e);
        showToast("Lỗi kết nối khi xóa album!");
        restoreBtn();
    }
}

function updateHeaderUI() {
    const isLoggedIn = localStorage.getItem('admin_is_logged_in') === 'true';
    const status = localStorage.getItem('admin_status') || 'new';
    const expiry = getExpiryTimestamp();
    const name = localStorage.getItem('admin_name') || 'Anh/Chị';
    const isVIP = (status === 'active' && expiry > Date.now());

    const navLinks = document.getElementById('adminNavLinks');
    const loggedInNav = document.getElementById('loggedInNav');
    const loggedOutNav = document.getElementById('loggedOutNav');
    const mainWorkGrid = document.getElementById('mainWorkGrid');
    const vipExpiredBlockNotice = document.getElementById('vipExpiredBlockNotice');

    if (isLoggedIn) {
        if (navLinks) navLinks.style.setProperty('display', 'flex', 'important');
        if (loggedInNav) loggedInNav.style.setProperty('display', 'flex', 'important');
        if (loggedOutNav) loggedOutNav.style.setProperty('display', 'none', 'important');

        const nameDisplay = document.getElementById('userNameDisplay');
        if (nameDisplay) nameDisplay.innerText = name;

        const avatarPlaceholder = document.getElementById('avatarPlaceholder');
        const av = localStorage.getItem('admin_avatar');
        if (avatarPlaceholder) {
            avatarPlaceholder.innerHTML = av && av !== 'null'
                ? `<img src="${av}" alt="Avatar">`
                : `<i class="fas fa-user-circle" style="font-size:26px; color:var(--primary)"></i>`;
        }

        const badge = document.getElementById('badgeStatus');
        const expText = document.getElementById('userExpiryText');

        if (isVIP) {
            if (badge) {
                badge.className = "status-tag-inline";
                badge.innerText = "HSD: " + new Date(expiry).toLocaleDateString('vi-VN');
            }
            if (expText) expText.innerText = "";
            if (mainWorkGrid) mainWorkGrid.style.setProperty('display', 'block', 'important');
            if (vipExpiredBlockNotice) vipExpiredBlockNotice.style.setProperty('display', 'none', 'important');
        } else {
            if (badge) {
                badge.className = "status-tag-inline tag-expired";
                badge.innerText = status === 'new' ? "MỚI" : "HẾT HẠN";
            }
            if (expText) expText.innerText = "";
            if (mainWorkGrid) mainWorkGrid.style.setProperty('display', 'none', 'important');
            if (vipExpiredBlockNotice) vipExpiredBlockNotice.style.setProperty('display', 'block', 'important');
        }
    } else {
        if (navLinks) navLinks.style.setProperty('display', 'flex', 'important');
        if (loggedInNav) loggedInNav.style.setProperty('display', 'none', 'important');
        if (loggedOutNav) loggedOutNav.style.setProperty('display', 'block', 'important');
        if (mainWorkGrid) mainWorkGrid.style.setProperty('display', 'none', 'important');
        if (vipExpiredBlockNotice) vipExpiredBlockNotice.style.setProperty('display', 'block', 'important');
    }
}

function handleCopyTabClick(e) {
    e.preventDefault();
    e.stopPropagation();

    if (window.innerWidth <= 991.98) {
        alert("Xin lỗi tính năng này không thể sử dụng trên điện thoại");
    } else {
        window.location.href = 'copy_local';
    }
}

function getAlbumPasswordFromRecord(album) {
    if (!album) return '';
    const val =
        album.album_password ??
        album.password ??
        album.albumPassword ??
        album.settings?.password ??
        album.settings?.album_password ??
        '';
    return String(val ?? '').trim();
}

function toggleEditAlbumPasswordInput() {
    const chkPwd = document.getElementById('editAlbumPasswordEnabled');
    const boxPwd = document.getElementById('editAlbumPasswordContainer');
    const inpPwd = document.getElementById('editAlbumPasswordInput');
    if (!chkPwd || !boxPwd) return;
    boxPwd.style.display = chkPwd.checked ? 'block' : 'none';
    if (chkPwd.checked && inpPwd) {
        setTimeout(() => inpPwd.focus(), 50);
    }
}

function openSettingsModal(folderId) {
    const album = allAlbums.find(a => String(a.folder_id || a.folderId || a.id) === String(folderId));
    if (!album) return;

    const limitVal = album.limit_photos ?? album.limitPhotos ?? 0;
    const downloadVal = album.allow_download ?? album.allowDownload ?? false;
    const commentVal = album.allow_comment ?? album.allowComment ?? false;
    const watermarkEnabledVal = album.watermark_enabled ?? album.watermarkEnabled ?? false;
    const watermarkLogoVal = album.watermark_logo ?? album.watermarkLogo ?? '';
    const existingPwd = getAlbumPasswordFromRecord(album);
    const hasExistingPwd = Boolean(existingPwd || album.has_password === true);

    document.getElementById('editFolderId').value = folderId;
    document.getElementById('editLimitPhotos').value = (limitVal && limitVal > 0) ? limitVal : '';
    document.getElementById('editAllowDownload').checked = Boolean(downloadVal);
    document.getElementById('editAllowComment').checked = Boolean(commentVal);

    const isWatermarkOn = watermarkEnabledVal === true ||
        String(watermarkEnabledVal).toLowerCase() === 'true' ||
        watermarkEnabledVal === 1 ||
        watermarkEnabledVal === '1';

    document.getElementById('editWatermarkEnabled').checked = isWatermarkOn;
    editStoredLogoBase64 = watermarkLogoVal || '';

    const preview = document.getElementById('editLogoPreview');
    if (editStoredLogoBase64 && editStoredLogoBase64 !== 'null' && editStoredLogoBase64 !== 'undefined') {
        preview.src = editStoredLogoBase64;
        preview.style.display = 'block';
    } else {
        editStoredLogoBase64 = '';
        preview.src = '';
        preview.style.display = 'none';
    }
    toggleEditWatermarkInput();

    const chkPwd = document.getElementById('editAlbumPasswordEnabled');
    const boxPwd = document.getElementById('editAlbumPasswordContainer');
    const inpPwd = document.getElementById('editAlbumPasswordInput');
    if (chkPwd) {
        chkPwd.checked = hasExistingPwd;
        chkPwd.onchange = toggleEditAlbumPasswordInput;
        chkPwd.dispatchEvent(new Event('change'));
    }
    if (boxPwd) {
        boxPwd.style.display = hasExistingPwd ? 'block' : 'none';
    }
    if (inpPwd) {
        inpPwd.value = existingPwd;
    }

    new bootstrap.Modal(document.getElementById('settingsModal')).show();
}

async function saveAlbumSettings() {
    try {
        const folderId = String(document.getElementById('editFolderId')?.value || '').trim();
        if (!folderId) {
            alert('Không xác định được album cần lưu!');
            return;
        }

        const limitPhotos = parseInt(document.getElementById('editLimitPhotos')?.value, 10) || 0;
        const download = Boolean(document.getElementById('editAllowDownload')?.checked);
        const comment = Boolean(document.getElementById('editAllowComment')?.checked);
        const watermarkEnabled = Boolean(document.getElementById('editWatermarkEnabled')?.checked);
        const watermarkLogo = editStoredLogoBase64 || '';

        const targetAlbum = allAlbums.find(a => String(a.folder_id || a.folderId || a.id) === folderId);
        const prevPwd = getAlbumPasswordFromRecord(targetAlbum);
        const hadPwdBefore = Boolean(prevPwd || targetAlbum?.has_password === true);

        const chkPwd = document.getElementById('editAlbumPasswordEnabled');
        const inpPwd = document.getElementById('editAlbumPasswordInput');

        let albumPassword = '';
        if (chkPwd && chkPwd.checked) {
            const typedPwd = inpPwd ? String(inpPwd.value || '').trim() : '';
            albumPassword = typedPwd || prevPwd;
        }

        const payload = {
            folderId,
            limitPhotos,
            download,
            comment,
            watermarkEnabled,
            watermarkLogo,
            adminEmail: localStorage.getItem('admin_email') || adminEmail || '',
            sessionToken: localStorage.getItem('admin_session_token') || ''
        };

        if (albumPassword || (chkPwd && !chkPwd.checked && hadPwdBefore)) {
            payload.album_password = albumPassword;
            payload.password = albumPassword;
        }

        showToast("Đang lưu cấu hình...");
        const res = await fetch('/api/update-album-settings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (res.status === 401 || res.status === 403) {
            handleSessionExpired();
            return;
        }

        const textResult = await res.text();
        let result = {};
        try {
            result = textResult ? JSON.parse(textResult) : {};
        } catch (parseErr) {
            console.error('[saveAlbumSettings] JSON parse lỗi:', textResult, parseErr);
        }

        if (res.ok && (result.success || result.ok)) {
            showToast("Cập nhật thành công!");
            if (targetAlbum) {
                targetAlbum.limit_photos = limitPhotos;
                targetAlbum.limitPhotos = limitPhotos;
                targetAlbum.allow_download = download;
                targetAlbum.allowDownload = download;
                targetAlbum.allow_comment = comment;
                targetAlbum.allowComment = comment;
                targetAlbum.watermark_enabled = watermarkEnabled;
                targetAlbum.watermarkEnabled = watermarkEnabled;
                if ('album_password' in payload) {
                    targetAlbum.album_password = albumPassword;
                    targetAlbum.password = albumPassword;
                    targetAlbum.albumPassword = albumPassword;
                    targetAlbum.has_password = Boolean(albumPassword);
                }
                if (watermarkLogo) {
                    targetAlbum.watermark_logo = watermarkLogo;
                    targetAlbum.watermarkLogo = watermarkLogo;
                }
            }
            localStorage.setItem(getAlbumCacheKey(), JSON.stringify(allAlbums));
            const modalInstance = bootstrap.Modal.getInstance(document.getElementById('settingsModal'));
            if (modalInstance) modalInstance.hide();
        } else {
            alert(result.message || "Lưu thất bại!");
        }
    } catch (e) {
        console.error('[saveAlbumSettings] Lỗi:', e);
        alert("Lỗi kết nối máy chủ!");
    }
}

function toggleEditWatermarkInput() {
    const isChecked = Boolean(document.getElementById('editWatermarkEnabled')?.checked);
    const box = document.getElementById('editLogoUploadContainer');
    if (box) box.style.display = isChecked ? 'block' : 'none';
}

function processEditLogoFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 1024 * 1024) {
        alert("Dung lượng file logo quá lớn! Vui lòng chọn ảnh dưới 1MB.");
        return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
        editStoredLogoBase64 = e.target.result;
        const preview = document.getElementById('editLogoPreview');
        if (preview) {
            preview.src = editStoredLogoBase64;
            preview.style.display = 'block';
        }
    };
    reader.readAsDataURL(file);
}

function openClientLightbox(index) {
    currentIndex = index;
    renderLightboxCurrent();

    const lightboxEl = document.getElementById('clientLightboxModal');
    if (!lightboxEl) return;
    const modalInstance = bootstrap.Modal.getInstance(lightboxEl) || new bootstrap.Modal(lightboxEl);
    modalInstance.show();
}

function extractPhotosList(data) {
    if (Array.isArray(data)) {
        if (data.length > 0 && Array.isArray(data[0]?.photos)) return data[0].photos;
        if (data.length > 0 && Array.isArray(data[0]?.data)) return data[0].data;
        if (data.length > 0 && Array.isArray(data[0]?.items)) return data[0].items;
        return data;
    }
    return data?.photos || data?.data || data?.items || [];
}

function renderClientMasonry(gridEl, photosList, mode) {
    gridEl.innerHTML = '';
    gridEl.className = 'client-masonry-grid';

    if (!photosList || photosList.length === 0 || !photosList[0].id) {
        gridEl.innerHTML = mode === 'cover'
            ? `<div class="text-muted-custom text-center py-4 w-100">Album chưa có ảnh nào.</div>`
            : `<div class="text-muted-custom text-center py-4 w-100">Khách hàng chưa chọn bức ảnh nào.</div>`;
        return;
    }

    const colCount = window.innerWidth < 576 ? 2 : (window.innerWidth < 992 ? 3 : 4);
    const cols = [];
    for (let c = 0; c < colCount; c++) {
        const colDiv = document.createElement('div');
        colDiv.className = 'client-masonry-col';
        cols.push(colDiv);
        gridEl.appendChild(colDiv);
    }

    const items = [];

    function rebalance() {
        const colHeights = new Array(colCount).fill(0);
        items.forEach(({ el, img }) => {
            let minIdx = 0;
            for (let c = 1; c < colCount; c++) {
                if (colHeights[c] < colHeights[minIdx]) minIdx = c;
            }
            cols[minIdx].appendChild(el);
            const ratio = (img && img.naturalWidth && img.naturalHeight)
                ? (img.naturalHeight / img.naturalWidth)
                : 1.15;
            colHeights[minIdx] += ratio + 0.04;
        });
    }

    photosList.forEach((p, idx) => {
        const cleanId = String(p.id).trim();
        const primaryUrl = `https://lh3.googleusercontent.com/d/${encodeURIComponent(cleanId)}=w400-l78-rw`;
        const fallbackUrl = `/api/thumb?id=${encodeURIComponent(cleanId)}&sz=w400`;
        const imgName = p.name || `Ảnh ${idx + 1}`;
        const loadAttr = idx < 12 ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';

        const item = document.createElement('div');
        item.className = 'client-masonry-item';

        if (mode === 'cover') {
            item.innerHTML = `
                <img src="${primaryUrl}" alt="${imgName}" ${loadAttr} decoding="async" referrerpolicy="no-referrer"
                     onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${fallbackUrl}';}">
                <div class="cover-picker-overlay"><span>Chọn làm ảnh bìa</span></div>
            `;
            item.onclick = () => selectThisAsCover(cleanId);
        } else {
            item.innerHTML = `<img src="${primaryUrl}" alt="${imgName}" ${loadAttr} decoding="async" referrerpolicy="no-referrer"
                     onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${fallbackUrl}';}">`;
            item.onclick = () => openClientLightbox(idx);
        }

        const imgEl = item.querySelector('img');
        if (imgEl) {
            const guardTimer = setTimeout(() => {
                if (!imgEl.complete && !imgEl.dataset.fb) {
                    imgEl.dataset.fb = '1';
                    imgEl.src = fallbackUrl;
                }
            }, 3500);

            imgEl.addEventListener('load', () => {
                clearTimeout(guardTimer);
                clearTimeout(gridEl._rebalanceTimer);
                gridEl._rebalanceTimer = setTimeout(rebalance, 80);
            }, { once: true });

            imgEl.addEventListener('error', () => {
                clearTimeout(guardTimer);
            }, { once: true });
        }

        cols[idx % colCount].appendChild(item);
        items.push({ el: item, img: imgEl });
    });
}

async function openDirectCoverModal(folderId, albumName) {
    currentCoverFolderId = folderId;
    document.getElementById('directCoverModalInfo').innerText = `Album: ${albumName}`;

    const grid = document.getElementById('directCoverGrid');
    grid.innerHTML = `<div class="text-muted-custom text-center py-4 w-100">Đang tải ảnh từ Google Drive...</div>`;

    new bootstrap.Modal(document.getElementById('directCoverModal')).show();

    try {
        const sessionToken = localStorage.getItem('admin_session_token') || '';
        const tokParam = sessionToken ? `&sessionToken=${encodeURIComponent(sessionToken)}` : '';
        const res = await fetch(`/api/get-photos?folderId=${encodeURIComponent(folderId)}${tokParam}`);
        if (res.status === 401 || res.status === 403) {
            handleSessionExpired();
            return;
        }
        if (!res.ok) throw new Error(`Lỗi máy chủ: ${res.status}`);

        const textData = await res.text();
        if (!textData || textData.trim() === '') throw new Error("Dữ liệu trống.");

        const data = JSON.parse(textData);
        const photos = extractPhotosList(data);
        renderClientMasonry(grid, photos, 'cover');
    } catch (e) {
        console.error("Lỗi tải ảnh:", e);
        grid.innerHTML = `<div class="text-danger text-center py-4 w-100">Không thể tải danh sách ảnh (${e.message})</div>`;
    }
}

async function selectThisAsCover(photoId) {
    showToast("Đang cập nhật ảnh bìa mới...");
    try {
        const res = await fetch('/api/update-album-settings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                folderId: currentCoverFolderId,
                coverImageId: photoId,
                adminEmail: localStorage.getItem('admin_email') || adminEmail || '',
                sessionToken: localStorage.getItem('admin_session_token') || ''
            })
        });
        if (res.status === 401 || res.status === 403) {
            handleSessionExpired();
            return;
        }

        const result = await res.json();
        if (result.success || res.ok) {
            showToast("Đã đổi ảnh bìa thành công!");

            const targetAlbum = allAlbums.find(
                a => String(a.folder_id || a.folderId || a.id) === String(currentCoverFolderId)
            );
            if (targetAlbum) {
                targetAlbum.cover_image_id = photoId;
                targetAlbum.thumbnailFileId = photoId;

                const localStudioSlug = localStorage.getItem('admin_studio_slug');
                const rawStudio = localStudioSlug || targetAlbum.studio_slug || targetAlbum.studioSlug || targetAlbum.studio || 'studio';
                const studioSlug = createSlug(rawStudio);
                const folderName = targetAlbum.folderName || targetAlbum.name || 'album';
                const albumSlug = targetAlbum.album_slug || targetAlbum.albumSlug || createSlug(folderName);

                fetch('/api/warmup-cache', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ studioSlug, albumSlug })
                }).catch(() => {});
            }

            localStorage.setItem(getAlbumCacheKey(), JSON.stringify(allAlbums));
            renderAlbums(allAlbums);
            bootstrap.Modal.getInstance(document.getElementById('directCoverModal'))?.hide();
        } else {
            alert("Lưu ảnh bìa thất bại!");
        }
    } catch (e) {
        console.error(e);
        alert("Lỗi kết nối máy chủ khi lưu ảnh bìa!");
    }
}

function renderLightboxCurrent() {
    if (currentLightboxPhotos.length === 0) return;
    const p = currentLightboxPhotos[currentIndex];
    const cleanId = p.id ? String(p.id).trim() : '';
    const imgUrl = p.url || (cleanId ? `https://lh3.googleusercontent.com/d/${cleanId}=w1600` : '');
    const fallbackUrl = cleanId ? `https://drive.google.com/thumbnail?id=${cleanId}&sz=w1600` : '';
    const imgName = p.name || `Ảnh ${currentIndex + 1}`;

    const mainImg = document.getElementById('lightboxMainImage');
    if (mainImg) {
        mainImg.referrerPolicy = 'no-referrer';
        mainImg.dataset.tried = '';
        mainImg.onerror = function () {
            if (!this.dataset.tried && fallbackUrl) {
                this.dataset.tried = '1';
                this.src = fallbackUrl;
            }
        };
        mainImg.src = imgUrl;
    }

    const nameEl = document.getElementById('lightboxPhotoName');
    if (nameEl) {
        nameEl.innerText = `${imgName}  (${currentIndex + 1} / ${currentLightboxPhotos.length})`;
    }

    const thumbBar = document.getElementById('lightboxThumbnailsBar');
    if (!thumbBar) return;

    thumbBar.innerHTML = '';
    currentLightboxPhotos.forEach((item, idx) => {
        const tCleanId = item.id ? String(item.id).trim() : '';
        const tUrl = item.url || (tCleanId ? `https://lh3.googleusercontent.com/d/${tCleanId}=w200` : '');
        const tFallback = tCleanId ? `https://drive.google.com/thumbnail?id=${tCleanId}&sz=w200` : '';
        const isActive = idx === currentIndex
            ? 'border: 2px solid var(--primary); transform: scale(1.1);'
            : 'border: 1px solid rgba(255,255,255,0.2); opacity: 0.6;';

        thumbBar.innerHTML += `
            <img src="${tUrl}" referrerpolicy="no-referrer" width="55" height="55"
                 onerror="if(!this.dataset.tried && '${tFallback}'){this.dataset.tried='1';this.src='${tFallback}';}"
                 onclick="jumpToLightboxIndex(${idx})"
                 style="width: 55px; height: 55px; object-fit: cover; border-radius: 6px; cursor: pointer; transition: 0.2s; ${isActive}"
                 title="${item.name || ''}" alt="${item.name || ''}">
        `;
    });
}

function changeLightboxImage(direction) {
    currentIndex += direction;
    if (currentIndex < 0) {
        currentIndex = currentLightboxPhotos.length - 1;
    } else if (currentIndex >= currentLightboxPhotos.length) {
        currentIndex = 0;
    }
    renderLightboxCurrent();
}

function jumpToLightboxIndex(idx) {
    currentIndex = idx;
    renderLightboxCurrent();
}

function hideLoadOverlay() {
    const overlay = document.getElementById('loadOverlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}

function normalizeAlbumsResponse(parsed) {
    if (Array.isArray(parsed)) return parsed;
    if (Array.isArray(parsed?.albums)) return parsed.albums;
    if (Array.isArray(parsed?.data)) return parsed.data;
    if (parsed && (parsed.folder_id || parsed.folderId || parsed.id)) return [parsed];
    return [];
}

async function init() {
    if (!hasValidSessionOrRedirect()) return;
    updateHeaderUI();

    const isLoggedIn = localStorage.getItem('admin_is_logged_in') === 'true';
    const currentAdminEmail = localStorage.getItem('admin_email');
    const mainWorkGrid = document.getElementById('mainWorkGrid');

    if (!isLoggedIn || !currentAdminEmail || currentAdminEmail === 'null' || !mainWorkGrid || mainWorkGrid.innerHTML === '') {
        hideLoadOverlay();
        return;
    }

    const cacheKey = getAlbumCacheKey();
    const cachedRaw = localStorage.getItem(cacheKey) || sessionStorage.getItem('cache_albums') || '';
    if (cachedRaw) {
        try {
            syncAlbumsState(normalizeAlbumsResponse(JSON.parse(cachedRaw)));
            renderAlbums(allAlbums);
            hideLoadOverlay();
        } catch (err) {}
    }

    try {
        const currentSessionToken = localStorage.getItem('admin_session_token') || '';
        let rawText = '';

        if (window.__earlyAlbumListPromise) {
            rawText = await window.__earlyAlbumListPromise;
        } else {
            const res = await fetch(
                `${PATHS.LIST}?adminEmail=${encodeURIComponent(currentAdminEmail)}&sessionToken=${encodeURIComponent(currentSessionToken)}`
            );
            if (res.status === 401 || res.status === 403) {
                handleSessionExpired();
                return;
            }
            rawText = res.ok ? await res.text() : '';
        }

        if (!rawText || !rawText.trim()) {
            hideLoadOverlay();
            return;
        }

        syncAlbumsState(normalizeAlbumsResponse(JSON.parse(rawText)));
        localStorage.setItem(cacheKey, JSON.stringify(allAlbums));
        renderAlbums(allAlbums);
        hideLoadOverlay();
    } catch (e) {
        hideLoadOverlay();
    }
}

window.addEventListener('storage', (e) => {
    if (e.key === null || e.key === 'admin_session_token' || e.key === 'admin_is_logged_in') {
        if (!localStorage.getItem('admin_session_token') || localStorage.getItem('admin_is_logged_in') !== 'true') {
            window.location.href = '/';
            return;
        }
        adminEmail = localStorage.getItem('admin_email');
        init();
    }
});

document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && localStorage.getItem('admin_is_logged_in') === 'true') {
        if (!hasValidSessionOrRedirect()) return;
        updateHeaderUI();
    }
});

function logoutAdmin() {
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = '/';
}

document.addEventListener('DOMContentLoaded', init);
