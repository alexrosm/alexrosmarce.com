---
key: mcp-sistema
num: "008"
title: Conectar la IA directamente a nuestro sistema de gestión
lead: Copiar datos del sistema a un chat de IA era lento y peligroso. Ahora la IA pregunta directamente a nuestro sistema, con permisos y sin poder tocar nada sin que lo confirmemos.
kind: decision
topic: ia
project: ia-taller
idea: La IA es útil cuando puede mirar tus datos de verdad. Pero tiene que verlos con permiso y no puede cambiar nada sola.
draft: false
---

Usamos IA cada día en el taller. Durante meses funcionó así: exportar un Excel del sistema, pegarlo en el chat, hacer la pregunta y copiar la respuesta de vuelta.

## El problema

Funcionaba, pero tenía tres pegas.

La primera, el tiempo: cada pregunta empezaba buscando y exportando datos. La segunda, que la IA trabajaba con una foto de un momento concreto, que a la media hora ya estaba vieja. Y la tercera, la más seria: para hacer una buena pregunta acabas pegando mucho más de lo que hace falta. Costes, horas de personas, facturas… Todo eso salía de nuestro sistema hacia un chat, sin ningún control sobre qué se compartía.

Y nada de lo que la IA proponía volvía solo al sistema. Si me decía "esta línea de factura es tablero de 19 mm", había que ir a la pantalla y asignarla a mano.

## Las opciones

1. **Seguir copiando y pegando**, con cuidado.
2. **Meter un asistente de IA dentro de nuestra aplicación.** Es mucho trabajo, y nos ataría a un solo proveedor de IA.
3. **Abrir una puerta estándar para que la IA consulte el sistema directamente**, con los permisos que decidamos.

## Qué elegimos

La tercera. Hay un estándar abierto para esto, el MCP (Model Context Protocol). Sirve para que una IA se conecte a un sistema y use las herramientas que este le ofrece. Le hemos hecho uno a nuestro sistema de gestión. Hoy lo usamos con Claude, desde el chat, desde el ordenador o desde las tareas programadas. Y como el protocolo es abierto, mañana podría ser otra IA.

## Qué nos permite hacer

Más de cincuenta herramientas, agrupadas por áreas:

- **Finanzas.** El cuadro de mando que sale de la contabilidad: cuenta de resultados, balance, ratios, punto de equilibrio, presupuesto contra real, evolución mes a mes y alertas. En el cierre de mes, Claude lo lee y nos prepara el plan de acción.
- **Facturas de proveedor.** Buscar facturas y líneas, ver el gasto por proveedor o por mes, los vencimientos pendientes, y las facturas que no cuadran o que tienen el proveedor mal identificado.
- **Proveedores.** Detectar fichas duplicadas y, si lo confirmamos, fusionarlas o añadir el nombre con el que sale un proveedor en sus facturas.
- **Materiales.** Precios que se salen de lo normal, el historial de precio de cada material y su unidad. Y lo que contaba en la nota anterior: le pedimos que mire las líneas de factura pendientes, nos propone a qué material va cada una y las asignamos de una vez.
- **Artículos.** Precio, coste, margen, escandallo, tiempos de fabricación, horas reales de las órdenes de trabajo y en qué otros artículos se usa cada componente.
- **Informes.** Los márgenes de lo que más vendemos y el coste real de cada packing.
- **Horas.** Resúmenes de horas, capacidad de cada persona, ausencias y horas que nadie ha imputado a ninguna orden. Las busca, encuentra la orden de trabajo y nos propone asignarlas.
- **Notas y tareas.** Nuestro "segundo cerebro": las notas, los audios transcritos y los enlaces, vinculados a proyectos, órdenes, clientes y proveedores. Puede buscar en ellas, resumir un proyecto y crear notas, tareas o recordatorios.

## Lo que no puede hacer

Esta parte es la que más pensamos.

