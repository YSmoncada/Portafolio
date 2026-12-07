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
];
