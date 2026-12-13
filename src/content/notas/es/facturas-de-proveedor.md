---
key: facturas-proveedor
num: "007"
title: Las facturas de proveedor ya no se teclean
lead: Cada factura de proveedor se tecleaba a mano para la contabilidad y no servía para nada más. Ahora se lee sola y alimenta los costes, la tesorería y el ERP.
kind: decision
topic: dia
project: sistema-gestion
idea: Una factura bien leída una vez sirve para cuatro cosas. Pero no todo lo que lee la IA puede pasar solo.
draft: false
---

En un taller entran muchas facturas de proveedor: tableros, herrajes, barniz, cantos, transporte. Durante años, cada una hacía el mismo camino: llegaba por correo, alguien la abría y la tecleaba en el programa de contabilidad.

## El problema

Teclear una factura es lento, pero no es lo peor. Lo peor es que, una vez tecleada, se quedaba en la contabilidad y no servía para nada más.

El precio del tablero que acababa de subir no llegaba a la ficha del material. Así que el escandallo de los muebles seguía calculándose con el precio viejo. Los vencimientos se apuntaban aparte, o no se apuntaban, y para saber cuánto dinero tenía que haber en el banco la semana siguiente había que hacer la cuenta a mano.

Y en carpintería el precio de un material casi nunca viene igual. Un tablero se puede facturar por tablero o por metro cuadrado, con el precio de tarifa y el descuento aparte o con el precio ya neto, y hay proveedores que meten el IVA dentro de la misma línea. La madera maciza va por metro cúbico. Y el mismo material, del mismo proveedor, tiene precios distintos según la medida del tablero. Para saber cuánto nos cuesta de verdad un metro cuadrado, cada factura había que repasarla y hacer la cuenta.

Teníamos la misma información en tres sitios, y ninguno estaba al día.

## Las opciones

1. **Seguir tecleando y ser más disciplinados.** Es lo de siempre, y siempre falla en la semana de más trabajo.
2. **Un programa de lectura de facturas de los que venden.** Lee bien la cabecera de la factura, pero no sabe qué es "tablero DM 19 mm" en nuestra lista de materiales.
3. **Que nuestro sistema interno lea la factura con IA y la use para todo lo que necesitamos.**

## Qué elegimos

La tercera. Ahora la factura se lee una vez y sirve para cuatro cosas.

### 1. Leerla

El sistema mira el buzón de facturas varias veces al día y lee cada PDF con IA: proveedor, número, fecha, bases, IVA, líneas y condiciones de pago.

La IA lee bien, pero las facturas engañan. Hay proveedores que meten el IVA dentro del importe de cada línea, otros que dan las medidas en centímetros y otros en milímetros, y filas de "Albarán…" que parecen líneas y no lo son. Por eso, antes de guardar la factura, el sistema hace unas comprobaciones: que las líneas sumen la base, que piezas por medidas den los metros facturados y que los albaranes no cuenten como artículos. Si algo no cuadra, lo corrige o lo marca para revisar.

Si el proveedor no existe, no se crea solo. La factura queda pendiente hasta que alguien dice de quién es. Así evitamos tener el mismo proveedor tres veces con nombres distintos.

### 2. Las líneas: cada una con su material

Aquí está lo que más valor tiene. Cada línea de la factura se asigna a un material de nuestra ficha. El sistema propone el candidato con las palabras de la descripción (y los sinónimos del oficio), el grosor, la medida del tablero y el proveedor habitual. Si un grosor no coincide, lo descarta.

Después hay que unificar el precio. Nosotros guardamos los tableros en euros por metro cuadrado, que es lo que consume el escandallo. El sistema no se fía del precio unitario que pone la factura, que a menudo es el de tarifa: parte siempre del importe real de la línea dividido entre la cantidad. Si la línea va por tableros, lee las medidas (de la descripción o de la ficha) y lo pasa a metros cuadrados.

Cada medida de tablero tiene su propio precio, por metro cuadrado y por tablero. El escandallo usa uno solo: la media de los últimos precios de cada medida, ponderada por los metros cuadrados que hemos comprado de cada una en los últimos meses. Si compramos sobre todo la medida grande, pesa más.

Y lo más importante: **un precio no pasa solo a la ficha si no es fiable.** Solo se aplica automáticamente cuando la regla que identifica el material es clara, la factura cuadra con su base y el precio nuevo no se aleja demasiado del anterior. En los tableros, el sistema calcula y propone el precio, pero lo confirma una persona. Todo lo que no pasa va a una lista de revisión, con el motivo. Cuando un precio cambia, el coste de todos los muebles que usan ese material se vuelve a calcular solo.

### 3. Los vencimientos, al momento

La IA también lee las condiciones de pago. Si la factura dice "a 30 días", calcula la fecha. Si dice "50 % a 30 y 50 % a 60", crea dos vencimientos. Cada proveedor tiene su forma de pago habitual: transferencia, recibo domiciliado…

Así, en el momento en que entra la factura, ya está en el cuadro de vencimientos. Sabemos qué recibos se cargarán solos cada día y cuánto tiene que haber en la cuenta. La previsión de tesorería sale de ahí, y podemos simular qué pasa si un pago se hace otro día. Cuando llega el extracto del banco, lo importamos y los cargos se casan con los vencimientos para marcarlos como pagados.

### 4. Exportarla al ERP

La contabilidad la seguimos llevando en nuestro programa de siempre. Ahora no se teclea: se seleccionan las facturas pendientes y se genera un archivo con el formato que el programa importa, con una fila por cada tipo de IVA. Cada factura queda marcada como exportada, y hay un historial de exportaciones para no pasar nunca la misma dos veces.

## Lo que hemos ganado

Gestionamos unas 90 facturas de proveedor al mes. Antes se iba cerca de una hora al día en teclearlas, repasar precios y comprobar que todo cuadrara. Ahora, revisar lo que el sistema ha dejado pendiente y exportar a la contabilidad nos lleva una hora cada dos semanas.

Pero el tiempo no es lo único. Lo que más ha cambiado es que el coste de los muebles está al día y que sabemos qué pagos vienen sin tener que preguntarlo.

## Lo que aún no está resuelto

Lo que todavía se resiste son las líneas que ninguna regla reconoce, sobre todo de proveedores nuevos. Esas siguen necesitando a una persona, que al asignarlas puede dejarlas guardadas como regla para la próxima vez.

Para no ir una a una, hemos conectado nuestro sistema con Claude. Le pedimos que mire las asignaciones pendientes, y él busca a qué material corresponde cada línea y nos propone el cambio. Nada se aplica hasta que lo confirmamos, y todo queda registrado. Así aprovechamos para poner al día de una vez todas las líneas pendientes.

¿Cómo lo hacéis vosotros con las facturas de proveedor? ¿Las tecleáis, o ya las lee alguien por vosotros?
