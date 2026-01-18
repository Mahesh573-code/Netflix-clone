function getStarted() {
    const email = document.getElementById("email").value;
    const msg = document.getElementById("email-msg");

    if (email === "") {
        msg.innerHTML = "Please enter a valid email address!";
        msg.style.color = "red";
    } else {
        msg.innerHTML = "Thanks! This is a demo Netflix clone.";
        msg.style.color = "lightgreen";
    }
}

function toggleFAQ(element) {
    const para = element.querySelector("p");
    para.style.display = para.style.display === "block" ? "none" : "block";
}
