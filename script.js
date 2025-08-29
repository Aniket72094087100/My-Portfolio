// const scroll = new LocomotiveScroll({
//     el: document.querySelector('#main'),
//     smooth: true,
//     // lerp:0.05
// });

gsap.from("#hero-text", { duration: 1.5, y: -50, opacity: 0, ease: "bounce" });
gsap.from(".about-text", { duration: 1.5, x: -100, opacity: 0, delay: 0.5 });


function createShape() {
    const shape = document.createElement("div");
    shape.classList.add("shape");

    if (Math.random() > 0.5) shape.classList.add("square");

    const shapeSize = Math.random() * 20 + 40; // Random size between 20px - 40px
    shape.style.width = shape.style.height = shapeSize + "px";

    // Ensure the shape stays within the viewport width
    shape.style.left = Math.random() * 90 + "vw";

    shape.style.animationDuration = Math.random() * 3 + 3 + "s";

    document.body.appendChild(shape);

    setTimeout(() => shape.remove(), 4000);
}

// Create a new shape every 300ms
setInterval(createShape, 300);
