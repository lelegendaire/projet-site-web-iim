// Section Dark Mode
const body = document.querySelector("body");
const footer = document.querySelector("footer");

const Toggle_black_and_white = document.getElementById("btnToggle");
if (Toggle_black_and_white) {
  Toggle_black_and_white.addEventListener("click", () => {
    body.classList.toggle("dark");
    footer.classList.toggle("dark");
  });
}

//Section Système de combat

const Joueur = {
  simon: {
    name: "Unai Simón",
    vitesse: 85,
    shoot: 82,
    passe: 84,
    dribble: 86,
    defense: 50,
    physique: 83,
    life: 100,
    id: 1,
    url: "/public/img/simon.png",
    nation: `/public/img/espagne.svg`,
    poste: "GK",
  },
  laporte: {
    name: "Aymeric Laporte",
    vitesse: 64,
    shoot: 50,
    passe: 72,
    dribble: 68,
    defense: 84,
    physique: 80,
    life: 100,
    id: 2,
    url: "/public/img/laporte.png",
    nation: `/public/img/espagne.svg`,
    poste: "CB",
  },
  cubarsi: {
    name: "Pau Cubarsí",
    vitesse: 74,
    shoot: 45,
    passe: 75,
    dribble: 73,
    defense: 82,
    physique: 76,
    life: 100,
    id: 3,
    url: "/public/img/cubarsi.png",
    nation: `/public/img/espagne.svg`,
    poste: "CB",
  },
  cucurella: {
    name: "Marc Cucurella",
    vitesse: 80,
    shoot: 65,
    passe: 78,
    dribble: 81,
    defense: 81,
    physique: 79,
    life: 100,
    id: 4,
    url: "/public/img/cucurella.png",
    nation: `/public/img/espagne.svg`,
    poste: "LB",
  },
  porro: {
    name: "Pedro Porro",
    vitesse: 83,
    shoot: 75,
    passe: 81,
    dribble: 82,
    defense: 78,
    physique: 75,
    life: 100,
    id: 5,
    url: "/public/img/porro.png",
    nation: `/public/img/espagne.svg`,
    poste: "RB",
  },
  rodri: {
    name: "Rodri",
    vitesse: 66,
    shoot: 80,
    passe: 86,
    dribble: 84,
    defense: 87,
    physique: 85,
    life: 100,
    id: 6,
    url: "/public/img/rodri.png",
    nation: `/public/img/espagne.svg`,
    poste: "CDM",
  },
  bellingham: {
    name: "Jude Bellingham",
    vitesse: 80,
    shoot: 87,
    passe: 83,
    dribble: 88,
    defense: 78,
    physique: 84,
    life: 100,
    id: 7,
    url: "/public/img/bellingham.png",
    nation: `/public/img/angleterre.svg`,
    poste: "CAM",
  },
  fernandez: {
    name: "Enzo Fernández",
    vitesse: 71,
    shoot: 76,
    passe: 84,
    dribble: 81,
    defense: 76,
    physique: 77,
    life: 100,
    id: 8,
    url: "/public/img/fernandez.png",
    nation: `/public/img/argentine.svg`,
    poste: "CM",
  },
  messi: {
    name: "Lionel Messi",
    vitesse: 79,
    shoot: 85,
    passe: 87,
    dribble: 92,
    defense: 33,
    physique: 64,
    life: 100,
    id: 9,
    url: "/public/img/messi.png",
    nation: `/public/img/argentine.svg`,
    poste: "RW",
  },
  mbappe: {
    name: "Kylian Mbappé",
    vitesse: 97,
    shoot: 90,
    passe: 80,
    dribble: 92,
    defense: 36,
    physique: 78,
    life: 100,
    id: 10,
    url: "/public/img/mbappe.png",
    nation: `/public/img/france.svg`,
    poste: "ST",
  },
  haaland: {
    name: "Erling Haaland",
    vitesse: 88,
    shoot: 92,
    passe: 70,
    dribble: 81,
    defense: 45,
    physique: 88,
    life: 100,
    id: 11,
    url: "/public/img/haaland.png",
    nation: `/public/img/norvege.svg`,
    poste: "ST",
  },
};

