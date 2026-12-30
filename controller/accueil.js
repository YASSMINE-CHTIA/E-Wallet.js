// TPE Wallet - page d'accueil
import { getOperationsByClient } from "../MODELE/data.js";

const user = JSON.parse(sessionStorage.getItem("clientcourant"));
if (!user) {
    window.location.href = "index.html";
}

// recuperation des elements dom
const titulaire = document.querySelector("#titulaire");
const titulaireCarte = document.querySelector("#titulaire-carte");
const solde = document.querySelector("#solde");
const deviseAffichee = document.querySelector("#devise-affichee");
const totalDepotsEl = document.querySelector("#total-depots");
const totalRetraitsEl = document.querySelector("#total-retraits");
const nbOperationsEl = document.querySelector("#nb-operations");

// affichage nom (une seule fois) et solde
titulaire.textContent = user.nom;
if (titulaireCarte) {
    titulaireCarte.textContent = user.nom;
}
solde.textContent = user.solde;
deviseAffichee.textContent = "MAD";

// calcul des statistiques (Depots, Retraits, Operations)
const operations = getOperationsByClient(user.id);
let totalDepots = 0;
let totalRetraits = 0;

for (let i = 0; i < operations.length; i++) {
    if (operations[i].type === "Dépôt" || operations[i].type === "Virement reçu") {
        totalDepots += operations[i].montant;
    } else if (operations[i].type === "Retrait" || operations[i].type === "Virement envoyé") {
        totalRetraits += operations[i].montant;
    }
}

totalDepotsEl.textContent = totalDepots;
totalRetraitsEl.textContent = totalRetraits;
nbOperationsEl.textContent = operations.length;

// deconnexion
let btn_deconnexion = document.querySelector("#btn-deconnexion");
btn_deconnexion.addEventListener("click", callback);

function callback() {
    sessionStorage.removeItem("clientcourant");
    window.location.href = "index.html";
}
