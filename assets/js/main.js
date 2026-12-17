const PATHS = {
    CLIENT_ID: '549408699768-0hhl7oc0sjhr1c9tsa1fo9ahv5apuecc.apps.googleusercontent.com',
    OAUTH: 'https://chonanhnhanh.vn/api/google-oauth-callback',
    CREATE: '/api/create-album-auto',
    INFO: '/api/get-folder-info',
    CHAT: '/api/chat-admin'
};

let isVIP = false;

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

function getExpiryTimestamp() {
    let raw = localStorage.getItem('admin_expiry');
    if (!raw) return 0;
    if (!isNaN(raw)) return parseInt(raw);
    if (raw.includes('/')) {
        let parts = raw.split(/[\s/:]+/);
        if (parts.length >= 3) {
            return new Date(parts[2], parts[1] - 1, parts[0], parts[3] || 0, parts[4] || 0, parts[5] || 0).getTime();
        }
    }
    return parseInt(raw) || 0;
}
window.renderAiGreetingBubble = function (lang) {
    const bubble = document.getElementById('aiSuggestion');
    const chatPanel = document.getElementById('chatPanel');
    if (!bubble || (chatPanel && chatPanel.style.display === 'flex')) return;
    const activeLang = lang || localStorage.getItem('preferred_lang') || localStorage.getItem('site_lang') || 'vi';
    const userName = localStorage.getItem('admin_name') || (activeLang.startsWith('en') ? 'there' : 'Anh/Chị');
    bubble.innerHTML = activeLang.startsWith('en')
        ? `Hello <strong id="userName">${userName}</strong>! 👋 How can I help you?`
        : `Dạ chào <strong id="userName">${userName}</strong>! 👋 Em hỗ trợ được gì không ạ?`;
};
function updateUI() {
    const isLoggedIn = localStorage.getItem('admin_is_logged_in') === 'true';
    const status = localStorage.getItem('admin_status') || 'new';
    const expiry = getExpiryTimestamp();
    const name = localStorage.getItem('admin_name') || 'Anh/Chị';

    isVIP = (status === 'active' && expiry > Date.now());

    document.querySelectorAll('#userName, #userNameDisplay').forEach(el => {
        el.innerText = name;
    });

    const landingPrSection = document.getElementById('landingPrSection');
    const studioWorkspaceSection = document.getElementById('studioWorkspaceSection');
    const statusBanner = document.getElementById('accountStatusBanner');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    if (mobileMenuBtn) {
        mobileMenuBtn.style.removeProperty('display');
    }

    const btnCreate = document.getElementById('btnCreate');
    const btnCreateDirect = document.getElementById('btnCreateDirectUpload');
    const marquee = document.getElementById('marqueeContainer');
    const navLinks = document.getElementById('adminNavLinks');
    const loggedInNav = document.getElementById('loggedInNav');
    const loggedOutNav = document.getElementById('loggedOutNav');
    const authReminder = document.getElementById('authReminder');
    const extraTextNotice = document.getElementById('extraTextNotice');
    const vipSpeedNotice = document.getElementById('vipSpeedNotice');
    const driveLinkInput = document.getElementById('driveLink');
    const allowDownloadInput = document.getElementById('allowDownload');
    const allowCommentInput = document.getElementById('allowComment');
    const limitPhotosInput = document.getElementById('limitPhotos');

    if (isLoggedIn) {
        if (landingPrSection) landingPrSection.style.display = 'none';
        if (studioWorkspaceSection) studioWorkspaceSection.style.display = 'block';

        if (marquee) marquee.style.setProperty('display', 'none', 'important');
        if (navLinks) navLinks.style.setProperty('display', 'flex', 'important');
        if (loggedInNav) loggedInNav.style.setProperty('display', 'flex', 'important');
        if (loggedOutNav) loggedOutNav.style.setProperty('display', 'none', 'important');
        if (authReminder) authReminder.style.setProperty('display', 'none', 'important');
        if (extraTextNotice) extraTextNotice.style.display = 'none';

        const av = localStorage.getItem('admin_avatar');
        const avatarPlaceholder = document.getElementById('avatarPlaceholder');
        if (avatarPlaceholder) {
            avatarPlaceholder.innerHTML = av && av !== 'null'
                ? `<img src="${av}" alt="Avatar">`
                : `<i class="fas fa-user-circle" style="font-size:26px; color:var(--primary)"></i>`;
        }

        const statusEl = document.getElementById('userStatusDisplay');
          if (statusEl) {
              statusEl.style.display = 'inline-flex';
              statusEl.style.alignItems = 'center';
              statusEl.style.justifyContent = 'center';
              statusEl.style.whiteSpace = 'nowrap';
              statusEl.style.minWidth = '88px';
          }

        const isEn = (localStorage.getItem('preferred_lang') || localStorage.getItem('site_lang') || 'vi') === 'en';

        if (isVIP) {
            if (statusEl) {
                statusEl.className = 'status-tag-inline';
                statusEl.innerText = `${isEn ? 'EXP' : 'HSD'}: ${new Date(expiry).toLocaleDateString('vi-VN')}`;
            }
            if (statusBanner) statusBanner.style.display = 'none';
            if (btnCreate) {
                btnCreate.disabled = false;
                if (window._createAlbumMode !== 'upload') btnCreate.classList.remove('d-none');
                else btnCreate.classList.add('d-none');
            }
            if (btnCreateDirect) {
                btnCreateDirect.disabled = false;
                if (window._createAlbumMode === 'upload') btnCreateDirect.classList.remove('d-none');
                else btnCreateDirect.classList.add('d-none');
            }
            if (vipSpeedNotice) vipSpeedNotice.style.display = 'block';
            if (driveLinkInput) {
                driveLinkInput.disabled = false;
                driveLinkInput.style.opacity = '1';
            }
            if (allowDownloadInput) allowDownloadInput.disabled = false;
            if (allowCommentInput) allowCommentInput.disabled = false;
            if (limitPhotosInput) limitPhotosInput.disabled = false;
        } else if (status === 'new') {
            if (statusEl) {
                statusEl.className = 'status-tag-inline';
                statusEl.innerText = isEn ? 'NEW' : 'MỚI';
            }
            if (btnCreate) btnCreate.classList.add('d-none');
            if (vipSpeedNotice) vipSpeedNotice.style.display = 'none';
            if (driveLinkInput) driveLinkInput.disabled = true;
            if (allowDownloadInput) allowDownloadInput.disabled = true;
            if (allowCommentInput) allowCommentInput.disabled = true;
            if (limitPhotosInput) limitPhotosInput.disabled = true;
            if (statusBanner) {
                statusBanner.style.display = 'block';
                statusBanner.innerHTML = isEn ? `
                    <div class="status-alert-card">
                        <div class="mb-3" style="font-size:0.86rem; font-weight:600; line-height:1.6;">
                            Hello <strong id="userName" class="text-emerald">${name}</strong>, your account is not activated yet.<br>
                            Claim your <span class="text-emerald fw-bold">30-day free trial</span> to experience all features!
                        </div>
                        <button type="button" class="btn-primary-gradient mb-2" onclick="activateFreeTrial()">START 30-DAY FREE TRIAL</button>
                        <div class="small text-muted-custom">
                            Or <a href="payment" class="text-emerald fw-bold text-decoration-none">Renew now</a> for long-term access.
                        </div>
                    </div>
                ` : `
                    <div class="status-alert-card">
                        <div class="mb-3" style="font-size:0.86rem; font-weight:600; line-height:1.6;">
                            Chào <strong id="userName" class="text-emerald">${name}</strong>, tài khoản của bạn chưa kích hoạt.<br>
                            Nhận ngay <span class="text-emerald fw-bold">30 ngày dùng thử miễn phí</span> để trải nghiệm toàn bộ tính năng!
                        </div>
                        <button type="button" class="btn-primary-gradient mb-2" onclick="activateFreeTrial()">DÙNG THỬ 30 NGÀY MIỄN PHÍ</button>
                        <div class="small text-muted-custom">
                            Hoặc <a href="payment" class="text-emerald fw-bold text-decoration-none">Gia hạn ngay</a> để sử dụng lâu dài ạ.
                        </div>
                    </div>
                `;
            }
        } else {
            if (statusEl) {
                statusEl.className = 'status-tag-inline tag-expired';
                statusEl.innerText = isEn ? 'EXPIRED' : 'HẾT HẠN';
            }
            if (btnCreate) btnCreate.classList.add('d-none');
            if (vipSpeedNotice) vipSpeedNotice.style.display = 'none';
            if (driveLinkInput) driveLinkInput.disabled = true;
            if (allowDownloadInput) allowDownloadInput.disabled = true;
            if (allowCommentInput) allowCommentInput.disabled = true;
            if (limitPhotosInput) limitPhotosInput.disabled = true;
            if (statusBanner) {
                statusBanner.style.display = 'block';
                statusBanner.innerHTML = isEn ? `
                    <div class="status-alert-card">
                        <div class="mb-2" style="font-size:0.86rem; font-weight:600; line-height:1.6;">
                            Hello <strong id="userName" class="text-emerald">${name}</strong>, your account is not activated yet.<br>
                            Claim your <span class="text-emerald fw-bold">30-day free trial</span> to unlock both album creation modes:
                        </div>
                        <div class="row g-2 text-start my-3">
                            <div class="col-sm-6">
                                <div class="p-2.5 rounded-3 h-100" style="background: var(--bg-input); border: 1px solid var(--border-color);">
                                    <div class="fw-bold small text-emerald"><i class="fas fa-link me-1"></i>Paste Drive Link</div>
                                    <div class="text-muted-custom" style="font-size: 0.74rem;">Sync existing Google Drive folders instantly with zero server storage.</div>
                                </div>
                            </div>
                            <div class="col-sm-6">
                                <div class="p-2.5 rounded-3 h-100" style="background: var(--bg-input); border: 1px solid var(--border-color);">
                                    <div class="fw-bold small text-emerald"><i class="fas fa-cloud-upload-alt me-1"></i>Direct PC Upload</div>
                                    <div class="text-muted-custom" style="font-size: 0.74rem;">Pick a local folder to auto-compress &amp; upload straight to your Drive + PIN lock.</div>
                                </div>
                            </div>
                        </div>
                        <button type="button" class="btn-primary-gradient mb-2" onclick="activateFreeTrial()">START 30-DAY FREE TRIAL</button>
                        <div class="small text-muted-custom">
                            Or <a href="payment" class="text-emerald fw-bold text-decoration-none">Renew now</a> for long-term access.
                        </div>
                    </div>
                ` : `
                    <div class="status-alert-card">
                        <div class="mb-2" style="font-size:0.86rem; font-weight:600; line-height:1.6;">
                            Chào <strong id="userName" class="text-emerald">${name}</strong>, tài khoản của bạn chưa kích hoạt.<br>
                            Nhận ngay <span class="text-emerald fw-bold">30 ngày dùng thử miễn phí</span> để mở khóa trọn bộ 2 cách tạo Album:
                        </div>
                        <div class="row g-2 text-start my-3">
                            <div class="col-sm-6">
                                <div class="p-2.5 rounded-3 h-100" style="background: var(--bg-input); border: 1px solid var(--border-color);">
                                    <div class="fw-bold small text-emerald"><i class="fas fa-link me-1"></i>Dán link Drive có sẵn</div>
                                    <div class="text-muted-custom" style="font-size: 0.74rem;">Đồng bộ tức thì thư mục Drive đã tải lên, không tốn dung lượng máy chủ.</div>
                                </div>
                            </div>
                            <div class="col-sm-6">
                                <div class="p-2.5 rounded-3 h-100" style="background: var(--bg-input); border: 1px solid var(--border-color);">
                                    <div class="fw-bold small text-emerald"><i class="fas fa-cloud-upload-alt me-1"></i>Tải ảnh từ máy lên Drive</div>
                                    <div class="text-muted-custom" style="font-size: 0.74rem;">Chọn thư mục trên máy, tự nén nhẹ đẩy lên Drive của bạn &amp; đặt mật khẩu album.</div>
                                </div>
                            </div>
                        </div>
                        <button type="button" class="btn-primary-gradient mb-2" onclick="activateFreeTrial()">DÙNG THỬ 30 NGÀY MIỄN PHÍ</button>
                        <div class="small text-muted-custom">
                            Hoặc <a href="payment" class="text-emerald fw-bold text-decoration-none">Gia hạn ngay</a> để sử dụng lâu dài ạ.
                        </div>
                    </div>
                `;
            }
        }
    } else {
        if (landingPrSection) landingPrSection.style.display = 'block';
        if (studioWorkspaceSection) studioWorkspaceSection.style.display = 'none';

        if (marquee) marquee.style.setProperty('display', 'none', 'important');
        if (navLinks) navLinks.style.setProperty('display', 'flex', 'important');
        if (loggedInNav) loggedInNav.style.setProperty('display', 'none', 'important');
        if (loggedOutNav) loggedOutNav.style.setProperty('display', 'block', 'important');
        if (mobileMenuBtn) mobileMenuBtn.style.setProperty('display', 'none', 'important');
    }

    if (!window._aiGreetingScheduled) {
        window._aiGreetingScheduled = true;
        setTimeout(() => {
            const bubble = document.getElementById('aiSuggestion');
            const chatPanel = document.getElementById('chatPanel');
            if (bubble && (!chatPanel || chatPanel.style.display !== 'flex')) {
                window.renderAiGreetingBubble();
                bubble.style.display = 'block';
            }
        }, 3500);
    }
}

