gsap.registerPlugin(ScrollTrigger);

const intro = gsap.timeline();

intro.to(".headline span", {
  opacity: 1,
  y: 0,
  stagger: 0.04,
  duration: 0.8,
  ease: "power3.out"
});

intro.to(".subtitle", {
  opacity: 1,
  y: 0,
  duration: 0.8,
  ease: "power2.out"
}, "-=0.5");

intro.to(".stat", {
  opacity: 1,
  y: 0,
  stagger: 0.2,
  duration: 0.8,
  ease: "power2.out"
}, "-=0.6");

intro.from(".visual-img", {
  rotate: -10,
  scale: 0.95,
  opacity: 0,
  duration: 1.2,
  ease: "power3.out"
}, "-=1");

//
// Scroll Motion + Rotation
//
gsap.to(".visual-img", {
  y: 320,
  scale: 1.1,
  rotateY: 28,
  rotateX: 6,
  ease: "none",
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: 1.3
  }
});

//
// Glow movement
//
gsap.to(".bg-glow", {
  y: 220,
  x: -120,
  ease: "none",
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: true
  }
});