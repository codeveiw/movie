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




const ageRegex = /^(1[0-1][0-9]|120|[1-9][0-9]?)$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;
const phoneRegex = /^01[0125][0-9]{8}$/;
const nameRegex = /^[A-Za-z ]{3,}$/;




let someMove=[106646,1448560, 301507,225171,1218762,66732,7451,1242898,436969,1299655,1363123,1668,1054867]

let newmove=[]




//functions
async function getApi() {
  const res = await fetch(
    "https://api.themoviedb.org/3/trending/all/day?api_key=eba8b9a7199efdcb0ca1f96879b83c44"
  );
  const { results } = await res.json();


 newmove =results.filter((movie)=> !someMove.includes(movie.id))
 console.log(newmove)
  display(newmove);
}
getApi();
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




search.addEventListener("input",function(){
    let text =this.value.toLowerCase();

    let filtering = newmove.filter((movie)=> (movie.title || movie.name).toLowerCase().includes(text))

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
