const math = {
    'OneDivSqrt2': 1 / Math.SQRT2,
    'ComplexNumber' : class ComplexNumber{
        w: number;
        i: number;
        constructor(w: number, i: number){
            this.w = w;
            this.i = i;
        }
        mul(a: ComplexNumber) {
            const w_temp = this.w * a.w - this.i * a.i;
            const i_temp = this.w * a.i + this.i * a.w;
            this.w = w_temp;
            this.i = i_temp;
            return this;
        } // Умножение
        plus(a: ComplexNumber) {
            this.w += a.w;
            this.i += a.i;
            return this;
        } // Сложение
        minus(a: ComplexNumber) {
            this.w -= a.w;
            this.i -= a.i;
            return this;
        } // Вычитание
    }
}
export default math;