function togglePrPreviewMode(showPr) {
    const landingPrSection = document.getElementById('landingPrSection');
    const studioWorkspaceSection = document.getElementById('studioWorkspaceSection');
    if (!landingPrSection || !studioWorkspaceSection) return;

    if (showPr) {
        document.documentElement.classList.remove('is-logged-in');
        landingPrSection.style.display = 'block';
        studioWorkspaceSection.style.display = 'none';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        if (localStorage.getItem('admin_is_logged_in') === 'true') {
            document.documentElement.classList.add('is-logged-in');
        }
        updateUI();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

let storedLogoBase64 = localStorage.getItem('studio_watermark_logo') || '';
if (storedLogoBase64) {
    const preview = document.getElementById('logoPreview');
    if (preview) {
        preview.src = storedLogoBase64;
        preview.style.display = 'block';
    }
}

function toggleWatermarkInput() {
    const isChecked = document.getElementById('enableWatermark').checked;
    document.getElementById('logoUploadContainer').style.display = isChecked ? 'block' : 'none';
}

function processLogoFile(event) {
    const file = event.target.files[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
        alert("Dung lượng file logo quá lớn! Vui lòng chọn ảnh dưới 1MB.");
        return;
    }
    const reader = new FileReader();
    reader.onload = function (e) {
        storedLogoBase64 = e.target.result;
        localStorage.setItem('studio_watermark_logo', storedLogoBase64);
        const preview = document.getElementById('logoPreview');
        if (preview) {
            preview.src = storedLogoBase64;
            preview.style.display = 'block';
        }
    };
    reader.readAsDataURL(file);
}

const wmCheckbox = document.getElementById('enableWatermark');
if (wmCheckbox) {
    localStorage.setItem('studio_watermark_enabled', wmCheckbox.checked);
}

function formatChatMarkdown(rawText) {
    let safe = String(rawText || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

    safe = safe.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    safe = safe.replace(/^[\-\*]\s+/gm, '• ');
    return safe.replace(/\n/g, '<br>');
}

async function sendChat() {
    const input = document.getElementById('chatInput');
    const msg = input.value.trim();
    if (!msg) return;
    const body = document.getElementById('chatBody');
    const statusText = document.getElementById('aiTypingStatus');
    body.innerHTML += `<div class="msg-bubble msg-user">${msg}</div>`;
    input.value = '';
    body.scrollTop = body.scrollHeight;
    statusText.style.display = 'block';
    let sid = localStorage.getItem('chat_session_id');
    if (!sid) {
        sid = 'ss_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('chat_session_id', sid);
    }
    try {
        const response = await fetch(PATHS.CHAT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                sessionId: sid,
                message: msg,
                adminEmail: localStorage.getItem('admin_email') || 'Guest',
                sessionToken: localStorage.getItem('admin_session_token') || '',
                userName: localStorage.getItem('admin_name') || ''
            })
        });
        const data = await response.json();
        const rawAiMsg = data.reply || data.output || "Dạ, em đang bận một chút ạ!";
        const aiMsg = formatChatMarkdown(rawAiMsg);
        statusText.style.display = 'none';
        body.innerHTML += `<div class="chat-row"><div class="chat-avatar"><img src="/favicon-96x96.png" alt="AI"></div><div class="msg-bubble msg-ai">${aiMsg}</div></div>`;
    } catch (e) {
        statusText.style.display = 'none';
        body.innerHTML += `<div class="msg-bubble msg-ai">Dạ lỗi kết nối rồi ạ!</div>`;
    }
    body.scrollTop = body.scrollHeight;
}

let modalStudioLogoBase64 = '';

