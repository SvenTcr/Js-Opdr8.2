function getvalues() {
    getal1 = parseInt(document.getElementById("getal1").value);
    getal2 = parseInt(document.getElementById("getal2").value);
}

function optellen() {
    getvalues();
    result = getal1 + getal2;
    setresult(result);
}

function aftrekken() {
    getvalues();
    result = getal1 - getal2;
    setresult(result);
}

function vermenigvuldigen() {
    getvalues();
    result = getal1 * getal2;
    setresult(result);
}

function delen() {
    getvalues();
    result = getal1 / getal2;
    setresult(result);
}

function setresult(result){
    antwoord.innerHTML = "Resultaat: " + result;
}