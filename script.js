gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray(".reveal").forEach((section) => {
  gsap.fromTo(
    section,
    { autoAlpha: 0, y: 40 },
    {
      autoAlpha: 1,
      y: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: section,
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    },
  );
});

gsap.from(".stat-card", {
  opacity: 0,
  y: 30,
  duration: 0.8,
  ease: "power3.out",
  stagger: 0.1,
  scrollTrigger: {
    trigger: ".stats",
    start: "top 80%",
  },
});
