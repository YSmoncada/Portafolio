export interface Project {
  titulo: string;
  descripcion: string;
  categoria: "web" | "app" | "herramienta";
  tecnologias: string[];
  demoUrl: string;
  repoUrl: string;
  imagen?: string;
}

export const projects: Project[] = [
  {
    titulo: "NoxOS",
    descripcion:
      "Ecosistema móvil multiplataforma para la gestión operativa en tiempo real de discotecas y centros nocturnos, digitalizando el flujo de pedidos y servicios.",
    categoria: "web",
    tecnologias: ["React Native", "Expo Go", "TypeScript", "Python", "MongoDB"],
    demoUrl: "https://mandala-frontend.onrender.com/login",
    repoUrl: "https://github.com/YSmoncada/MANDALA-NUEVO",
    imagen: "/images/mandala-login.png",
  },
  {
    titulo: "Gestor de Tareas",
    descripcion:
      "Aplicación web para organizar tareas diarias con filtros por prioridad y almacenamiento local.",
    categoria: "web",
    tecnologias: ["Astro", "TypeScript", "CSS"],
    demoUrl: "#",
    repoUrl: "#",
  },
  {
    titulo: "Clima en Tiempo Real",
    descripcion:
      "Consulta el pronóstico del tiempo de cualquier ciudad usando una API pública.",
    categoria: "app",
    tecnologias: ["JavaScript", "API REST", "CSS"],
    demoUrl: "#",
    repoUrl: "#",
  },
  {
    titulo: "Generador de Contraseñas",
    descripcion:
      "Herramienta rápida para crear contraseñas seguras con longitud y caracteres personalizables.",
    categoria: "herramienta",
    tecnologias: ["HTML", "TypeScript", "Seguridad"],
    demoUrl: "#",
    repoUrl: "#",
  },
];
