// show date
document.getElementById("year").textContent= new Date().getFullYear();

// reveal elements when scrolling
// window.addEventListener("scroll", ()=> {
//     document.querySelectorAll(".reveal").forEach(element) => {
//         let top=element.getBoundingClientRect().top;
//         let windowHeight=window.innerHeight;
//   if(top< windowHeight-100){
//     element.classList.add("show")
//   };
//   });

window.addEventListener("scroll", ()=> {
    document.querySelectorAll(".reveal").forEach((element) => {
        let top=element.getBoundingClientRect().top;
        let windowHeight=window.innerHeight;
  if(top< windowHeight-100){
    element.classList.add("show")
  };
  });

  });

//   contact form demo button

document.querySelector(".contact-form button").addEventListener("click",()=>{
    alert("Demo only-connect to EmailJs, Formspree, or Backend!");
});