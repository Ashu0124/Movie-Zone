//step 1: get DOM
let nextDom = document.getElementById('next');
let prevDom = document.getElementById('prev');

let carouselDom = document.querySelector('.carousel');
let SliderDom = carouselDom.querySelector('.carousel .list');
let thumbnailBorderDom = document.querySelector('.carousel .thumbnail');
let thumbnailItemsDom = thumbnailBorderDom.querySelectorAll('.item');
let timeDom = document.querySelector('.carousel .time');


thumbnailBorderDom.appendChild(thumbnailItemsDom[0]);
let timeRunning = 2000;

nextDom.onclick = function(){
    showSlider('next');    
}

prevDom.onclick = function(){
    showSlider('prev');    
}
let runTimeOut;
function showSlider(type){
    let  SliderItemsDom = SliderDom.querySelectorAll('.carousel .list .item');
    let thumbnailItemsDom = document.querySelectorAll('.carousel .thumbnail .item');
    
    if(type === 'next'){
        SliderDom.appendChild(SliderItemsDom[0]);
        thumbnailBorderDom.appendChild(thumbnailItemsDom[0]);
        carouselDom.classList.add('next');

        
    }else{
        SliderDom.prepend(SliderItemsDom[SliderItemsDom.length - 1]);
        thumbnailBorderDom.prepend(thumbnailItemsDom[thumbnailItemsDom.length - 1]);
        carouselDom.classList.add('prev');

    }
    clearTimeout(runTimeOut);
    runTimeOut = setTimeout(() => {
        carouselDom.classList.remove('next');
        carouselDom.classList.remove('prev');
    }, timeRunning);

}

// SIGNUP FUNCTION
function signupUser(event) {
  event.preventDefault();

  const username = document.getElementById("signup-username").value.trim();
  const password = document.getElementById("signup-password").value.trim();

  if (!username || !password) {
    alert("Please fill all fields!");
    return;
  }

  localStorage.setItem("username", username);
  localStorage.setItem("password", password);
  alert("Signup successful! Please login.");
  window.location.href = "login.html";
}

// LOGIN FUNCTION
function loginUser(event) {
  event.preventDefault();

  const username = document.getElementById("login-username").value.trim();
  const password = document.getElementById("login-password").value.trim();

  const storedUsername = localStorage.getItem("username");
  const storedPassword = localStorage.getItem("password");

  if (username === storedUsername && password === storedPassword) {
    localStorage.setItem("isLoggedIn", "true");
    alert("Login successful!");
    window.location.href = "index.html";
  } else {
    alert("Invalid username or password!");
  }
}

// PAGE PROTECTION
const page = window.location.pathname.split("/").pop();

if (page === "index.html" || page === "profile.html") {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  if (isLoggedIn !== "true") {
    window.location.href = "login.html";
  }
}

// PROFILE PAGE USERNAME
if (page === "profile.html") {
  const username = localStorage.getItem("username");
  document.getElementById("profile-username").textContent = username;
}

// LOGOUT FUNCTION
function logoutUser() {
  localStorage.removeItem("isLoggedIn");
  alert("You have been logged out!");
  window.location.href = "login.html";
}
// Page Toggle
  const homeSection = document.getElementById('homeSection');
const profileSection = document.getElementById('profileSection');
const profileLink = document.getElementById('profileLink');
const homeLink = document.getElementById('homeLink');
const backHome = document.getElementById('backHome');
const logout = document.getElementById('logout');

profileLink.addEventListener('click', () => {
  homeSection.classList.add('hidden');
  profileSection.classList.remove('hidden');
});

homeLink.addEventListener('click', () => {
  profileSection.classList.add('hidden');
  homeSection.classList.remove('hidden');
});

backHome.addEventListener('click', () => {
    profileSection.classList.add('hidden');
    homeSection.classList.remove('hidden');
});

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    // accessibility
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // close menu when any nav link is clicked (good UX on mobile)
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (mainNav.classList.contains('open')) {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // optional: click outside to close
  document.addEventListener('click', (e) => {
    const clickedInside = e.target.closest('#mainNav') || e.target.closest('#menuToggle');
    if (!clickedInside && mainNav.classList.contains('open')) {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

function trailerbtn(button) {
  const videoBox = button.parentElement.nextElementSibling; // find the .vid-box
  const video = videoBox.querySelector("video");

  if (videoBox.style.display === "none") {
    videoBox.style.display = "block";
    video.play();
  } else {
    video.pause();
    videoBox.style.display = "none";
  }
}