
const headerBg = () => {
    const header = document.querySelector(".js-header")

    window.addEventListener("scroll", function(){
        if(this.scrollY > 0){
            header.classList.add("bg-reveal");
        }
        else{
            header.classList.remove("bg-reveal");
        }
    });
}
headerBg();

const navToggler = document.querySelector(".js-nav-toggler");
const nav = document.querySelector(".js-nav");

navToggler.addEventListener("click", function(){
    nav.classList.toggle("active");
});

const navLinks = nav.querySelectorAll("a");
navLinks.forEach(link => {
    link.addEventListener("click", function(){
        nav.classList.remove("active");
    });
});