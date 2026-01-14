

document.getElementById("userForm").addEventListener("submit", function(event) {
  event.preventDefault(); // Prevent actual form submission

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  console.log("Form Data:");
  console.log("Name:", name);
  console.log("Email:", email);
});











// function dataForm(){
// var name = document.getElementById("fname").value;
// var contact = document.getElementById("contact").value;

// var password = document.getElementById("password").value;

// var ConfPassword = document.getElementById("Cpassword").value;


// if(name=="" || contact=="" || password==""|| Cpassword==""){
//   alert("All Fields are mendatory");
//   return false;
// }else if(contact.length<10 || contact.length>10){
//    alert("Number should be of 10 Digits ! please Enter valid number");
//    return false;
// }else if(isNaN(contact)){
//    alert("Onlly number are allow  ! please Enter valid number");
//    return false;
// }else if(password != Cpassword){
//    alert("Please Enter same password");
//    return false;
// }
// else {
//   true;
// }

// }
    


