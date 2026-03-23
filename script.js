let compteur = 0;
const affichage = document.getElementById('nombre');

document.getElementById('plus').onclick = () => {
    compteur++;
    affichage.innerText = compteur;
};

document.getElementById('moins').onclick = () => {
    compteur--;
    affichage.innerText = compteur;
};