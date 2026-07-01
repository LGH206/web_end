/* ============================================================
   Dữ liệu mẫu cho trang Quản lý bài viết
============================================================ */
const stats = [
  { icon: "file-type",  label: "Tổng bài viết",      value: "1.284" },
  { icon: "eye",        label: "Tổng lượt xem",      value: "45.2k" },
  { icon: "calendar",   label: "Lịch đăng",          value: "12" },
  { icon: "trash-2",    label: "Số bài viết đã xoá", value: "8", danger: true },
];
const posts = [
  {
    title: "Tìm hiểu về chế độ ăn Địa Trung",
    author: "BS. Sarah Reed", initials: "SR",
    date: "24/10/2023",
    summary: "Chế độ ăn Địa Trung Hải không c…",
  },
  {
    title: "Sức khỏe tinh thần tại nơi làm",
    author: "Lucas Miller", initials: "LM",
    date: "22/10/2023",
    summary: "Khi văn hóa doanh nghiệp phát tr…",
  },
  {
    title: "Tương lai của y tế từ xa",
    author: "Anita Wong", initials: "AW",
    date: "20/10/2023",
    summary: "Cách giám sát bệnh nhân từ xa đ…",
  },
];
/* ============================================================
   Render
============================================================ */
function renderStats() {
  const root = document.getElementById("stats");
  root.innerHTML = stats.map(s => `
    <div class="stat">
      <div class="stat-icon ${s.danger ? "is-danger" : ""}">
        <i class="icon icon-${s.icon}"></i>
      </div>
      <div>
        <p class="stat-label">${s.label}</p>
        <p class="stat-value">${s.value}</p>
      </div>
    </div>
  `).join("");
}
function renderPosts() {
  const root = document.getElementById("posts");
  root.innerHTML = posts.map(p => `
    <tr>
      <td class="post-title">${p.title}</td>
      <td>
        <div class="author">
          <div class="author-avatar">${p.initials}</div>
          <span>${p.author}</span>
        </div>
      </td>
      <td class="muted">${p.date}</td>
      <td class="muted">${p.summary}</td>
      <td>
        <div class="row-actions">
          <button class="icon-btn view" title="Xem"><i class="icon icon-eye"></i></button>
          <button class="icon-btn edit" title="Sửa"><i class="icon icon-pencil"></i></button>
          <button class="icon-btn del"  title="Xoá"><i class="icon icon-trash-2"></i></button>
        </div>
      </td>
    </tr>
  `).join("");
}
function renderPagination() {
  const root = document.getElementById("pagination");
  const pages = [1, 2, 3];
  let current = 1;
  function paint() {
    root.innerHTML = `
      <button data-act="prev"><i class="icon icon-chevron-left"></i></button>
      ${pages.map(n => `
        <button class="${n === current ? "is-active" : ""}" data-page="${n}">${n}</button>
      `).join("")}
      <button data-act="next"><i class="icon icon-chevron-right"></i></button>
    `;
  }
  root.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    if (btn.dataset.page) current = Number(btn.dataset.page);
    if (btn.dataset.act === "prev") current = Math.max(1, current - 1);
    if (btn.dataset.act === "next") current = Math.min(pages.length, current + 1);
    paint();
  });
  paint();
}
document.addEventListener("DOMContentLoaded", () => {
  renderStats();
  renderPosts();
  renderPagination();
});