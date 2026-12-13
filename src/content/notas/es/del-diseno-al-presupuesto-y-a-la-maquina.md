---
key: diseno-presupuesto-maquina
num: "009"
title: Del diseño al presupuesto y a la máquina, sin volver a dibujar
lead: Un mueble se dibujaba tres veces, para el presupuesto, para el taller y para la CNC. Estamos haciendo que se dibuje una sola vez.
kind: decision
topic: fabricar
project: sistema-gestion
estado: en-curso
idea: Si el presupuesto, los planos y el programa de la máquina salen del mismo dibujo, no se pueden contradecir.
draft: false
---

Las peticiones de presupuesto llegan de muchas maneras: un correo, un PDF con planos, unas fotos, a veces un archivo 3D. Para presupuestar había que sacar a mano el despiece, calcular el tablero y los cantos y estimar las horas. Si el cliente aceptaba, el mueble se volvía a dibujar para el taller. Y después, otra vez para programar la CNC.

## El problema

Dibujábamos el mismo mueble tres veces. Cada vez costaba horas, y cada vez podía salir un poco distinto. Si el presupuesto contaba unos metros de canto y en el taller salían otros, nadie se daba cuenta hasta el final.

## Qué queremos

Un solo dibujo del que salga todo: el despiece, el presupuesto, los planos de fabricación y el programa de la máquina. Si cambia el dibujo, cambia todo a la vez.

No lo estamos haciendo de golpe. Esta nota la voy completando a medida que avanzamos.

## Lo que hemos hecho hasta ahora

### 1. Un presupuestador que lee la petición

La IA lee la petición y lo que lleva adjunto (descripción, PDF, fotos, 3D) y propone, para cada elemento, el despiece, las operaciones, las compras y los auxiliares. Cada máquina del taller tiene su coste por hora, su tiempo de preparación y su rendimiento, y el presupuesto se calcula para varias cantidades: la preparación se reparte entre las unidades.

**Problema.** La IA proponía bien qué piezas había, pero se inventaba los metros y los minutos.

**Decisión.** La IA propone qué hay; el coste lo calcula el sistema, con reglas fijas. El corte y el canteado se calculan siempre con los metros del despiece, nunca con lo que escribe la IA. Solo vale un valor a mano si lo pone una persona. Y lo que no encaja con nuestro catálogo de materiales y máquinas queda marcado como estimación, para que se vea.

### 2. Juntar dos herramientas en una

Teníamos un cotizador aparte y un optimizador de corte dentro del sistema. Los unimos. El aprovechamiento del tablero pasó al presupuestador: respeta la veta, solo gira una pieza si se puede, y elige la medida de tablero que sale más barata, no solo la que deja menos retal. El optimizador viejo lo retiramos.

### 3. Un diseñador de armarios y cocinas

Para no depender de que la IA interprete unos planos, hicimos un diseñador propio. El mueble se dibuja por módulos y espacios: se dividen, se ponen estantes fijos, puertas y cajones. De ahí sale el despiece, y ese despiece es la única fuente para la vista 3D y para el presupuesto.

También avisa de errores de construcción antes de fabricar: un estante demasiado largo que se va a combar, una puerta demasiado grande, una pieza que no cabe en el tablero.

**Cambio de diseño.** Al principio, los módulos de un armario compartían los laterales. Pasamos a módulos independientes, cada uno con sus dos laterales. Los diseños antiguos siguen funcionando como estaban.

Después, con trabajos reales, fueron saliendo casos que el diseñador no sabía hacer: módulos ciegos para los rincones, frentes que tapan el canto de un estante fijo, o el fondo montado en ranura en lugar de solapado.

### 4. Del diseño al taller

Cada herraje (bisagras, guías, tiradores, uniones) lleva su modelo de mecanizado. Con eso, el sistema coloca los agujeros y las ranuras en cada pieza. Del mismo diseño sale el paquete de fabricación: despiece con códigos, mecanizados de cada pieza, planos de corte, compras y vistas, en PDF y en DXF. Como sale del mismo cálculo que el presupuesto, no se pueden contradecir.

### 5. El programa de la CNC

El último paso es que el sistema escriba directamente el programa de nuestra CNC.

**Decisión.** Empezar solo por los agujeros, en las caras y en los cantos. Las ranuras y los fresados vendrán después.

Para no inventar el formato, el sistema parte de programas reales de nuestra máquina y solo cambia las posiciones, las medidas y las brocas. Hemos preparado tres piezas de prueba: agujeros en la cara de arriba, en los cuatro cantos y en la cara de abajo.

**Problema abierto.** La cara de abajo. No teníamos ningún programa real con agujeros por debajo, así que es el caso del que estamos menos seguros: puede salir en espejo.

## Lo que falta

Probar las piezas en la máquina, comprobar la cara de abajo y añadir las ranuras. Cuando lo tengamos, lo apuntaré aquí.

¿Cuántas veces dibujáis vosotros el mismo mueble antes de que llegue a la máquina?
