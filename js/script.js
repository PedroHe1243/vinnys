var c={},P={},F={},L=document.getElementById("cart"),$=function(i){return document.getElementById(i)};
function R(v){return "R$ "+v.toFixed(2).replace(".",",")}
document.querySelectorAll(".add").forEach(function(b){var a=b.closest("article"),n=b.dataset.n;P[n]=parseFloat(a.querySelector(".preco").textContent.replace("R$","").replace(",","."));F[n]=a.querySelector("img").src;b.onclick=function(){muda(n,1)};["s1","s2"].forEach(function(s){$(s).add(new Option(n+" ("+R(P[n])+")",n))})});
function preco(n){return Math.max.apply(null,n.replace("Meio a meio: ","").split(" / ").map(function(s){return P[s]}))}
function total(){return Object.keys(c).reduce(function(t,n){return t+preco(n)*c[n]},0)}
function draw(){var k=Object.keys(c),q=k.reduce(function(t,n){return t+c[n]},0);L.innerHTML=k.length?k.map(function(n){return '<li><span>'+c[n]+' x '+n+'<br><small>'+R(preco(n)*c[n])+'</small></span><span><button data-n="'+n+'" data-v="-1" aria-label="Remover uma">−</button><button data-n="'+n+'" data-v="1" aria-label="Adicionar uma">+</button></span></li>'}).join(""):"<li>Nenhuma pizza ainda. Escolha no cardápio.</li>";
$("total").textContent=R(total());$("resumo").hidden=!q;$("resumo").textContent=q+(q>1?" pizzas, ":" pizza, ")+R(total());
document.querySelectorAll(".add").forEach(function(b){var v=c[b.dataset.n];b.textContent=v?"Adicionado ("+v+")":"Adicionar"})}
function muda(n,v){c[n]=(c[n]||0)+v;if(c[n]<1)delete c[n];draw()}
L.onclick=function(e){var d=e.target.dataset;if(d.v)muda(d.n,+d.v)};
function metades(){var a=$("s1").value,b=$("s2").value;$("m1").src=F[a];$("m2").src=F[b];$("pm").textContent=R(Math.max(P[a],P[b]));$("addm").disabled=a===b;$("addm").textContent=a===b?"Escolha dois sabores diferentes":"Adicionar meio a meio"}
$("s2").selectedIndex=1;$("s1").onchange=$("s2").onchange=metades;metades();
$("addm").onclick=function(){muda("Meio a meio: "+[$("s1").value,$("s2").value].sort().join(" / "),1)};
document.querySelectorAll(".aba").forEach(function(a){a.onclick=function(){document.querySelectorAll(".aba").forEach(function(x){x.setAttribute("aria-selected",x===a);$(x.dataset.t).hidden=x!==a})}});
$("send").onclick=function(){var k=Object.keys(c);if(!k.length){$("cardapio").scrollIntoView();return}var o=$("obs").value;location.href="https://wa.me/5561999261463?text="+encodeURIComponent("Olá, Vinny’s! Meu pedido:\n"+k.map(function(n){return c[n]+" x "+n+" ("+R(preco(n)*c[n])+")"}).join("\n")+"\nTotal estimado: "+R(total())+" (a confirmar)"+(o?"\nObs: "+o:""))};
draw();
var t=new Date(new Date().toLocaleString("en-US",{timeZone:"America/Sao_Paulo"})),d=t.getDay(),m=t.getHours()*60+t.getMinutes();
document.querySelector('[data-d="'+d+'"]').className="hoje";document.getElementById("st").textContent=d!=4&&m>=1020&&m<(d==3?1350:1360)?"Aberto agora":"Fechado agora";
if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion:reduce)").matches){var io=new IntersectionObserver(function(l){l.forEach(function(e){if(e.isIntersecting){e.target.classList.remove("surge");io.unobserve(e.target)}})});document.querySelectorAll("section>*").forEach(function(x){x.classList.add("surge");io.observe(x)})}
