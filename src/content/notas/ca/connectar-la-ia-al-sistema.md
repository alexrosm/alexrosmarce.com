---
key: mcp-sistema
num: "008"
title: Connectar la IA directament al nostre sistema de gestió
lead: Copiar dades del sistema a un xat d'IA era lent i perillós. Ara la IA pregunta directament al nostre sistema, amb permisos i sense poder tocar res sense que ho confirmem.
kind: decision
topic: ia
project: ia-taller
idea: La IA és útil quan pot mirar les teves dades de veritat. Però les ha de veure amb permís i no pot canviar res sola.
draft: false
---

Fem servir IA cada dia al taller. Durant mesos va funcionar així: exportar un Excel del sistema, enganxar-lo al xat, fer la pregunta i copiar la resposta de tornada.

## El problema

Funcionava, però tenia tres pegues.

La primera, el temps: cada pregunta començava buscant i exportant dades. La segona, que la IA treballava amb una foto d'un moment concret, que a la mitja hora ja era vella. I la tercera, la més seriosa: per fer una bona pregunta acabes enganxant molt més del que cal. Costos, hores de persones, factures… Tot això sortia del nostre sistema cap a un xat, sense cap control sobre què es compartia.

I res del que la IA proposava tornava sol al sistema. Si em deia "aquesta línia de factura és tauler de 19 mm", calia anar a la pantalla i assignar-la a mà.

## Les opcions

1. **Continuar copiant i enganxant**, amb compte.
2. **Posar un assistent d'IA dins la nostra aplicació.** És molta feina, i ens lligaria a un sol proveïdor d'IA.
3. **Obrir una porta estàndard perquè la IA consulti el sistema directament**, amb els permisos que decidim.

## Què vam triar

La tercera. Hi ha un estàndard obert per a això, l'MCP (Model Context Protocol). Serveix perquè una IA es connecti a un sistema i faci servir les eines que aquest li ofereix. N'hem fet un per al nostre sistema de gestió. Avui el fem servir amb Claude, des del xat, des de l'ordinador o des de les tasques programades. I com que el protocol és obert, demà podria ser una altra IA.

## Què ens permet fer

Més de cinquanta eines, agrupades per àrees:

- **Finances.** El quadre de comandament que surt de la comptabilitat: compte de resultats, balanç, ràtios, punt d'equilibri, pressupost contra real, evolució mes a mes i alertes. Al tancament de mes, Claude el llegeix i ens prepara el pla d'acció.
- **Factures de proveïdor.** Buscar factures i línies, veure la despesa per proveïdor o per mes, els venciments pendents, i les factures que no quadren o que tenen el proveïdor mal identificat.
- **Proveïdors.** Detectar fitxes duplicades i, si ho confirmem, fusionar-les o afegir el nom amb què surt un proveïdor a les seves factures.
- **Materials.** Preus que surten del normal, l'historial de preu de cada material i la seva unitat. I el que explicava a la nota anterior: li demanem que miri les línies de factura pendents, ens proposa a quin material va cada una i les assignem d'una vegada.
- **Articles.** Preu, cost, marge, escandall, temps de fabricació, hores reals de les ordres de treball i en quins altres articles es fa servir cada component.
- **Informes.** Els marges del que més venem i el cost real de cada packing.
- **Hores.** Resums d'hores, capacitat de cada persona, absències i hores que ningú no ha imputat a cap ordre. Les busca, troba l'ordre de treball i ens proposa assignar-les.
- **Notes i tasques.** El nostre "segon cervell": les notes, els àudios transcrits i els enllaços, vinculats a projectes, ordres, clients i proveïdors. Hi pot buscar, resumir un projecte i crear notes, tasques o recordatoris.

## El que no pot fer

Aquesta és la part que més vam pensar.