function processModalLogoFile(event) {
    const file = event.target.files[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
        alert("Dung lượng file logo quá lớn! Vui lòng chọn ảnh dưới 1MB.");
        return;
    }
    const reader = new FileReader();
    reader.onload = function (e) {
        modalStudioLogoBase64 = e.target.result;
        const preview = document.getElementById('modalLogoPreview');
        if (preview) {
            preview.src = modalStudioLogoBase64;
            preview.style.display = 'inline-block';
        }
    };
    reader.readAsDataURL(file);
}

function openStudioConfigModal() {
    document.getElementById('modalStudioNameInput').value = localStorage.getItem('admin_studio_name') || '';
    document.getElementById('modalStudioPhoneInput').value = localStorage.getItem('admin_studio_phone') || '';
    document.getElementById('modalStudioAddressInput').value = localStorage.getItem('admin_studio_address') || '';

    modalStudioLogoBase64 = localStorage.getItem('studio_watermark_logo') || '';
    const preview = document.getElementById('modalLogoPreview');
    if (modalStudioLogoBase64 && preview) {
        preview.src = modalStudioLogoBase64;
        preview.style.display = 'inline-block';
    } else if (preview) {
        preview.style.display = 'none';
    }

    const modalEl = document.getElementById('studioConfigModal');
    const myModal = new bootstrap.Modal(modalEl);
    myModal.show();
}

function closeStudioConfigModal() {
    const modalEl = document.getElementById('studioConfigModal');
    const myModal = bootstrap.Modal.getInstance(modalEl);
    if (myModal) myModal.hide();
    setTimeout(() => {
        document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
        document.body.classList.remove('modal-open');
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
    }, 300);
}

function sendQuickChat(promptText) {
    const input = document.getElementById('chatInput');
    if (input) {
        input.value = promptText;
        sendChat();
    }
}

async function activateFreeTrial() {
    const userEmail = localStorage.getItem('admin_email');
    if (!userEmail) {
        alert("Không tìm thấy thông tin tài khoản, vui lòng đăng nhập lại!");
        return;
    }

    try {
        const btn = document.querySelector('#accountStatusBanner .btn-primary-gradient');
        if (btn) {
            btn.innerText = "ĐANG KÍCH HOẠT...";
            btn.disabled = true;
        }
        const res = await fetch('/api/activate-free-trial', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: userEmail,
                sessionToken: localStorage.getItem('admin_session_token') || '',
                days: 30
            })
        });
        if (res.status === 401 || res.status === 403) {
            handleSessionExpired();
            return;
        }
        const data = await res.json();

        if (res.ok && (data.status === 'active' || data.success)) {
            let newExpiry = data.expiry_timestamp || (Date.now() + 30 * 24 * 60 * 60 * 1000);
            localStorage.setItem('admin_status', 'active');
            localStorage.setItem('admin_expiry', newExpiry);
            alert("Kích hoạt dùng thử 30 ngày thành công! Chào mừng bạn đến với ChonAnhNhanh.vn.");
            window.location.reload();
        } else {
            alert("Không thể kích hoạt tự động. Vui lòng thử lại hoặc liên hệ hỗ trợ!");
            if (btn) {
                btn.innerText = "DÙNG THỬ 30 NGÀY MIỄN PHÍ";
                btn.disabled = false;
            }
        }
    } catch (e) {
        console.error(e);
        alert("Lỗi kết nối máy chủ khi kích hoạt dùng thử!");
        window.location.reload();
    }
}

async function saveStudioConfig() {
    const nameVal = document.getElementById('modalStudioNameInput').value.trim();
    const phoneVal = document.getElementById('modalStudioPhoneInput').value.trim();
    const addressVal = document.getElementById('modalStudioAddressInput').value.trim();

    if (!nameVal) {
        return alert("Vui lòng nhập Tên Studio!");
    }

    const studioSlug = createSlug(nameVal);
    localStorage.setItem('admin_studio_slug', studioSlug);
    localStorage.setItem('admin_studio_name', nameVal);
    localStorage.setItem('admin_studio_phone', phoneVal);
    localStorage.setItem('admin_studio_address', addressVal);
    if (modalStudioLogoBase64) {
        localStorage.setItem('studio_watermark_logo', modalStudioLogoBase64);
    }

    const modalEl = document.getElementById('studioConfigModal');
    const modalInstance = bootstrap.Modal.getInstance(modalEl);
    if (modalInstance) modalInstance.hide();

    try {
        const res = await fetch('/api/update-admin-studio', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                adminEmail: localStorage.getItem('admin_email') || '',
                sessionToken: localStorage.getItem('admin_session_token') || '',
                studioSlug: studioSlug,
                studioName: nameVal,
                studioPhone: phoneVal,
                studioAddress: addressVal,
                watermarkLogo: modalStudioLogoBase64
            })
        });
        if (res.status === 401 || res.status === 403) {
            handleSessionExpired();
            return;
        }
        alert("Đã lưu thông tin Studio và Logo thành công lên hệ thống!");
    } catch (e) {
        console.error(e);
    }
}

function createSlug(str) {
    if (!str) return '';
    str = str.toLowerCase();
    str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, "a");
    str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, "e");
    str = str.replace(/ì|í|ị|ỉ|ĩ/g, "i");
    str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, "o");
    str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, "u");
    str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, "y");
    str = str.replace(/đ/g, "d");
    return str.replace(/[^0-9a-z]/g, '');
}

async function handleCreateAlbum() {
    const status = localStorage.getItem('admin_status');
    const expiry = getExpiryTimestamp();

    if (status !== 'active' || expiry <= Date.now()) {
        showInlineMessage("Tài khoản của bạn chưa được kích hoạt hoặc đã hết hạn!", "error");
        return;
    }

    const driveLink = document.getElementById('driveLink').value.trim();
    if (!driveLink.includes('drive.google.com') || (!driveLink.includes('folders/') && !driveLink.includes('drive/u/'))) {
        const currentLang = localStorage.getItem('preferred_lang') || 'vi';
        const errorMsg = currentLang === 'en'
            ? "Invalid Google Drive folder link. (Note: The link must be public)"
            : "Link thư mục drive không hợp lệ. ( Lưu ý link phải công khai )";
        showInlineMessage(errorMsg, "error");
        return;
    }

    const fIdMatch = driveLink.match(/folders\/([^/?]+)/);
    const fId = fIdMatch ? fIdMatch[1] : null;

    if (!fId) {
        showInlineMessage("Không tìm thấy mã thư mục hợp lệ trong đường dẫn này!", "error");
        return;
    }

    let rawStudio = localStorage.getItem('admin_studio_slug') || 'studio';
    let studioSlug = rawStudio.replace(/[^0-9a-z]/g, '');
    let currentLogo = localStorage.getItem('studio_watermark_logo') || '';
    let isWatermarkChecked = document.getElementById('enableWatermark').checked;

    const btn = document.getElementById('btnCreate');
    btn.innerHTML = 'ĐANG XỬ LÝ...';
    btn.disabled = true;

    let folderTitle = "Album VIP";
    let albumSlug = "album";

    try {
        const infoRes = await fetch(`${PATHS.INFO}?id=${fId}`);
        if (!infoRes.ok) {
            throw new Error("Không thể lấy thông tin thư mục từ Google Drive. Vui lòng kiểm tra lại đường dẫn!");
        }
        const infoData = await infoRes.json();
        const folderObj = Array.isArray(infoData) ? infoData[0] : infoData;

        if (folderObj && (folderObj.folderName || folderObj.name)) {
            folderTitle = folderObj.folderName || folderObj.name;
            albumSlug = createSlug(folderTitle);
        }

        const createRes = await fetch(`${PATHS.CREATE}?folderId=${fId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                adminEmail: localStorage.getItem('admin_email') || '',
                sessionToken: localStorage.getItem('admin_session_token') || '',
                studioSlug: studioSlug,
                albumSlug: albumSlug,
                folderName: folderTitle,
                password: getConfiguredAlbumPassword(),
                album_password: getConfiguredAlbumPassword(),
                settings: {
                    download: document.getElementById('allowDownload').checked,
                    comment: document.getElementById('allowComment').checked,
                    limitPhotos: document.getElementById('limitPhotos').checked,
                    limitPhotosValue: document.getElementById('limitPhotos').checked ? (parseInt(document.getElementById('limitPhotosInput').value) || 0) : 0,
                    password: getConfiguredAlbumPassword(),
                    album_password: getConfiguredAlbumPassword(),
                    watermarkEnabled: isWatermarkChecked,
                    watermarkLogo: currentLogo
                }
            })
        });

        if (createRes.status === 401 || createRes.status === 403) {
            handleSessionExpired();
            return;
        }

        if (!createRes.ok) {
            throw new Error("Máy chủ từ chối lưu dữ liệu. Vui lòng thử lại sau!");
        }

        const clientLink = `https://chonanhnhanh.vn/${studioSlug}/${albumSlug}`;

        showResultWithOptionalPassword(folderTitle, clientLink, getConfiguredAlbumPassword());

        showInlineMessage("Khởi tạo Album thành công!", "success");
        fetch('/api/warmup-cache', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ studioSlug: studioSlug, albumSlug: albumSlug })
        }).catch(() => {});

    } catch (err) {
        console.error("Lỗi tạo album:", err);
        showInlineMessage(err.message || "Đã xảy ra lỗi kết nối máy chủ!", "error");
        document.getElementById('resultBox').style.display = 'none';
    } finally {
        btn.innerHTML = "KHỞI TẠO ALBUM NGAY";
        btn.disabled = false;
    }
}

