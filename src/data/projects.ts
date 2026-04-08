import type { Project } from "./types";

export const projects: Project[] = [
  {
    title: "Funzo",
    description: {
      es: "Funzo es una librería completa para usar unions en C#. Por defecto, incluye los tipos Result y Option, así como source generators para crear tipos dedicados a los conceptos de negocio.",
      en: "Funzo is a fully featured library to use union types in C#. By default, it has the Result and Option types and source generators in order to have dedicated types for your business concepts.",
    },
    tags: ["C#"],
    githubUrl: "https://github.com/alejandro-sb/funzo",
    featured: true,
  },
  {
    title: "Sorse",
    description: {
      es: "Sorse es un pequeño helper creado para usar en Funzo. Permite definir source generators con una interfaz fluida, sin necesidad de concatenar strings manualmente.",
      en: "Sorse is a little helper created just to use in Funzo. It allows you to define Source generated content with a fluent interface so you don't have to concatenate strings manually",
    },
    tags: ["C#"],
    githubUrl: "https://github.com/alejandro-sb/Sorse",
    featured: true,
  },
  {
    title: "Join PDF utility",
    description: {
      es: "Una pequeña utilidad para unir PDFs de forma local, sin necesidad de subir los documentos a internet.",
      en: "Small and dirty utility created to join PDFs locally, without uploading documents to the internet. ",
    },
    tags: ["Vue", "TypeScript"],
    githubUrl: "https://github.com/alejandro-sb/joinpdf",
    demoUrl: "https://alejandro-sb.github.io/joinpdf/",
    featured: true,
  },
];
