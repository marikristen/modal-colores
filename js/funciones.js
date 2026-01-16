//al hacer click en cualquiera de los enlaces de la galeria,ala modal se le añade la clase visible
// al hacer click en la modal , a la modal se le quita la clase visible.

/*¿Cuándo se usa un callback?
Se usa cuando el código depende de una acción externa, por ejemplo:
un click del usuario
una tecla presionada
que termine una animación
que llegue una respuesta del servidor
que pase cierto tiempo 
 enlaces[i].addEventListener("click",evento => {
 }); se usa en enlaces si o si un evento*/

const enlaces = document.querySelectorAll(".galeria a") //(.galeria a) HE DELIMITADO ESTA FUNCION
const modal =document.querySelector(".modal");
const imgModal=document.querySelector(".modal img")
const botonesModal= document.querySelectorAll(".modal button");
let posicionImgs = 0;
//console.log("enlaces");
for(let i = 0; i < enlaces.length; i++){
    enlaces[i].addEventListener("click",evento => {
        evento.preventDefault();//evitar el comportamiento por defecto del navegador solo en enlaces
        posicionImgs=i;
        imgModal.setAttribute("src",enlaces[posicionImgs].getAttribute("href"));// extraigo el valor de uno para ponerlo en el valor de otro  Cambia la imagen del modal por la imagen correspondiente de la galería es para que salga la imagen que hacemos click 
    modal.classList.add("visible")
        });
}
modal.addEventListener("click",() => {
modal.classList.remove("visible")
});
for(let i = 0; i < botonesModal.length; i++){
    botonesModal[i].addEventListener("click",evento => {
            evento.stopPropagation();// esto es para que las flechitas salen console log

                if(i==0){
                    posicionImgs = posicionImgs > 0 ? posicionImgs-1:enlaces.length-1;
                }
                else{
                posicionImgs = posicionImgs < enlaces.length-1 ? posicionImgs+1:0;
                }
            //console.log("..click en flechitas");
           imgModal.setAttribute("src",enlaces[posicionImgs].getAttribute("href"));
        

    });

}