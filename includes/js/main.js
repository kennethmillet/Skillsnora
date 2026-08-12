// Home banner
  document.addEventListener("DOMContentLoaded", function () {
    new Splide(".banner-main", {
    type: 'fade',
    rewind: true,
    autoplay: true,
    interval: 3000,
    speed: 1000,
    pauseOnHover: true,
    arrows: true,
    pagination: false,
  }).mount();
});

// Testimonials
document.addEventListener( 'DOMContentLoaded', function () {
    new Splide('#splide', {
      type: 'loop',
      perPage: 3,
      perMove: 1, 
      autoplay: true,
      interval: 8000, 
      updateOnMove: true,
      pagination: false, 
      breakpoints: {
        1200: {
          perPage:2, 
        },
        992: {
          perPage:1, 
        }
      }
    }).mount();
  });
  

// Themes Switch Light to Dark Mode
if ($(".navbar").length > 0) {
  const togButton = document.getElementById("btnSwitch");
  const logoImgs = document.querySelectorAll(".site-logo"); // select all logos

  let currThemeMode = localStorage.getItem("skillsnora_dark");

  // Function to update theme and logo(s)
  function applyTheme(mode) {
    if (mode === "true" || mode === true) {
      document.documentElement.setAttribute("data-skillsnora-theme", "skillsnora_dark");
      togButton.innerHTML = "<i class='fa-regular fa-lightbulb'></i>";
      logoImgs.forEach(logo => {
        logo.src = "assets/images/logo/logo.png";
      });
    } else {
      document.documentElement.setAttribute("data-skillsnora-theme", "skillsnora_light");
      togButton.innerHTML = "<i class='fa-solid fa-lightbulb'></i>";
      logoImgs.forEach(logo => {
        logo.src = "assets/images/logo/logo-light.png";
      });
    }
  }

  // Apply theme on page load
  applyTheme(currThemeMode);

  // Theme toggle on button click
  togButton.addEventListener("click", () => {
    let currThemeMode = localStorage.getItem("skillsnora_dark");
    if (currThemeMode === null) currThemeMode = "false";

    const newMode = currThemeMode === "true" ? "false" : "true";
    localStorage.setItem("skillsnora_dark", newMode);
    applyTheme(newMode);
  });
}


//   back to top
  var btn = $('#backtotop');
  $(window).scroll(function() {
    if ($(window).scrollTop() > 300) {
      btn.addClass('show');
    } else {
      btn.removeClass('show');
    }
  });
  btn.on('click', function scrollToTop(e){
      window.scrollTo(0, 0);
  });


//Contact Form validate  
$("#contactForm").validate({
  rules: {
    fname:{required: true},
    lname:{required: true},
    phone: {
      required: true,
      digits: true,
      minlength: 10,
      maxlength: 10
    },
    email:{required: true},
    query:{required: true},
    booktrip:{required: true},
    message:{required: true}
  },
  messages: {
    phone: {
      required: "Please enter your phone",
      digits: "Only digits are allowed",
      minlength: "Phone must be exactly 10 digits",
      maxlength: "Phone must be exactly 10 digits"
    },
    fname:{required: "Please enter your First Name"},
    lname:{required: "Please enter your last Name"},
    email:{required: "Please enter your Email"},
    query:{required: "Please enter your Query"},
    booktrip:{required: "Please enter Booktrip"},
    message:{required: "Please enter your Message"}
  },
  errorElement: 'div'
});


//scroll to section on offcanvas menu click
  $(document).ready(function(){
  // Initialize only header nav with onePageNav
  $('.nav_ul').onePageNav({
    currentClass: 'active',
    changeHash: false,
    scrollSpeed: 0,
    scrollThreshold: 0.5,
    offset: 0,
    filter: '',
    easing: 'swing'
  });

  // When footer nav link is clicked:
  $('.footer_ul a').on('click', function(e) {
    e.preventDefault();

    var target = $(this).attr('href');

    // Scroll smoothly
    $('html, body').animate({
      scrollTop: $(target).offset().top - 120
    }, 0, 'swing'); 
  });
});