Object.entries(Joueur).forEach(([, element]) => {
  const combat = document.querySelector(".list_joueur_jouable");
  if (!combat) return;
  const card_player = document.createElement("div");
  card_player.classList.add("Player");
  card_player.id = "card";

  let attribut = [
    "name",
    "vitesse",
    "shoot",
    "passe",
    "dribble",
    "defense",
    "physique",
  ];
  let noteGeneral = Math.round(
    (element.vitesse +
      element.shoot +
      element.passe +
      element.dribble +
      element.defense +
      element.physique) /
      6,
  );
  card_player.innerHTML = ` <div id="card-inner">
                    <div id="card-top">

                        <div class="info" id="${element.id}">
                            <div class="value">${noteGeneral}</div>
                            <div class="position">${element.poste}</div>
                            <div class="border-bottom"></div>
                            <div class="country">
                                <div>
                                    <img src="${element.nation}">
                                </div>
                            </div>
                            
                            </div>


        <!-- <div class="image"></div> [Image CSS]-->
      <div class="playerImage" id="playerImage">

                            <img src="${element.url}" alt="lukaku" width="240px">
                        </div> 
      

      
                     </div>
                    <div id="card-bottom">
                        <div class="name">${element.name}</div>
                        <div class="stats">
                            <div>
                                <ul>
                                    <li><span>${element.vitesse}</span><span>pac</span></li>
                                    <li><span>${element.shoot}</span><span>sho</span></li>
                                    <li><span>${element.passe}</span><span>pas</span></li>
                                </ul>
                            </div>
                            <div>
                                <ul>
                                    <li><span>${element.dribble}</span><span>dri</span></li>
                                    <li><span>${element.defense}</span><span>def</span></li>
                                    <li><span>${element.physique}</span><span>phy</span></li>
                                </ul>
                            </div>

                        </div>



                    </div>


                </div>
            </div>`;

  combat.appendChild(card_player);
});
function getRandomInt(min, max) {
  return Math.floor(Math.random() * max) + min;
}
function attack_perser(pers1, pers2) {
  let dammage =
    Math.round(((pers1.vitesse + pers1.dribble) / 2) * 0.25) +
    getRandomInt(-2, 2);
  if (dammage >= pers2.life) {
    dammage = pers2.life;

    UpdateBarreVie(pers1, pers2, dammage);
    setTimeout(() => {
      finCombat(pers1, pers2);
    }, 1000);
  } else {
    UpdateBarreVie(pers1, pers2, dammage);
    if (pers1 === combatInit.playerIA) {
      combatInit.Nb_tour += 1;
    } else {
      setTimeout(() => {
        Attack_enemy(combatInit.playerUser);
      }, 1000);
    }
  }
}
function attack_frappe_lourde(pers1, pers2) {
  let dammage =
    Math.round(((pers1.shoot + pers1.physique) / 2) * 0.28) +
    getRandomInt(-5, 5);
  if (dammage >= pers2.life) {
    dammage = pers2.life;
    UpdateBarreVie(pers1, pers2, dammage);
    setTimeout(() => {
      finCombat(pers1, pers2);
    }, 1000);
  } else {
    if (pers2.poste === "GK"){
      dammage = dammage / 2
    }
    UpdateBarreVie(pers1, pers2, dammage);
    if (pers1 === combatInit.playerIA) {
      combatInit.Nb_tour += 1;
    } else {
      setTimeout(() => {
        Attack_enemy(combatInit.playerUser);
      }, 1000);
    }
  }
}
function attack_tacle(pers1, pers2) {
  let dammage =
    Math.round(((pers1.defense + pers1.passe) / 2) * 0.1) + getRandomInt(0, 2);
  if (dammage >= pers2.life) {
    dammage = pers2.life;
    UpdateBarreVie(pers1, pers2, dammage);
    setTimeout(() => {
      finCombat(pers1, pers2);
    }, 1000);
  } else {
     if (pers1.poste === "CB"){
      dammage = dammage * 1.5
    }
    UpdateBarreVie(pers1, pers2, dammage);
    if (pers1 === combatInit.playerIA) {
      combatInit.Nb_tour += 1;
    } else {
      setTimeout(() => {
        Attack_enemy(combatInit.playerUser);
      }, 1000);
    }
  }
}
function Attack_enemy(pers) {
  const ia = combatInit.playerIA;
  const nb_alea = getRandomInt(1, 100);

  if (ia.life <= 35) {
    if (nb_alea <= 60) {
      attack_tacle(ia, pers);
    } else if (nb_alea <= 80) {
      attack_perser(ia, pers);
    } else {
      attack_frappe_lourde(ia, pers);
    }
    return;
  }

  const Rapide = ia.vitesse + ia.dribble >= ia.shoot + ia.physique;

  if (nb_alea <= 10) {
    attack_tacle(ia, pers);
  } else if (Rapide) {
    if (nb_alea <= 65) {
      attack_perser(ia, pers);
    } else {
      attack_frappe_lourde(ia, pers);
    }
  } else {
    if (nb_alea <= 65) {
      attack_frappe_lourde(ia, pers);
    } else {
      attack_perser(ia, pers);
    }
  }

  console.log(
    "fin du tour",
    combatInit.Nb_tour - 1,
    "resultat:",
    combatInit.playerUser.name,
    " a encore ",
    combatInit.playerUser.life,
    "de point de vie",
    "et",
    combatInit.playerIA.name,
    "possède encore",
    combatInit.playerIA.life,
    "de vie",
  );
}