function showInlineMessage(text, type) {
    let msgBox = document.getElementById('inlineSystemNotice');
    if (!msgBox) {
        msgBox = document.createElement('div');
        msgBox.id = 'inlineSystemNotice';
        msgBox.style.cssText = 'margin-top: 8px; font-size: 0.82rem; font-weight: 700; text-align: center; transition: all 0.3s ease; display: none; min-height: 15px;';
        let targetElement = document.getElementById('vipSpeedNotice');
        if (targetElement) {
            targetElement.insertAdjacentElement('afterend', msgBox);
        } else {
            const btn = document.getElementById('btnCreate');
            if (btn && btn.parentNode) btn.parentNode.insertAdjacentElement('afterend', msgBox);
        }
    }
    msgBox.innerText = text;
    msgBox.style.display = 'block';
    msgBox.style.color = type === 'error' ? '#ef4444' : 'var(--primary)';
    setTimeout(() => { if (msgBox) msgBox.style.display = 'none'; }, 6000);
}

function toggleLimitInput() {
    const isChecked = document.getElementById('limitPhotos').checked;
    document.getElementById('limitNumberContainer').style.display = isChecked ? 'block' : 'none';
}

function toggleChat() {
    const p = document.getElementById('chatPanel');
    p.style.display = p.style.display === 'flex' ? 'none' : 'flex';
    document.getElementById('aiSuggestion').style.display = 'none';
}

