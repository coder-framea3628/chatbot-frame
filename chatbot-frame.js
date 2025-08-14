<style>
body{font-family:'Montserrat',sans-serif;margin:0}
.c{position:fixed;bottom:10px;right:10px;width:360px;max-width:95%;height:80%;background:#fff;border-radius:8px;box-shadow:0 4px 20px rgba(0,0,0,.3);display:flex;flex-direction:column;overflow:hidden;z-index:9999}
.h{background:#AC865C;color:#fff;padding:12px;display:flex;align-items:center;gap:8px;font-weight:600;font-size:16px;position:relative}
.h img{width:46px;height:46px;border-radius:50%;border:2px solid #fff}
.m{position:absolute;right:10px;top:50%;transform:translateY(-50%);cursor:pointer}
.b{flex:1;padding:12px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;font-size:14px}
.l{font-family:'Inter',sans-serif;font-size:11px;color:#888;text-align:center}
.msg{display:flex;gap:6px;animation:f .3s}
.msg img{width:26px;height:26px;border-radius:50%}
.bb{background:#f0f0f0;padding:8px 12px;border-radius:14px;max-width:80%}
.bt{display:block;font-size:10px;color:#999;margin-top:4px}
.btns{display:flex;flex-wrap:wrap;gap:6px;margin-top:5px}
.btn{padding:8px 12px;border-radius:18px;cursor:pointer;font-size:13px;border:2px solid #AC865C;background:#fff;color:#AC865C}
.btn:hover{background:#AC865C;color:#fff}
.p{background:#AC865C;color:#fff}
.f{font-size:11px;padding:6px;border-top:1px solid #ddd;text-align:center;white-space:nowrap}
.f a{color:#AC865C;font-weight:600;text-decoration:underline}
.o{position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,.5);display:none;align-items:center;justify-content:center;z-index:10000}
.oc{background:#fff;padding:20px;border-radius:8px;text-align:center}
.oc button{padding:8px 14px;background:#AC865C;color:#fff;border:none;border-radius:6px;cursor:pointer}
@keyframes f{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}
@media(max-width:480px){.c{height:90%;width:95%;right:2.5%;bottom:5%}}
</style>
<div class="c" id="cb">
 <div class="h"><img src="https://framerusercontent.com/images/uvgx4LpdArstEFjK7yhfEcgIEo.png">Atendimento | Frame<div class="m" onclick="om()">⋮</div></div>
 <div class="b" id="bd"></div>
 <div class="f">Ao prosseguir nesse chat, você concorda com os <a href="https://frameag.com/termos" target="_blank">Termos e Condições</a> da Frame.</div>
</div>
<div class="o" id="ov"><div class="oc"><p>Finalizar atendimento?</p><button onclick="ec()">Finalizar</button></div></div>
<script>
const b=document.getElementById('bd'),p="https://framerusercontent.com/images/uvgx4LpdArstEFjK7yhfEcgIEo.png";
function am(t,btn=[]){let m=document.createElement('div');m.className='msg';let i=document.createElement('img');i.src=p;let bb=document.createElement('div');bb.className='bb';bb.innerHTML=t+'<span class="bt">agora</span>';if(btn.length){let w=document.createElement('div');w.className='btns';btn.forEach(o=>{let b2=document.createElement('div');b2.className='btn'+(o.p?' p':'');b2.innerText=o.l;b2.onclick=o.a;w.appendChild(b2)});bb.appendChild(w)}m.appendChild(i);m.appendChild(bb);b.appendChild(m);b.scrollTop=b.scrollHeight;}
function sc(){b.innerHTML='<div class="l">chat ao vivo</div>';am("Olá, bem-vindo ao atendimento virtual da Frame.<br>O maior ecossistema de experiências personalizadas da América Latina.");setTimeout(()=>{am("Por favor, selecione o seu idioma:",[{l:"Português",p:1,a:()=>mm('pt')},{l:"Español",a:()=>mm('es')},{l:"English",a:()=>mm('en')}]);},500);}
function mm(l){b.innerHTML='<div class="l">chat ao vivo</div>';if(l==='pt')am("Selecione sua categoria:",[{l:"Contratante / Assinante",p:1,a:()=>cm(l)},{l:"Criadora / Anunciante",a:()=>cr(l)},{l:"Voltar",a:()=>sc()}]);}
function cm(l){b.innerHTML='<div class="l">chat ao vivo</div>';am("Escolha uma opção:",[{l:"Quero contratar uma modelo",p:1,a:()=>ct()},{l:"Sobre segurança",a:()=>am("A Frame garante segurança com verificação de identidade, suporte 24h e canal de denúncias.")},{l:"Reportar modelo anonimamente",a:()=>am("Prezamos pela segurança com três etapas de verificação. Caso encontre irregularidades, acesse frameag.com.br e denuncie anonimamente. Em uso indevido de imagem, apenas o detentor do direito pode denunciar.")},{l:"Voltar",a:()=>mm(l)}]);}
function cr(l){b.innerHTML='<div class="l">chat ao vivo</div>';am("Escolha uma opção:",[{l:"Como se cadastrar",p:1,a:()=>am("Para se cadastrar, acesse frameag.com e siga as instruções.")},{l:"Voltar",a:()=>mm(l)}]);}
function ct(){b.innerHTML='<div class="l">chat ao vivo</div>';am("Você possui 18 anos ou mais?",[{l:"Sim",p:1,a:()=>am("Para contratar, fale com nosso time:",[{l:"Ir para atendimento 24h",p:1,a:()=>window.open('https://t.me/suporteframebot?start=catalogo-site','_blank')}])},{l:"Não",a:()=>am("A Frame deve ser usada exclusivamente por maiores de 18 anos.")}]);}
function om(){document.getElementById('ov').style.display='flex';}
function ec(){location.href="https://frameag.com/models";}
function fh(){am("Claro! Vou te direcionar agora para um atendente humano do time da Frame!",[{l:"Ir para atendimento",p:1,a:()=>window.open('https://t.me/suporteframebot?start=chatbot-site','_blank')}]);}
window.onload=()=>{sc();setTimeout(()=>{am("",[{l:"Falar com humano",p:1,a:()=>fh()}]);},1200);}
</script>