const elementos = document.querySelectorAll(".animar");

function mostrarElementos(){

    const alturaTela = window.innerHeight;

    elementos.forEach((elemento) => {

        const distanciaTopo = elemento.getBoundingClientRect().top;

        if(distanciaTopo < alturaTela - 100){

            elemento.classList.add("mostrar");

        }

    });

}

window.addEventListener("scroll", mostrarElementos);

mostrarElementos();