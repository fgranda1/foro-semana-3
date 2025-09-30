
/* 

 construya un botón y cree un manejador de evento
que se le pueda asignar a dicho botón.

Añada el oyente especificado (Listener) a la lista de oyentes para recibir eventos
de acción.

programe que el botón cambie de posición


*/


document.querySelector(".boton-posicion").addEventListener("click", e => {
        e.target.parentElement.classList.add('justify-content-center')
    })

/*
Cree un textField de la clase AWT y colóquelo cerca del botón anterior.

Cree otro botón que permita tomar el valor numérico tecleado en el textField,
calcule la raíz cuadrada y preséntelo en un segundo TextField.

*/


document.querySelector(".raiz-cuadrada")
        .addEventListener("click", () => {
            const valor = document.querySelector("#valornumerico").value;
            let resultado = document.querySelector("#resultado");
            resultado.value = Math.sqrt(valor)
            contadorDeClics += 1

        })

/*
Cree un botón con evento ActioPerformed donde pueda llevar el contador del
número de pulsaciones y este será presentado en un textField.
*/


let contadorDeClics = 0;

document.querySelector(".pulsaciones")
        .addEventListener("click", () => {
            contadorDeClics += 1
            document.querySelector('#pulsaciones').value = contadorDeClics
            
        })