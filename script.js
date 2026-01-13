function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    const btn = document.querySelector(".toggle-btn");
    const content = document.querySelector(".content");

    sidebar.classList.toggle("hidden");
    btn.classList.toggle("move");
    content.classList.toggle("move");
}
