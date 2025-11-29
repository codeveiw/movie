//variable

const row = document.querySelector(".row");
const icon = document.querySelector(".icon");
const search =document.querySelector("#search")
const username =document.querySelector(".name")
const email =document.querySelector(".email")
const phone =document.querySelector(".phone")
const age =document.querySelector(".age")
const password =document.querySelector(".password")
const repassword =document.querySelector(".repassword")
const submitBtn = document.querySelector(".submit-btn");


let popularBtn = document.getElementById("popularBtn")
let nowPlayingBtn = document.getElementById("nowPlayingBtn")
let topRatedBtn = document.getElementById("topRatedBtn")
let upcomingBtn = document.getElementById("upcomingBtn")
let trendingBtn = document.getElementById("trendingBtn")

const ageRegex = /^(1[0-1][0-9]|120|[1-9][0-9]?)$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;
const phoneRegex = /^01[0125][0-9]{8}$/;
const nameRegex = /^[A-Za-z ]{3,}$/;




let allMovies =[];
const apiKey = "eba8b9a7199efdcb0ca1f96879b83c44";

const url =`https://api.themoviedb.org/3/movie/now_playing?api_key=${apiKey}`;


//functions



async function getMovies(url) {
  const res = await fetch(url);
  const {results} = await res.json();
  allMovies =results;
  display(results);
  
}
getMovies(url);

function display(result) {
  let contentHtml = ``;


  for (let i = 0; i < result.length; i++) {
    contentHtml += `
    
       
            <div class="col-lg-4 pt-5">
              <div class="poster">
                <div class="layer">
                  <h1 class="fs-2 text-center">${result[i].name || result[i].title}</h1>
                  <p>
                  ${result[i].overview}
                  </p>
                  <p class="mb-4">Release Date: ${result[i].first_air_date || result[i].release_date} </p>
                  <div class="icon my-3">${numOfStar(result[i].vote_average)}</div>
                  <div class="rate"><p>${result[i].vote_average}</p></div>
                </div>

<img
  src="https://image.tmdb.org/t/p/w500/${result[i].poster_path}"
  alt=""
/>
/>
              </div>
            </div>

          

    
    
    `;

    row.innerHTML = contentHtml;
  }
}



function numOfStar(rate){

     let starsCount = Math.round(rate / 2);
     let starHtml=``
     for(let i=0; i<starsCount; i++){
        starHtml +=`<i class="fa-solid fa-star"></i>`
       
     }

     return starHtml

}


function validate(input, regex) {
  if (regex.test(input.value)) {
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
  } else {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
  }
}


function validateRePassword() {
  if (repassword.value === password.value && repassword.value !== "") {
    repassword.classList.add("is-valid");
    repassword.classList.remove("is-invalid");
  } else {
    repassword.classList.add("is-invalid");
    repassword.classList.remove("is-valid");
  }
}

//Event
username.addEventListener("input", () => {
  validate(username, nameRegex);
});

email.addEventListener("input", () => {
  validate(email, emailRegex);
});

phone.addEventListener("input", () => {
  validate(phone, phoneRegex);
});

age.addEventListener("input", () => {
  validate(age, ageRegex);
});

password.addEventListener("input", () => {
  validate(password, passwordRegex);
});

repassword.addEventListener("input", () => {
  validateRePassword();
});







setTimeout(() => {
    document.getElementById("loader").style.display = "none";
    document.getElementById("content").style.display = "block";
}, 1200);




search.addEventListener("input",function()  {


    let text =this.value.toLowerCase();

    let filtering =allMovies.filter((movie)=> (movie.title || movie.name).toLowerCase().includes(text))

    display(filtering)
})





submitBtn.addEventListener("click", (e) => {
  const isValid =
    nameRegex.test(username.value) &&
    emailRegex.test(email.value) &&
    phoneRegex.test(phone.value) &&
    ageRegex.test(age.value) &&
    passwordRegex.test(password.value) &&
    repassword.value === password.value;

  if (!isValid) {
    e.preventDefault(); 
    submitBtn.classList.add("invalid");


    setTimeout(() => {
      submitBtn.classList.remove("invalid");
    }, 400);
  }
});


const menuBtn = document.getElementById("menuBtn");
const sidebarOld = document.getElementById("sidebarOld");
const sidebarNew = document.getElementById("sidebarNew");
const menuIcon = document.getElementById("menuIcon");

menuBtn.addEventListener("click", () => {
  sidebarNew.classList.toggle("active");

  if (sidebarNew.classList.contains("active")) {
    sidebarOld.classList.add("shifted");

    menuIcon.classList.remove("fa-bars");
    menuIcon.classList.add("fa-xmark");
  } else {
    sidebarOld.classList.remove("shifted");

    menuIcon.classList.remove("fa-xmark");
    menuIcon.classList.add("fa-bars");
  }
});

popularBtn.addEventListener("click", () => {
  getMovies(`https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}`);
});

nowPlayingBtn.addEventListener("click", () => {
  getMovies(`https://api.themoviedb.org/3/movie/now_playing?api_key=${apiKey}`);
});

topRatedBtn.addEventListener("click", () => {
  getMovies(`https://api.themoviedb.org/3/movie/top_rated?api_key=${apiKey}`);
});

upcomingBtn.addEventListener("click", () => {
  getMovies(`https://api.themoviedb.org/3/movie/upcoming?api_key=${apiKey}`);
});
trendingBtn.addEventListener("click", () => {
  getMovies(`https://api.themoviedb.org/3/trending/all/day?api_key=${apiKey}`);
});

const scrollBtn = document.getElementById("scrollTopBtn");


window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
});


scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

