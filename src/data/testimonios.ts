/**
 * Testimonios reales de clientes, con su permiso. Mientras la lista esté vacía, la sección no se
 * muestra. Nunca inventar ni usar citas de ejemplo.
 *
 * Ejemplo de forma (no es real):
 * { cita: "Una frase corta del cliente.", nombre: "Nombre Apellido", cargo: "Cargo", empresa: "Empresa" }
 */
export type Testimonio = {
  cita: string;
  nombre: string;
  cargo: string;
  empresa: string;
};

export const TESTIMONIOS: Testimonio[] = [];

/** Link a la ficha de Google con las reseñas. Vacío = no se muestra. */
export const RESENAS_GOOGLE_URL = "";
