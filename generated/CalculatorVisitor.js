import CalculadoraVisitor from './CalculadoraVisitor.js';

export default class EvalVisitor extends CalculadoraVisitor {
    constructor() {
        super();
        this.memory = {}; // Aquí guardamos las variables: { X: 10, Y: 20 }
    }

    // Visita una declaración: let X = 10;
    visitDecl(ctx) {
        const name = ctx.ID().getText();
        let val = 0;
        if (ctx.expr()) {
            val = this.visit(ctx.expr());
        }
        this.memory[name] = val;
        return val;
    }

    // Visita una asignación: Z = 2 * X;
    visitAssign(ctx) {
        const name = ctx.ID().getText();
        const val = this.visit(ctx.expr());
        this.memory[name] = val;
        return val;
    }

    // Visita sumas y restas
    visitAddSub(ctx) {
        const left = this.visit(ctx.expr(0));
        const right = this.visit(ctx.expr(1));
        return ctx.op.text === '+' ? left + right : left - right;
    }

    // Visita multiplicaciones y divisiones
    visitMulDiv(ctx) {
        const left = this.visit(ctx.expr(0));
        const right = this.visit(ctx.expr(1));
        return ctx.op.text === '*' ? left * right : left / right;
    }

    // Obtener valor de una variable
    visitId(ctx) {
        const name = ctx.ID().getText();
        return this.memory[name] || 0;
    }

    // Convertir texto a número
    visitNum(ctx) {
        return parseFloat(ctx.NUMBER().getText());
    }
}