const API_KEY="AIzaSyDvFy-9UMcdtWdeReNv04_eaEHeo0sNZa0";
let pref="spicy";

function go(id){
document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
document.getElementById(id).classList.add("active");
}

/* MEMES */
const memes=[
"Mood: Pani Puri > Problems 😭🔥",
"Diet kal se pakka 🤡",
"Street food is love 💘",
"Aaj cheat day 😌",
"Gym crying rn 💀",
"Momos are therapy 🥟"
];
let mi=0;
setInterval(()=>{
const m=document.getElementById("meme");
if(m){
m.innerText=memes[mi++%memes.length];
}
},2500);

/* DATA */
const foodData={
spicy:[
{n:"🔥 Rajesh Chaat",p:"₹30",i:"https://images.unsplash.com/photo-1604908554166-30c2bb5e8c1d"},
{n:"🌶 Tandoori Momos",p:"₹50",i:"https://images.unsplash.com/photo-1601050690597-df0568f70950"}
],
cheesy:[
{n:"🧀 Cheese Dosa",p:"₹70",i:"https://images.unsplash.com/photo-1589308078055-918d8a3e7b69"},
{n:"🍕 Pizza Cone",p:"₹90",i:"https://images.unsplash.com/photo-1601924582975-7a2d0c6b52a6"}
],
sweet:[
{n:"🍩 Donut Cart",p:"₹40",i:"https://images.unsplash.com/photo-1551024601-bec78aea704b"},
{n:"🍨 Kulfi Cycle",p:"₹30",i:"https://images.unsplash.com/photo-1563805042-7684c019e1cb"}
]
};

function setPref(p){pref=p;showFood();go("user");}

function render(list){
const box=document.getElementById("food");
box.innerHTML="";
list.forEach(s=>{
box.innerHTML+=`
<div class="card">
<img src="${s.i}">
<h3>${s.n}</h3>
<p>${s.p}</p>
<button onclick="go('chat')">Join Chat 💬</button>
</div>`;
});
}

function showFood(){ render(foodData[pref]); }

function showGrocery(){
render([
{n:"🍅 Tomato Vendor",p:"₹40/kg",i:"https://images.unsplash.com/photo-1567306226416-28f0efdc88ce"},
{n:"🥔 Potato Seller",p:"₹30/kg",i:"https://images.unsplash.com/photo-1582515073490-dc84a6bcb36c"}
]);
}

function showTrending(){
render([
{n:"🔥 OMG Chaat",p:"50 people rated 😭🔥",i:"https://images.unsplash.com/photo-1598514982845-7b19df1b0a0a"},
{n:"⭐ Viral Momos",p:"Heaven too far away",i:"https://images.unsplash.com/photo-1617196038439-18b07c7e0a2d"}
]);
}

/* GEMINI */
async function getAI(){
alert("Thinking 🤖...");
const r=await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({
contents:[{parts:[{text:"Suggest best stall location and time today for Delhi street food vendor"}]}]
})
});
const d=await r.json();
alert(d.candidates[0].content.parts[0].text);
}
