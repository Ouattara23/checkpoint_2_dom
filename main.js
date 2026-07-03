// sélection des éléments
/*var colorbox = document.getElementById("color-box")
var changecolorbtn = document.getElementById("change-color-btn")

function changecolorbtn(click){

}*/

var colorbox = document.getElementById("color-box");
var changecolorbtn = document.getElementById("change-color-btn");

function changerCouleur() {
    var couleurs = ["red", "blue", "green", "yellow", "purple", "orange"];

    var index = Math.floor(Math.random() * couleurs.length);

    colorbox.style.backgroundColor = couleurs[index];
}

changecolorbtn.addEventListener("click", changerCouleur);