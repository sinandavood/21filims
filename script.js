gsap.registerPlugin(ScrollTrigger);

// Fade in sections
gsap.utils.toArray(".scene").forEach(scene => {
    gsap.fromTo(scene, 
        { opacity: 0, y: 50 }, 
        { 
            opacity: 1, 
            y: 0, 
            duration: 1.2, 
            ease: "power3.out",
            scrollTrigger: {
                trigger: scene,
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        }
    );
});

// Mask text reveal
gsap.utils.toArray(".mask-text").forEach(text => {
    gsap.fromTo(text, 
        { clipPath: "inset(0 100% 0 0)" }, 
        { 
            clipPath: "inset(0 0% 0 0)", 
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: text,
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        }
    );
});

// Cinematic Zoom Effect on Background Video
gsap.fromTo(".video-background video",
    { scale: 1 },
    {
        scale: 1.2,
        ease: "none",
        scrollTrigger: {
            trigger: ".main-content",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    }
);
