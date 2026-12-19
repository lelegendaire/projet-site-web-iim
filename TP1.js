var nom = "Fabien"
console.log(nom)
var age = 18
console.log("Je m'apelle " + nom + " et j'ai " + age)
var nb1 = 17;
var nb2 = 18;
console.log(nb1+nb2)
console.log(nb1/nb2)
console.log(nb1*nb2)

var bool = true
if (bool===true){
    console.log("la porte est ouverte")
} else {

    console.log("la porte est fermée")
}

//var your_name = prompt("What's your name")
//console.log("Your name is", your_name)

var code = 2024

//var code_user = prompt("Enter your code")
//if (code_user===code){
//    console.log("Coffre Ouvert")
//} else{
//    console.log("Coffre Fermé")
//}


function HelloWorld(name){
    console.log("Bonjour " + name)
}
HelloWorld("fabien")

function Add(a,b,c){
    if (c==="Addition"){

        console.log(a+b)
    } else if (c==="Soustraction"){
        console.log(a-b)
    }
}
Add(2,4,"Addition")

function boucle(){
    for (let i = 1; i<6; i++){
        console.log(i)
    }
}
boucle()

//var prompt_word = prompt("What's your word")
//for (let i =0; i<5; i++){
//    console.log(prompt_word)
//}


function machine_auto(reserve_eau,reserve_cafe,client,prix){
    let cafe = 0
    while ( client >=0 && reserve_eau >=60 && reserve_cafe>=8){
        cafe++
        reserve_eau = reserve_eau - 60
        reserve_cafe = reserve_cafe - 8
        prix = prix + 1.45
        client--
        console.log("Préparation du café n°"+cafe)
        console.log("Café distribué !")
        console.log("Eau restant :",reserve_eau,"ml, Café restant :",reserve_cafe,"g, Argent gagné :",prix,"€")
    }
    console.log("Nombre de café distribuer:", cafe-1)
    console.log("Client non servis:", client+1)
    console.log("Eau restante:", reserve_eau)
    console.log("Café moulu restant:", reserve_cafe)
    console.log("Argent gagné:", prix)

}
let nombre_client = 25
machine_auto(2000,1205,nombre_client,0)

const tab1 = ["Bleu","Rouge","Jaune"];
for (let i=0;i<tab1.length;i++){
    console.log(tab1[i])
}

tab1.push("Cyan")
console.log(tab1)
tab1.pop()
const tab2 = ["pomme verte","pomme rouge","pomme","pomme bleu","pomme lulu","pomme golden","pomme poisson","pomme pourrie","pomme verte brune","pomme2"]
console.log(tab2.forEach((element)=>{
    console.log(element)
}))

let personne1 = {
    name: "Fabien",
    age: 17,
    sentMsg: false,
}
let personne2 = {
    name: "Diogo",
    age: 18,
    sentMsg: false,
}
let personne3 = {
    name: "Amaury",
    age: 18,
    sentMsg: false,
}
let personne4 = {
    name: "Rohan",
    age: 18,
    sentMsg: false,
}

let tab3 = [personne1,personne2,personne3,personne4]

function invitation(){
    tab3.forEach((element)=>{
        if (element.age >= 18){

            element.sentMsg = true
        }
    })
    tab3.forEach((element)=>{
        if (element.sentMsg===false){
            console.log("Tous les messages ont été envoyés, sauf aux personnes mineures suivantes :",element.name)
        }
    })
}
invitation()

const Mbappe = {
    name: "Mbappe",
    life: 10,
    attack(pers,precision_random){
        if (precision_random < this.precision)

        pers.life = pers.life - 1
    },
    precision: 0.7,
}
const Messi = {
    name: "Messi",
    life: 10,
    attack(pers,precision_random){
        if (precision_random <this.precision)

        pers.life = pers.life - 1
    },
    precision: 0.9,
}

function Combat(pers1,pers2){
    var precision_random = 0
    for (let i = 0; i<5; i++){
        precision_random = Math.random()
        console.log(precision_random)
        pers1.attack(pers2,precision_random)
        precision_random = Math.random()
        console.log(precision_random)
        pers2.attack(pers1,precision_random)
    }

}

Combat(Mbappe,Messi)
console.log(Mbappe.life,Messi.life)


