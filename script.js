function changetosignup(){
    let current = document.getElementById("loginPage");
    let tochangeinto = document.getElementById("signupPage");
    current.style.display = 'none';
    tochangeinto.style.display = 'flex';
}
function changetologin(){
    let current = document.getElementById("signupPage");
    let tochangeinto = document.getElementById("loginPage");
    current.style.display = 'none';
    tochangeinto.style.display = 'flex';
}
function checkLoginFields(){
    let field1L = document.getElementById("field1L")
    let field2L = document.getElementById("field2L")
    if (field1L.value !== ""){
        field1L.style.borderBottom = "0.12rem solid rgb(24, 255, 3)";
    }
    if (field2L.value !== ""){
        field2L.style.borderBottom = "0.12rem solid rgb(24, 255, 3)";
    }
}
function checkSignUpFields(){
    let field1S = document.getElementById("field1S")
    let field2S = document.getElementById("field2S")
    let field3S = document.getElementById("field3S")
    if (field1S.value !== ""){
        field1S.style.borderBottom = "0.12rem solid rgb(24, 255, 3)";
    }
    if (field2S.value !== ""){
        field2S.style.borderBottom = "0.12rem solid rgb(24, 255, 3)";
    }
    if (field3S.value !== ""){
        field3S.style.borderBottom = "0.12rem solid rgb(24, 255, 3)";
    }
}
setInterval(checkLoginFields, 100);
setInterval(checkSignUpFields, 100);