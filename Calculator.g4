grammar Calculator;

// Reglas Sintácticas
prog  : stat+ ;

stat  : decl
      | assign
      | expr ';' 
      ;

decl  : (LET | VAR) ID ('=' expr)? ';' ;

assign: ID '=' expr ';' ;

expr  : '(' expr ')'          # Parens
      | expr op=(MUL | DIV) expr # MulDiv
      | expr op=(ADD | SUB) expr # AddSub
      | ID                    # Id
      | NUMBER                # Num
      ;

// Reglas Léxicas (Tokens)
LET    : 'let' ;
VAR    : 'var' ;
MUL    : '*' ;
DIV    : '/' ;
ADD    : '+' ;
SUB    : '-' ;

ID     : [a-zA-Z_] [a-zA-Z0-9_]* ;
NUMBER : [0-9]+ ;

WS     : [ \t\r\n]+ -> skip ; // Ignora espacios en blanco