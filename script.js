
const btnStart = document.querySelector(".button-start");
const btnStop = document.querySelector(".button-stop");
const btnReset = document.querySelector(".button-reset");

let milisegundos = 0;
let segundos = 0;
let minutos = 0;
let horas = 0;

let intervalo = null;

function atualizarTempo(){
    milisegundos++;

    if(milisegundos === 100){
        milisegundos = 0;
        segundos++;
    }

    if(segundos === 60){
        segundos = 0;
        minutos++;
    }

    if(minutos === 60){
        minutos = 0;
        horas++;
    }

    mostrarTempo();
    }
    const timeMain = document.querySelector(".time-main");
    const msElement = document.querySelector(".time-miliseconds");

    function mostrarTempo() {
    let h = horas < 10 ? "0" + horas : horas;
    let m = minutos < 10 ? "0" + minutos : minutos;
    let s = segundos < 10 ? "0" + segundos : segundos;
    let ms = milisegundos < 10 ? "0" + milisegundos : milisegundos;

    timeMain.innerText = h + ":" + m + ":" + s;
    msElement.innerText = "." + ms;
    }

    btnStart.addEventListener("click", () => {
        if (intervalo !== null) return;

        intervalo = setInterval(() => {
            atualizarTempo();
        }, 10);
    });

    btnStop.addEventListener("click", () => {
        clearInterval(intervalo);
        intervalo = null;
    });

    btnReset.addEventListener("click", () => {
        clearInterval(intervalo);
        intervalo = null;

        segundos = 0;
        minutos = 0;
        horas = 0;
        milisegundos = 0;

        mostrarTempo();
    });
