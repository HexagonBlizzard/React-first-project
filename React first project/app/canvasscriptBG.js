'use strict';
let forwardspeed = 1.5;
var canvas = document.getElementById("canvasBG");
var ctx = canvas.getContext('2d');
let particles = [];
let numParticles = 100;
let mouseMoveDir;
let w = canvas.width;
let h = canvas.height;
function SetCanvasSizeCSSSize(){
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    w = canvas.width;
    h = canvas.height;
}
SetCanvasSizeCSSSize();
function randInt(max) {
    return Math.floor(Math.random() * max);
}
class Vec2{
    constructor(x = 0, y = 0) {
        this.x = x;
        this.y = y;
    }
    magnitude() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
    }
    normalize() {
        const mag = this.magnitude();
        return mag === 0 ? new Vec2(0, 0) : new Vec2(this.x / mag, this.y / mag);
    }
}
let pMousePoses = [new Vec2(0, 0), new Vec2(0, 0), new Vec2(0, 0), new Vec2(0, 0), new Vec2(0, 0)]
function dot(a, b){
    return a.x * b.x + a.y * b.y
}
class Particle{
    constructor(x = 0, y = 0, dx, dy) {
        this.pos = new Vec2(x, y)
        this.dir = new Vec2(dx, dy)
        this.lastDot = dot(this.dir, mouseMoveDir);
        this.currentColor = -1;
        this.sinFreq = [Math.random() + 1,
        (Math.random() + 1) * 3,
        (Math.random() + 1) * 9];
        this.sinPhases = [0, 0, 0]
    }
    moveProtected() {
        this.pos.x += this.dir.x * forwardspeed
        this.pos.y += this.dir.y * forwardspeed
        if (this.pos.x > w) {
            this.pos.x -= w
        }
        if (this.pos.y > h) {
            this.pos.y -= h
        }
        if (this.pos.x < 0) {
            this.pos.x += w
        }
        if (this.pos.y < 0) {
            this.pos.y += h
        }
        const dirRotated = new Vec2(this.dir.y, -this.dir.x)
        for (let i = 0; i < this.sinFreq.length; i++) {
            this.pos.x += dirRotated.x * forwardspeed * Math.sin(this.sinPhases[i]) / this.sinFreq[i] / 2
            this.pos.y += dirRotated.y * forwardspeed * Math.sin(this.sinPhases[i]) / this.sinFreq[i] / 2
            this.sinPhases[i] += 0.01 * this.sinFreq[i]
        }
    }
    dotSlowlyAproximate() {
        this.currentColor += (this.lastDot - this.currentColor) / 20
    }
    changeDot(){
        this.lastDot = dot(this.dir, mouseMoveDir)
    }
}
mouseMoveDir = new Vec2(1, 0);
for (let i = 0;i < numParticles;i++) {
    particles.push(new Particle(randInt(w), randInt(h), Math.sin(i / numParticles * Math.PI * 2), Math.cos(i / numParticles * Math.PI * 2)));
}
function Iteration() {
    for (let i = 0;i < particles.length;i++) {
        particles[i].moveProtected()
    }
    ctx.fillStyle = '#22222288';
    ctx.fillRect(0,0,w,h);
    for (let i = 0;i < particles.length;i++) {
        particles[i].dotSlowlyAproximate()
        if (particles[i].currentColor > 0) {
            ctx.fillStyle = 'rgb(' + Math.floor((1 - particles[i].currentColor) * 255) + ', 255, 255)';
        }
        else {
            ctx.fillStyle = 'rgb(255, ' + Math.floor((1 + particles[i].currentColor) * 255) + ', 255)';
        }
        ctx.fillRect(Math.floor(particles[i].pos.x), Math.floor(particles[i].pos.y),5,5);
    }
}
setInterval(()=>{Iteration()}, 10);
document.addEventListener('mousemove', (e) => {
    const pMousePos = pMousePoses.shift()
    mouseMoveDir = new Vec2(pMousePos.x - e.clientX, pMousePos.y - e.clientY).normalize()
    pMousePoses.push(new Vec2(e.clientX, e.clientY))
    for (let i = 0;i < particles.length;i++) {
        particles[i].changeDot()
    }
});
window.addEventListener('resize', () => {SetCanvasSizeCSSSize()});