// Xử lý đăng nhập
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const error = document.getElementById("error");

    if (email === "admin@example.com" && password === "123456") {
      localStorage.setItem("loggedIn", "true");
      window.location.href = "admin.html";
    } else {
      error.textContent = "Sai email hoặc mật khẩu!";
    }
  });
}

// Trang admin
const userTable = document.getElementById("userTable");
const addUserForm = document.getElementById("addUserForm");
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  // Kiểm tra nếu chưa đăng nhập thì quay lại login
  if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
  }

  // Lấy danh sách user
  let users = JSON.parse(localStorage.getItem("users")) || [];

  function renderUsers() {
    userTable.innerHTML = "";
    users.forEach((u, i) => {
      const row = `<tr>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>${u.role}</td>
        <td>
          <button onclick="editUser(${i})">Sửa</button>
          <button onclick="deleteUser(${i})">Xóa</button>
        </td>
      </tr>`;
      userTable.innerHTML += row;
    });
  }

  // Thêm người dùng
  addUserForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("userEmail").value;
    const role = document.getElementById("role").value;

    users.push({ name, email, role });
    localStorage.setItem("users", JSON.stringify(users));
    renderUsers();
    addUserForm.reset();
  });

  // Xóa người dùng
  window.deleteUser = function (index) {
    users.splice(index, 1);
    localStorage.setItem("users", JSON.stringify(users));
    renderUsers();
  };

  // Sửa người dùng
  window.editUser = function (index) {
    const newName = prompt("Nhập tên mới:", users[index].name);
    const newEmail = prompt("Nhập email mới:", users[index].email);
    const newRole = prompt("Nhập vai trò mới:", users[index].role);
    if (newName && newEmail && newRole) {
      users[index] = { name: newName, email: newEmail, role: newRole };
      localStorage.setItem("users", JSON.stringify(users));
      renderUsers();
    }
  };

  // Đăng xuất
  logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
  });

  renderUsers();
}