- **Cada àrea és un permís.** Cada persona només veu les àrees que té activades. Que algú pugui consultar les seves hores no vol dir que pugui veure les finances.
- **Llegir i escriure són permisos diferents.** La majoria de les eines només llegeixen. Les poques que canvien alguna cosa (assignar línies o hores, canviar un preu, fusionar proveïdors, crear notes) necessiten el seu propi permís.
- **No canvia res sense que ho confirmem.** Tota eina que escriu fa primer una simulació: ensenya com està ara i com quedarà. Només s'aplica quan diem que sí.
- **Tot queda registrat.** Cada canvi desa qui l'ha fet, quan i què hi havia abans.
- **Amb límits.** Cap consulta no retorna més de 200 files, hi ha un màxim de crides per hora, i l'accés caduca i cal tornar a entrar amb l'usuari del sistema.
- **El que llegeix és una dada, no una ordre.** Les factures, els correus i les notes els escriu gent de fora. La IA té instruccions de tractar-los com a informació i no obeir res del que hi posi.

## Què ha canviat

Ara pregunto com ho preguntaria a algú de l'oficina: "quant hem gastat en tauler aquest trimestre?", "quines hores queden sense imputar aquesta setmana?", "quins articles fan servir aquest ferratge?", "quin proveïdor ens surt més barat per a aquest tauler?". La resposta surt de les dades d'aquell moment, no d'un Excel de la setmana passada.

I les feines pesades, com posar al dia les línies de factura o les hores pendents, s'han convertit en una conversa: la IA proposa, jo reviso i confirmo.

## El que hem après

**Els números són més exactes.** Abans, una estadística era tan bona com l'Excel que havies exportat: un filtre mal posat o una columna oblidada, i la conclusió sortia torta. Ara la IA consulta les dades completes i del moment, amb els mateixos criteris que fa servir el sistema. La despesa per proveïdor compta juntes les factures d'un mateix proveïdor encara que surti amb noms diferents. El cost d'un article fa servir el preu d'avui, no el de l'última exportació.

**Podem creuar el que abans vivia separat.** Les preguntes que de veritat importen barregen àrees: si ha pujat un material, quins articles el fan servir i com queda el seu marge; si un mes surt pitjor al compte de resultats, quines factures i quines hores ho expliquen. Abans això era una tarda de fulls de càlcul. Ara és una pregunta.

**Per fi sabem quin proveïdor és més barat.** És la pregunta més important, i era la més difícil de contestar. Cada proveïdor factura a la seva manera: un per tauler, un altre per metre quadrat, un amb el descompte a part i un altre amb el preu ja net. Comparar dues factures era comparar coses diferents. Com que el sistema converteix cada línia al mateix preu net i a la mateixa unitat (ho explicava a la nota anterior), ara la IA pot posar tots els proveïdors d'un material a la mateixa taula, amb la data de cada preu, i dir-nos quin ens surt millor. Només compara el que els hem comprat, i el preu no ho és tot: també compten el termini i la qualitat. Però ara la conversa comença amb dades.

**Fer servir les dades les neteja.** Això no ho esperàvem. Cada vegada que la IA consulta alguna cosa, surten les coses que no quadren: proveïdors duplicats, materials amb un preu estrany, articles sense cost, hores sense imputar, factures amb l'IVA mal llegit. I com que pot proposar la correcció, s'arreglen en el moment en lloc de quedar-se en una llista. Com més la fem servir, millors són les dades, i millors les respostes.

**Les decisions es recolzen en dades, no en la memòria.** Moltes coses que "sabíem" eren una impressió: que un proveïdor sempre puja preus, que un article deixa bon marge, que al taller no es perden hores. Ara es poden comprovar en un minut. De vegades la impressió era bona. D'altres, no.

**La IA no substitueix el criteri.** Proposa, creua i detecta, però no sap per què una comanda es va fer d'una manera ni quin client necessita què. Per això tot el que canvia ho confirma una persona.

## Què ve ara

Decidir què més del sistema mereix una porta i què no n'hauria de tenir mai.

Ja heu connectat alguna IA a les vostres dades? Què és el que no li deixaríeu tocar mai?