function startGoogleLogin() {
    const scope = 'openid profile email https://www.googleapis.com/auth/calendar.events https://www.googleapis.com/auth/drive.file';
    window.location.href = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${PATHS.CLIENT_ID}&redirect_uri=${encodeURIComponent(PATHS.OAUTH)}&response_type=code&scope=${encodeURIComponent(scope)}&access_type=offline&prompt=consent`;
}

function logoutAdmin() {
    if (typeof driveAccessToken !== 'undefined') driveAccessToken = '';
    if (typeof driveTokenExpiresAt !== 'undefined') driveTokenExpiresAt = 0;
    window._driveConnectedFlag = false;
    localStorage.clear();
    sessionStorage.clear();
    window.location.reload();
}

function copyFinalLink() {
    const link = document.getElementById('resClientLink').href;
    navigator.clipboard.writeText(link).then(() => {
        document.getElementById('btnCopyMain').innerText = "ĐÃ SAO CHÉP!";
        setTimeout(() => { document.getElementById('btnCopyMain').innerText = "COPY LINK"; }, 2000);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('auth_status') === 'success') {
        const sToken = params.get('session_token') || '';
        if (sToken) localStorage.setItem('admin_session_token', sToken);
        updateUI();
        return;
    }
    if (!hasValidSessionOrRedirect()) return;
    updateUI();
});
window.onload = () => {
    const params = new URLSearchParams(window.location.search);
    let dToken = '';

    if (params.get('auth_status') === 'success') {
        const sToken = params.get('session_token') || '';
        if (sToken) localStorage.setItem('admin_session_token', sToken);
        localStorage.setItem('admin_is_logged_in', 'true');
        localStorage.setItem('admin_email', params.get('user_email') || '');
        localStorage.setItem('admin_name', decodeURIComponent(params.get('user_name') || ''));
        localStorage.setItem('admin_avatar', decodeURIComponent(params.get('user_avatar') || ''));
        localStorage.setItem('admin_status', params.get('user_status') || 'new');
        localStorage.setItem('admin_expiry', params.get('user_expiry') || '0');

        const sSlug = params.get('studio_slug');
        if (sSlug) localStorage.setItem('admin_studio_slug', sSlug);

        dToken = params.get('drive_token') || '';
        const dExp = Number(params.get('drive_expires_in') || 3500);
        if (dToken) {
            const emailKey = (params.get('user_email') || localStorage.getItem('admin_email') || '').trim().toLowerCase();
            const expAt = Date.now() + (dExp - 180) * 1000;
            driveAccessToken = dToken;
            driveTokenExpiresAt = expAt;
            sessionStorage.setItem('drive_access_token', dToken);
            sessionStorage.setItem('drive_token_expires_at', String(expAt));
            window._driveConnectedFlag = true;
            if (emailKey) {
                localStorage.setItem('drive_auth_granted_' + emailKey, '1');
            }
            if (typeof setDriveConnectedUI === 'function') {
                setDriveConnectedUI(true);
            }
        }

        window.history.replaceState({}, document.title, window.location.pathname);
    }

    if (!hasValidSessionOrRedirect()) return;

    if (!driveAccessToken) {
        const savedTok = sessionStorage.getItem('drive_access_token') || '';
        const savedExp = Number(sessionStorage.getItem('drive_token_expires_at') || '0');
        if (savedTok && Date.now() < savedExp) {
            driveAccessToken = savedTok;
            driveTokenExpiresAt = savedExp;
            window._driveConnectedFlag = true;
            if (typeof setDriveConnectedUI === 'function') {
                setDriveConnectedUI(true);
            }
        }
    }

    updateUI();
    const savedAlbumName = sessionStorage.getItem('pending_direct_album_name');
    const savedAlbumPwd = sessionStorage.getItem('pending_direct_album_pwd');
    const shouldOpenUploadTab =
        Boolean(dToken) ||
        Boolean(savedAlbumName) ||
        Boolean(savedAlbumPwd) ||
        sessionStorage.getItem('active_create_mode') === 'upload';

    if (shouldOpenUploadTab && typeof switchCreateAlbumMode === 'function') {
        switchCreateAlbumMode('upload');
    }

    if (savedAlbumName) {
        const inpName = document.getElementById('directAlbumName');
        if (inpName && !inpName.value) inpName.value = savedAlbumName;
    }

    if (savedAlbumPwd) {
        const chkPwd = document.getElementById('enableAlbumPassword');
        const inpPwd = document.getElementById('albumPasswordInput');
        if (chkPwd && !chkPwd.checked) {
            chkPwd.checked = true;
            if (typeof toggleAlbumPasswordInput === 'function') toggleAlbumPasswordInput();
        }
        if (inpPwd && !inpPwd.value) inpPwd.value = savedAlbumPwd;
    }

    sessionStorage.removeItem('active_create_mode');

    if (localStorage.getItem('admin_is_logged_in') === 'true') {
        checkAccountStatusLive();
    }

    setTimeout(() => {
        const isLoggedIn = localStorage.getItem('admin_is_logged_in') === 'true';
        const studioSlug = localStorage.getItem('admin_studio_slug');
        if (!isLoggedIn) return;
        if (studioSlug && studioSlug !== 'null' && studioSlug !== 'undefined' && studioSlug.trim() !== '') return;

        const modalElement = document.getElementById('studioConfigModal');
        if (modalElement) {
            const myModal = new bootstrap.Modal(modalElement, { backdrop: 'static', keyboard: false });
            myModal.show();
        }
    }, 1000);
};

async function checkAccountStatusLive() {
    const isLoggedIn = localStorage.getItem('admin_is_logged_in') === 'true';
    const email = localStorage.getItem('admin_email');
    const token = localStorage.getItem('admin_session_token') || '';
    if (!isLoggedIn || !email) {
        updateUI();
        return;
    }

    const oldStatus = localStorage.getItem('admin_status') || 'new';
    const oldExpiry = localStorage.getItem('admin_expiry') || '0';
    const oldName = localStorage.getItem('admin_name') || '';
    const oldSlug = localStorage.getItem('admin_studio_slug') || '';

    try {
        const res = await fetch(
            `/api/check-account-status?email=${encodeURIComponent(email)}&sessionToken=${encodeURIComponent(token)}`
        );
        if (res.status === 401 || res.status === 403) {
            handleSessionExpired();
            return;
        }
        const data = await res.json();
        const user = Array.isArray(data) ? data[0] : (data.user || data);

        if (!user || !user.email) {
            logoutAdmin();
            return;
        }

        const newStatus = user.status || 'new';
        const newExpiry = String(user.expiry_timestamp || '0');
        const newName = user.name || oldName;
        const newSlug = user.studio_slug || oldSlug;

        localStorage.setItem('admin_status', newStatus);
        localStorage.setItem('admin_expiry', newExpiry);
        if (user.name) localStorage.setItem('admin_name', user.name);
        if (user.avatar) localStorage.setItem('admin_avatar', user.avatar);
        if (user.studio_slug) localStorage.setItem('admin_studio_slug', user.studio_slug);
        if (user.studio_name) localStorage.setItem('admin_studio_name', user.studio_name);
        if (user.studio_phone) localStorage.setItem('admin_studio_phone', user.studio_phone);
        if (user.studio_address) localStorage.setItem('admin_studio_address', user.studio_address);
        if (user.watermark_logo) localStorage.setItem('studio_watermark_logo', user.watermark_logo);

        if (newStatus !== oldStatus || newExpiry !== oldExpiry || newName !== oldName || newSlug !== oldSlug) {
            updateUI();
        }
    } catch (e) {
        console.error("Lỗi kết nối kiểm tra tài khoản:", e);
    }
}

window.addEventListener('storage', (e) => {
    if (e.key === 'admin_session_token' || e.key === 'admin_is_logged_in') {
        if (!localStorage.getItem('admin_session_token') || localStorage.getItem('admin_is_logged_in') !== 'true') {
            window.location.href = '/';
            return;
        }
        updateUI();
        checkAccountStatusLive();
    }
});

document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && localStorage.getItem('admin_is_logged_in') === 'true') {
        if (!hasValidSessionOrRedirect()) return;
        checkAccountStatusLive();
    }
});

let globalDeferredPrompt = null;

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    globalDeferredPrompt = e;
    if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone) return;
    const promptBanner = document.getElementById('install-prompt');
    if (promptBanner) promptBanner.style.display = 'flex';
});

async function triggerInstallApp() {
    if (globalDeferredPrompt) {
        globalDeferredPrompt.prompt();
        await globalDeferredPrompt.userChoice;
        globalDeferredPrompt = null;
        const promptBanner = document.getElementById('install-prompt');
        if (promptBanner) promptBanner.style.display = 'none';
        return;
    }
    if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone) {
        alert("Ứng dụng này đã được cài đặt trên thiết bị của bạn rồi!");
        return;
    }
    const installModalEl = document.getElementById('installAppModal');
    if (installModalEl) {
        new bootstrap.Modal(installModalEl).show();
    }
}

function dismissInstall() {
    const promptBanner = document.getElementById('install-prompt');
    if (promptBanner) promptBanner.style.display = 'none';
    localStorage.setItem('tt_install_dismissed', Date.now());
}

window.addEventListener('DOMContentLoaded', () => {
    const promptBanner = document.getElementById('install-prompt');
    if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone) {
        if (promptBanner) promptBanner.style.display = 'none';
        return;
    }
    const dismissedTime = localStorage.getItem('tt_install_dismissed');
    if (dismissedTime && (Date.now() - dismissedTime < 86400000)) {
        if (promptBanner) promptBanner.style.display = 'none';
    }
});

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').then(() => {
        if (!navigator.serviceWorker.controller) {
            navigator.serviceWorker.addEventListener('controllerchange', () => window.location.reload());
        }
    }).catch(() => {});
}

function selectPrPlan(planName, priceText) {
    document.querySelectorAll('.pricing-card').forEach(c => c.classList.remove('selected-plan'));
    const card = document.querySelector(`[data-plan="${planName}"]`);
    if (card) card.classList.add('selected-plan');
    const ctaBtn = document.getElementById('prSelectedPlanBtn');
    if (ctaBtn) {
        ctaBtn.innerHTML = `<i class="fas fa-bolt me-2"></i>ĐĂNG KÝ ${planName.toUpperCase()} (${priceText}) — DÙNG THỬ 30 NGÀY`;
    }
}

window._createAlbumMode = 'link';
window._driveConnectedFlag = false;
let driveTokenClient = null;
let driveAccessToken = '';
let driveTokenExpiresAt = 0;
let pendingPickerType = '';
let pickedDirectFiles = [];
let selectedCoverIdx = 0;

function isEnLang() {
    const l = (localStorage.getItem('preferred_lang') || localStorage.getItem('site_lang') || 'vi').toLowerCase();
    return l.startsWith('en');
}

function toggleAlbumPasswordInput() {
    const isChecked = document.getElementById('enableAlbumPassword')?.checked;
    const box = document.getElementById('albumPasswordContainer');
    if (box) box.style.display = isChecked ? 'block' : 'none';
    if (isChecked) {
        const inp = document.getElementById('albumPasswordInput');
        if (inp && !inp.value.trim()) generateRandomAlbumPin();
    }
}

function generateRandomAlbumPin() {
    const pin = String(Math.floor(1000 + Math.random() * 9000));
    const inp = document.getElementById('albumPasswordInput');
    if (inp) inp.value = pin;
}

function getConfiguredAlbumPassword() {
    if (!document.getElementById('enableAlbumPassword')?.checked) return '';
    return (document.getElementById('albumPasswordInput')?.value || '').trim();
}

function showResultWithOptionalPassword(folderTitle, clientLink, passwordVal) {
    document.getElementById('resFolderName').innerText = folderTitle;
    document.getElementById('resClientLink').href = clientLink;
    document.getElementById('resClientLink').innerText = clientLink;
    const pwBadge = document.getElementById('resPasswordBadge');
    const pwValEl = document.getElementById('resPasswordValue');
    if (pwBadge && pwValEl) {
        if (passwordVal) {
            pwValEl.innerText = passwordVal;
            pwBadge.style.display = 'block';
        } else {
            pwBadge.style.display = 'none';
        }
    }
    document.getElementById('resultBox').style.display = 'block';
}

function switchCreateAlbumMode(mode) {
    window._createAlbumMode = mode;
    const uploadBox = document.getElementById('modeDirectUploadBox');
    const linkBox = document.getElementById('modePasteLinkBox');
    const tabUpload = document.getElementById('tabModeUpload');
    const tabLink = document.getElementById('tabModeLink');
    const btnDirect = document.getElementById('btnCreateDirectUpload');
    const btnPaste = document.getElementById('btnCreate');
    const resBox = document.getElementById('resultBox');

    if (resBox) resBox.style.display = 'none';

    if (mode === 'upload') {
        if (uploadBox) uploadBox.style.display = 'block';
        if (linkBox) linkBox.style.display = 'none';
        if (tabUpload) tabUpload.className = 'btn-primary-gradient flex-grow-1 py-2 px-3 rounded-3 justify-content-center text-center';
        if (tabLink) tabLink.className = 'btn-vip-ghost flex-grow-1 py-2 px-3 rounded-3 justify-content-center text-center border-0';
        if (isVIP && btnDirect) btnDirect.classList.remove('d-none');
        if (btnPaste) btnPaste.classList.add('d-none');
    } else {
        if (uploadBox) uploadBox.style.display = 'none';
        if (linkBox) linkBox.style.display = 'block';
        if (tabLink) tabLink.className = 'btn-primary-gradient flex-grow-1 py-2 px-3 rounded-3 justify-content-center text-center';
        if (tabUpload) tabUpload.className = 'btn-vip-ghost flex-grow-1 py-2 rounded-pill justify-content-center border-0';
        if (btnDirect) btnDirect.classList.add('d-none');
        if (isVIP && btnPaste) btnPaste.classList.remove('d-none');
    }
}

function waitForGoogleOAuth(maxWaitMs = 4000) {
    return new Promise((resolve) => {
        if (window.google?.accounts?.oauth2?.initTokenClient) {
            return resolve(true);
        }
        const start = Date.now();
        const timer = setInterval(() => {
            if (window.google?.accounts?.oauth2?.initTokenClient) {
                clearInterval(timer);
                resolve(true);
            } else if (Date.now() - start >= maxWaitMs) {
                clearInterval(timer);
                resolve(false);
            }
        }, 150);
    });
}

function setDriveConnectedUI(connected) {
    window._driveConnectedFlag = Boolean(connected);
    const btn = document.getElementById('btnAuthorizeDrive');
    const txt = document.getElementById('btnAuthorizeDriveText');
    const statusTxt = document.getElementById('driveAuthStatusText');
    const authCard = btn ? btn.closest('.p-3') : null;
    const noticeEl = document.getElementById('drivePermissionNotice');
    if (noticeEl) {
        noticeEl.style.display = connected ? 'none' : 'block';
    }
    if (connected) {
        if (authCard) authCard.style.display = 'none';
        if (btn) {
            btn.style.background = 'var(--brand)';
            btn.style.color = '#11131a';
        }
        if (txt) txt.innerText = isEnLang() ? 'Drive Connected' : 'Đã kết nối Drive';
        if (statusTxt) {
            statusTxt.innerText = isEnLang()
                ? 'Ready to create folders & upload photos directly to your Google Drive'
                : 'Sẵn sàng tạo thư mục & tải ảnh trực tiếp lên Google Drive của bạn';
        }
    } else {
        if (authCard) authCard.style.display = '';
        if (btn) {
            btn.style.background = '';
            btn.style.color = '';
        }
        if (txt) txt.innerText = isEnLang() ? 'Grant Drive Access' : 'Cấp quyền Drive';
        if (statusTxt) {
            statusTxt.innerText = isEnLang()
                ? 'Grant permission once to auto-create folders & upload photos to your Drive'
                : 'Cấp quyền 1 lần để web tự tạo thư mục & đẩy ảnh lên Drive của bạn';
        }
    }
}

function redirectToDriveOAuthFallback() {
    const adminEmail = (localStorage.getItem('admin_email') || '').trim();
    const scope = 'openid profile email https://www.googleapis.com/auth/calendar.events https://www.googleapis.com/auth/drive.file';
    const params = new URLSearchParams({
        client_id: PATHS.CLIENT_ID,
        redirect_uri: PATHS.OAUTH,
        response_type: 'code',
        scope: scope,
        access_type: 'offline',
        prompt: 'consent'
    });
    if (adminEmail) params.set('login_hint', adminEmail);
    window.location.href = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}

function ensureDriveTokenClient() {
    if (driveTokenClient) return true;
    if (!window.google || !window.google.accounts || !window.google.accounts.oauth2 || typeof window.google.accounts.oauth2.initTokenClient !== 'function') {
        return false;
    }

    driveTokenClient = window.google.accounts.oauth2.initTokenClient({
        client_id: PATHS.CLIENT_ID,
        scope: 'https://www.googleapis.com/auth/drive.file',
        error_callback: (err) => {
            console.error('GIS Drive OAuth error detail:', JSON.stringify(err), err);
            pendingPickerType = '';
            window._resumeDirectUploadAfterAuth = false;

            const btnDirect = document.getElementById('btnCreateDirectUpload');
            if (btnDirect) btnDirect.disabled = false;

            if (err && (err.type === 'popup_failed_to_open' || err.type === 'popup_closed')) {
                showInlineMessage(
                    isEnLang()
                        ? 'Popup blocked by browser. Redirecting to Google authorization...'
                        : 'Trình duyệt chặn popup. Đang chuyển sang trang cấp quyền Google...',
                    'error'
                );
                setTimeout(redirectToDriveOAuthFallback, 300);
                return;
            }

            showInlineMessage(
                isEnLang()
                    ? `Google Drive auth error: ${err?.message || err?.type || 'unknown'}`
                    : `Lỗi cấp quyền Google Drive: ${err?.message || err?.type || 'không xác định'}`,
                'error'
            );
        },
        callback: (resp) => {
            if (resp && resp.error) {
                console.warn('GIS token response error:', resp);
                pendingPickerType = '';
                window._resumeDirectUploadAfterAuth = false;
                showInlineMessage(
                    isEnLang()
                        ? `Drive permission denied: ${resp.error}`
                        : `Chưa cấp được quyền Drive: ${resp.error}`,
                    'error'
                );
                return;
            }

            if (resp && resp.access_token) {
                const adminEmail = (localStorage.getItem('admin_email') || '').trim().toLowerCase();
                driveAccessToken = resp.access_token;
                driveTokenExpiresAt = Date.now() + ((Number(resp.expires_in) || 3500) - 180) * 1000;
                if (adminEmail) {
                    localStorage.setItem('drive_auth_granted_' + adminEmail, '1');
                }

                setDriveConnectedUI(true);

                if (pendingPickerType) {
                    const pickerType = pendingPickerType;
                    pendingPickerType = '';
                    const fileInput = document.getElementById(
                        pickerType === 'folder' ? 'directFolderInput' : 'directMultiFilesInput'
                    );
                    if (fileInput) fileInput.click();
                } else if (window._resumeDirectUploadAfterAuth) {
                    window._resumeDirectUploadAfterAuth = false;
                    executeDirectDriveUpload();
                }
            }
        }
    });

    return true;
}

function authorizeGoogleDriveUpload() {
    sessionStorage.setItem('active_create_mode', 'upload');
    const adminEmail = (localStorage.getItem('admin_email') || '').trim();
    const scope = 'openid profile email https://www.googleapis.com/auth/calendar.events https://www.googleapis.com/auth/drive.file';
    const params = new URLSearchParams({
        client_id: PATHS.CLIENT_ID,
        redirect_uri: PATHS.OAUTH,
        response_type: 'code',
        scope: scope,
        access_type: 'offline',
        prompt: 'consent'
    });
    if (adminEmail) params.set('login_hint', adminEmail);
    window.location.href = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}

function triggerFilePicker(type) {
    if (driveAccessToken && Date.now() < driveTokenExpiresAt) {
        const el = document.getElementById(type === 'folder' ? 'directFolderInput' : 'directMultiFilesInput');
        if (el) el.click();
        return;
    }
    pendingPickerType = type;
    authorizeGoogleDriveUpload();
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => ensureDriveTokenClient(), 500);
});

function handleDirectFilesPicked(event) {
    const rawList = Array.from(event.target.files || []);
    const validImages = rawList
        .filter(f => f.type.startsWith('image/') || /\.(jpe?g|png|webp|heic)$/i.test(f.name))
        .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));

    if (!validImages.length) {
        showInlineMessage(isEnLang() ? 'No valid image files found in your selection!' : 'Không tìm thấy file ảnh hợp lệ trong lựa chọn của bạn!', 'error');
        return;
    }

    pickedDirectFiles = validImages;
    selectedCoverIdx = 0;

    const nameInput = document.getElementById('directAlbumName');
    if (nameInput && !nameInput.value.trim() && validImages[0].webkitRelativePath) {
        const topFolder = validImages[0].webkitRelativePath.split('/')[0];
        if (topFolder) nameInput.value = topFolder;
    }

    renderPickedPreviewStrip();
}

const _pickedThumbUrlMap = new WeakMap();

function getPickedThumbUrl(file) {
    if (!_pickedThumbUrlMap.has(file)) {
        const u = URL.createObjectURL(file);
        _pickedThumbUrlMap.set(file, u);
        _activePickedThumbUrls.push(u);
    }
    return _pickedThumbUrlMap.get(file);
}

function updateCoverVisualOnly() {
    const strip = document.getElementById('pickedPreviewStrip');
    if (!strip) return;
    const isEn = isEnLang();
    const starHtml = '<span class="cover-star-badge" style="position:absolute;top:2px;right:2px;background:var(--brand);color:#111;border-radius:50%;width:16px;height:16px;font-size:9px;display:flex;align-items:center;justify-content:center;"><i class="fas fa-star"></i></span>';

    Array.from(strip.children).forEach((wrap, idx) => {
        const isCover = idx === selectedCoverIdx;
        wrap.style.borderColor = isCover ? 'var(--brand)' : 'transparent';
        wrap.title = isCover
            ? (isEn ? 'Cover photo' : 'Đang chọn làm ảnh bìa')
            : (isEn ? 'Set as cover' : 'Bấm để đặt làm ảnh bìa');

        const existingStar = wrap.querySelector('.cover-star-badge');
        if (isCover && !existingStar) {
            wrap.insertAdjacentHTML('beforeend', starHtml);
        } else if (!isCover && existingStar) {
            existingStar.remove();
        }
    });
}

let _activePickedThumbUrls = [];

function clearPickedDirectFiles() {
    _activePickedThumbUrls.forEach(url => URL.revokeObjectURL(url));
    _activePickedThumbUrls = [];
    pickedDirectFiles = [];
    selectedCoverIdx = 0;
    _pickedThumbUrlMap = new WeakMap();
    const f1 = document.getElementById('directFolderInput');
    const f2 = document.getElementById('directMultiFilesInput');
    const summary = document.getElementById('pickedFilesSummary');
    if (f1) f1.value = '';
    if (f2) f2.value = '';
    if (summary) summary.style.display = 'none';
}

function renderPickedPreviewStrip() {
    const summary = document.getElementById('pickedFilesSummary');
    const badge = document.getElementById('pickedCountBadge');
    const strip = document.getElementById('pickedPreviewStrip');
    if (!summary || !strip) return;

    summary.style.display = 'block';
    const totalMb = (pickedDirectFiles.reduce((s, f) => s + f.size, 0) / (1024 * 1024)).toFixed(1);
    if (badge) {
        badge.innerText = isEnLang()
            ? `${pickedDirectFiles.length} photos (${totalMb} MB)`
            : `${pickedDirectFiles.length} ảnh (${totalMb} MB)`;
    }

    const previewFiles = pickedDirectFiles.slice(0, 24);
    if (strip.children.length !== previewFiles.length) {
        strip.innerHTML = '';
        previewFiles.forEach((file, idx) => {
            const url = getPickedThumbUrl(file);
            const wrap = document.createElement('div');
            wrap.style.cssText = 'position:relative; width:58px; height:58px; flex-shrink:0; border-radius:10px; overflow:hidden; cursor:pointer; border:2px solid transparent;';
            wrap.innerHTML = `<img src="${url}" width="58" height="58" decoding="async" style="width:100%;height:100%;object-fit:cover;">`;
            wrap.onclick = () => {
                selectedCoverIdx = idx;
                updateCoverVisualOnly();
            };
            strip.appendChild(wrap);
        });
    } else {
        Array.from(strip.children).forEach((wrap, idx) => {
            wrap.onclick = () => {
                selectedCoverIdx = idx;
                updateCoverVisualOnly();
            };
        });
    }

    updateCoverVisualOnly();
}

let _sharedResizeCanvas = null;

function getSharedResizeCanvas(w, h) {
    if (!_sharedResizeCanvas) {
        _sharedResizeCanvas = document.createElement('canvas');
    }
    if (_sharedResizeCanvas.width !== w) _sharedResizeCanvas.width = w;
    if (_sharedResizeCanvas.height !== h) _sharedResizeCanvas.height = h;
    return _sharedResizeCanvas;
}

async function prepareUploadBlob(file, shouldCompress) {
    try {
        if (!shouldCompress) {
            const bmp = await createImageBitmap(file);
            const w = bmp.width;
            const h = bmp.height;
            bmp.close();
            return { blob: file, width: w, height: h, fileName: file.name };
        }

        const probeBmp = await createImageBitmap(file);
        const origW = probeBmp.width;
        const origH = probeBmp.height;

        if (Math.max(origW, origH) <= 2048) {
            probeBmp.close();
            return { blob: file, width: origW, height: origH, fileName: file.name };
        }

        probeBmp.close();
        const scale = 2048 / Math.max(origW, origH);
        const targetW = Math.max(1, Math.round(origW * scale));
        const targetH = Math.max(1, Math.round(origH * scale));

        let resizedBmp;
        try {
            resizedBmp = await createImageBitmap(file, {
                resizeWidth: targetW,
                resizeHeight: targetH,
                resizeQuality: 'medium'
            });
        } catch (_) {
            resizedBmp = await createImageBitmap(file);
        }

        const canvas = getSharedResizeCanvas(targetW, targetH);
        const ctx = canvas.getContext('2d', { alpha: false });
        ctx.clearRect(0, 0, targetW, targetH);
        ctx.drawImage(resizedBmp, 0, 0, targetW, targetH);
        if (typeof resizedBmp.close === 'function') resizedBmp.close();

        const compressedBlob = await new Promise(resolve =>
            canvas.toBlob(resolve, 'image/jpeg', 0.82)
        );
        const cleanName = file.name.replace(/\.[^.]+$/, '') + '.jpg';
        return {
            blob: compressedBlob || file,
            width: targetW,
            height: targetH,
            fileName: cleanName
        };
    } catch (e) {
        return { blob: file, width: 800, height: 1200, fileName: file.name };
    }
}

async function createDriveFolderPublic(albumName) {
    const res = await fetch('https://www.googleapis.com/drive/v3/files', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${driveAccessToken}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name: albumName, mimeType: 'application/vnd.google-apps.folder' })
    });
    if (!res.ok) throw new Error(isEnLang() ? 'Cannot create Google Drive folder. Please re-authorize.' : 'Không thể tạo thư mục trên Google Drive. Vui lòng cấp lại quyền Drive.');
    const folder = await res.json();

    await fetch(`https://www.googleapis.com/drive/v3/files/${folder.id}/permissions`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${driveAccessToken}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ role: 'reader', type: 'anyone' })
    });

    return folder.id;
}

