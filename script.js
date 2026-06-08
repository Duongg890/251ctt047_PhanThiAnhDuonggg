document.addEventListener("DOMContentLoaded", function () {
  const body = document.body;
  const mssv = body.dataset.mssv || "";
  const lastTwo = parseInt(mssv.slice(-2), 10);
  const courseGrid = document.querySelector(".course-grid");
  const layoutMode = document.querySelector(".layout-mode");
  const selectedMenu = document.getElementById("selected-menu");
  const selectedActivity = document.getElementById("selected-activity");
  const selectedPoints = document.getElementById("selected-points");

  // Chức năng 1: Khi nhấn nút Xem, hiển thị thông tin môn học đã chọn
  function updateDetails(name, points) {
    selectedActivity.textContent = name;
    selectedPoints.textContent = points;
  }

  const viewButtons = document.querySelectorAll(".view-course");
  viewButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const card = button.closest(".course-card");
      if (!card) return;
      updateDetails(card.dataset.course, card.dataset.progress);
    });
  });

  // Chức năng 2: Khi nhấn vào sidebar, đổi màu mục hiện tại
  const sidebarLinks = document.querySelectorAll("aside a");
  sidebarLinks.forEach((link) => {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      const text = link.textContent.trim();
      sidebarLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
      if (selectedMenu) {
        selectedMenu.textContent = text;
      }
    });
  });

  // Chức năng 3: Tuỳ biến giao diện theo MSSV
  if (courseGrid) {
    if (!Number.isNaN(lastTwo)) {
      const even = lastTwo % 2 === 0;
      courseGrid.classList.remove("grid-2", "grid-3");
      courseGrid.classList.add(even ? "grid-3" : "grid-2");
      if (layoutMode) {
        layoutMode.textContent = even ? "3 cột" : "2 cột";
      }
    } else if (layoutMode) {
      layoutMode.textContent = "Không xác định";
    }
  }
});
