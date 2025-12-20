'use strict';
'use client';
class Vec2{
    constructor(x = 0, y = 0) {
        this.x = x;
        this.y = y;
    }
    magnitude() {
        return Math.sqrt(this.x * this.x + this.y * this.y); // Длина вектора
    }
    normalize() {
        const mag = this.magnitude();
        return mag === 0 ? new Vec2(0, 0) : new Vec2(this.x / mag, this.y / mag); // Возврат либо нулевого вектора либо нормального
    }
    static dot(a, b){
        return a.x * b.x + a.y * b.y; // При нормальных векторах косинус угла между ними
    } // Произведение длин векторов и косинуса угла между ними
} //Не забыть переложить класс в файл math.tsx
class Particle{
    constructor(x = 0, y = 0, dx, dy, mouseMoveDir, forwardspeed) {
        this.pos = new Vec2(x, y); // Определяем начальную позицию
        this.dir = new Vec2(dx, dy); // Определяем направление движения
        this.forwardspeed = forwardspeed; // Определяем постоянную скорость движения вперед и скорость движения по сторонам
        this.lastDot = Vec2.dot(this.dir, mouseMoveDir); // Определяем разность в направлении движения мыши и частицы
        this.currentColor = -1; // Определяем начальный цвет
        this.sinFreq = [Math.random() + 1,
        (Math.random() + 1) * 3,
        (Math.random() + 1) * 9]; // Определяем уникальные частоты для синусоидального движения
        this.sinPhases = [0, 0, 0]; // Определяем начальные фазы синусоид
    }
    moveProtected(w, h) {
        this.pos.x += this.dir.x * this.forwardspeed // Двигаем по x и y позицию в направлении движения
        this.pos.y += this.dir.y * this.forwardspeed
        if (this.pos.x > w) { // Двигаем частицы вылетевшие за пределы экрана обратно в его пределы
            this.pos.x -= w
        }
        else if (this.pos.x < 0) {
            this.pos.x += w
        }
        if (this.pos.y > h) {
            this.pos.y -= h
        }
        else if (this.pos.y < 0) {
            this.pos.y += h
        }
        const dirRotated = new Vec2(this.dir.y, -this.dir.x) // Поворачиваем вектор на 90 градусов для удобства
        for (let i = 0; i < this.sinFreq.length; i++) {
            this.pos.x += dirRotated.x * this.forwardspeed * Math.sin(this.sinPhases[i]) / this.sinFreq[i] / 2; // Двигаем по x по синусоиде в пропроции вектора движения
            this.pos.y += dirRotated.y * this.forwardspeed * Math.sin(this.sinPhases[i]) / this.sinFreq[i] / 2; // То же самое для y
            this.sinPhases[i] += 0.01 * this.sinFreq[i]; // Смещаем фазы
        } // Двигаем по сумме синусоид частицу относительно вектора ее движения для придания движению хаотичности
    }
    dotSlowlyAproximate() {
        this.currentColor += (this.lastDot - this.currentColor) / 20; // Медленно приближаем значение к текущему повороту мышки
    }
    changeDot(mouseMoveDir){
        this.lastDot = Vec2.dot(this.dir, mouseMoveDir); // Меняем значение косинуса между вектором мышки и вектором этой частицы
    }
} //Данный класс слишком специфичен и не нуждается в переносе в общий файл
function randInt(max) {
    return Math.floor(Math.random() * max); // Рандомное число с максимумом в max
}
export default class setCanvasBGIterations{
    SetCanvasSizeCSSSize(){
        const rect = this.canvas.getBoundingClientRect();
        this.canvas.width = rect.width; // Ставим разрешение канваса таким же какое его отображение в html
        this.canvas.height = rect.height;
        this.w = this.canvas.width; // Ставим разрешение внутри кода таким же как и разрешение элемента
        this.h = this.canvas.height;
    }
    constructor(BGId = "canvasBG") {
        this.forwardspeed = 1.5; // Скорость
        this.canvas = document.getElementById(BGId);
        this.ctx = this.canvas.getContext('2d');
        this.particles = []; // Массив с частицами
        this.numParticles = 100; // Количество частиц
        this.w = this.canvas.width;
        this.h = this.canvas.height;
        this.SetCanvasSizeCSSSize(); // Ставим на элемент необходимое разрешение
        this.pMousePoses = [new Vec2(0, 0), new Vec2(0, 0), new Vec2(0, 0), new Vec2(0, 0), new Vec2(0, 0)] // Задаем буферные значения позиций мыши что бы обновлять позицию с большей точностью
        this.mouseMoveDir = new Vec2(1, 0); // Задаем начальный вектор мыши
        for (let i = 0;i < this.numParticles;i++) {
            this.particles.push(new Particle(randInt(this.w), randInt(this.h), Math.sin(i / this.numParticles * Math.PI * 2), Math.cos(i / this.numParticles * Math.PI * 2), this.mouseMoveDir, this.forwardspeed));
        } // Создаем частицы
        this.mouseMoveHandler = (e) => {
            const pMousePos = this.pMousePoses.shift(); // Вытаскиваем самую давнюю позицию мыши
            this.mouseMoveDir = new Vec2(pMousePos.x - e.clientX, pMousePos.y - e.clientY).normalize(); // Вычисляем вектор между старейшей и новейшей позициями мыши
            this.pMousePoses.push(new Vec2(e.clientX, e.clientY)); // Добавляем новейшую позицию мыши
            for (let i = 0;i < this.particles.length;i++) {
                this.particles[i].changeDot(this.mouseMoveDir); // Меняем цвет к которому стремится частица
            }
        } // Обрабатываем движения мыши
        this.resizeHandler = () => {this.SetCanvasSizeCSSSize()}; // Обрабатываем изменение размера окна
    }
    Iteration() {
        for (let i = 0;i < this.particles.length;i++) {
            this.particles[i].moveProtected(this.w, this.h); // Двигаем частицу
        }
        this.ctx.fillStyle = '#22222288'; // Устанавливаем цвет
        this.ctx.fillRect(0,0,this.w,this.h); // Заливаем фон не до конца стирая то что было
        for (let i = 0;i < this.particles.length;i++) {
            this.particles[i].dotSlowlyAproximate() // Приближаем значение цвета к необходимому
            if (this.particles[i].currentColor > 0) {
                this.ctx.fillStyle = 'rgb(' + Math.floor((1 - this.particles[i].currentColor) * 255) + ', 255, 255)';
            }
            else {
                this.ctx.fillStyle = 'rgb(255, ' + Math.floor((1 + this.particles[i].currentColor) * 255) + ', 255)';
            } // Выбираем цвет
            this.ctx.fillRect(Math.floor(this.particles[i].pos.x), Math.floor(this.particles[i].pos.y),5,5); // Рисуем частицу
        }
    }
    Init() {
        this.intervalID = setInterval(()=>{this.Iteration()}, 10);
        document.addEventListener('mousemove', this.mouseMoveHandler);
        window.addEventListener('resize', this.resizeHandler);
    } // Создание всех необходимых для задуманной работы обработчиков событий
    Destroy() {
        clearInterval(this.intervalID);
        document.removeEventListener('mousemove', this.mouseMoveHandler);
        window.removeEventListener('resize', this.resizeHandler);
        if (this.ctx) {
            this.ctx = null;
        }
    } // Предотвращение утечки процессов
}