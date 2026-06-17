const registerForm =
document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener(
"submit",
function(e){

e.preventDefault();

let user = {

name:
document.getElementById("name").value,

email:
document.getElementById("email").value,

phone:
document.getElementById("phone").value,

blood:
document.getElementById("bloodGroup").value,

password:
document.getElementById("password").value

};

localStorage.setItem(
user.email,
JSON.stringify(user)
);

alert("Registration Successful");

window.location.href="login.html";

});

}

const loginForm =
document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener(
"submit",
function(e){

e.preventDefault();

let email =
document.getElementById("email").value;

let password =
document.getElementById("password").value;

let user =
JSON.parse(localStorage.getItem(email));

if(
user &&
user.password === password
){

alert("Login Successful");

localStorage.setItem(
"currentUser",
JSON.stringify(user)
);

window.location.href="dashboard.html";

}
else{
alert("Invalid Credentials");
}

});

}