const funcoes = ["Visão", "Pendências", "Planejamento", "Materiais", "Equipe"];
let state = { funcao: "Visão", filtro: "Abertas" };

function renderMainMenu(){
  const el = document.getElementById("mainMenu");
  el.innerHTML = "";
  funcoes.forEach(f=>{
    const btn = document.createElement("div");
    btn.className="menu-item";
    btn.innerText=f;
    btn.onclick=()=>{
      state.funcao=f;
      renderSubMenu();
      loadCards();
    }
    el.appendChild(btn);
  });
}

function renderSubMenu(){
  const el = document.getElementById("subMenu");
  el.innerHTML="";
  ["Abertas","Material","Parada","Concluídas"].forEach(s=>{
    const btn = document.createElement("div");
    btn.className="menu-item";
    btn.innerText=s;
    btn.onclick=()=>{
      state.filtro=s;
      loadCards();
    }
    el.appendChild(btn);
  });
}

function loadCards(){
  const el = document.getElementById("mainCards");
  el.innerHTML="";
  for(let i=1;i<=5;i++){
    const card=document.createElement("div");
    card.className="card";
    card.innerHTML=`<h3>${state.funcao}</h3><p>${state.filtro} #${i}</p>`;
    el.appendChild(card);
  }
}

renderMainMenu();
renderSubMenu();
loadCards();
