$(document).ready(function(){
    $('.carrossel').slick({
        dots:true, //Pontos
        slidesToShow:1, //Imagens mostradas
        autoplay:true, //Rodar sozinho
        infinity:true, //termina e começa de novo
        speed:1500, //Velocidade de transção em milisegundos
        autoplayspeed:3000
    })
})