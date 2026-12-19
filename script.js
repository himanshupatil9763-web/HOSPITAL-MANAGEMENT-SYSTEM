document.addEventListener("DOMContentLoaded", () => {

const form = document.getElementById("registerForm");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

const success = document.getElementById("successMessage");

success.innerHTML = "✓ Patient Registered Successfully";

success.style.color = "green";
success.style.fontSize = "20px";
success.style.fontWeight = "bold";
success.style.marginTop = "15px";

form.reset();

});

}

});