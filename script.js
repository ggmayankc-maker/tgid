const userIdInput = document.getElementById("userId");
const findBtn = document.getElementById("findBtn");

const result = document.getElementById("result");
const error = document.getElementById("error");

const displayId = document.getElementById("displayId");
const profileLink = document.getElementById("profileLink");


function findProfile() {

    const userId = userIdInput.value.trim();

    // Check ID
    if (!/^\d+$/.test(userId)) {

        error.style.display = "block";
        result.style.display = "none";

        return;
    }

    // Hide error
    error.style.display = "none";

    // Show ID
    displayId.textContent = "User ID: " + userId;

    // Telegram deep link
    profileLink.href = "tg://user?id=" + userId;

    // Show result
    result.style.display = "block";
}


// Button click
findBtn.addEventListener("click", findProfile);


// Enter key
userIdInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        findProfile();
    }

});