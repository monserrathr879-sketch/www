const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

const particles = [];
const total = 1200;
let explode = false;

function heart(t) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y =
        -(13 * Math.cos(t)
        - 5 * Math.cos(2 * t)
        - 2 * Math.cos(3 * t)
        - Math.cos(4 * t));

    return {
        x: canvas.width / 2 + x * 18,
        y: canvas.height / 2 + y * 18
    };
}

for (let i = 0; i < total; i++) {

    const t = Math.random() * Math.PI * 2;
    const p = heart(t);

    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,

        tx: p.x,
        ty: p.y,

        vx: 0,
        vy: 0,

        size: Math.random() * 2 + 1
    });
}

function animate() {

    ctx.fillStyle = "rgba(0,0,0,0.15)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    particles.forEach(p=>{

        if(!explode){

            p.vx += (p.tx-p.x)*0.01;
            p.vy += (p.ty-p.y)*0.01;

        }else{

            p.vx += (Math.random()-0.5)*0.6;
            p.vy += (Math.random()-0.5)*0.6;

        }

        p.vx *=0.92;
        p.vy *=0.92;

        p.x += p.vx;
        p.y += p.vy;

        ctx.beginPath();
        ctx.arc(p.x,p.y,p.size,0,Math.PI*2);

        ctx.fillStyle="#39b6ff";
        ctx.shadowBlur=15;
        ctx.shadowColor="#39b6ff";
        ctx.fill();

    });

    requestAnimationFrame(animate);
}

animate();

setInterval(()=>{
    explode=!explode;
},3000);
