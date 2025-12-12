const carta1 = document.getElementById("carta1");
const carta2 = document.getElementById("carta2");
const masFotos = document.getElementById("masFotos");

document.getElementById("btnCarta1").addEventListener("click", () => {
    carta1.classList.remove("oculto");
    carta1.scrollIntoView({ behavior: "smooth" });
});

document.getElementById("btnCarta2").addEventListener("click", () => {
    carta2.classList.remove("oculto");
    carta2.scrollIntoView({ behavior: "smooth" });
});


document.getElementById("btnCarta3").addEventListener("click", function () {
    document.getElementById("carta3").classList.remove("oculto");
});