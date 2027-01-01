document.addEventListener("DOMContentLoaded",()=>{
 const $=s=>document.querySelector(s);
 const clock=$("#clock"),year=$("#year");
 function tick(){if(clock)clock.textContent=new Intl.DateTimeFormat("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit"}).format(new Date())}
 tick();setInterval(tick,1000);if(year)year.textContent=new Date().getFullYear();
 $("#menubtn")?.addEventListener("click",()=>$("#nav")?.classList.toggle("open"));
 const wa=$("#wa");if(wa){if(SITE_DATA.whatsapp)wa.href="https://wa.me/"+SITE_DATA.whatsapp;else wa.hidden=true}
 const ppdb=$("#ppdb-link");if(ppdb){if(SITE_DATA.ppdbUrl)ppdb.href=SITE_DATA.ppdbUrl;else{ppdb.classList.add("disabled");ppdb.addEventListener("click",e=>e.preventDefault())}}
 const up=$("#up");addEventListener("scroll",()=>up?.classList.toggle("show",scrollY>350));up?.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
 const date=d=>new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric"}).format(new Date(d+"T00:00:00"));
 const card=n=>`<article class="card"><img src="${n.image}" alt="${n.title}" loading="lazy"><div><small>${n.category}${n.date ? " · "+date(n.date) : ""}</small><h3>${n.title}</h3><p>${n.excerpt}</p></div></article>`;
 const home=$("#home-news"),all=$("#news-list"),search=$("#news-search");
 if(home)home.innerHTML=SITE_DATA.news.slice(0,3).map(card).join("");
 function drawNews(){if(all){let q=(search?.value||"").toLowerCase();let a=SITE_DATA.news.filter(n=>(n.title+n.excerpt+n.category).toLowerCase().includes(q));all.innerHTML=a.length?a.map(card).join(""):"<p>Berita tidak ditemukan.</p>"}}
 search?.addEventListener("input",drawNews);drawNews();
 const item=g=>`<button class="gallery-item" data-src="${g.image}" data-title="${g.title}"><img src="${g.image}" alt="${g.title}" loading="lazy"><span>${g.title}<small>${g.category}</small></span></button>`;
 const homeg=$("#home-gallery"),allg=$("#gallery-list"),gs=$("#gallery-search");
 if(homeg)homeg.innerHTML=SITE_DATA.gallery.slice(0,3).map(item).join("");
 function drawGallery(){if(allg){let q=(gs?.value||"").toLowerCase();let a=SITE_DATA.gallery.filter(g=>(g.title+g.category).toLowerCase().includes(q));allg.innerHTML=a.length?a.map(item).join(""):"<p>Foto tidak ditemukan.</p>"}}
 gs?.addEventListener("input",drawGallery);drawGallery();
 document.addEventListener("click",e=>{let b=e.target.closest(".gallery-item");if(b){$("#viewer-img").src=b.dataset.src;$("#viewer-title").textContent=b.dataset.title;$("#viewer").classList.add("visible")}});
 $("#close-view")?.addEventListener("click",()=>$("#viewer")?.classList.remove("visible"));
 $("#contact")?.addEventListener("submit",e=>{e.preventDefault();if(!SITE_DATA.email){alert("Isi email sekolah pada data.js terlebih dahulu.");return}let f=new FormData(e.target);location.href="mailto:"+SITE_DATA.email+"?subject="+encodeURIComponent("Pesan dari website SD Negeri Dampit")+"&body="+encodeURIComponent("Nama: "+f.get("nama")+"\nKontak: "+f.get("kontak")+"\nPesan: "+f.get("pesan"))});
});