let combatInit = null;
let Player1 = null;
let Player2 = null;
function combat(joueur1) {
  let joueur_aleatoire = getRandomInt(0, 11);

  while (joueur_aleatoire + 1 === Player1.id) {
    joueur_aleatoire = getRandomInt(0, 10);
  }
  joueur1.life = 100;

  Player2 = {
    ...Object.entries(Joueur)[joueur_aleatoire][1],
    life: 100,
  };
  const card_IA = document.querySelector(".choix_IA");

  const id = setInterval(() => {
    let nb_alea = getRandomInt(0, 11);
    let joueur_IA_intro = Object.entries(Joueur)[nb_alea][1];
    card_IA.innerHTML = `<div><img src="${joueur_IA_intro.url}"><p>${joueur_IA_intro.name}</p></div>`;
  }, 250);
  setTimeout(() => {
    clearInterval(id);

    card_IA.innerHTML = `<div><img src="${Player2.url}"><p>${Player2.name}</p></div>`;

    combatInit = {
      playerUser: joueur1,
      playerIA: Player2,
      Nb_tour: 1,
      IsFighting: true,
    };
    console.log(
      combatInit.playerUser.name,
      "va combattre",
      combatInit.playerIA.name,
    );
    console.log("Tour n°", combatInit.Nb_tour);
    console.log("Choisis une attaque:");
    const list_btn_attack = document.querySelector(".list_btn_attack");
    list_btn_attack.style.display = "flex";
  }, 5000);
}
function finCombat(joueur1, joueur2) {
  console.log(joueur1.name, "a gagné");
  alert(`${joueur1.name} a gagné face à ${joueur2.name}`);
  combatInit = null;
  Player1 = null;
  Player2 = null;
  const card_IA = document.querySelector(".choix_IA");
  const card_choix = document.querySelector(".choix_joueur");
  card_IA.innerHTML = "";
  card_choix.innerHTML = "";
  const lifeJoueur = document.querySelector(".bloc_joueur .life");
  const lifeIA = document.querySelector(".bloc_IA .life");
  lifeJoueur.style.width = `100%`;
  lifeIA.style.width = `100%`;
  lifeJoueur.style.backgroundColor = `green`;
  lifeIA.style.backgroundColor = `green`;
  CardPlayer.forEach((element2) => {
    element2.classList.remove("selected");
  });
  const list_btn_attack = document.querySelector(".list_btn_attack");
  list_btn_attack.style.display = "none";
}

const CardPlayer = document.querySelectorAll("#card");

