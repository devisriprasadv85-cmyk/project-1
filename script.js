
const form = document.getElementById("complaintForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("title").value;
    const category = document.getElementById("category").value;

    const complaintId = "CMP-" + Math.floor(10000 + Math.random() * 90000);

    document.getElementById("result").textContent =
        "Demo complaint submitted! ID: " + complaintId;

    console.log("Complaint:", title);
    console.log("Category:", category);

    form.reset();
});
