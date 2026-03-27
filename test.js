let SimpleDatas = [
  {
    id: 1,
    name: "Nguyễn Văn A",
    email: "an.nguyen@company.vn",
    address: "12 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội",
    dateBirth: "1990-05-12",
  },
  {
    id: 2,
    name: "Trần Thị Bích",
    email: "bich.tran@company.vn",
    address: "45 Nguyễn Huệ, Quận 1, TP. HCM",
    dateBirth: "1995-08-23",
  },
  {
    id: 3,
    name: "Lê Minh Cường",
    email: "cuong.le@company.vn",
    address: "78 Trần Phú, Hải Châu, Đà Nẵng",
    dateBirth: "1988-11-03",
  },
  {
    id: 4,
    name: "Phạm Thị Dung",
    email: "dung.pham@company.vn<",
    address: "23 Lê Lợi, Vũng Tàu",
    dateBirth: "1993-02-17",
  },
  {
    id: 5,
    name: "Hoàng Văn Em",
    email: "em.hoang@company.vn",
    address: "56 Điện Biên Phủ, Bình Thạnh, TP. HCM",
    dateBirth: "1997-07-09",
  },
  {
    id: 6,
    name: "Vũ Thị Phương",
    email: "phuong.vu@company.vn",
    address: "9 Pasteur, Quận 3, TP. HCM",
    dateBirth: "1991-12-30",
  },
  {
    id: 7,
    name: "Đặng Quang Huy",
    email: "huy.dang@company.vn",
    address: "34 Lê Văn Lương, Thanh Xuân, Hà Nội",
    dateBirth: "1999-04-14",
  },
];
localStorage.setItem("todos", JSON.stringify(SimpleDatas));
let todos = JSON.parse(localStorage.getItem("todos")) || [];
let sortType = "default"
const searchInput = document.getElementById("searchInput");
let renderManager = (data) => {
    let filterred = todos.filter(todo => todo.name.toLowerCase().includes(searchInput.value) || todo.email.toLowerCase().includes(searchInput.value));
    if (sortType === "name_asc") {
        filterred.sort((a,b) => a.name.localeCompare(b.name));
    } else if(sortType === "name_desc") {
        filterred.sort((a,b) => b.name.localeCompare(a.name));
    } else if(sortType === "dob_asc"){
        filterred.sort((a,b) => new Date(a.dateBirth) - new Date(b.dateBirth));
    } else if(sortType === "dob_desc"){
        filterred.sort((a,b) => new Date(b.dateBirth) - new Date(a.dateBirth));
    }
  const todoListElement = document.getElementById("tableBody");
  todoListElement.innerHTML = ""
  filterred.forEach((todo) => {
    todoListElement.innerHTML += `
        <tr>
                <td>${todo.id}</td>
                <td class="td-name">${todo.name}</td>
                <td>${todo.dateBirth}</td>
                <td class="td-email">${todo.email}</td>
                <td>${todo.address}</td>
                <td>
                  <div class="td-actions">
                    <button class="btn btn-sm btn-edit" onclick = "editTodos(${todo.id})">✏ Sửa</button>
                    <button class="btn btn-sm btn-delete" onclick = "deleteTodos(${todo.id})">✕ Xóa</button>
                  </div>
                </td>
              </tr>`;
  });
};
let saveAndRender = () => {
  localStorage.setItem("todos", JSON.stringify(todos));
  renderManager(todos);
};
let isEditing = false;
let editId = null;
let addTodos = () => {
  const input = document.getElementById("inputName").value;
  const dob = document.getElementById("inputDob").value;
  const email = document.getElementById("inputEmail").value;
  const address = document.getElementById("inputAddress").value;
  if (input === "") {
    alert("Không được trống");
    return;
  }
  let isValidDate = (dateStr) => {
    return !isNaN(Date.parse(dateStr))
  }
  if (dob === "" || !isValidDate(dob)) {
    alert("Không được trống và định danh không hợp lệ");
    return;
  }
  const emailExists = todos.filter(t => t.email === email && t.id !== editId);
  if (email === "") {
    alert("Không được trống");
    return;
  }
  if(emailExists.length > 0){
    return alert("Email đã tồn tại trong hệ thống");
  }
  if (isEditing) {
    const todoIndex = todos.findIndex((todo) => todo.id === editId);
    if(todoIndex !== -1){
        todos[todoIndex].name = input;
        todos[todoIndex].dateBirth = dob;
        todos[todoIndex].email = email;
        todos[todoIndex].address = address;
    }
    saveAndRender();
    editId = null;
    document.getElementById("formTitle").innerText = "Thêm công việc";
    document.getElementById("inputName").value = "";
    document.getElementById("inputDob").value = "";
    document.getElementById("inputEmail").value = "";
    document.getElementById("inputAddress").value = "";
  } else {
    const newTodos = {
      id: todos.length > 0 ? todos[todos.length - 1].id + 1 : 1,
      name: input,
      dateBirth: dob,
      email: email,
      address: address,
    };
    todos.push(newTodos);
    saveAndRender();
    document.getElementById("editId").value = "";
  }
};
let deleteTodos = (id) => {
  let isConfirm = window.confirm("Bạn có chắc muốn xóa cái này?");
  if (isConfirm) {
    todos = todos.filter((t) => t.id !== id);
    saveAndRender();
  }
};
let editTodos = (id) => {
  let edit = todos.find((e) => e.id === id);
  if (edit) {
    isEditing = true;
    editId = id;
    document.getElementById("inputName").value = edit.name;
    document.getElementById("inputDob").value = edit.dateBirth;
    document.getElementById("inputEmail").value = edit.email;
    document.getElementById("inputAddress").value = edit.address;
    saveAndRender();
  }
};
document.getElementById("sortSelect").addEventListener("change", (e) => {
    sortType = e.target.value;
    renderManager();
});
searchInput.addEventListener("input", () => {
    renderManager();
});
document.getElementById("btnSubmit").addEventListener("click", addTodos);
renderManager();
