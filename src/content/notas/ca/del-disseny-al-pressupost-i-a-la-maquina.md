---
key: diseno-presupuesto-maquina
num: "009"
title: Del disseny al pressupost i a la màquina, sense tornar a dibuixar
lead: Un moble es dibuixava tres vegades, per al pressupost, per al taller i per a la CNC. Estem fent que es dibuixi una sola vegada.
kind: decision
topic: fabricar
project: sistema-gestion
estado: en-curso
idea: Si el pressupost, els plànols i el programa de la màquina surten del mateix dibuix, no es poden contradir.
draft: false
---

Les peticions de pressupost arriben de moltes maneres: un correu, un PDF amb plànols, unes fotos, de vegades un fitxer 3D. Per pressupostar calia treure a mà l'especejament, calcular el tauler i els cantells i estimar les hores. Si el client acceptava, el moble es tornava a dibuixar per al taller. I després, una altra vegada per programar la CNC.

## El problema

Dibuixàvem el mateix moble tres vegades. Cada vegada costava hores, i cada vegada podia sortir una mica diferent. Si el pressupost comptava uns metres de cantell i al taller en sortien uns altres, ningú no se n'adonava fins al final.

## Què volem

Un sol dibuix del qual surti tot: l'especejament, el pressupost, els plànols de fabricació i el programa de la màquina. Si canvia el dibuix, canvia tot alhora.

No ho estem fent de cop. Aquesta nota la vaig completant a mesura que avancem.

## El que hem fet fins ara

### 1. Un pressupostador que llegeix la petició

La IA llegeix la petició i el que porta adjunt (descripció, PDF, fotos, 3D) i proposa, per a cada element, l'especejament, les operacions, les compres i els auxiliars. Cada màquina del taller té el seu cost per hora, el seu temps de preparació i el seu rendiment, i el pressupost es calcula per a diverses quantitats: la preparació es reparteix entre les unitats.

**Problema.** La IA proposava bé quines peces hi havia, però s'inventava els metres i els minuts.

**Decisió.** La IA proposa què hi ha; el cost el calcula el sistema, amb regles fixes. El tall i el cantejat es calculen sempre amb els metres de l'especejament, mai amb el que escriu la IA. Només val un valor a mà si el posa una persona. I el que no encaixa amb el nostre catàleg de materials i màquines queda marcat com a estimació, perquè es vegi.

### 2. Ajuntar dues eines en una

Teníem un cotitzador a part i un optimitzador de tall dins del sistema. Els vam ajuntar. L'aprofitament del tauler va passar al pressupostador: respecta la veta, només gira una peça si es pot, i tria la mida de tauler que surt més barata, no només la que deixa menys retall. L'optimitzador vell el vam retirar.

### 3. Un dissenyador d'armaris i cuines

Per no dependre que la IA interpreti uns plànols, vam fer un dissenyador propi. El moble es dibuixa per mòduls i espais: es divideixen, s'hi posen prestatges fixos, portes i calaixos. D'aquí surt l'especejament, i aquest especejament és l'única font per a la vista 3D i per al pressupost.

També avisa d'errors de construcció abans de fabricar: un prestatge massa llarg que es corbarà, una porta massa gran, una peça que no cap al tauler.

**Canvi de disseny.** Al principi, els mòduls d'un armari compartien els laterals. Vam passar a mòduls independents, cadascun amb els seus dos laterals. Els dissenys antics continuen funcionant com estaven.

Després, amb feines reals, van anar sortint casos que el dissenyador no sabia fer: mòduls cecs per als racons, fronts que tapen el cantell d'un prestatge fix, o el fons muntat en regata en lloc de solapat.

### 4. Del disseny al taller

Cada ferratge (frontisses, guies, tiradors, unions) porta el seu model de mecanitzat. Amb això, el sistema col·loca els forats i les regates a cada peça. Del mateix disseny surt el paquet de fabricació: especejament amb codis, mecanitzats de cada peça, plànols de tall, compres i vistes, en PDF i en DXF. Com que surt del mateix càlcul que el pressupost, no es poden contradir.

### 5. El programa de la CNC

L'últim pas és que el sistema escrigui directament el programa de la nostra CNC.

**Decisió.** Començar només pels forats, a les cares i als cantells. Les regates i els fresats vindran després.

Per no inventar el format, el sistema parteix de programes reals de la nostra màquina i només en canvia les posicions, les mides i les broques. Hem preparat tres peces de prova: forats a la cara de dalt, als quatre cantells i a la cara de sota.

**Problema obert.** La cara de sota. No teníem cap programa real amb forats per sota, així que és el cas del qual estem menys segurs: pot sortir en mirall.

## El que falta

Provar les peces a la màquina, comprovar la cara de sota i afegir-hi les regates. Quan ho tinguem, ho apuntaré aquí.

Quantes vegades dibuixeu vosaltres el mateix moble abans que arribi a la màquina?
