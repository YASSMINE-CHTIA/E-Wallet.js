// TPE Wallet - page de connexion
import { verifier } from "../MODELE/data.js";

let input_email = document.querySelector("#email");
let input_mdp = document.querySelector("#mdp");
let button_connexion = document.querySelector("#btn-connexion");
let message = document.querySelector("#message-erreur");
let button_oubli = document.querySelector("#lien-oubli");
let button_afficher = document.querySelector("#btn-afficher-mdp");
let button_inscription = document.querySelector("#lien-inscription");

button_connexion.addEventListener("click", connecter);

function connecter() {
    let email = input_email.value.trim();
    let mdp = input_mdp.value.trim();

    if (email === "" || mdp === "") {
        message.innerHTML = "<span style='color:red'>Veuillez remplir tous les champs !</span>";
        return;
    }

    let currentUser = verifier(email, mdp);
    if (currentUser) {
        sessionStorage.setItem("clientcourant", JSON.stringify(currentUser));
        window.location.href = "accueil.html";
    } else {
        message.innerHTML = "<span style='color:red'>Email ou mot de passe incorrect !</span>";
    }
}

button_oubli.addEventListener("click", oublier);
function oublier(e) {
    e.preventDefault();
    window.location.href = "recuperation.html";
}

button_afficher.addEventListener("click", afficher);
function afficher() {
    if (input_mdp.type === "password") {
        input_mdp.type = "text";
        button_afficher.innerHTML = "Masquer";
    } else {
        input_mdp.type = "password";
        button_afficher.innerHTML = "Afficher";
    }
}

button_inscription.addEventListener("click", inscription);
function inscription(e) {
    e.preventDefault();
    window.location.href = "inscription.html";
}
