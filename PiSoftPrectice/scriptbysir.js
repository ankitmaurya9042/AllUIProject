document.getElementsByTagName("h1")[0].innerText="Ankit aurya";
document.getElementsByTagName("h1")[0].style.color="red"



function toggleText() {
  let text = document.getElementById("text");
  text.classList.toggle("hide");
}

/////////////////////////////////////////////////////////////////////
// document.getElementsByTagName("button")[0].addEventListener("click", function() {
//   document.getElementsByTagName("img")[0].setAttribute(
//     "src",
//     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmS9Otdzthly5GTamDUxR38Ti4tRiOKmI9AUxbzjWEWpPz3DLiRCGr5GY&s"
//   );
// });


////////////////////////////////

let image = document.getElementById("mainImage");
document.getElementById("btn1").addEventListener("click", function() {
    document.getElementsByTagName("img")[0].setAttribute(
    "src",
    "https://images.pexels.com/photos/56866/garden-rose-red-pink-56866.jpeg?cs=srgb&dl=pexels-pixabay-56866.jpg&fm=jpg"
   );
});


document.getElementById("btn2").addEventListener("click", function() {
document.getElementsByTagName("img")[0].setAttribute(
    "src",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmS9Otdzthly5GTamDUxR38Ti4tRiOKmI9AUxbzjWEWpPz3DLiRCGr5GY&s"
  );
});


document.getElementById("btn3").addEventListener("click", function() {
document.getElementsByTagName("img")[0].setAttribute(
    "src",
    "https://img.autocarindia.com/Galleries/20250822122131_3.jpg?w=736&h=488&q=75&c=1"
       );
});



/////////////////////For Validation////////////////////////////

function validation(event) {
      event.preventDefault();
     
      const name = document.getElementById("username").value;
      const age = document.getElementById("userage").value;
      const password = document.getElementById("password").value;
      const confirmPassword = document.getElementById("passwordC").value;

      console.log(name+"  "+age+"  "+ password+"  " +password)

      // Validation
    if (
      name === "" ||
      age === "" ||
      password === "" ||
      confirmPassword === "" && 
      password === confirmPassword && age>=18
    ) {
      alert("All fields are mandatory!");
      return false;
    } else{
      alert("Successful Data")
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return false;
    }
    if(age <18){
      alert("Age should be greter than 18 ");
      return false;
    }
      
  }


