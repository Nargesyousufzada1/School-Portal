const form = document.getElementById("enrollform");
const message = document.getElementById("message");

form.addEventListener("submit" , function(event) {
    event.preventDefult();
    const name = document.getElementById("student-name").value.trim();
    const age = document.getElementById("age").value.trim();
    const grade = document.getElementById("grade").value.trim();

    if (name ==="" || age ==="" || grade ==="") {
        message.textContent = "Please fill in all Feilds.";
        message.style.color = "red";
    } else {
        message.textContent = `welcome, ${name}! You are successfully enrolled.`;
        message.style.color = "green";

        form.reset();
    }
};
const showEmailBtn = document.getElementById("showEmailBtn");
const showPhoneBtn = document.getElementById("showPhoneBtn");
const hideContactBtn = document.getElementById("hideContactBtn");
const email = document.getElementById("email");
const phone = document.getElementById("phone");

showEmailBtn.addEventListener("click", function() {
    email.style.display = "block"
});
showPhoneBtn.addEventListener("click", function() {
    phone.style.display = "block"
});
hideContactBtn.addEventListener("click", function() {
    email.style.display = "none";
    phone.style.display = "none";
});




