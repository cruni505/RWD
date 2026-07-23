const wrapper = document.querySelector(".wrapper");
const altura = wrapper.getBoundingClientRect().height;
const cajas = document.querySelectorAll(".box");
console.log("height", altura);

wrapper.addEventListener("scroll", (e) => {

    let scroll = wrapper.scrollTop;
    
    cajas.forEach(caja => {

        let top = caja.getBoundingClientRect().top;
        console.log("top ", top)

        if(altura > top ) {
            caja.style.transform = "translateX(0%)";
        }
        if(altura < (top+200)) {
            caja.style.transform = "translateX(-100%)";
        }

        if(scroll > caja.offsetTop) {
            caja.style.transform = "translateX(-100%)";
        }
    })

})