let _refreshTokenPromise = null;
let failedDirectUploadFiles = [];

function sleepMs(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function isTokenExpiredOrNearExpiry() {
    return !driveAccessToken || Date.now() >= driveTokenExpiresAt;
}

async function refreshDriveTokenSilently() {
    if (_refreshTokenPromise) return _refreshTokenPromise;

    _refreshTokenPromise = (async () => {
        const email = (localStorage.getItem('admin_email') || '').trim();
        if (!email) return false;

        try {
            const res = await fetch(PATHS.OAUTH, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    action: 'refresh_drive_token',
                    email,
                    sessionToken: localStorage.getItem('admin_session_token') || ''
                })
            });
            if (res.status === 401 || res.status === 403) {
                handleSessionExpired();
                return false;
            }
            if (!res.ok) return false;
            const data = await res.json();
            const newToken = data.access_token || data.drive_token || '';
            const expiresIn = Number(data.expires_in || 3500);
            if (!newToken) return false;

            driveAccessToken = newToken;
            driveTokenExpiresAt = Date.now() + (expiresIn - 180) * 1000;
            sessionStorage.setItem('drive_access_token', driveAccessToken);
            sessionStorage.setItem('drive_token_expires_at', String(driveTokenExpiresAt));
            window._driveConnectedFlag = true;
            if (typeof setDriveConnectedUI === 'function') {
                setDriveConnectedUI(true);
            }
            return true;
        } catch (e) {
            return false;
        } finally {
            _refreshTokenPromise = null;
        }
    })();

    return _refreshTokenPromise;
}

