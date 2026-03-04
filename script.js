let email = document.querySelector("#email")
let password = document.querySelector("#password")
let form = document.querySelector("form")


form.addEventListener("submit", function (dets) {
    dets.preventDefault();

    document.querySelector("#emailError").textContent = " "
    document.querySelector("#passwordError").textContent = " "




    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordregex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    let isValid = true;

    let emailans = emailRegex.test(email.value)
    let passwodans = passwordregex.test(password.value)
    if (!emailans) {
        document.querySelector("#emailError").textContent = "Email is incorrect "
        document.querySelector("#emailError").style.display = "initial"
        isValid = false;
    }
    if (!passwodans) {
        document.querySelector("#passwordError").textContent = "Pass is incorrect "
        document.querySelector("#passwordErrorr").style.display = "initial"
         isValid = false;
    }

    if(isValid){

        document.querySelector("#resultMessage").textContent = "Everything is correct"
    }



})