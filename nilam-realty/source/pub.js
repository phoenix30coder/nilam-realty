var C=["Chennai","Coimbatore","Madurai","Tiruchirappalli","Salem","Tirunelveli","Erode","Vellore","Thanjavur","Hosur","Kanyakumari","Tiruppur"];
var T={en:{},ta:{n1:"சொத்துகள்",n2:"சேவைகள்",n3:"பகுதிகள்",n4:"தொடர்பு",h1:"தமிழ்நாடு முழுவதும் நம்பகமான சொத்து தரகு சேவை",hp:"சரிபார்க்கப்பட்ட அடுக்குமாடி, மனை, வில்லா, வணிக இடம் மற்றும் விவசாய நிலம் – ஒவ்வொரு பகுதியிலும் உள்ளூர் கிளைக் குழு.",search:"தேடு",ps:"பதிவு இல்லாமல் உலாவலாம், விசாரிக்கலாம்.",ss:"தேடல் முதல் பதிவு வரை முழு ஆதரவு.",s1:"வாங்க & முதலீடு",s1d:"ஆவணங்கள் சரிபார்க்கப்பட்ட சொத்துகள்.",s2:"விற்க & பட்டியலிட",s2d:"உரிமையாளர்கள், கட்டுநர்கள் கிளை ஒப்புதலுடன் பட்டியலிடலாம்.",s3:"வாடகை",s3d:"வீடு மற்றும் வணிக இடங்கள் வாடகைக்கு.",s4:"இடம் பார்வை",s4d:"ஆன்லைனில் பதிவு செய்யுங்கள்; நேரத்தை நாங்கள் உறுதி செய்வோம்.",as:"முக்கிய நகரங்களில் கிளைகள், சுற்றியுள்ள மாவட்டங்களுக்கும் சேவை.",cs:"உங்கள் தேவையைச் சொல்லுங்கள். கிளை அலுவலர் அழைப்பார்.",send:"சமர்ப்பி",thx:"நன்றி! எங்கள் குழு விரைவில் தொடர்புகொள்ளும்."}};
var L="en",$=function(i){return document.getElementById(i)},N=parent.NX,cur=[],PK="";
var EM={Apartment:"🏢",Plot:"🌳",Villa:"🏡",Commercial:"🏬",Agricultural:"🌾"};
var FB=[["2 BHK Apartment, OMR","Chennai","Apartment",6800000,"1,120 sq ft"],["East-facing Plot, Saravanampatti","Coimbatore","Plot",4200000,"2,400 sq ft"],["3 BHK Villa, K. Pudur","Madurai","Villa",13500000,"2,350 sq ft"],["Shop Space, Cantonment","Tiruchirappalli","Commercial",9500000,"900 sq ft"],["Farmland, 3 acres, Palayamkottai","Tirunelveli","Agricultural",5500000,"3 acres"]];
function e(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return "&#"+c.charCodeAt(0)+";"})}
function fm(n){return !n?"Price on request":n>=1e7?"₹ "+parseFloat((n/1e7).toFixed(2))+" Cr":"₹ "+Math.round(n/1e5)+" L"}
document.querySelectorAll("[data-i]").forEach(function(x){T.en[x.dataset.i]=x.innerHTML});
function tr(){document.querySelectorAll("[data-i]").forEach(function(x){x.innerHTML=T[L][x.dataset.i]||T.en[x.dataset.i]});$("lg").textContent=L=="en"?"தமிழ்":"English";document.documentElement.lang=L=="en"?"en":"ta"}
$("lg").onclick=function(){L=L=="en"?"ta":"en";tr()};
C.forEach(function(c){$("fc").add(new Option(c,c));$("ec").add(new Option(c,c));$("ar").insertAdjacentHTML("beforeend","<span>"+c+"</span>")});
function list(){if(N.state=="off")return FB;if(N.state!="live"||!N.gp)return null;return N.props.filter(function(p){return p.status=="Approved"}).map(function(p){return [p.title,p.branch,p.type,p.price,p.area]})}
function render(){var a=list();if(!a){$("pl").innerHTML="<p class=\"mu\">Loading properties…</p>";return}
var c=$("fc").value,t=$("ft").value,b=+$("fb").value,h="";cur=[];
a.forEach(function(p){if((c&&p[1]!=c)||(t&&p[2]!=t)||(b&&p[3]>b))return;cur.push(p);var i=cur.length-1;
h+="<div class=\"pc\"><div class=\"ph\">"+(EM[p[2]]||"🏠")+"</div><div class=\"pb\"><span class=\"tag\">"+e(p[2])+"</span><span class=\"tag\">Verified</span><h3>"+e(p[0])+"</h3><div class=\"mu\">"+e(p[1])+", Tamil Nadu · "+e(p[4])+"</div><div class=\"pr\">"+fm(p[3])+"</div><div class=\"row\"><a class=\"ghost\" target=\"_blank\" rel=\"noopener\" href=\"https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(p[0]+", "+p[1]+", Tamil Nadu")+"\">Directions</a><button class=\"ghost\" onclick=\"pick("+i+")\">Book visit</button></div></div></div>"});
$("pl").innerHTML=h||"<p class=\"mu\">No matching properties. Try other filters.</p>"}
function pick(i){var p=cur[i];PK=p[0];$("et").value="visit";$("ec").value=p[1];$("em").value="Interested in: "+p[0];location.hash="contact"}
$("fs").onclick=function(){render();location.hash="props"};
$("es").onclick=function(){var n=$("en").value.trim(),p=$("ep").value.trim(),k=$("ok");
$("en").style.borderColor=n?"":"#c0392b";$("ep").style.borderColor=p?"":"#c0392b";if(!n||!p)return;
var o={name:n,phone:p,email:$("ee").value.trim(),branch:$("ec").value,source:"Website",stage:"New",agent:"",msg:$("em").value.trim(),prop:PK,createdAt:Date.now()};
if($("et").value=="visit"){o.vDate=$("ed").value||"To be confirmed";o.vStatus="Requested"}
k.style.display="block";
if(N.state!="live"){k.textContent="Demo is offline, so this enquiry was not saved.";return}
k.textContent="Sending…";
N.add("leads",o).then(function(){k.textContent=T[L].thx||T.en.thx;$("en").value="";$("ep").value="";$("ee").value="";$("em").value="";PK=""}).catch(function(){k.textContent="Sorry, we could not send this. Please try again."})};
N.on(render);