async function uploadOnePhotoToDrive(file, folderId, shouldCompress, maxRetries = 3) {
    const prepared = await prepareUploadBlob(file, shouldCompress);
    const metadata = { name: prepared.fileName, parents: [folderId] };

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        if (isTokenExpiredOrNearExpiry()) {
            const ok = await refreshDriveTokenSilently();
            if (!ok) throw new Error('TOKEN_EXPIRED');
        }

        try {
            const form = new FormData();
            form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
            form.append('file', prepared.blob, prepared.fileName);

            const res = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name', {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${driveAccessToken}` },
                body: form
            });

            if (res.status === 401) {
                driveTokenExpiresAt = 0;
                const ok = await refreshDriveTokenSilently();
                if (!ok) throw new Error('TOKEN_EXPIRED');
                continue;
            }

            if (res.ok) {
                const uploaded = await res.json();
                return {
                    id: uploaded.id,
                    name: uploaded.name,
                    width: prepared.width,
                    height: prepared.height
                };
            }

            const retryable = res.status === 403 || res.status === 429 || res.status >= 500;
            const errText = await res.text().catch(() => '');
            if (!retryable || attempt === maxRetries) {
                throw new Error(`Upload failed (${res.status}) ${prepared.fileName}: ${errText}`);
            }
        } catch (err) {
            if (err && err.message === 'TOKEN_EXPIRED') throw err;
            if (attempt === maxRetries) throw err;
        }

        const backoff = Math.pow(2, attempt) * 800 + Math.floor(Math.random() * 400);
        await sleepMs(backoff);
    }
}

