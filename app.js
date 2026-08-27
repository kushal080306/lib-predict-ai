const KEY="libpredict_ai_v1";
const seed=[
{id:1,title:"Data Structures and Algorithms",author:"Thomas H. Cormen",cat:"Computer Science",copies:5,borrow:82,prev:65},
{id:2,title:"Database System Concepts",author:"Silberschatz",cat:"Computer Science",copies:4,borrow:64,prev:55},
{id:3,title:"Operating System Concepts",author:"Silberschatz",cat:"Computer Science",copies:6,borrow:51,prev:48},
{id:4,title:"Computer Networks",author:"Andrew S. Tanenbaum",cat:"Computer Science",copies:5,borrow:43,prev:47},
{id:5,title:"Engineering Mathematics",author:"B. S. Grewal",cat:"Mathematics",copies:8,borrow:71,prev:52},
{id:6,title:"Engineering Physics",author:"H. K. Malik",cat:"Science",copies:7,borrow:28,prev:34},
{id:7,title:"Microeconomics",author:"Paul Krugman",cat:"Business",copies:4,borrow:31,prev:25},
{id:8,title:"Principles of Marketing",author:"Kotler",cat:"Business",copies:5,borrow:46,prev:39},
{id:9,title:"Clean Code",author:"Robert C. Martin",cat:"Computer Science",copies:3,borrow:37,prev:29},
{id:10,title:"Introduction to Algorithms",author:"Cormen et al.",cat:"Computer Science",copies:3,borrow:58,prev:42},
{id:11,title:"Wings of Fire",author:"A. P. J. Abdul Kalam",cat:"Literature",copies:6,borrow:24,prev:20},
{id:12,title:"Physics for Scientists",author:"Serway",cat:"Science",copies:5,borrow:19,prev:22}
];
let books=JSON.parse(localStorage.getItem(KEY)||"null")||seed;
const $=id=>document.getElementById(id);
function save(){localStorage.setItem(KEY,JSON.stringify(books))}
function forecast(b){
  const trend=b.prev?b.borrow/b.prev:1;
  const seasonal=(new Date().getMonth()>=8&&new Date().getMonth()<=11)?1.15:1.05;
  const exam=/mathematics|data structures|database|operating system|algorithm|network|physics/.test(b.cat+" "+b.title.toLowerCase())?1.12:1;
  const predicted=Math.max(1,Math.round(b.borrow*trend*seasonal*exam));
  const capacity=b.copies*10;
  const ratio=predicted/Math.max(1,capacity);
  const demand=ratio>=1.25?"High":ratio>=.75?"Medium":"Low";
  const needed=Math.max(0,Math.ceil(predicted/10)-b.copies);
  return {predicted,demand,needed,trend};
}
function render(){
  const fs=books.map(forecast);
  $("mTitles").textContent=books.length;
  $("mCopies").textContent=books.reduce((a,b)=>a+b.copies,0);
  $("mHigh").textContent=fs.filter(x=>x.demand==="High").length;
  $("mAlerts").textContent=fs.filter(x=>x.needed>0).length;
  renderForecast();renderInsights();renderAlerts();renderBooks();renderPredictions();renderPurchases();renderCategories()
}
function renderForecast(){
 let arr=books.map((b,i)=>({...b,...forecast(b)})).sort((a,b)=>b.predicted-a.predicted).slice(0,7),max=Math.max(...arr.map(x=>x.predicted));
 $("forecastBars").innerHTML='<div class="bars">'+arr.map(x=>`<div class="barRow"><span>${x.title.slice(0,23)}</span><div class="track"><div class="fill" style="width:${x.predicted/max*100}%"></div></div><b>${x.predicted}</b></div>`).join("")+'</div>'
}
function renderInsights(){
 const fs=books.map(forecast),top=books.map((b,i)=>({...b,...fs[i]})).sort((a,b)=>b.predicted-a.predicted)[0];
 const growing=books.map((b,i)=>({...b,g:(b.borrow-b.prev)/Math.max(1,b.prev)})).sort((a,b)=>b.g-a.g)[0];
 $("insights").innerHTML=`<div class="insight">🔥 <b>${top.title}</b> is expected to have the highest demand, at about <b>${top.predicted} borrows</b> in the forecast period.</div><div class="insight">📈 <b>${growing.title}</b> has the strongest recent growth (${Math.round(growing.g*100)}%).</div><div class="insight">🎯 AI considers borrowing trend, current copies and seasonal academic demand before recommending stock.</div>`
}
function renderAlerts(){
 let arr=books.map(b=>({...b,...forecast(b)})).filter(x=>x.needed>0).sort((a,b)=>b.needed-a.needed).slice(0,5);
 $("alertList").innerHTML=arr.length?arr.map(x=>`<div class="alert"><div><b>${x.title}</b><small>${x.copies} copies • forecast ${x.predicted}</small></div><span class="tag high">+${x.needed} copies</span></div>`).join(""):"<p class='muted'>No reorder alerts. Current stock covers the AI forecast.</p>"
}
function renderBooks(){
 const q=($("bookSearch")?.value||"").toLowerCase(),cat=$("catFilter")?.value||"all";
 let arr=books.map(b=>({...b,...forecast(b)})).filter(b=>(cat==="all"||b.cat===cat)&&(b.title+" "+b.author+" "+b.cat).toLowerCase().includes(q));
 $("bookTable").innerHTML=arr.map(b=>`<tr><td><div class="bookName"><b>${b.title}</b><span>${b.author}</span></div></td><td>${b.cat}</td><td>${b.copies}</td><td>${b.borrow}</td><td><b>${b.predicted}</b></td><td><span class="tag ${b.demand.toLowerCase()}">${b.demand}</span></td><td><button class="ghost" onclick="deleteBook(${b.id})">Delete</button></td></tr>`).join("")
}
function renderPredictions(){
 let arr=books.map(b=>({...b,...forecast(b)})).sort((a,b)=>b.predicted-a.predicted);
 $("predictionCards").innerHTML=arr.map(b=>`<div class="prediction"><small>${b.cat}</small><h3>${b.title}</h3><span class="number">${b.predicted}</span><span> predicted borrows</span><p>Current copies: ${b.copies} • Last month: ${b.borrow}</p><span class="tag ${b.demand.toLowerCase()}">${b.demand} demand</span>${b.needed?`<div class="recommend">AI recommends adding <b>${b.needed}</b> copy/copies.</div>`:""}</div>`).join("")
}
function renderPurchases(){
 let arr=books.map(b=>({...b,...forecast(b)})).filter(b=>b.needed).sort((a,b)=>b.needed-a.needed);
 $("purchaseList").innerHTML=arr.length?arr.map(b=>`<div class="alert"><div><b>${b.title}</b><small>${b.cat} • ${b.copies} current copies • ${b.predicted} predicted borrows</small></div><span class="tag high">Buy ${b.needed}</span></div>`).join(""):"<p class='muted'>No purchase is currently required based on the forecast.</p>"
}
function renderCategories(){
 let map={};books.forEach(b=>map[b.cat]=(map[b.cat]||0)+b.borrow);let max=Math.max(...Object.values(map));
 $("categoryChart").innerHTML=Object.entries(map).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="category"><div class="categoryTop"><b>${k}</b><span>${v} borrows</span></div><div class="track"><div class="fill" style="width:${v/max*100}%"></div></div></div>`).join("");
 $("seasonal").innerHTML="<div class='insight'>📅 Academic subjects are given an extra seasonal signal during typical exam/semester periods.</div><div class='insight'>📚 Computer Science and Mathematics titles currently show the strongest borrowing activity in the demo dataset.</div><div class='insight'>💡 Add your real borrowing history to improve the forecast instead of relying on demo data.</div>"
}
function deleteBook(id){books=books.filter(b=>b.id!==id);save();render()}
function openModal(){$("modal").classList.add("show")}
document.querySelectorAll(".nav,.linkBtn").forEach(btn=>btn.onclick=()=>{const page=btn.dataset.page;if(!page)return;document.querySelectorAll(".page").forEach(x=>x.classList.remove("active"));$(page).classList.add("active");document.querySelectorAll(".nav").forEach(x=>x.classList.toggle("active",x.dataset.page===page));$("pageTitle").textContent={dashboard:"Library Dashboard",books:"Book Catalog",predict:"AI Demand Predictions",recommend:"Purchase Planner",history:"Borrowing Trends"}[page];$("subtitle").textContent={dashboard:"Predict demand before students reach the library.",books:"Manage the catalog used by the prediction engine.",predict:"Forecast future borrowing and understand the demand signal.",recommend:"Turn AI forecasts into practical purchasing decisions.",history:"Explore borrowing patterns across your library."}[page]});
$("addTop").onclick=openModal;$("addBook").onclick=openModal;$("close").onclick=()=>$("modal").classList.remove("show");$("runAI").onclick=()=>{render();alert("AI demand forecast recalculated successfully.")};
$("bookSearch").oninput=renderBooks;$("catFilter").onchange=renderBooks;
$("bookForm").onsubmit=e=>{e.preventDefault();books.push({id:Date.now(),title:$("fTitle").value,author:$("fAuthor").value,cat:$("fCat").value,copies:+$("fCopies").value,borrow:+$("fBorrow").value,prev:+$("fPrev").value});save();e.target.reset();$("modal").classList.remove("show");render();document.querySelector('[data-page="predict"]').click()};
$("export").onclick=()=>{let csv="Title,Author,Category,Copies,Last Month Borrowed,Predicted Demand,Demand Level,Additional Copies\\n"+books.map(b=>{let f=forecast(b);return [b.title,b.author,b.cat,b.copies,b.borrow,f.predicted,f.demand,f.needed].map(x=>`"${String(x).replaceAll('"','""')}"`).join(",")}).join("\\n");let a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="libpredict-forecast.csv";a.click()};
$("mobileMenu").onclick=()=>document.querySelector(".sidebar").classList.toggle("open");
let cats=[...new Set(books.map(b=>b.cat))];cats.forEach(c=>{let o=document.createElement("option");o.value=c;o.textContent=c;$("catFilter").appendChild(o)});render();