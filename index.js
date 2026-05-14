import antlr4 from 'antlr4';
import CalculadoraLexer from './CalculadoraLexer.js';
import CalculadoraParser from './CalculadoraParser.js';
import EvalVisitor from './EvalVisitor.js'; // El que crearemos abajo
import fs from 'fs';

// 1. Leer el archivo de entrada
const input = fs.readFileSync('input.js', 'utf-8');
const chars = new antlr4.InputStream(input);

// 2. Lexer: Construir tabla de lexemas/tokens
const lexer = new CalculadoraLexer(chars);
const tokens = new antlr4.CommonTokenStream(lexer);

console.log("--- Tabla de Tokens ---");
tokens.fill();
tokens.tokens.forEach(t => {
    // Mostrar tipo de token y el texto (lexema)
    console.log(`Token: ${t.type} | Lexema: "${t.text}"`);
});

// 3. Parser: Validar sintaxis y crear el árbol
const parser = new CalculadoraParser(tokens);
const tree = parser.prog(); 

// 4. Visitor: Ejecutar el programa
console.log("\n--- Ejecución ---");
const visitor = new EvalVisitor();
visitor.visit(tree);

console.log("\nMemoria final:", visitor.memory);