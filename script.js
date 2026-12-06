 /* =====================================================================
   Spark demo. All people below are FICTIONAL and their photos are free
   stock images. Matches and chat replies are simulated, and everything is
   saved only in this browser. A real dating app needs a backend (accounts,
   verification, moderation, reporting, photo storage). Adults 18+ only.
   ===================================================================== */
var CITIES=["Lagos","Abuja","Port Harcourt","Calabar","Ibadan"];
var INTERESTS=["Travel","Music","Movies","Cooking","Fitness","Reading","Gaming","Art","Dancing","Photography","Hiking","Foodie","Tech","Faith","Fashion","Football"];
var PH=function(id,w,h){return "https://images.unsplash.com/photo-"+id+"?auto=format&fit=crop&crop=faces&w="+w+"&h="+h+"&q=70"};
function Pp(id,n,age,city,g,bio,int,img,likes){return {id:id,n:n,age:age,city:city,g:g,bio:bio,int:int,img:img,likes:!!likes,km:2+(id*7)%19}}
var PEOPLE=[
 Pp(1,"Amara",27,"Lagos","Woman","Weekend brunch fan and aspiring salsa dancer. Looking for someone to explore Lagos with.",["Dancing","Foodie","Travel","Movies"],"1494790108377-be9c29b29330",1),
 Pp(2,"Tunde",29,"Lagos","Man","Software engineer who cooks a mean jollof. Ask me about my football predictions.",["Tech","Cooking","Football","Music"],"1507003211169-0a1dd7228f2d",1),
 Pp(3,"Zainab",25,"Abuja","Woman","Bookworm with a camera. I’ll always take the scenic route.",["Reading","Photography","Travel","Art"],"1438761681033-6461ffad8d80",0),
 Pp(4,"Emeka",31,"Abuja","Man","Architect by day, amateur chef by night. Movie nights are my love language.",["Movies","Cooking","Art","Fitness"],"1500648767791-00dcc994a43e",1),
 Pp(5,"Chioma",29,"Port Harcourt","Woman","Gym in the morning, gist in the evening. Big on laughter and good music.",["Fitness","Music","Fashion","Foodie"],"1544005313-94ddf0286df2",1),
 Pp(6,"Ibrahim",27,"Lagos","Man","Hiking enthusiast who always finds the best view. Let’s plan a weekend trip.",["Hiking","Photography","Travel","Faith"],"1506794778202-cad84cf45f1d",0),
 Pp(7,"Funke",26,"Ibadan","Woman","Teacher, plant mum and karaoke champion. Warm heart, loud laugh.",["Music","Reading","Dancing","Art"],"1534528741775-53994a69daeb",1),
 Pp(8,"Kelechi",28,"Port Harcourt","Man","Gamer, gym goer and good listener. Looking for my player two.",["Gaming","Fitness","Tech","Movies"],"1519085360753-af0119f7cbe7",1),
 Pp(9,"Ngozi",28,"Calabar","Woman","Love food markets, sunsets and spontaneous road trips.",["Foodie","Travel","Photography","Faith"],"1531427186611-ecfd6d936c79",0),
 Pp(10,"Femi",26,"Ibadan","Man","Musician with a soft spot for old-school highlife. Let’s share playlists.",["Music","Dancing","Reading","Football"],"1463453091185-61582044d556",1),
 Pp(11,"Kemi",24,"Lagos","Woman","Fashion student and thrift queen. Coffee is always a yes.",["Fashion","Art","Music","Movies"],"1524504388940-b1c1722653e1",1),
 Pp(12,"Chidi",32,"Calabar","Man","Farm-to-table dreamer who loves the outdoors and honest conversation.",["Hiking","Cooking","Faith","Reading"],"1472099645785-5658abf4ff4e",0),
 Pp(13,"Sade",30,"Abuja","Woman","Entrepreneur who believes in kindness, good food and big dreams.",["Foodie","Tech","Fitness","Travel"],"1517841905240-472988babdf9",1),
 Pp(14,"David",25,"Lagos","Man","Photographer chasing golden hour. Always up for tacos and a good story.",["Photography","Foodie","Movies","Gaming"],"1492562080023-ab3db95bfbce",1)
];
var ICE=["What’s the best movie you’ve watched this year? 🎬","Coffee or tea, and what’s your order? ☕","What would your perfect weekend look like?","What’s a small thing that always makes your day better?"];
var RISK=/\b(money|bank|account number|transfer|send me|bitcoin|crypto|password|\bpin\b|bvn|gift ?card|loan|investment)\b/i;

