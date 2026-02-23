
document.addEventListener("DOMContentLoaded", function () {
    loadDashboard();
});

function loadDashboard() {

    let members = JSON.parse(localStorage.getItem("members")) || [];

    let total = members.length;
    let active = 0;
    let expired = 0;
    let pending = 0;
    let revenue = 0;

    members.forEach(member => {

        if (member.status === "Active") {
            active++;
            revenue += member.fee || 0;
        }
        else if (member.status === "Expired") {
            expired++;
        }
        else if (member.status === "Pending") {
            pending++;
        }
    });

    document.getElementById("totalMembers").innerText = total;
    document.getElementById("activeMembers").innerText = active;
    document.getElementById("expiredMembers").innerText = expired;
    document.getElementById("pendingPayments").innerText = pending;
    document.getElementById("revenue").innerText = revenue;
}

function logout() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("loggedUser");

    alert("Logged Out Successfully");

    window.location.href = "index.html";
}