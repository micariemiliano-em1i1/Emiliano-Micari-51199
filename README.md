# Analizador Sintáctico - ANTLR4

## Descripción

Proyecto realizado con ANTLR4 y Node.js.

El analizador reconoce pedidos con productos, cantidades y precios.

---

## Requisitos

- Node.js
- Java 8+
- ANTLR 4.9.2

---

## Instalación

Instalar dependencias:

```bash
npm install
```

---

## Generar parser

```bash
java -jar antlr-4.9.2-complete.jar -Dlanguage=JavaScript -visitor -o generated Calculator.g4
```

---

## Ejecutar

```bash
node index.js
```

---

## Ejemplo válido

```txt
pedido compra {
pan:2:300;
leche:1:500;
}
```
## Ejemplo inválido
```txt
pedido compra {
pan:2:300
leche: 1:500;
}

## Funcionalidades

- Análisis léxico
- Análisis sintáctico
- Tabla de tokens
- Árbol sintáctico
- Manejo de errores