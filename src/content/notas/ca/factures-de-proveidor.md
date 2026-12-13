---
key: facturas-proveedor
num: "007"
title: Les factures de proveïdor ja no es teclegen
lead: Cada factura de proveïdor es teclejava a mà per a la comptabilitat i no servia per a res més. Ara es llegeix sola i alimenta els costos, la tresoreria i l'ERP.
kind: decision
topic: dia
project: sistema-gestion
idea: Una factura ben llegida una vegada serveix per a quatre coses. Però no tot el que llegeix la IA pot passar sol.
draft: false
---

En un taller entren moltes factures de proveïdor: taulers, ferratge, vernís, cantells, transport. Durant anys, cada una feia el mateix camí: arribava per correu, algú l'obria i la teclejava al programa de comptabilitat.

## El problema

Teclejar una factura és lent, però no és el pitjor. El pitjor és que, un cop teclejada, es quedava a la comptabilitat i no servia per a res més.

El preu del tauler que acabava de pujar no arribava a la fitxa del material. Així que l'escandall dels mobles es continuava calculant amb el preu vell. Els venciments s'apuntaven a part, o no s'apuntaven, i per saber quants diners hi havia d'haver al banc la setmana següent calia fer el compte a mà.

I en fusteria el preu d'un material gairebé mai no ve igual. Un tauler es pot facturar per tauler o per metre quadrat, amb el preu de tarifa i el descompte a part o amb el preu ja net, i hi ha proveïdors que posen l'IVA dins la mateixa línia. La fusta massissa va per metre cúbic. I el mateix material, del mateix proveïdor, té preus diferents segons la mida del tauler. Per saber quant ens costa de veritat un metre quadrat, cada factura s'havia de repassar i fer el compte.

Teníem la mateixa informació a tres llocs, i cap no estava al dia.

## Les opcions

1. **Continuar teclejant i ser més disciplinats.** És el de sempre, i sempre falla la setmana de més feina.
2. **Un programa de lectura de factures dels que es venen.** Llegeix bé la capçalera de la factura, però no sap què és "tauler DM 19 mm" a la nostra llista de materials.
3. **Que el nostre sistema intern llegeixi la factura amb IA i la faci servir per a tot el que necessitem.**

## Què vam triar

La tercera. Ara la factura es llegeix una vegada i serveix per a quatre coses.

### 1. Llegir-la

El sistema mira la bústia de factures unes quantes vegades al dia i llegeix cada PDF amb IA: proveïdor, número, data, bases, IVA, línies i condicions de pagament.

La IA llegeix bé, però les factures enganyen. Hi ha proveïdors que posen l'IVA dins l'import de cada línia, d'altres que donen les mides en centímetres i d'altres en mil·límetres, i files d'"Albarà…" que semblen línies i no ho són. Per això, abans de desar la factura, el sistema fa unes comprovacions: que les línies sumin la base, que peces per mides donin els metres facturats i que els albarans no comptin com a articles. Si alguna cosa no quadra, la corregeix o la marca per revisar.

Si el proveïdor no existeix, no es crea sol. La factura queda pendent fins que algú diu de qui és. Així evitem tenir el mateix proveïdor tres vegades amb noms diferents.

### 2. Les línies: cada una amb el seu material

Aquí hi ha el que té més valor. Cada línia de la factura s'assigna a un material de la nostra fitxa. El sistema proposa el candidat amb les paraules de la descripció (i els sinònims de l'ofici), el gruix, la mida del tauler i el proveïdor habitual. Si un gruix no coincideix, el descarta.

Després cal unificar el preu. Nosaltres desem els taulers en euros per metre quadrat, que és el que consumeix l'escandall. El sistema no es refia del preu unitari que posa la factura, que sovint és el de tarifa: parteix sempre de l'import real de la línia dividit per la quantitat. Si la línia va per taulers, llegeix les mides (de la descripció o de la fitxa) i ho passa a metres quadrats.

Cada mida de tauler té el seu propi preu, per metre quadrat i per tauler. L'escandall en fa servir un de sol: la mitjana dels últims preus de cada mida, ponderada pels metres quadrats que n'hem comprat de cada una els últims mesos. Si comprem sobretot la mida gran, pesa més.

I el més important: **un preu no passa sol a la fitxa si no és fiable.** Només s'aplica automàticament quan la regla que identifica el material és clara, la factura quadra amb la seva base i el preu nou no s'allunya gaire de l'anterior. En els taulers, el sistema calcula i proposa el preu, però el confirma una persona. Tot el que no passa va a una llista de revisió, amb el motiu. Quan un preu canvia, el cost de tots els mobles que fan servir aquell material es torna a calcular sol.

### 3. Els venciments, a l'acte

La IA també llegeix les condicions de pagament. Si la factura diu "a 30 dies", calcula la data. Si diu "50 % a 30 i 50 % a 60", crea dos venciments. Cada proveïdor té la seva forma de pagament habitual: transferència, rebut domiciliat…

Així, en el moment que entra la factura, ja és al quadre de venciments. Sabem quins rebuts es carregaran sols cada dia i quant hi ha d'haver al compte. La previsió de tresoreria surt d'aquí, i podem simular què passa si un pagament es fa un altre dia. Quan arriba l'extracte del banc, l'importem i els càrrecs es casen amb els venciments per marcar-los com a pagats.

### 4. Exportar-la a l'ERP

La comptabilitat la continuem portant al nostre programa de sempre. Ara no es tecleja: se seleccionen les factures pendents i es genera un fitxer amb el format que el programa importa, amb una fila per cada tipus d'IVA. Cada factura queda marcada com a exportada, i hi ha un historial d'exportacions per no passar mai la mateixa dues vegades.

## El que hi hem guanyat

Gestionem unes 90 factures de proveïdor al mes. Abans hi dedicàvem prop d'una hora al dia: teclejar-les, repassar preus i comprovar que tot quadrés. Ara, revisar el que el sistema ha deixat pendent i exportar a la comptabilitat ens porta una hora cada dues setmanes.

Però el temps no és l'únic. El que més ha canviat és que el cost dels mobles està al dia i que sabem quins pagaments vénen sense haver-ho de preguntar.

## El que encara no està resolt

El que encara es resisteix són les línies que cap regla reconeix, sobretot de proveïdors nous. Aquestes continuen necessitant una persona, que en assignar-les les pot deixar desades com a regla per a la propera vegada.

Per no anar una per una, hem connectat el nostre sistema amb Claude. Li demanem que miri les assignacions pendents, i ell busca a quin material correspon cada línia i ens proposa el canvi. No s'aplica res fins que ho confirmem, i tot queda registrat. Així aprofitem per posar al dia d'una vegada totes les línies pendents.

Com ho feu vosaltres amb les factures de proveïdor? Les teclegeu, o ja us les llegeix algú?
