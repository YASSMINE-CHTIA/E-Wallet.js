// ILISI Wallet - page de création du compte

let input_nom = document.querySelector("#nom");
let input_prenom = document.querySelector("#prenom");
let input_date = document.querySelector("#date-naissance");
let input_telephone = document.querySelector("#telephone");
let input_email = document.querySelector("#email-inscription");
let input_mdp = document.querySelector("#mdp-inscription");
let input_confirmer = document.querySelector("#confirmer-mdp");
let input_conditions = document.querySelector("#conditions");

let btn_inscription = document.querySelector("#btn-inscription");

btn_inscription.addEventListener("click", callback);

function callback() {
  let nom = input_nom.value;
  let prenom = input_prenom.value;
  let dateNaissance = input_date.value;
  let telephone = input_telephone.value;
  let email = input_email.value;
  let mdp = input_mdp.value;
  let confirmer = input_confirmer.value;

  let papa = document.querySelector("#message-erreur");
  papa.textContent = "";

  if (nom == "" || prenom == "" || dateNaissance == "" || telephone == "" || email == "" || mdp == "" || confirmer == "") {
    let errormsg = document.createElement("p");
    errormsg.textContent = "Veuillez remplir tous les champs.";
    papa.appendChild(errormsg);
  } else if (mdp.length < 6) {
    let errormsg = document.createElement("p");
    errormsg.textContent = "Le mot de passe doit contenir au moins 6 caractères.";
    papa.appendChild(errormsg);
  } else if (mdp != confirmer) {
    let errormsg = document.createElement("p");
    errormsg.textContent = "Les deux mots de passe sont différents.";
    papa.appendChild(errormsg);
  } else if (input_conditions.checked == false) {
    let errormsg = document.createElement("p");
    errormsg.textContent = "Veuillez accepter les conditions.";
    papa.appendChild(errormsg);
  } else {
    let nouveauClient = {
      nom: nom,
      prenom: prenom,
      dateNaissance: dateNaissance,
      telephone: telephone,
      email: email,
      mdp: mdp
    };
    window.location.href = "index.html";
  }
}
