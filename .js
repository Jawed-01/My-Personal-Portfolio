/*======toggle icon navbar=========*/
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};



// Scroll + Click active link logic
  let sections = document.querySelectorAll("section");
  let navLinks = document.querySelectorAll(".navbar a");

  window.addEventListener("scroll", () => {
    let currentSection = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + currentSection) {
        link.classList.add("active");
      }
    });
  });

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  /*======sticky navbar=========*/

  let header = document.querySelector('header');
  header.classList.toggle('sticky' , window.scrollY > 100);



  /*======scroll reveal=======*/

  ScrollReveal({
  
  distance: '80px',
  duration: 2000,
  delay: 200
});

ScrollReveal().reveal('.home-content, .heading', {
  origin: 'top'
});

ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact form', {
  origin: 'bottom'
});


ScrollReveal().reveal('.home-content h1, .about-img', {  origin: 'left'});
ScrollReveal().reveal('.home-content p, .about-content', {  origin: 'right'});


/*========typed js==========*/
const typed = new Typed('.multiple-text', {
  strings: ['Fronted Developer','UI/UX Designer','Problem Solver'],
  typeSpeed: 100,
  backSpeed: 100,
  backDelay: 1000,
  loop: true
});


// 1 Initialize EmailJS
(function(){
    emailjs.init("Xqt3D8Rjd_U9hYvDK"); // Your Public Key
})();

// 2 Select form and sound link
const form = document.getElementById('contact-form');
const soundLink = "https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg";

// 3 Form submit event
form.addEventListener('submit', function(e){
    e.preventDefault(); // Stop default submission

    //  Play sound immediately on user click
    const audio = new Audio(soundLink);
    audio.play().catch(err => console.log("Sound blocked:", err));

    // ✅ Show alert without blocking sound
    setTimeout(() => {
        alert("Message Sent Successfully! ✅ \ Thank you 👍");
        

    

        //  Send form via EmailJS AFTER alert closes
        emailjs.sendForm(
            'service_m7iwl89',  // Service ID
            'template_tfzgwwd', // Template ID
            form
        ).then(function(){
            form.reset(); // Reset form after send
        }).catch(function(error){
            alert("Oops! Something went wrong ❌");
            console.error(error);
        });

    }, 50); // tiny delay ensures sound starts before alert
});