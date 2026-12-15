<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#09090d">
<meta name="description" content="Discover premium aesthetic, mobile and 4K wallpapers at Nightwall.">
<title>Nightwall — Wallpapers Beyond Ordinary</title>

<style>
:root {
  --bg:#09090d;
  --surface:#12121a;
  --surface2:#191923;
  --text:#f5f2fa;
  --muted:#a09aaa;
  --accent:#b69aff;
  --gold:#d6bb83;
  --border:rgba(255,255,255,.09);
}
* {box-sizing:border-box}
html {scroll-behavior:smooth}
body {
  margin:0;
  background:var(--bg);
  color:var(--text);
  font-family:Inter,Arial,sans-serif;
}
button,input {font:inherit}
button {cursor:pointer}
a {color:inherit;text-decoration:none}
header {
  height:76px;
  padding:0 6%;
  display:flex;
  align-items:center;
  justify-content:space-between;
  border-bottom:1px solid var(--border);
  background:rgba(9,9,13,.94);
  position:sticky;
  top:0;
  z-index:10;
  backdrop-filter:blur(16px);
}
.logo {
  font-size:25px;
  font-weight:800;
  letter-spacing:3px;
}
.logo span {color:var(--accent)}
nav {display:flex;gap:26px;align-items:center}
nav a {font-size:13px;color:var(--muted)}
nav a:hover {color:white}
.hero {
  min-height:440px;
  display:flex;
  flex-direction:column;
  justify-content:center;
  align-items:center;
  text-align:center;
  padding:70px 20px;
  background:
    radial-gradient(ellipse at 50% 100%,#39275a55,transparent 60%);
}
.eyebrow {
  color:var(--gold);
  letter-spacing:4px;
  font-size:11px;
  font-weight:bold;
}
.hero h1 {
  font-size:clamp(42px,8vw,78px);
  line-height:1.08;
  margin:20px 0;
  letter-spacing:-3px;
}
.hero h1 span {
  color:var(--accent);
}
.hero p {
  color:var(--muted);
  line-height:1.8;
  max-width:510px;
  font-size:15px;
}
.primary-btn {
  display:inline-block;
  margin-top:22px;
  padding:15px 27px;
  border:0;
  border-radius:4px;
  background:var(--accent);
  color:#171020;
  font-weight:bold;
}
.primary-btn:hover {background:#d0bcff}
main {max-width:1450px;margin:auto;padding:0 5%}
.section {padding:48px 0}
.section-head {
  display:flex;
  justify-content:space-between;
  align-items:end;
  gap:15px;
  margin-bottom:24px;
}
.section-head h2 {
  font-size:27px;
  margin:0 0 7px;
}
.section-head p {color:var(--muted);font-size:13px;margin:0}
.search-wrap {margin-bottom:22px}
.search-wrap input {
  width:100%;
  background:var(--surface);
  color:white;
  padding:16px;
  border:1px solid var(--border);
  border-radius:5px;
  outline:none;
}
.search-wrap input:focus {border-color:var(--accent)}
.filters {
  display:flex;
  gap:9px;
  flex-wrap:wrap;
  margin-bottom:25px;
}
.filter {
  background:var(--surface);
  color:var(--muted);
  border:1px solid var(--border);
  padding:10px 17px;
  border-radius:30px;
  font-size:12px;
}
.filter.active,.filter:hover {
  color:#171020;
  background:var(--accent);
  border-color:var(--accent);
}
.gallery {
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  gap:20px;
}
.wallpaper {
  background:var(--surface);
  border:1px solid var(--border);
  border-radius:7px;
  overflow:hidden;
  transition:.25s;
}
.wallpaper:hover {
  transform:translateY(-5px);
  border-color:#a78bfa77;
}
.wallpaper img {
  display:block;
  width:100%;
  height:245px;
  object-fit:cover;
  background:var(--surface2);
}
.wall-info {padding:15px}
.wall-top {
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:8px;
}
.wall-top h3 {font-size:15px;margin:0}
.tag {
  font-size:10px;
  color:var(--accent);
  border:1px solid #b69aff55;
  padding:5px 8px;
  border-radius:3px;
}
.wall-info p {
  color:var(--muted);
  font-size:12px;
  margin:10px 0;
}
.download {
  width:100%;
  background:var(--surface2);
  color:white;
  border:1px solid var(--border);
  padding:11px;
  border-radius:4px;
  font-size:12px;
}
.download:hover {background:var(--accent);color:#171020}
.premium {
  padding:65px 25px;
  text-align:center;
  background:linear-gradient(130deg,#171322,#24182e,#111019);
  border:1px solid #d6bb8344;
  border-radius:8px;
  margin:30px 0;
}
.premium h2 {font-size:32px;margin:14px 0}
.premium p {color:var(--muted);line-height:1.7}
.gold {color:var(--gold)}
.premium-btn {
  padding:13px 25px;
  background:transparent;
  border:1px solid var(--gold);
  color:var(--gold);
  border-radius:4px;
}
.empty {
  grid-column:1/-1;
  text-align:center;
  color:var(--muted);
  padding:50px 10px;
}
footer {
  text-align:center;
  border-top:1px solid var(--border);
  padding:35px 15px;
  color:var(--muted);
  font-size:12px;
  line-height:2;
}
footer strong {color:white;letter-spacing:2px}
@media(max-width:850px) {
  .gallery {grid-template-columns:repeat(2,minmax(0,1fr))}
  nav {gap:12px}
}
@media(max-width:520px) {
  header {height:65px;padding:0 17px}
  .logo {font-size:20px}
  nav {gap:11px}
  nav a {font-size:11px}
  .hero {min-height:380px}
  .hero h1 {letter-spacing:-2px}
  main {padding:0 16px}
  .gallery {grid-template-columns:1fr 1fr;gap:11px}
  .wallpaper img {height:180px}
  .wall-info {padding:10px}
  .wall-top {align-items:start;flex-direction:column}
  .wall-top h3 {font-size:13px}
  .section-head h2 {font-size:23px}
}
@media(max-width:360px) {
  .gallery {grid-template-columns:1fr}
  .wallpaper img {height:230px}
}
</style>
</head>

<body>

<header>
  <a class="logo" href="#">NIGHT<span>WALL</span></a>
  <nav>
    <a href="#explore">Explore</a>
    <a href="#premium">Premium</a>
  </nav>
</header>

<section class="hero">
  <div class="eyebrow">THE ART OF YOUR SCREEN</div>
  <h1>Beyond<br><span>Ordinary.</span></h1>
  <p>
    Discover extraordinary wallpapers.
    Give your screen a new identity with
    carefully selected digital aesthetics.
  </p>
  <a class="primary-btn" href="#explore">EXPLORE COLLECTION</a>
</section>

<main>

<section class="section" id="explore">
  <div class="section-head">
    <div>
      <h2>Explore Collection</h2>
      <p>Find the perfect wallpaper for your screen.</p>
    </div>
  </div>

  <div class="search-wrap">
    <input id="search" type="search"
      placeholder="Search wallpapers...">
  </div>

  <div class="filters" id="filters">
    <button class="filter active" data-filter="all">All</button>
    <button class="filter" data-filter="mobile">Mobile</button>
    <button class="filter" data-filter="4k">4K</button>
    <button class="filter" data-filter="nature">Nature</button>
    <button class="filter" data-filter="abstract">Abstract</button>
  </div>

  <div class="gallery" id="gallery"></div>
</section>

<section class="premium" id="premium">
  <div class="eyebrow gold">EXCLUSIVE COLLECTION</div>
  <h2>Experience <span class="gold">Premium.</span></h2>
  <p>
    Discover exclusive digital art and
    exceptional wallpaper collections.
    Premium downloads are coming soon.
  </p>
  <button class="premium-btn" onclick="premiumMessage()">
    <span class="gold">✦</span> EXPLORE PREMIUM
  </button>
</section>

</main>

<footer>
  <strong>NIGHTWALL</strong><br>
  Wallpapers Beyond Ordinary.<br>
  © 2026 Nightwall. All rights reserved.
</footer>

<script>
const wallpapers = [
 {
  title:"Midnight Mountains",
  category:"nature",
  format:"4k",
  image:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85"
 },
 {
  title:"Purple Dreams",
  category:"abstract",
  format:"mobile",
  image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85"
 },
 {
  title:"Ocean Silence",
  category:"nature",
  format:"4k",
  image:"https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85"
 },
 {
  title:"Dark Universe",
  category:"abstract",
  format:"mobile",
  image:"https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1000&q=85"
 },
 {
  title:"Golden Horizon",
  category:"nature",
  format:"4k",
  image:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85"
 },
 {
  title:"Forest Escape",
  category:"nature",
  format:"mobile",
  image:"https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85"
 }
];

let activeFilter="all";

const gallery=document.getElementById("gallery");
const search=document.getElementById("search");

function render(){
 const term=search.value.toLowerCase();

 const results=wallpapers.filter(w=>{
  const matchesFilter=activeFilter==="all" ||
   w.category===activeFilter ||
   w.format===activeFilter;

  const matchesSearch=w.title.toLowerCase().includes(term) ||
   w.category.includes(term) ||
   w.format.includes(term);

  return matchesFilter && matchesSearch;
 });

 gallery.innerHTML="";

 if(results.length===0){
  gallery.innerHTML='<div class="empty">No wallpapers found. Try another search.</div>';
  return;
 }

 results.forEach(w=>{
  const card=document.createElement("article");
  card.className="wallpaper";

  const img=document.createElement("img");
  img.src=w.image;
  img.alt=w.title;
  img.loading="lazy";

  const info=document.createElement("div");
  info.className="wall-info";

  const top=document.createElement("div");
  top.className="wall-top";

  const title=document.createElement("h3");
  title.textContent=w.title;

  const tag=document.createElement("span");
  tag.className="tag";
  tag.textContent=w.format.toUpperCase();

  const desc=document.createElement("p");
  desc.textContent=w.category.toUpperCase()+" COLLECTION";

  const btn=document.createElement("button");
  btn.className="download";
  btn.textContent="↓ Download Wallpaper";

  btn.addEventListener("click",()=>{
   window.open(w.image,"_blank","noopener");
  });

  top.append(title,tag);
  info.append(top,desc,btn);
  card.append(img,info);
  gallery.append(card);
 });
}

document.querySelectorAll(".filter").forEach(btn=>{
 btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>
   b.classList.remove("active")
  );
  btn.classList.add("active");
  activeFilter=btn.dataset.filter;
  render();
 });
});

search.addEventListener("input",render);

function premiumMessage(){
 alert("Nightwall Premium is coming soon. Stay tuned!");
}

render();
</script>

</body>
</html>
