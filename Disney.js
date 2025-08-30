// Slider images updated to 5
const movies = [
  { name: "Slider 1", des: "Slide description 1", image: "images/slider 1.png" },
  { name: "Slider 2", des: "Slide description 2", image: "images/slider 2.png" },
  { name: "Slider 3", des: "Slide description 3", image: "images/slider 3.png" },
  { name: "Slider 4", des: "Slide description 4", image: "images/slider 4.png" },
  { name: "Slider 5", des: "Slide description 5", image: "images/slider 5.png" },
];

const carousel = document.querySelector('.carousel');
let slideIndex = 0;

function createSlide() {
  if (slideIndex >= movies.length) slideIndex = 0;

  const slide = document.createElement('div');
  slide.className = 'slider';

  const img = document.createElement('img');
  img.src = movies[slideIndex].image;
  img.alt = movies[slideIndex].name;

  const content = document.createElement('div');
  content.className = 'slide-content';

  const h1 = document.createElement('h1');
  h1.className = 'movie-title';
  h1.textContent = movies[slideIndex].name;

  const p = document.createElement('p');
  p.className = 'movie-des';
  p.textContent = movies[slideIndex].des;

  content.append(h1, p);
  slide.append(img, content);
  carousel.appendChild(slide);

  slideIndex++;
}

// Bootstrap and auto-rotate
for (let i = 0; i < movies.length; i++) createSlide();
setInterval(createSlide, 3000);

// Video hover play/pause (if autoplay removed)
document.querySelectorAll('.video-card').forEach(card => {
  const video = card.querySelector('video');
  card.addEventListener('mouseenter', () => video && video.play());
  card.addEventListener('mouseleave', () => video && video.pause());
});

// Horizontal scroll
const container = document.querySelector('.card-container');
document.querySelector('.pre-btn')?.addEventListener('click', () => {
  container.scrollLeft -= container.clientWidth;
});
document.querySelector('.nxt-btn')?.addEventListener('click', () => {
  container.scrollLeft += container.clientWidth;
});
