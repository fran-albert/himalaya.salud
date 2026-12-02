export type Novedad = {
  version: string;
  /** Mes de publicación, en formato AAAA-MM. */
  month: string;
  title: string;
  items: string[];
  /** Aclaración corta, por ejemplo si todavía no salió en una de las tiendas. */
  note?: string;
};

// Una entrada por versión publicada de la app, la más nueva primero.
export const novedades: Novedad[] = [
  {
    version: "1.0.4",
    month: "2026-11",
    title: "Contratá SOS Protegete por tu cuenta",
    items: [
      "Ahora podés contratar SOS Protegete por tu cuenta: creás tu cuenta, elegís el plan mensual o anual y activás tu botón de emergencia.",
      "Antes de pagar ves todo lo que incluye el plan.",
      "Si salís de la app, a los 15 segundos vuelve a abrir en Inicio, con el botón a mano.",
      "«Mi cuenta» quedó más ordenada.",
    ],
  },
  {
    version: "1.0.3",
    month: "2026-11",
    title: "Llamá al 107 o al 911 desde el SOS",
    items: [
      "Apenas tocás el botón SOS, podés llamar al 107 o al 911. Si llamás, el aviso a tus contactos sale en el momento.",
      "Podés compartir todos tus estudios juntos, en un solo PDF.",
    ],
  },
  {
    version: "1.0.2",
    month: "2026-11",
    title: "El botón SOS, en la pantalla de tu teléfono",
    items: [
      "Podés poner el botón SOS en la pantalla de inicio del teléfono y usarlo sin abrir la app.",
      "Si pasaron unos minutos, la app vuelve a abrir en Inicio, con el botón a mano.",
    ],
  },
  {
    version: "1.0.1",
    month: "2026-11",
    title: "Ayuda más fácil de recorrer",
    items: ["Las preguntas frecuentes de la app ahora están ordenadas por tema."],
  },
  {
    version: "1.0",
    month: "2026-11",
    title: "Llegó SOS Protegete",
    items: [
      "Botón SOS: con un toque, la app llama y manda WhatsApp a tus contactos con tu ubicación.",
      "Ficha de emergencia, estudios y mediciones guardados en tu teléfono.",
      "Disponible en App Store y Google Play.",
    ],
  },
];

const MONTHS = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

export function formatNovedadMonth(month: string): string {
  const [year, monthNumber] = month.split("-");
  const name = MONTHS[Number(monthNumber) - 1];
  if (!name || !year) return month;
  return `${name.charAt(0).toUpperCase()}${name.slice(1)} de ${year}`;
}