CardPlayer.forEach((element) => {
  element.addEventListener("click", () => {
    if (element.classList.contains("selected")) {
    } else {
      CardPlayer.forEach((element2) => {
        element2.classList.remove("selected");
      });
      element.classList.add("selected");
    }

    const card_choix = document.querySelector(".choix_joueur");
    card_choix.innerHTML = `<div><img src="${element.querySelector("#card-inner #card-top .playerImage img").src}"><p>${element.querySelector("#card-inner #card-bottom .name").textContent}</p></div>`;
    const attribut = element.querySelector(".info");
    Player1 = Object.entries(Joueur)[attribut.id - 1][1];
  });
});
const BtnCombat = document.getElementById("btn_start_combat");
if (BtnCombat) {
  BtnCombat.addEventListener("click", () => {
    if (!Player1) {
      alert("Choisis un joueur");
    } else {
      combat(Player1);
    }
  });
}

const btnAttackperce = document.getElementById("perser");
if (btnAttackperce) {
  btnAttackperce.addEventListener("click", () => {
    if (!combatInit || !combatInit.IsFighting) {
      alert("Démarrer un combat");
    } else {
      attack_perser(Player1, Player2);
    }
  });
}

const btnAttackfrappeLourde = document.getElementById("frappe_lourde");
if (btnAttackfrappeLourde) {
  btnAttackfrappeLourde.addEventListener("click", () => {
    if (!combatInit || !combatInit.IsFighting) {
      alert("Démarrer un combat");
    } else {
      attack_frappe_lourde(Player1, Player2);
    }
  });
}

const btnAttackTacle = document.getElementById("tacle");
if (btnAttackTacle) {
  btnAttackTacle.addEventListener("click", () => {
    if (!combatInit || !combatInit.IsFighting) {
      alert("Démarrer un combat");
    } else {
      attack_tacle(Player1, Player2);
    }
  });
}
function UpdateBarreVie(pers1, pers2, dammage) {
  const iaAttaque = pers1 === combatInit.playerIA;
  const camp = iaAttaque ? ".bloc_joueur" : ".bloc_IA";
  const carteSelecteur = iaAttaque ? ".choix_joueur" : ".choix_IA";

  const life = document.querySelector(`${camp} .life`);
  const cardShake = document.querySelector(`${camp} ${carteSelecteur}`);
  const indication = document.querySelector(`${camp} .indication`);
  
  pers2.life -= dammage;
  if (life) {
    life.style.width = `${pers2.life}%`;
    BarreVie(pers2.life, life);
  }
  if (cardShake && indication) {
    cardShake.style.animation =
      "Shake 0.42s cubic-bezier(0.36, 0.07, 0.19, 0.97) both";
    indication.textContent = `-${dammage}`;
    setTimeout(() => {
      cardShake.style.animation = "none";
      indication.textContent = ""
    }, 1000);
  }
  console.log("le coup a fait", dammage, "de dégats");
}

function BarreVie(life, div) {
  if (life < 60 && life > 30) {
    div.style.backgroundColor = "yellow";
  } else if (life < 30) {
    div.style.backgroundColor = "red";
  } else {
    div.style.backgroundColor = "green";
  }
}

//Section Menu burger

let IsOpen = false;
const btnBurger = document.getElementById("btn_burger");
if (btnBurger) {
  btnBurger.addEventListener("click", () => {
    const menuPage = document.getElementById("menu_page");
    if (!IsOpen) {
      menuPage.style.transform = "translateX(235%)";
      IsOpen = true;
    } else {
      menuPage.style.transform = "translateX(340%)";
      IsOpen = false;
    }
  });
}

//________________________
//Section Tab
//_________________________

const selectedTab = document.querySelectorAll(".link");
const AllContent = document.querySelectorAll(".content_bloc");
const content = document.querySelector(".content");
if (selectedTab) {
  selectedTab.forEach((element, cle) => {
    element.addEventListener("click", () => {
      if (element.classList.contains("selected")) {
      } else {
        selectedTab.forEach((element2) => {
          element2.classList.remove("selected");
        });
        element.classList.add("selected");
        AllContent.forEach((element3) => {
          element3.classList.remove("selected");
        });
        AllContent[cle].classList.add("selected");
        const slideWidth = AllContent[cle].getBoundingClientRect().width + 2;
        content.style.transform = `translateX(-${cle * slideWidth}px)`;
      }
    });
  });
}