async function executeDirectDriveUpload(customFilesList = null) {
    const en = isEnLang();
    const status = localStorage.getItem('admin_status');
    const expiry = getExpiryTimestamp();
    if (status !== 'active' || expiry <= Date.now()) {
        showInlineMessage(en ? 'Your account is not active or has expired!' : 'Tài khoản của bạn chưa được kích hoạt hoặc đã hết hạn!', 'error');
        return;
    }

    const sourceFiles = Array.isArray(customFilesList) && customFilesList.length
        ? customFilesList
        : pickedDirectFiles;

    const albumName = (document.getElementById('directAlbumName')?.value || '').trim();
    if (!albumName) {
        showInlineMessage(en ? 'Please enter an Album Name before uploading!' : 'Vui lòng nhập Tên Album trước khi tải lên!', 'error');
        document.getElementById('directAlbumName')?.focus();
        return;
    }

    if (!sourceFiles.length) {
        showInlineMessage(en ? 'Please select a photo folder or multiple photos!' : 'Vui lòng chọn thư mục ảnh hoặc nhiều ảnh từ máy tính!', 'error');
        return;
    }

    const passwordVal = getConfiguredAlbumPassword();
    if (document.getElementById('enableAlbumPassword')?.checked && passwordVal.length < 4) {
        showInlineMessage(en ? 'Album password must be at least 4 characters!' : 'Mật khẩu Album cần tối thiểu 4 ký tự!', 'error');
        document.getElementById('albumPasswordInput')?.focus();
        return;
    }

    if (isTokenExpiredOrNearExpiry()) {
        const ok = await refreshDriveTokenSilently();
        if (!ok) {
            sessionStorage.setItem('pending_direct_album_name', albumName);
            if (passwordVal) sessionStorage.setItem('pending_direct_album_pwd', passwordVal);
            authorizeGoogleDriveUpload();
            return;
        }
    }

    const btn = document.getElementById('btnCreateDirectUpload');
    const btnText = document.getElementById('btnCreateDirectUploadText');
    const progressBox = document.getElementById('directUploadProgressBox');
    const statusText = document.getElementById('directUploadStatusText');
    const counterText = document.getElementById('directUploadCounterText');
    const progressBar = document.getElementById('directUploadProgressBar');
    const shouldCompress = Boolean(document.getElementById('chkSmartCompress')?.checked);

    btn.disabled = true;
    failedDirectUploadFiles = [];
    if (btnText) btnText.innerText = en ? 'UPLOADING TO GOOGLE DRIVE...' : 'ĐANG TẢI LÊN GOOGLE DRIVE...';
    if (progressBox) progressBox.style.display = 'block';
    if (statusText) statusText.innerText = en ? 'Creating folder on Google Drive...' : 'Đang tạo thư mục trên Google Drive...';
    if (counterText) counterText.innerText = `0 / ${sourceFiles.length}`;
    if (progressBar) progressBar.style.width = '2%';

    let tokenExpiredMidBatch = false;

    try {
        const folderId = await createDriveFolderPublic(albumName);
        const uploadedPhotos = [];
        let completed = 0;
        let cursor = 0;
        const concurrency = 4;

        if (statusText) {
            statusText.innerText = en
                ? 'Uploading photos to Drive (4 parallel streams)...'
                : 'Đang đẩy ảnh lên Drive (4 luồng song song)...';
        }

        async function runWorker() {
            while (cursor < sourceFiles.length && !tokenExpiredMidBatch) {
                if (isTokenExpiredOrNearExpiry()) {
                    const ok = await refreshDriveTokenSilently();
                    if (!ok) {
                        tokenExpiredMidBatch = true;
                        break;
                    }
                }
                const idx = cursor++;
                const file = sourceFiles[idx];
                try {
                    const info = await uploadOnePhotoToDrive(file, folderId, shouldCompress);
                    uploadedPhotos.push(info);
                } catch (err) {
                    if (err && err.message === 'TOKEN_EXPIRED') {
                        const ok = await refreshDriveTokenSilently();
                        if (!ok) {
                            tokenExpiredMidBatch = true;
                            failedDirectUploadFiles.push(file);
                            break;
                        }
                        try {
                            const infoRetry = await uploadOnePhotoToDrive(file, folderId, shouldCompress);
                            uploadedPhotos.push(infoRetry);
                        } catch (retryErr) {
                            console.warn('File upload failed after refresh:', file.name, retryErr);
                            failedDirectUploadFiles.push(file);
                        }
                    } else {
                        console.warn('File upload failed:', file.name, err);
                        failedDirectUploadFiles.push(file);
                    }
                } finally {
                    completed++;
                    const pct = Math.min(100, Math.round((completed / sourceFiles.length) * 100));
                    if (progressBar) progressBar.style.width = `${pct}%`;
                    if (counterText) counterText.innerText = `${completed} / ${sourceFiles.length}`;
                }
            }
        }

        await Promise.all(
            Array.from({ length: Math.min(concurrency, sourceFiles.length) }, () => runWorker())
        );

        if (tokenExpiredMidBatch) {
            sessionStorage.setItem('pending_direct_album_name', albumName);
            if (passwordVal) sessionStorage.setItem('pending_direct_album_pwd', passwordVal);
            showInlineMessage(
                en
                    ? 'Google session is expiring. Re-authorizing Drive access...'
                    : 'Phiên Google sắp hết hạn. Đang xin lại quyền Drive...',
                'error'
            );
            setTimeout(authorizeGoogleDriveUpload, 400);
            return;
        }

        if (!uploadedPhotos.length) {
            throw new Error(
                en
                    ? 'No photos could be uploaded to Google Drive.'
                    : 'Không tải được ảnh nào lên Google Drive.'
            );
        }

        if (statusText) {
            statusText.innerText = en ? 'Generating client gallery link...' : 'Đang khởi tạo link chọn ảnh cho khách...';
        }

        const adminEmail = localStorage.getItem('admin_email') || '';
        const rawStudio = localStorage.getItem('admin_studio_slug') || 'studio';
        const studioSlug = rawStudio.replace(/[^0-9a-z]/g, '');
        const albumSlug = createSlug(albumName) || 'album';
        const coverPhoto = uploadedPhotos[selectedCoverIdx] || uploadedPhotos[0];
        const isWatermarkChecked = Boolean(document.getElementById('enableWatermark')?.checked);
        const currentLogo = localStorage.getItem('studio_watermark_logo') || '';

        const saveRes = await fetch(PATHS.CREATE, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                adminEmail: adminEmail,
                sessionToken: localStorage.getItem('admin_session_token') || '',
                studioSlug: studioSlug,
                albumSlug: albumSlug,
                folderId: folderId,
                folderName: albumName,
                coverImageId: coverPhoto ? coverPhoto.id : '',
                totalPhotos: uploadedPhotos.length,
                password: passwordVal,
                album_password: passwordVal,
                settings: {
                    download: Boolean(document.getElementById('allowDownload')?.checked),
                    comment: Boolean(document.getElementById('allowComment')?.checked),
                    limitPhotos: Boolean(document.getElementById('limitPhotos')?.checked),
                    limitPhotosValue: Boolean(document.getElementById('limitPhotos')?.checked)
                        ? (parseInt(document.getElementById('limitPhotosInput')?.value, 10) || 0)
                        : 0,
                    password: passwordVal,
                    album_password: passwordVal,
                    watermarkEnabled: isWatermarkChecked,
                    watermarkLogo: currentLogo
                },
                photos: uploadedPhotos
            })
        });

        if (saveRes.status === 401 || saveRes.status === 403) {
            handleSessionExpired();
            return;
        }

        const resData = await saveRes.json().catch(() => ({}));
        const resultObj = Array.isArray(resData) ? resData[0] : resData;

        if (!saveRes.ok || resultObj?.success === false) {
            throw new Error(resultObj?.error || resultObj?.message || "Máy chủ từ chối lưu dữ liệu!");
        }
        const finalSlug = resultObj?.albumSlug || resultObj?.album_slug || albumSlug;
        const clientLink = resultObj?.clientLink || `https://chonanhnhanh.vn/${studioSlug}/${finalSlug}`;

        localStorage.removeItem('cache_albums_' + adminEmail);
        sessionStorage.removeItem('pending_direct_album_name');
        sessionStorage.removeItem('pending_direct_album_pwd');

        if (statusText) {
            statusText.innerText = en ? 'Done! Album created.' : 'Hoàn tất! Đã tạo xong album.';
        }
        showResultWithOptionalPassword(
            `${albumName} (${uploadedPhotos.length} ${en ? 'photos' : 'ảnh'})`,
            clientLink,
            passwordVal
        );

        if (failedDirectUploadFiles.length > 0) {
            showInlineMessage(
                en
                    ? `Uploaded ${uploadedPhotos.length} photos; ${failedDirectUploadFiles.length} failed.`
                    : `Đã tải ${uploadedPhotos.length} ảnh, còn ${failedDirectUploadFiles.length} ảnh bị lỗi.`,
                'error'
            );
        } else {
            showInlineMessage(
                en ? 'Uploaded to Drive & created album!' : 'Tải ảnh lên Drive & Khởi tạo Album thành công!',
                'success'
            );
            clearPickedDirectFiles();
            document.getElementById('directAlbumName').value = '';
        }
    } catch (err) {
        console.error(err);
        showInlineMessage(
            err.message || (en ? 'Error uploading to Google Drive.' : 'Có lỗi xảy ra khi tải ảnh lên Google Drive.'),
            'error'
        );
    } finally {
        btn.disabled = false;
        if (btnText) {
            btnText.innerText = en ? 'CREATE FOLDER & UPLOAD TO DRIVE' : 'TẠO THƯ MỤC & TẢI ẢNH LÊN DRIVE';
        }
    }
}
