// Change this 4-digit code to personalize the surprise.
const SECRET_PIN = "1432";
const screens = [...document.querySelectorAll(".screen")];
function show(id){screens.forEach(s=>s.classList.toggle("active",s.id===id));window.scrollTo({top:0,behavior:"smooth"});}
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.go)));
document.getElementById("startBtn").addEventListener("click",()=>show("lock"));
let entered="";
const dots=document.getElementById("dots");
function paint(){dots.textContent=[0,1,2,3].map(i=>i<entered.length?"●":"○").join("  ");}
document.getElementById("keypad").addEventListener("click",e=>{
 const key=e.target.closest("button")?.dataset.key;if(!key)return;
 if(key==="clear")entered=entered.slice(0,-1);
 else if(key==="enter"){if(entered===SECRET_PIN){entered="";paint();show("home");}else{document.getElementById("pinHint").textContent="Not quite! Try again. Hint: starter code is 1432.";entered="";}}
 else if(entered.length<4)entered+=key;
 paint();
 if(entered.length===4){setTimeout(()=>{if(entered===SECRET_PIN){entered="";paint();show("home");}else{document.getElementById("pinHint").textContent="Try again 💗 (starter code: 1432)";entered="";paint();}},250);}
});
let opened=new Set();
document.querySelectorAll("[data-gift]").forEach(b=>b.addEventListener("click",()=>{
 const gift=b.dataset.gift;opened.add(gift);document.getElementById("progress").textContent=`${opened.size} / 3 gifts opened`;
 show(gift);
}));
document.querySelectorAll("#candles button").forEach(b=>b.addEventListener("click",()=>{b.textContent=b.textContent==="🕯️"?"💨":"🕯️";}));
document.getElementById("blow").addEventListener("click",()=>{
 document.querySelectorAll("#candles button").forEach(b=>b.textContent="💨");
 document.getElementById("cakeMsg").textContent="Wish sent into the universe! ✨💗";
});
