//notre pseudo code
//ce qu'il faut: prompt,tableau,des variables
//variable question dans un tableau
//variable reponses dans un tableau
 
//BOITE 1
// role: afficher les questions et
//parametre:question
 
 
// mon tableau de questions
/*
let questions = [
  "qui est le roi des animaux ?",
  "quel est l'animal qui court le plus vite ?"
];
//mon tableau de réponses
 
let reponses = [
  "le lion",
  "le guepard"
];
 
 
 
questions.forEach(q=> {
 
   
let questions = prompt(q);
})
 
 
if ( questions=== "lion") {
    alert("bien joué");
}
 
else   {
    alert("loupé");
}
 
   
 
 
/*if ( reponses=== "lion") {
    alert("bien joué");
}
 
else   {
    alert("loupé");
}
 
   
});
 
 
 
 
 
 
 
 
let reponsuser = prompt("qui est le roi des animaux ?");
 
 
 
if (reponsuser === "lion") {
    alert("bien joué");
}
 
else   {
    alert("loupé");
}
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
//BOITE 2
//role: afficher les réponses
//parametre: réponses
 
 
//mon tableau de réponses
let reponses = [
  "le lion",
  "le guepard"
];
 
 
 
 
 
 
 
 
 
 
 
 
 
//BOITE 3
//role: choisir la répons
 
*/
 
 
 
 
 
 
 //mon tableau de questions
let questions = [
  "qui est le roi des animaux ?",
  "quel est l'animal qui court le plus vite ?",
  
];
//mon tableau de réponses
 
let reponses = [
  "le lion",
  "le guepard",
  
];
 
//
let compteur=0;

questions.forEach(laQuestion => {
 
    console.log(laQuestion)
    let BonneReponse = prompt(laQuestion);
 

    if(BonneReponse===reponses[compteur]){

alert("bien joué")


}else {
 alert("c'est loupé")
}

//
compteur++;
//compteur =compteur + 1
});