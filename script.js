const apiUrl = "http://localhost:5000";

// Handle form submit
document.getElementById("userForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;

  await fetch(apiUrl + "/create", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, phone })
  });

  document.getElementById("userForm").reset();
  loadUsers();
});

// Load users
async function loadUsers() {
  const res = await fetch(apiUrl + "/users");
  const users = await res.json();
  const list = document.getElementById("userList");
  list.innerHTML = "";

  users.forEach(user => {
    const li = document.createElement("li");
    li.textContent = `${user.name} - ${user.email} - ${user.phone}`;
    list.appendChild(li);
  });
}

loadUsers();
