// Datos generales del sitio.
export const site = {
  author: 'Àlex Ros',
  domain: 'alexrosmarce.com',
  place: 'Begues, Barcelona',
  // true enseña el formulario de respuestas al final de cada nota.
  // Debe ir a la par con RESPUESTAS_ON en wrangler.jsonc.
  repliesOn: true,
};

export type Lang = 'es' | 'ca';
export const langs: Lang[] = ['es', 'ca'];

export const ui = {
  es: {
    brand: 'Cuaderno de taller',
    tagline: 'Lo que no sale en los planos.',
    ringsAlt: 'Dibujo de los anillos de crecimiento de un tronco',
    ringsCaption: 'Un cuaderno crece como la madera: por anillos. El de fuera es el de este año.',
    aboutNotebook: 'Sobre el cuaderno',
    stateLong: { 'en-marcha': 'Proyecto en marcha', cerrado: 'Proyecto cerrado' },
    description:
      'Me llamo Àlex y dirijo una carpintería con más de cien años. Aquí apunto lo que decidimos en el taller, lo que nos sale mal y lo que estamos aprendiendo al trabajar con IA.',
    who: 'Quién escribe',
    notes: 'Notas',
    projects: 'Proyectos',
    notesFoot: 'Las notas son mi punto de partida: ideas y cosas que veo que necesito ordenar, clasificar y trabajar antes de resolver. Pueden formar parte de un proyecto más grande o ser, simplemente, pequeñas mejoras para el día a día. No llevan fecha: las corrijo cuando aprendo algo nuevo.',
    idea: 'La idea en una frase',
    partOf: 'Forma parte de',
    linksTo: 'Enlaza con',
    projectNotes: 'Notas de este proyecto',
    noNotes: 'Todavía no hay notas publicadas en este proyecto.',
    whoText:
      'Àlex Ros. Fabrico con madera en Begues, cerca de Barcelona. En el taller investigamos para qué sirve la IA y cómo aplicarla a nuestro día a día.',
    myProjects: 'Mis proyectos',
    rosText: 'Carpintería en Begues',
    circulariText: 'Mobiliario infantil circular',
    opinions: 'Opiniones personales',
    answers: 'Lo que me han contestado',
    onLinkedin: 'Comentar en LinkedIn',
    privacyTitle: 'Privacidad',
    reply: {
      title: '¿Lo ves distinto?',
      intro: 'Tu respuesta me llega a mí y no se publica sola. Si aporta, la añado a la nota.',
      name: 'Nombre',
      role: 'A qué te dedicas (opcional)',
      message: 'Tu respuesta',
      contact: 'Cómo contactarte, por si quiero preguntarte algo (opcional)',
      cite: 'Puedes citarme con mi nombre si añades mi respuesta a la nota.',
      consentBefore: 'He leído la',
      consentLink: 'nota de privacidad',
      consentAfter: ' y acepto que se guarde mi respuesta.',
      send: 'Enviar respuesta',
      ok: 'Recibida. Gracias por tomarte el tiempo.',
      error: 'No se ha podido enviar. Inténtalo de nuevo en un momento.',
      limit: 'Has enviado varias respuestas seguidas. Prueba de nuevo dentro de una hora.',
    },
    howTitle: 'Cómo se hace este cuaderno',
    howText:
      'Las ideas, las decisiones y lo que cuento son míos y del taller. Uso inteligencia artificial para ordenar los textos, traducirlos al catalán y construir esta web. Nada se publica sin que yo lo lea y lo apruebe.',
    back: 'Volver a la portada',
    notFound: 'Esta hoja no existe',
    draft: 'Borrador: no se publica',
    kind: { decision: 'Una decisión', pregunta: 'Una pregunta abierta', reflexion: 'Una reflexión' },
    topic: {
      cuaderno: 'Sobre este cuaderno',
      taller: 'El taller por dentro',
      fabricar: 'Fabricar para otros',
      ia: 'IA en el taller',
      circulari: 'Circulari',
      dia: 'Día a día',
    },
    state: { 'en-marcha': 'En marcha', cerrado: 'Cerrado' },
    noteCount: (n: number) => (n === 1 ? '1 nota' : `${n} notas`),
    latest: 'Lo último',
    allNotes: 'Todas las notas',
    seeAll: (n: number) => `Ver las ${n} notas →`,
    byProject: 'Por proyecto',
    byTopic: 'Por tema',
    looseNotes: 'Fuera de los proyectos',
    indexFoot: 'Las notas de cada proyecto van en orden: se pueden leer como una historia.',
    topicLabel: 'Tema',
    otherTopics: 'Otros temas',
    stepOf: (n: number, total: number) => `Nota ${n} de ${total} del proyecto`,
    prevStep: 'Nota anterior del proyecto',
    nextStep: 'Nota siguiente del proyecto',
    readInOrder: 'En orden, de la primera a la última: se pueden leer como una historia.',
    now: 'Ahora',
  },
  ca: {
    brand: 'Quadern de taller',
    tagline: 'El que no surt als plànols.',
    ringsAlt: 'Dibuix dels anells de creixement d’un tronc',
    ringsCaption: 'Un quadern creix com la fusta: per anells. El de fora és el d’aquest any.',
    aboutNotebook: 'Sobre el quadern',
    stateLong: { 'en-marcha': 'Projecte en marxa', cerrado: 'Projecte tancat' },
    description:
      'Em dic Àlex i dirigeixo una fusteria amb més de cent anys. Aquí apunto el que decidim al taller, el que ens surt malament i el que anem aprenent treballant amb IA.',
    who: 'Qui escriu',
    notes: 'Notes',
    projects: 'Projectes',
    notesFoot: 'Les notes són el meu punt de partida: idees i coses que veig que necessito ordenar, classificar i treballar abans de resoldre. Poden formar part d’un projecte més gran o ser, simplement, petites millores per al dia a dia. No porten data: les corregeixo quan aprenc alguna cosa nova.',
    idea: 'La idea en una frase',
    partOf: 'Forma part de',
    linksTo: 'Enllaça amb',
    projectNotes: 'Notes d’aquest projecte',
    noNotes: 'Encara no hi ha notes publicades en aquest projecte.',
    whoText:
      'Àlex Ros. Fabrico amb fusta a Begues, a prop de Barcelona. Al taller investiguem per a què serveix la IA i com aplicar-la al nostre dia a dia.',
    myProjects: 'Els meus projectes',
    rosText: 'Fusteria a Begues',
    circulariText: 'Mobiliari infantil circular',
    opinions: 'Opinions personals',
    answers: 'El que m’han contestat',
    onLinkedin: 'Comentar a LinkedIn',
    privacyTitle: 'Privacitat',
    reply: {
      title: 'Ho veus diferent?',
      intro: 'La teva resposta m’arriba a mi i no es publica sola. Si aporta, l’afegeixo a la nota.',
      name: 'Nom',
      role: 'A què et dediques (opcional)',
      message: 'La teva resposta',
      contact: 'Com contactar-te, per si et vull preguntar alguna cosa (opcional)',
      cite: 'Em pots citar amb el meu nom si afegeixes la meva resposta a la nota.',
      consentBefore: 'He llegit la',
      consentLink: 'nota de privacitat',
      consentAfter: ' i accepto que es desi la meva resposta.',
      send: 'Enviar resposta',
      ok: 'Rebuda. Gràcies per dedicar-hi el temps.',
      error: 'No s’ha pogut enviar. Torna-ho a provar d’aquí a un moment.',
      limit: 'Has enviat diverses respostes seguides. Torna-ho a provar d’aquí a una hora.',
    },
    howTitle: 'Com es fa aquest quadern',
    howText:
      'Les idees, les decisions i el que explico són meves i del taller. Faig servir intel·ligència artificial per ordenar els textos, traduir-los al castellà i construir aquesta web. No es publica res sense que jo ho llegeixi i ho aprovi.',
    back: 'Tornar a la portada',
    notFound: 'Aquest full no existeix',
    draft: 'Esborrany: no es publica',
    kind: { decision: 'Una decisió', pregunta: 'Una pregunta oberta', reflexion: 'Una reflexió' },
    topic: {
      cuaderno: 'Sobre aquest quadern',
      taller: 'El taller per dins',
      fabricar: 'Fabricar per a altres',
      ia: 'IA al taller',
      circulari: 'Circulari',
      dia: 'Dia a dia',
    },
    state: { 'en-marcha': 'En marxa', cerrado: 'Tancat' },
    noteCount: (n: number) => (n === 1 ? '1 nota' : `${n} notes`),
    latest: 'El més recent',
    allNotes: 'Totes les notes',
    seeAll: (n: number) => `Veure les ${n} notes →`,
    byProject: 'Per projecte',
    byTopic: 'Per tema',
    looseNotes: 'Fora dels projectes',
    indexFoot: 'Les notes de cada projecte van en ordre: es poden llegir com una història.',
    topicLabel: 'Tema',
    otherTopics: 'Altres temes',
    stepOf: (n: number, total: number) => `Nota ${n} de ${total} del projecte`,
    prevStep: 'Nota anterior del projecte',
    nextStep: 'Nota següent del projecte',
    readInOrder: 'En ordre, de la primera a l’última: es poden llegir com una història.',
    now: 'Ara',
  },
};

export const homePath = (lang: Lang) => (lang === 'es' ? '/' : '/ca/');
export const notePath = (lang: Lang, slug: string) =>
  lang === 'es' ? `/notas/${slug}/` : `/ca/notes/${slug}/`;
export const projectPath = (lang: Lang, slug: string) =>
  lang === 'es' ? `/proyectos/${slug}/` : `/ca/projectes/${slug}/`;
export const notesPath = (lang: Lang) => (lang === 'es' ? '/notas/' : '/ca/notes/');
export const topicPath = (lang: Lang, topic: string) =>
  lang === 'es' ? `/temas/${topic}/` : `/ca/temes/${topic}/`;
export const topics = ['taller', 'fabricar', 'dia', 'ia', 'circulari', 'cuaderno'] as const;
export const howPath = (lang: Lang) => (lang === 'es' ? '/como-se-hace/' : '/ca/com-es-fa/');
export const privacyPath = (lang: Lang) => (lang === 'es' ? '/privacidad/' : '/ca/privacitat/');
