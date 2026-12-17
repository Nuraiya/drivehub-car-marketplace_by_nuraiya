const cars = [
 {id:1,make:"Toyota",model:"Camry XSE",year:2022,type:"Sedan",price:27900,mileage:"18,400 mi",fuel:"Hybrid",transmission:"Automatic",engine:"2.5L Hybrid",color:"Midnight Black",badge:"POPULAR",image:"https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1000&q=85",description:"A refined, comfortable sedan with a smooth hybrid drive, modern technology, and room for everyday life."},
 {id:2,make:"BMW",model:"X5 xDrive40i",year:2023,type:"SUV",price:58900,mileage:"12,800 mi",fuel:"Petrol",transmission:"Automatic",engine:"3.0L Turbo",color:"Mineral White",badge:"FEATURED",image:"https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=85",description:"A confident premium SUV combining versatile space, engaging performance, and a carefully finished cabin."},
 {id:3,make:"Honda",model:"Civic Sport",year:2021,type:"Sedan",price:21400,mileage:"24,100 mi",fuel:"Petrol",transmission:"CVT",engine:"2.0L I4",color:"Sonic Grey",badge:"GREAT VALUE",image:"https://images.unsplash.com/photo-1594070319944-7c0cbebb6f58?auto=format&fit=crop&w=1000&q=85",description:"A practical and fun-to-drive compact sedan with a sporty look and thoughtful everyday features."},
 {id:4,make:"Mercedes-Benz",model:"C-Class C300",year:2023,type:"Sedan",price:42600,mileage:"9,600 mi",fuel:"Petrol",transmission:"Automatic",engine:"2.0L Turbo",color:"Obsidian Black",badge:"LOW MILEAGE",image:"https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=85",description:"An elegant executive sedan with a modern interior, composed handling, and a premium feel."},
 {id:5,make:"Audi",model:"Q5 Premium",year:2022,type:"SUV",price:36900,mileage:"21,500 mi",fuel:"Petrol",transmission:"Automatic",engine:"2.0L Turbo",color:"Navarra Blue",badge:"POPULAR",image:"https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=85",description:"A balanced luxury SUV with a clean design, comfortable ride, and flexible space for daily adventures."},
 {id:6,make:"Hyundai",model:"Elantra N",year:2022,type:"Coupe",price:31900,mileage:"16,200 mi",fuel:"Petrol",transmission:"Manual",engine:"2.0L Turbo",color:"Performance Blue",badge:"DRIVER'S PICK",image:"https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=1000&q=85",description:"A distinctive performance-focused car with lively character, bold styling, and an engaging drive."}
];
let activeType="all";
const grid=document.getElementById("carGrid"), empty=document.getElementById("emptyState");
const money=n=>"$"+n.toLocaleString("en-US");
function render(){
 const q=document.getElementById("searchInput").value.toLowerCase().trim();
 const brand=document.getElementById("brandFilter").value;
 const price=document.getElementById("priceFilter").value;
 const sort=document.getElementById("sortFilter").value;
 let filtered=cars.filter(c=>(activeType==="all"||c.type===activeType)&&(brand==="all"||c.make===brand)&&(`${c.make} ${c.model} ${c.type}`).toLowerCase().includes(q)&&(price==="all"||(price==="under20"&&c.price<20000)||(price==="20to35"&&c.price>=20000&&c.price<=35000)||(price==="over35"&&c.price>35000)));
 if(sort==="low")filtered.sort((a,b)=>a.price-b.price);
 if(sort==="high")filtered.sort((a,b)=>b.price-a.price);
 if(sort==="newest")filtered.sort((a,b)=>b.year-a.year);
 grid.innerHTML=filtered.map(c=>`<article class="car-card" data-id="${c.id}" tabindex="0" aria-label="View ${c.make} ${c.model} details"><div class="car-photo" style="background-image:url('${c.image}')"><span class="car-badge">${c.badge}</span><span class="car-year">${c.year}</span></div><div class="car-info"><div class="car-type">${c.type.toUpperCase()} · ${c.fuel.toUpperCase()}</div><h3>${c.make} ${c.model}</h3><div class="car-meta"><span>◷ ${c.mileage}</span><span>⚙ ${c.transmission}</span></div><div class="car-bottom"><strong class="car-price">${money(c.price)}</strong><span class="view-details">View details <span>↗</span></span></div></div></article>`).join("");
 empty.hidden=filtered.length!==0;
 document.querySelectorAll(".car-card").forEach(card=>{card.addEventListener("click",()=>openCar(+card.dataset.id));card.addEventListener("keydown",e=>{if(e.key==="Enter")openCar(+card.dataset.id)})});
}
function openCar(id){
 const c=cars.find(x=>x.id===id);if(!c)return;
 document.getElementById("modalPhoto").style.backgroundImage=`url('${c.image}')`;
 document.getElementById("modalTitle").textContent=`${c.year} ${c.make} ${c.model}`;
 document.getElementById("modalPrice").textContent=money(c.price);
 document.getElementById("modalDescription").textContent=c.description;
 document.getElementById("modalSpecs").innerHTML=[["Mileage",c.mileage],["Fuel",c.fuel],["Transmission",c.transmission],["Engine",c.engine],["Exterior",c.color],["Body style",c.type]].map(([k,v])=>`<div class="spec"><span>${k}</span><strong>${v}</strong></div>`).join("");
 document.getElementById("inquiryLink").href=`mailto:hello@drivehub.example?subject=${encodeURIComponent("Enquiry: "+c.year+" "+c.make+" "+c.model)}`;
 document.getElementById("modalBackdrop").hidden=false;document.body.style.overflow="hidden";
}
function closeModal(){document.getElementById("modalBackdrop").hidden=true;document.body.style.overflow=""}
document.getElementById("typeFilters").addEventListener("click",e=>{const b=e.target.closest("button[data-type]");if(!b)return;activeType=b.dataset.type;document.querySelectorAll(".pill").forEach(x=>x.classList.toggle("active",x===b));render()});
["searchInput","brandFilter","priceFilter","sortFilter"].forEach(id=>document.getElementById(id).addEventListener(id==="searchInput"?"input":"change",render));
document.getElementById("searchButton").addEventListener("click",()=>{render();document.getElementById("inventory").scrollIntoView({behavior:"smooth"})});
document.getElementById("modalClose").addEventListener("click",closeModal);
document.getElementById("modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
document.querySelector(".menu-toggle").addEventListener("click",()=>document.querySelector(".nav-links").classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".nav-links").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
render();