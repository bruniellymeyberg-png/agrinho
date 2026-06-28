const reveals=document.querySelectorAll('.reveal');
function revelar(){reveals.forEach(el=>{const top=el.getBoundingClientRect().top;if(top<window.innerHeight-100)el.classList.add('ativo')})}
window.addEventListener('scroll',revelar);revelar();

const perguntas=[
  {p:'Qual prática ajuda a proteger o solo?',o:['Queimar toda a palhada','Plantio direto','Desmatar margens de rios'],r:1},
  {p:'O que a agricultura de precisão busca reduzir?',o:['Desperdício','Alimentos','Tecnologia'],r:0},
  {p:'Qual fonte de energia é renovável?',o:['Carvão','Diesel','Solar'],r:2},
  {p:'Por que proteger nascentes é importante?',o:['Para manter água limpa','Para secar rios','Para aumentar queimadas'],r:0}
];
let atual=0,pontos=0,rodando=false;
const pergunta=document.getElementById('pergunta'),opcoes=document.getElementById('opcoes'),btn=document.getElementById('btnQuiz'),resultado=document.getElementById('resultado');
btn.onclick=()=>{atual=0;pontos=0;rodando=true;resultado.textContent='';btn.textContent='Recomeçar';mostrar()};
function mostrar(){opcoes.innerHTML='';if(atual>=perguntas.length){pergunta.textContent='Quiz finalizado!';resultado.textContent=`Você acertou ${pontos} de ${perguntas.length}!`;return}const q=perguntas[atual];pergunta.textContent=q.p;q.o.forEach((txt,i)=>{const b=document.createElement('button');b.textContent=txt;b.onclick=()=>responder(i);opcoes.appendChild(b)})}
function responder(i){if(i===perguntas[atual].r)pontos++;atual++;mostrar()}

document.addEventListener('mousemove',e=>{document.body.style.setProperty('--x',e.clientX+'px');document.body.style.setProperty('--y',e.clientY+'px')});
