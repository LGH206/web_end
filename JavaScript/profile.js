
// =============================================================================
// SCRIPT XỬ LÝ CHO TRANG HỒ SƠ CÁ NHÂN (PROFILE.HTML)
// =============================================================================

document.addEventListener("DOMContentLoaded", () => {
    // -------------------------------------------------------------------------
    // BẢO MẬT: KIỂM TRA TRẠNG THÁI ĐĂNG NHẬP TRƯỚC KHI CHO XEM TRANG
    // -------------------------------------------------------------------------
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) {
        alert("Khu vực hạn chế! Vui lòng đăng nhập để truy cập hồ sơ của bạn.");
        window.location.href = "DangNhap.html";
        return;
    }

    // Lấy các phần tử HTML trên trang Profile
    const profileForm     = document.getElementById("profileForm");
    const fullNameInput   = document.getElementById("fullName");
    const emailInput      = document.getElementById("email");
    const phoneInput      = document.getElementById("phone");
    
    const avatarPreview   = document.getElementById("avatarPreview");
    const avatarEditBtn   = document.getElementById("avatarEdit");
    const avatarInput     = document.getElementById("avatarInput");

    const passwordForm    = document.getElementById("passwordForm");
    const newPassword     = document.getElementById("newPassword");
    const confirmPassword = document.getElementById("confirmPassword");
    const strengthFill    = document.querySelector(".strength-fill");
    const strengthText    = document.querySelector(".strength-text");

    // =========================================================================
    // 1. TẢI VÀ ĐỒNG BỘ DỮ LIỆU LÊN FORM KHI VÀO TRANG
    // =========================================================================
    const savedName  = localStorage.getItem("registeredName") || "";
    const savedEmail = localStorage.getItem("registeredEmail") || "";
    const savedPhone = localStorage.getItem("userPhone") || "";
    const savedImg   = localStorage.getItem("userAvatar") || "assets/user.png"; // Mặc định nếu chưa có ảnh

    // Đổ dữ liệu vào các ô Input
    if (fullNameInput) fullNameInput.value = savedName;
    if (emailInput) emailInput.value = savedEmail;
    if (phoneInput) phoneInput.value = savedPhone;
    if (avatarPreview) avatarPreview.src = savedImg;

    // Đồng bộ hiển thị phần Header Navbar luôn (nếu có trên trang)
    const headerName = document.getElementById("userName");
    const headerAvatar = document.getElementById("userAvatar");
    if (headerName) headerName.textContent = savedName || "Thành Viên";
    if (headerAvatar && savedImg !== "assets/user.png") {
        headerAvatar.style.backgroundImage = `url('${savedImg}')`;
        headerAvatar.style.backgroundSize = "cover";
    }

    // =========================================================================
    // 2. XỬ LÝ THAY ĐỔI ẢNH ĐẠI DIỆN (AVATAR)
    // =========================================================================
    avatarEditBtn?.addEventListener("click", () => {
        avatarInput?.click(); // Kích hoạt ô chọn file ẩn
    });

    avatarInput?.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
            // Giới hạn kích thước file dưới 2MB để lưu vừa vào localStorage
            if (file.size > 2 * 1024 * 1024) {
                alert("Kích thước ảnh quá lớn (Vui lòng chọn ảnh dưới 2MB).");
                return;
            }

            const reader = new FileReader();
            reader.onload = function (event) {
                const base64Image = event.target.result;
                if (avatarPreview) avatarPreview.src = base64Image; // Xem trước ảnh
                localStorage.setItem("userAvatar", base64Image); // Lưu trữ tạm dưới dạng chuỗi Base64
            };
            reader.readAsDataURL(file);
        }
    });

    // =========================================================================
    // 3. LƯU THAY ĐỔI THÔNG TIN CÁ NHÂN
    // =========================================================================
    profileForm?.addEventListener("submit", (e) => {
        e.preventDefault();

        const newName = fullNameInput.value.trim();
        const newEmail = emailInput.value.trim();
        const newPhone = phoneInput.value.trim();

        if (!newName || !newEmail) {
            alert("Họ và tên và Email không được để trống!");
            return;
        }

        // Cập nhật lại các biến hệ thống
        localStorage.setItem("registeredName", newName);
        localStorage.setItem("userName", newName); // Đồng bộ cho Navbar
        localStorage.setItem("registeredEmail", newEmail);
        localStorage.setItem("userPhone", newPhone);

        alert("🎉 Cập nhật thông tin cá nhân thành công!");
        window.location.reload(); // Tải lại trang để đồng bộ toàn bộ giao diện
    });

    // =========================================================================
    // 4. TÍNH NĂNG ẨN / HIỆN MẬT KHẨU (CHO CẢ 2 Ô)
    // =========================================================================
    document.querySelectorAll(".toggle-pw").forEach(button => {
        button.addEventListener("click", () => {
            const targetId = button.getAttribute("data-target");
            const input = document.getElementById(targetId);
            const icon = button.querySelector("span");

            if (input && input.type === "password") {
                input.type = "text";
                if (icon) icon.textContent = "🙈";
            } else if (input) {
                input.type = "password";
                if (icon) icon.textContent = "👁️";
            }
        });
    });

    // =========================================================================
    // 5. KIỂM TRA ĐỘ MẠNH MẬT KHẨU KHI GÕ (PASSWORD STRENGTH)
    // =========================================================================
    newPassword?.addEventListener("input", (e) => {
        const value = e.target.value;
        let score = 0;

        if (value.length >= 6) score++;
        if (/[A-Z]/.test(value)) score++; // Có chữ hoa
        if (/[0-9]/.test(value)) score++; // Có số
        if (/[^A-Za-z0-9]/.test(value)) score++; // Có ký tự đặc biệt

        // Cập nhật thanh hiển thị (Bar) & chữ thông báo theo điểm số
        if (value.length === 0) {
            if (strengthFill) { strengthFill.style.width = "0%"; strengthFill.style.backgroundColor = "#ddd"; }
            if (strengthText) strengthText.textContent = "Độ mạnh";
        } else if (score <= 1) {
            if (strengthFill) { strengthFill.style.width = "30%"; strengthFill.style.backgroundColor = "#ef4444"; }
            if (strengthText) strengthText.textContent = "Yếu 🔴";
        } else if (score <= 3) {
            if (strengthFill) { strengthFill.style.width = "60%"; strengthFill.style.backgroundColor = "#eab308"; }
            if (strengthText) strengthText.textContent = "Trung bình 🟡";
        } else {
            if (strengthFill) { strengthFill.style.width = "100%"; strengthFill.style.backgroundColor = "#22c55e"; }
            if (strengthText) strengthText.textContent = "Mạnh Kết hợp 🟢";
        }
    });

    // =========================================================================
    // 6. THỰC HIỆN CẬP NHẬT MẬT KHẨU MỚI
    // =========================================================================
    passwordForm?.addEventListener("submit", (e) => {
        e.preventDefault();

        const passValue = newPassword.value;
        const confirmValue = confirmPassword.value;

        if (!passValue) {
            alert("Vui lòng nhập mật khẩu mới.");
            return;
        }
        if (passValue.length < 6) {
            alert("Mật khẩu mới phải có độ dài từ 6 ký tự trở lên.");
            return;
        }
        if (passValue !== confirmValue) {
            alert("Xác nhận mật khẩu không khớp. Vui lòng nhập lại!");
            return;
        }

        // Lưu mật khẩu mới vào cơ sở dữ liệu ảo
        localStorage.setItem("registeredPassword", passValue);
        alert("Đổi mật khẩu thành công! Hãy ghi nhớ mật khẩu mới của bạn.");
        passwordForm.reset();
        if (strengthFill) { strengthFill.style.width = "0%"; strengthFill.style.backgroundColor = "#ddd"; }
        if (strengthText) strengthText.textContent = "Độ mạnh";
    });
});