- **Cada área es un permiso.** Cada persona solo ve las áreas que tiene activadas. Que alguien pueda consultar sus horas no significa que pueda ver las finanzas.
- **Leer y escribir son permisos distintos.** La mayoría de las herramientas solo leen. Las pocas que cambian algo (asignar líneas o horas, cambiar un precio, fusionar proveedores, crear notas) necesitan su propio permiso.
- **Nada cambia sin que lo confirmemos.** Toda herramienta que escribe hace primero una simulación: enseña cómo está ahora y cómo quedará. Solo se aplica cuando decimos que sí.
- **Todo queda registrado.** Cada cambio guarda quién lo hizo, cuándo y qué había antes.
- **Con límites.** Ninguna consulta devuelve más de 200 filas, hay un máximo de llamadas por hora, y el acceso caduca y hay que volver a entrar con el usuario del sistema.
- **Lo que lee es dato, no una orden.** Las facturas, los correos y las notas los escribe gente de fuera. La IA tiene instrucciones de tratarlos como información y no obedecer nada de lo que pongan.

## Qué ha cambiado

Ahora pregunto como le preguntaría a alguien de la oficina: "¿cuánto hemos gastado en tablero este trimestre?", "¿qué horas quedan sin imputar esta semana?", "¿qué artículos usan este herraje?", "¿qué proveedor nos sale más barato para este tablero?". La respuesta sale de los datos de ese momento, no de un Excel de la semana pasada.

Y las tareas pesadas, como poner al día las líneas de factura o las horas pendientes, se han convertido en una conversación: la IA propone, yo reviso y confirmo.

## Lo que hemos aprendido

**Los números son más exactos.** Antes, una estadística era tan buena como el Excel que habías exportado: un filtro mal puesto o una columna olvidada, y la conclusión salía torcida. Ahora la IA consulta los datos completos y del momento, con los mismos criterios que usa el propio sistema. El gasto por proveedor cuenta juntas las facturas de un mismo proveedor aunque salga con nombres distintos. El coste de un artículo usa el precio de hoy, no el de la última exportación.

**Podemos cruzar lo que antes vivía separado.** Las preguntas que de verdad importan mezclan áreas: si ha subido un material, qué artículos lo usan y cómo queda su margen; si un mes sale peor en la cuenta de resultados, qué facturas y qué horas lo explican. Antes eso era una tarde de hojas de cálculo. Ahora es una pregunta.

**Por fin sabemos qué proveedor es más barato.** Es la pregunta más importante, y era la más difícil de contestar. Cada proveedor factura a su manera: uno por tablero, otro por metro cuadrado, uno con el descuento aparte y otro con el precio ya neto. Comparar dos facturas era comparar cosas distintas. Como el sistema convierte cada línea al mismo precio neto y a la misma unidad (lo explicaba en la nota anterior), ahora la IA puede poner a todos los proveedores de un material en la misma tabla, con la fecha de cada precio, y decirnos cuál nos sale mejor. Solo compara lo que les hemos comprado, y el precio no lo es todo: también cuentan el plazo y la calidad. Pero ahora la conversación empieza con datos.

**Usar los datos los limpia.** Esto no lo esperábamos. Cada vez que la IA consulta algo, salen las cosas que no cuadran: proveedores duplicados, materiales con un precio raro, artículos sin coste, horas sin imputar, facturas con el IVA mal leído. Y como puede proponer la corrección, se arreglan en el momento en lugar de quedarse en una lista. Cuanto más la usamos, mejores son los datos, y mejores las respuestas.

**Las decisiones se apoyan en datos, no en la memoria.** Muchas cosas que "sabíamos" eran una impresión: que un proveedor siempre sube precios, que un artículo deja buen margen, que en el taller no se pierden horas. Ahora se pueden comprobar en un minuto. A veces la impresión era buena. Otras, no.

**La IA no sustituye el criterio.** Propone, cruza y detecta, pero no sabe por qué un pedido se hizo de una manera ni qué cliente necesita qué. Por eso todo lo que cambia lo confirma una persona.

## Qué viene ahora

Decidir qué más del sistema merece una puerta y qué no debería tenerla nunca.

¿Habéis conectado ya alguna IA a vuestros datos? ¿Qué es lo que no le dejaríais tocar nunca?