// offcanvas menu close
$('.nav-link').on( "click", function(){
  $('.close').click(); 
});

// Get the current year
$(document).ready(function () {
  const currentYear = new Date().getFullYear();
  $("#currentYear").text(currentYear);
});


// Preloader


document.addEventListener("DOMContentLoaded", function () {
  const progressBar = document.getElementById("courseProgress");
  const donationSection = document.getElementById("enroll"); // corrected id

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        progressBar.classList.add("animate");
        observer.unobserve(donationSection);
      }
    });
  }, { threshold: 0.5 });

  observer.observe(donationSection);
});

    const counters = document.querySelectorAll(".counter");
  const speed = 200;

  const animateCounters = () => {
    counters.forEach(counter => {
      const updateCount = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;
        const increment = target / speed;

        if (count < target) {
          counter.innerText = Math.ceil(count + increment);
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = target;
        }
      };
      updateCount();
    });
  };

  // Trigger animation when in view
  let triggered = false;
  window.addEventListener("scroll", () => {
    const section = document.querySelector(".stats-section");
    const sectionTop = section.offsetTop - window.innerHeight + 150;
    if (!triggered && window.scrollY > sectionTop) {
      animateCounters();
      triggered = true;
    }
  });



// email success/fail message
  window.onload = function () {
    var successMessage = localStorage.getItem("successMessage");
    var errorMessage = localStorage.getItem("emailfailed");

    if (successMessage) {
        // Display the success message in a Bootstrap alert
        var alertDiv = document.createElement('div');
        alertDiv.className = 'alert alert-success alert-dismissible fade show position-absolute top-0 start-50 translate-middle-x alertmsg';
        alertDiv.role = 'alert';
        alertDiv.innerHTML = successMessage +
            '<button type="button" class="btn-close fs-4 p-2" data-bs-dismiss="alert" aria-label="Close"> <i class="fa-solid fa-xmark"></i> </button>';
        document.body.prepend(alertDiv);

        // Remove the success message from localStorage after displaying it
        localStorage.removeItem("successMessage");
    }
    else if(errorMessage) {
      // Display the success message in a Bootstrap alert
      var alertDiv = document.createElement('div');
      alertDiv.className = 'alert alert-danger alert-dismissible fade show position-absolute top-0 start-50 translate-middle-x alertmsg';
      alertDiv.role = 'alert';
      alertDiv.innerHTML = errorMessage +
          '<button type="button" class="btn-close fs-4 p-2" data-bs-dismiss="alert" aria-label="Close"> <i class="fa-solid fa-xmark"></i></button>';
      document.body.prepend(alertDiv);

      // Remove the success message from localStorage after displaying it
      localStorage.removeItem("emailfailed");
    }
  };


window.addEventListener("load",function(){

  const preloader=document.getElementById("preloader");

  setTimeout(()=>{
    preloader.style.opacity="0";
    preloader.style.transition="0.4s";
  },2200);

  setTimeout(()=>{
    preloader.style.display="none";
  },2600);

});

document.addEventListener("DOMContentLoaded", function () {
  AOS.init({
    duration: 900,          
    easing: "ease-in-out",   
    once: true,              
    offset: 80,              
    delay: 50,               
    mirror: false,          
    anchorPlacement: "top-bottom",
  });

  window.addEventListener("load", () => {
    AOS.refresh();
  });
});





// Apply theme on page load
let currThemeMode = localStorage.getItem("skillsnora_dark");
if(currThemeMode === null) currThemeMode = "false";

applyTheme(currThemeMode);


// Theme toggle on button click
togButton.addEventListener("click", () => {

  let currThemeMode = localStorage.getItem("skillsnora_dark");
  if (currThemeMode === null) currThemeMode = "false";

  const newMode = currThemeMode === "true" ? "false" : "true";

  localStorage.setItem("skillsnora_dark", newMode);

  applyTheme(newMode);

});