var $=function(i){return document.getElementById(i)};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function say(m){var t=$("toast");t.textContent=m;t.hidden=false;clearTimeout(say.t);say.t=setTimeout(function(){t.hidden=true},2600)}
function hhmm(t){return new Date(t).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function per(id){return PEOPLE.filter(function(p){return p.id===id})[0]}
function load(){try{var v=JSON.parse(localStorage.getItem("spark_v1")||"null");if(v&&typeof v==="object")return v}catch(e){}return {me:null,passed:[],liked:[],matches:{}}}
function save(){try{localStorage.setItem("spark_v1",JSON.stringify(S))}catch(e){say("Couldn’t save. Browser storage is full.")}}
var S=load();
var DATA_IMG=/^data:image\/(jpeg|png|webp);base64,/;
function avatar(src,name,cls){var s=src&&(DATA_IMG.test(src)||/^https:\/\/images\.unsplash\.com\//.test(src))?src:"";return '<i class="av'+(cls?' '+cls:'')+'">'+(s?'<img src="'+esc(s)+'" alt="'+esc(name)+'" data-e="🙂">':esc((name||"?")[0].toUpperCase()))+'</i>'}
function ph(p,w,h){return PH(p.img,w||600,h||800)}

/* ---------- selects, chips, home previews ---------- */
["sC","eC"].forEach(function(id){$(id).innerHTML=CITIES.map(function(c){return "<option>"+c+"</option>"}).join("")});
$("previews").innerHTML=PEOPLE.slice(0,4).map(function(p){return '<a class="pc" href="#discover" aria-label="'+esc(p.n)+'"><img src="'+ph(p,500,660)+'" alt="'+esc(p.n)+', '+p.age+'" loading="lazy" data-e="🙂"><span>'+esc(p.n)+', '+p.age+'<small>📍 '+esc(p.city)+'</small></span></a>'}).join("");

/* ---------- sign up / gate ---------- */
function showAll(){
  var has=!!S.me;$("gate").hidden=has;$("dwrap").hidden=!has;
  document.querySelectorAll("[data-need]").forEach(function(n){n.hidden=has});$("mapp").hidden=!has;$("papp").hidden=!has;
  if(has){drawDeck();drawMatches();drawProfile()}badge();
}
$("signup").addEventListener("submit",function(e){
  e.preventDefault();var n=$("sN").value.trim(),a=parseInt($("sA").value,10);
  if(n.length<2)return $("sErr").textContent="Please enter your first name.";
  if(isNaN(a)||a<18)return $("sErr").textContent="You must be 18 or older to use Spark.";
  if(a>99)return $("sErr").textContent="Please enter a valid age.";
  if(!$("sG").value||!$("sI").value)return $("sErr").textContent="Please choose who you are and who you’d like to meet.";
  if(!$("sOk").checked)return $("sErr").textContent="Please confirm you are 18+ and agree to chat respectfully.";
  $("sErr").textContent="";
  S.me={name:n,age:a,gender:$("sG").value,show:$("sI").value,city:$("sC").value,bio:$("sB").value.trim(),interests:[],photo:"",min:18,max:Math.max(45,a+10),cityOnly:false};
  S.passed=[];S.liked=[];S.matches={};save();showAll();say("Welcome to Spark, "+n+"! 💕");
});

/* ---------- discover deck ---------- */
function candidates(){
  var m=S.me;return PEOPLE.filter(function(p){
    if(S.passed.indexOf(p.id)>-1||S.liked.indexOf(p.id)>-1||S.matches[p.id])return false;
    if(m.show==="Women"&&p.g!=="Woman")return false;if(m.show==="Men"&&p.g!=="Man")return false;
    if(p.age<m.min||p.age>m.max)return false;if(m.cityOnly&&p.city!==m.city)return false;return true});
}
function common(p){return p.int.filter(function(i){return S.me.interests.indexOf(i)>-1})}
function cardHTML(p,cls){
  var c=common(p);
  return '<article class="sc '+cls+'" data-pid="'+p.id+'"><img src="'+ph(p,700,900)+'" alt="Photo of '+esc(p.n)+'" data-e="🙂"><span class="stamp l">LIKE</span><span class="stamp p">PASS</span>'+
   '<div class="inf"><h2>'+esc(p.n)+' <small>'+p.age+'</small></h2><div class="ct">📍 '+esc(p.city)+' · '+p.km+' km away'+(c.length?' · 💞 '+c.length+' in common':'')+'</div><p class="bio">'+esc(p.bio)+'</p><div class="tg">'+p.int.map(function(i){return '<span>'+(c.indexOf(i)>-1?'✓ ':'')+esc(i)+'</span>'}).join("")+'</div></div></article>';
}
function drawDeck(){
  var c=candidates(),m=S.me;
  $("dInfo").textContent="Showing "+m.show.toLowerCase()+", ages "+m.min+"–"+m.max+(m.cityOnly?" in "+m.city:"");
  var top=c.slice(0,3).reverse();
  $("deck").innerHTML=c.length?top.map(function(p,i){var depth=top.length-1-i;return cardHTML(p,depth===0?"":"n"+depth)}).join(""):
   '<div class="empty"><div style="font-size:3rem">🌟</div><h3>You’re all caught up</h3><p>No more people match your preferences right now.</p><button class="btn" id="eEdit" type="button">Change preferences</button><button class="btn out" id="eAgain" type="button">Show passed profiles again</button></div>';
  ["bPass","bStar","bLike"].forEach(function(id){$(id).disabled=!c.length});$("bUndo").disabled=!S.passed.length;
  bindTop();
}
var drag=null;
function topCard(){var l=$("deck").querySelectorAll(".sc");return l.length?l[l.length-1]:null}
function bindTop(){
  var el=topCard();if(!el)return;
  el.addEventListener("pointerdown",function(e){if(e.button>0)return;drag={x:e.clientX,y:e.clientY,el:el};el.classList.add("drag");try{el.setPointerCapture(e.pointerId)}catch(x){}});
  el.addEventListener("pointermove",function(e){if(!drag||drag.el!==el)return;var dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    el.style.transform="translate("+dx+"px,"+dy*.3+"px) rotate("+dx/18+"deg)";el.querySelector(".stamp.l").style.opacity=Math.min(1,Math.max(0,dx/90));el.querySelector(".stamp.p").style.opacity=Math.min(1,Math.max(0,-dx/90))});
  function end(e){if(!drag||drag.el!==el)return;var dx=e.clientX-drag.x;drag=null;el.classList.remove("drag");
    if(dx>110)decide("like");else if(dx<-110)decide("pass");else{el.style.transform="";el.querySelector(".stamp.l").style.opacity=0;el.querySelector(".stamp.p").style.opacity=0}}
  el.addEventListener("pointerup",end);el.addEventListener("pointercancel",end);
}
function decide(act){
  var el=topCard();if(!el||el.dataset.busy)return;el.dataset.busy=1;var p=per(+el.dataset.pid),dir=act==="pass"?-1:1;
  el.classList.remove("drag");el.style.transform="translate("+dir*(window.innerWidth+200)+"px,-40px) rotate("+dir*24+"deg)";el.style.opacity="0";
  setTimeout(function(){
    if(act==="pass"){S.passed.push(p.id);save();drawDeck()}
    else{S.liked.push(p.id);if(p.likes){makeMatch(p)}else{save();if(act==="super")say("Super like sent to "+p.n+" ⭐");drawDeck()}}
  },280);
}
$("bPass").onclick=function(){decide("pass")};$("bLike").onclick=function(){decide("like")};$("bStar").onclick=function(){decide("super")};
$("bUndo").onclick=function(){if(!S.passed.length)return;var id=S.passed.pop();save();drawDeck();say("Brought back "+per(id).n)};
$("deck").addEventListener("click",function(e){
  if(e.target.id==="eEdit")location.hash="#profile";
  if(e.target.id==="eAgain"){S.passed=[];save();drawDeck()}
});
document.addEventListener("keydown",function(e){
  if(document.body.dataset.page!=="discover"||!S.me||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
  if(e.key==="ArrowRight")decide("like");if(e.key==="ArrowLeft")decide("pass");
});

/* ---------- matches + chat ---------- */
var curM=null,typingId=null,lastHi=null;
function makeMatch(p){
  S.matches[p.id]={ts:Date.now(),unread:0,msgs:[{id:Date.now(),from:"sys",text:"You matched with "+p.n+". Say hello! Tip: meet in a public place for a first date.",ts:Date.now()}]};
  save();drawDeck();drawMatches();badge();
  $("mmTxt").textContent="You and "+p.n+" liked each other.";$("mmMe").outerHTML=avatar(S.me.photo,S.me.name,"big").replace('class="av big"','id="mmMe" class="av big"');
  $("mmThem").outerHTML=avatar(ph(p,200,200),p.n,"big").replace('class="av big"','id="mmThem" class="av big"');lastHi=p.id;$("mm").hidden=false;
  setTimeout(function(){var m=S.matches[p.id];if(m&&m.msgs.length===1){m.msgs.push({id:Date.now(),from:"them",text:pick(["Hey! 😊 Glad we matched.","Hi there! How’s your day going?","Hello! Your profile made me smile 😄"]),ts:Date.now()});if(curM!==p.id)m.unread++;save();if(curM===p.id)drawChat(true);drawMatches();badge()}},2500+Math.random()*2000);
}
$("mmKeep").onclick=function(){$("mm").hidden=true};
$("mmChat").onclick=function(){$("mm").hidden=true;location.hash="#matches";setTimeout(function(){openChat(lastHi)},50)};
function badge(){var n=0;Object.keys(S.matches).forEach(function(k){n+=S.matches[k].unread||0});$("navCnt").hidden=!n;$("navCnt").textContent=n}
function lastMsg(m){for(var i=m.msgs.length-1;i>=0;i--)if(m.msgs[i].from!=="sys")return m.msgs[i];return null}
function drawMatches(){
  var ids=Object.keys(S.matches).map(Number).sort(function(a,b){return S.matches[b].ts-S.matches[a].ts});
  $("mlist").innerHTML=ids.length?ids.map(function(id){var p=per(id),m=S.matches[id],l=lastMsg(m);
    return '<button class="mi'+(id===curM?' on':'')+'" data-m="'+id+'">'+avatar(ph(p,120,120),p.n)+'<div class="t"><b>'+esc(p.n)+'</b><span class="p">'+(typingId===id?"typing…":l?(l.from==="me"?"You: ":"")+esc(l.text):"New match! Say hello")+'</span></div>'+(m.unread?'<span class="u">'+m.unread+'</span>':'')+'</button>'}).join(""):
    '<p class="sub" style="padding:18px">No matches yet. Keep swiping in <a href="#discover">Discover</a>.</p>';
}
$("mlist").addEventListener("click",function(e){var b=e.target.closest("[data-m]");if(b)openChat(+b.dataset.m)});
function openChat(id){
  if(!S.matches[id])return;curM=id;S.matches[id].unread=0;save();var p=per(id);
  $("chAv").outerHTML=avatar(ph(p,120,120),p.n).replace('class="av"','id="chAv" class="av"');$("chName").textContent=p.n+", "+p.age;$("noc").hidden=true;$("cv").hidden=false;$("mapp").dataset.view="chat";$("menu").hidden=true;$("safe").hidden=true;
  var c=common(p);$("ices").innerHTML=(c.length?['You both like '+c[0]+'. What got you into it?']:[]).concat(ICE.slice(0,3)).map(function(t){return '<button type="button">'+esc(t)+'</button>'}).join("");
  drawHeadSub();drawChat(true);drawMatches();badge();
}
function drawHeadSub(){if(curM)$("chSub").textContent=typingId===curM?"typing…":"📍 "+per(curM).city}
function drawChat(scroll){
  if(!curM||!S.matches[curM])return;var box=$("msgs"),near=box.scrollHeight-box.scrollTop-box.clientHeight<90;
  box.innerHTML=S.matches[curM].msgs.map(function(m){return m.from==="sys"?'<div class="sys">'+esc(m.text)+'</div>':'<div class="m'+(m.from==="me"?' me':'')+'">'+esc(m.text)+'<small>'+hhmm(m.ts)+'</small></div>'}).join("");
  if(scroll||near)box.scrollTop=box.scrollHeight;
}
$("ices").addEventListener("click",function(e){var b=e.target.closest("button");if(b){$("text").value=b.textContent;$("text").focus()}});
$("back").onclick=function(){curM=null;$("cv").hidden=true;$("noc").hidden=false;$("mapp").dataset.view="list";drawMatches()};
$("mMenu").onclick=function(e){e.stopPropagation();$("menu").hidden=!$("menu").hidden};
document.addEventListener("click",function(e){if(!e.target.closest("#menu")&&!e.target.closest("#mMenu"))$("menu").hidden=true});
function removeMatch(id,why){var p=per(id);delete S.matches[id];if(S.passed.indexOf(id)<0)S.passed.push(id);curM=null;save();$("cv").hidden=true;$("noc").hidden=false;$("mapp").dataset.view="list";drawMatches();drawDeck();badge();say(why)}
$("mUnmatch").onclick=function(){$("menu").hidden=true;if(confirm("Unmatch with "+per(curM).n+"? This removes the conversation."))removeMatch(curM,"Unmatched")};
$("mReport").onclick=function(){$("menu").hidden=true;if(confirm("Report "+per(curM).n+" and remove this match?"))removeMatch(curM,"Thanks for reporting. We’ll look into it.")};

var BRAIN=[
 [/how are you|how far|how’s your day|hows your day/i,["I’m good, thanks! Just relaxing. You?","Doing great today 😄 And you?"]],
 [/movie|film|cinema|netflix/i,["I love a good movie night 🎬 Comedy or thriller?","Cinema dates are the best. Popcorn is non-negotiable 🍿"]],
 [/food|eat|cook|dinner|lunch|jollof|restaurant/i,["Food is my love language 😋 What’s your favourite meal?","Okay now you’re speaking my language. Jollof rice, always."]],
 [/weekend|plans|free|saturday|sunday/i,["I’m free this weekend! Maybe a coffee somewhere public? ☕","Nothing planned yet. What did you have in mind?"]],
 [/meet|date|coffee|hang out/i,["I’d like that! How about a coffee in a busy spot, and we text before? ☕","Sounds lovely. Let’s pick a public place and a time that suits us both."]],
 [/music|song|dance/i,["Music is life 🎶 What are you listening to lately?","I could dance all night 😄 Afrobeats or highlife?"]],
 [/thank|thanks/i,["You’re welcome! 😊"]],[/\b(hi|hello|hey)\b/i,["Hey! 😊 How’s your day?","Hi! Nice to hear from you."]],[/\?/,["Good question 🤔 I’d say yes! What about you?","Hmm, let me think… I’d love to hear your answer first."]]
];
var GENERIC=["Haha, I like that 😄","Tell me more!","That’s interesting. What made you think of it?","Same here 🙌","You seem fun. What else are you into?"];
function reply(p,text){
  if(RISK.test(text))return "Let’s keep it simple and get to know each other first 🙂 I don’t share money or bank details with people I’ve just met.";
  for(var i=0;i<BRAIN.length;i++)if(BRAIN[i][0].test(text))return pick(BRAIN[i][1]);
  var c=common(p);if(c.length&&Math.random()<.3)return "I see we both like "+c[0]+"! Tell me more about that 😊";return pick(GENERIC);
}
$("form").addEventListener("submit",function(e){
  e.preventDefault();var t=$("text").value.trim();if(!t||!curM)return;var id=curM,p=per(id),m=S.matches[id];
  m.msgs.push({id:Date.now(),from:"me",text:t,ts:Date.now()});m.ts=Date.now();$("text").value="";$("ices").innerHTML="";save();drawChat(true);drawMatches();
  $("safe").hidden=!RISK.test(t);
  typingId=id;drawHeadSub();drawMatches();
  setTimeout(function(){
    typingId=null;m.msgs.push({id:Date.now(),from:"them",text:reply(p,t),ts:Date.now()});m.ts=Date.now();if(curM!==id)m.unread++;save();
    if(curM===id){drawChat(true);drawHeadSub()}drawMatches();badge();
  },1200+Math.random()*1600);
});

/* ---------- profile ---------- */
var editInt=[];
function drawProfile(){
  var m=S.me;if(!m)return;
  $("pImg").innerHTML=m.photo&&DATA_IMG.test(m.photo)?'<img src="'+esc(m.photo)+'" alt="Your photo">':'<div style="display:flex;height:100%;align-items:center;justify-content:center;font-size:4rem;color:#fff;background:linear-gradient(135deg,#ff4d7d,#8b5cf6);border-radius:18px">'+esc(m.name[0].toUpperCase())+'</div>';
  $("pName").textContent=m.name+", "+m.age;$("pSub").textContent="📍 "+m.city+" · Interested in "+m.show.toLowerCase();$("pBio").textContent=m.bio||"Add a short bio so people can get to know you.";
  $("pTags").innerHTML=m.interests.map(function(i){return "<span>"+esc(i)+"</span>"}).join("");
  $("eN").value=m.name;$("eA").value=m.age;$("eC").value=m.city;$("eB").value=m.bio;$("eS").value=m.show;$("eMin").value=m.min;$("eMax").value=m.max;$("eCity").checked=m.cityOnly;
  editInt=m.interests.slice();drawChips();
}
function drawChips(){$("eI").innerHTML=INTERESTS.map(function(i){return '<button type="button" class="chip'+(editInt.indexOf(i)>-1?' on':'')+'" data-i="'+i+'">'+i+'</button>'}).join("")}
$("eI").addEventListener("click",function(e){var i=e.target.dataset.i;if(!i)return;var k=editInt.indexOf(i);if(k>-1)editInt.splice(k,1);else if(editInt.length<5)editInt.push(i);else say("You can choose up to 5 interests");drawChips()});
function readImage(file,cb){
  if(!file||!/^image\/(jpeg|png|webp)/.test(file.type))return cb(null);var r=new FileReader();r.onerror=function(){cb(null)};
  r.onload=function(){var im=new Image();im.onerror=function(){cb(null)};im.onload=function(){var s=Math.min(1,800/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext("2d").drawImage(im,0,0,c.width,c.height);cb(c.toDataURL("image/jpeg",.8))};im.src=r.result};r.readAsDataURL(file);
}
$("pFile").onchange=function(e){readImage(e.target.files[0],function(d){if(!d)return say("Please choose a JPG, PNG or WebP photo.");S.me.photo=d;save();drawProfile();say("Photo updated")});e.target.value=""};
$("eSave").onclick=function(){
  var n=$("eN").value.trim(),a=parseInt($("eA").value,10),mn=parseInt($("eMin").value,10),mx=parseInt($("eMax").value,10);
  if(n.length<2)return $("eErr").textContent="Please enter your first name.";
  if(isNaN(a)||a<18||a>99)return $("eErr").textContent="Age must be between 18 and 99.";
  if(isNaN(mn)||isNaN(mx)||mn<18||mx>99||mn>mx)return $("eErr").textContent="Choose a valid age range (18–99).";
  $("eErr").textContent="";var m=S.me;m.name=n;m.age=a;m.city=$("eC").value;m.bio=$("eB").value.trim();m.show=$("eS").value;m.min=mn;m.max=mx;m.cityOnly=$("eCity").checked;m.interests=editInt.slice();
  save();drawProfile();drawDeck();say("Profile saved");
};
$("eReset").onclick=function(){S.passed=[];save();drawDeck();say("Passed profiles are back in your deck")};
$("eOut").onclick=function(){if(!confirm("Delete your profile, matches and chats from this device?"))return;try{localStorage.removeItem("spark_v1")}catch(e){}S={me:null,passed:[],liked:[],matches:{}};curM=null;$("signup").reset();showAll();location.hash="#discover"};

/* ---------- contact, images, menu, routing ---------- */
$("cs").onclick=function(){location.href="mailto:hello@spark.example?subject="+encodeURIComponent("Message from "+($("cn").value||"website"))+"&body="+encodeURIComponent($("ct").value)};
document.addEventListener("error",function(e){
  var im=e.target;if(im.tagName!=="IMG"||im.dataset.failed)return;im.dataset.failed=1;
  im.src="data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8fb0"/><stop offset="1" stop-color="#a98bff"/></linearGradient></defs><rect width="400" height="500" fill="url(#g)"/><text x="200" y="290" font-size="120" text-anchor="middle">'+(im.dataset.e||"💕")+'</text></svg>');
},true);
var bg=$("bg"),nav=$("nav");
function closeNav(){nav.classList.remove("open");bg.classList.remove("open");bg.setAttribute("aria-expanded","false");document.body.classList.remove("menu-open")}
bg.onclick=function(e){e.stopPropagation();var o=nav.classList.toggle("open");bg.classList.toggle("open",o);document.body.classList.toggle("menu-open",o);bg.setAttribute("aria-expanded",o)};
document.addEventListener("click",function(e){if(nav.classList.contains("open")&&!e.target.closest("#nav"))closeNav()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeNav();$("mm").hidden=true;$("menu").hidden=true}});
window.addEventListener("resize",function(){if(window.innerWidth>860)closeNav()});
function route(){
  var p=(location.hash||"#home").slice(1);if(["home","discover","matches","profile","about","contact"].indexOf(p)<0)p="home";
  document.body.dataset.page=p;document.querySelectorAll("nav.links a").forEach(function(a){a.classList.toggle("on",a.dataset.p===p)});
  closeNav();window.scrollTo(0,0);if(S.me&&p==="matches")drawMatches();
}
window.addEventListener("hashchange",route);
$("yr").textContent=new Date().getFullYear();
showAll();route();