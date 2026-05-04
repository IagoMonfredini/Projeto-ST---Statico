gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);


ScrollSmoother.create({
    smooth: 1,
    effects: true,
});

// ANIMAÇÕES HERO

gsap.from(".hero", {
    opacity: 0,
    duration: 1,
});

gsap.from("picture:nth-child(2)", {
    y: 60,
    duration: 1,
});

gsap.from("picture:nth-child(1)", {
    y: -60,
    duration: 1,
});



// ANIMACOES CARDS
gsap.from(".card", {
    opacity: 0,
    filter: "blur(10px)",
    stagger: 0.3,
    scrollTrigger: {
        trigger: ".cards",
        start: "0% 80%",
        end: "100% 70%",
        scrub: true,
    },
});

gsap.from(".secaoObrigado ul li", {

    opacity: 0,
    x: 40,
    filter: "blur(10px)",
    duration: 1,
    stagger: .03,

    scrollTrigger: {

        trigger: ".secaoObrigado ul",
        markers: false,
        start: "0% 80%",
        end: "100% 50%",
        scrub: true
    }



});

// Selcionando todos os elementos da pagina que tem a classe textoSplit

const grupoTextoSplit = document.querySelectorAll(".textoSplit")

//Animar cada elemento desse grupamento usando forEach
//pego o grupoTextoSplit ee jogo um forech

grupoTextoSplit.forEach((textoUnicoSplit) => {


    const split = SplitText.create(textoUnicoSplit, {

        type: "lines,words,chars",
        mask: "lines"

    })

    gsap.from(split.chars, {

        y: 40,
        stagger: .1,
        duration: .2,
        opacity: 0

    })

})

const tl = gsap.timeline({

    onComplete() {

        gsap.to("#preloader", {

            opacity: 0


        })

    }

})


tl.to("#preloader path", {

    duration: 2,
    strokeDashoffset: 0

})

tl.to("#preloader path", {
    fill: rgba(168, 19, 19, 0.364),
    strokeDashoffset: 0

})

gsap.from("footer", {
  y: 80,
  opacity: 0.6,
  filter: "blur(6px)",

  scrollTrigger: {
    trigger: "footer",
    start: "top bottom",
    end: "top 60%",
    scrub: true,
    immediateRender: false,
    invalidateOnRefresh: true
  }
});