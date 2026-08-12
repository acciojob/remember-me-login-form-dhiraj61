//your JS code here. If required.
let username = document.getElementById("username");
let password = document.getElementById("password");
let checkbox = document.getElementById("checkbox");
let submit = document.getElementById("submit");
let form = document.querySelector("form");

let checkUser = JSON.parse(localStorage.getItem("userObj"));
if(checkUser?.username){
	let existingBtn = document.createElement("button");
	existingBtn.id = "existing";
	existingBtn.textContent = "Login as exsiting user";
	form.appendChild(existingBtn);
	existingBtn.addEventListener("click",(e)=>{
		alert(`Logged in as ${checkUser.username}`);
	})	
}

submit.addEventListener("click",(e)=>{
	let userObj = {username:username.value,password:password.value};
	alert(`Logged in as ${username.value}`);
	if(checkbox.checked){
		localStorage.setItem("userObj",JSON.stringify(userObj));
	}else{
		localStorage.removeItem("userObj");
	}
})