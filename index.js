let signupBtn = document.getElementById("signupBtn");
let signinBtn = document.getElementById("signinBtn");
let nameBtn = document.getElementById("nameBtn");
let title = document.getElementById("title");


signinBtn.onclick = function(){
    nameBtn.style.maxHeight = "0";
    title.innerHTML = "Sign In";
    signupBtn.classList.add("Disable");
    signinBtn.classList.remove("Disable");
}

signupBtn.onclick = function(){
    nameBtn.style.maxHeight = "60px";
    title.innerHTML = "Sign Up";
    signupBtn.classList.remove("Disable");
    signinBtn.classList.add("Disable");
}

