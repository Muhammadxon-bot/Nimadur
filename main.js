
let getStartdImg = document.querySelector(".get__started-img");
getStartdImg.addEventListener("click", () => {
  document.querySelector(".overlay").classList.remove("active");
  document.querySelector(".get__started").classList.remove("active");
});

let chooseOption = document.querySelector(".dropdown-selected");
chooseOption.addEventListener("click", () => {
  document.querySelector(".dropdown-options").classList.toggle("active")
})
const buttons = document.querySelectorAll('.toTopBtn');
const modal = document.querySelector('.get__started');
const overlay = document.querySelector('.overlay');


buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    modal.classList.add('active');
    overlay.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

overlay.addEventListener('click', () => {
  modal.classList.remove('active');
  overlay.classList.remove('active');
});

  