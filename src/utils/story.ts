// Expediente N.° 001 — la confesión que se convirtió en otra cosa.
// Cada nodo es una escena; las escenas con `choices` dejan elegir, las que
// tienen `ending` cierran una rama (real o no).

export interface StoryChoice {
  label: string;
  next: string;
}

export interface SceneNode {
  kind: "scene";
  id: string;
  title?: string;
  paragraphs: string[];
  choices: StoryChoice[];
}

export interface EndingNode {
  kind: "ending";
  id: string;
  title: string;
  paragraphs: string[];
  isReal: boolean;
  replayLabel: string;
  replayTo: string;
}

export type StoryNode = SceneNode | EndingNode;

export const START_NODE = "intro";

export const STORY: Record<string, StoryNode> = {
  intro: {
    kind: "scene",
    id: "intro",
    paragraphs: [
      "Estado: CERRADO. Clasificación: «no es vergonzoso, lo juro».",
      "Lo que sigue es la reconstrucción de un evento ocurrido en algún punto de 2026. Editado para proteger identidades y, siendo sinceros, también egos.",
      "¿Acceder al expediente?",
    ],
    choices: [{ label: "📂 Abrir expediente", next: "chapter1" }],
  },

  chapter1: {
    kind: "scene",
    id: "chapter1",
    title: "Capítulo 1 — La Operación",
    paragraphs: [
      "Nuestro sujeto —llamémoslo «X»; cualquier parecido con quien escribió este código es pura coincidencia— invirtió varias semanas en construir una página entera para confesar lo que sentía. Animaciones, una luna de fondo, un temporizador, hasta un panel de administrador que, siendo honestos, nadie pidió.",
      "Proyecto terminado. Solo faltaba usarlo. ¿Qué hizo X con su obra de ingeniería?",
    ],
    choices: [
      { label: "Enviar el enlace y esperar en absoluto silencio", next: "pathLink" },
      { label: "Decirlo en persona, como en las películas viejas", next: "pathPersona" },
    ],
  },

  pathLink: {
    kind: "scene",
    id: "pathLink",
    paragraphs: [
      "X revisó el celular cada cuatro minutos. El contador de visitas seguía en cero. La ansiedad subió al cien por ciento.",
      "Justo cuando estaba a punto de borrar el proyecto entero... decidió que era mejor decirlo cara a cara. (Algo de valor debía quedar todavía.)",
    ],
    choices: [{ label: "Continuar", next: "chapter2" }],
  },

  pathPersona: {
    kind: "scene",
    id: "pathPersona",
    paragraphs: [
      "Sin enlaces. Sin emojis de por medio. Cara a cara — como se hacían estas cosas antes de que existieran apps específicamente diseñadas para evitarlo. (Irónicamente, X ya tenía una.)",
    ],
    choices: [{ label: "Continuar", next: "chapter2" }],
  },

  chapter2: {
    kind: "scene",
    id: "chapter2",
    title: "Capítulo 2 — El Momento",
    paragraphs: [
      "Y entonces, con el corazón sonando como motor de avión, X lo dijo. Directo. Sin guion preparado, sin luna de fondo, sin botón de «revelar mensaje».",
      "¿Cómo crees que terminó esto?",
    ],
    choices: [
      { label: "Con un «sí» de película, confeti incluido", next: "endingFantasy" },
      { label: "Con un «no, prefiero que sigamos siendo amigos», dicho con honestidad", next: "endingReal" },
      { label: "Con un silencio incómodo de tres meses", next: "endingDrama" },
    ],
  },

  endingFantasy: {
    kind: "ending",
    id: "endingFantasy",
    title: "Final A — La Fantasía",
    paragraphs: [
      "Buena escena: confeti, música de fondo, los dos corriendo en cámara lenta hacia el atardecer.",
      "...No. Esa película no se filmó. Inténtalo otra vez — esta vez sin banda sonora imaginaria.",
    ],
    isReal: false,
    replayLabel: "Reescribir la historia",
    replayTo: "chapter2",
  },

  endingDrama: {
    kind: "ending",
    id: "endingDrama",
    title: "Final C — El Drama Innecesario",
    paragraphs: [
      "Tres meses de silencio, mensajes a medio escribir, indirectas en redes, el clásico «en línea hace 2 minutos»...",
      "Dramático, sí. Pero tampoco fue así. La realidad fue más rápida y, para ser justos, bastante más amable que esto.",
    ],
    isReal: false,
    replayLabel: "Reescribir la historia",
    replayTo: "chapter2",
  },

  endingReal: {
    kind: "ending",
    id: "endingReal",
    title: "Final real — Lo que en verdad pasó",
    paragraphs: [
      "Y así fue: directo, honesto, sin rodeos — «no, prefiero que sigamos siendo amigos».",
      "Ni el mejor escenario ni el peor: simplemente la verdad, dicha de frente. Eso, para que conste, también es de admirar.",
      "X agradeció la sinceridad (en serio) y, en lugar de borrar esta página y fingir que nunca existió, hizo lo más razonable del mundo: la reconvirtió en ESTO que acabas de leer.",
      "Sí — llegaste hasta el final del expediente... que resulta ser exactamente el mismo lugar donde empezó todo.",
      "📁 CASO CERRADO. ARCHIVO RECICLADO. Bienvenido a la v2.0.",
    ],
    isReal: true,
    replayLabel: "Volver a abrir el expediente",
    replayTo: "intro",
  },
};
