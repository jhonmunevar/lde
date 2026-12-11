/* ==========================================================
   CONFIGURACIÓN DE LA CAMPAÑA — Lechonería del Espinal
   Edita SOLO este archivo para precios e IDs de medición.
   ========================================================== */
window.LDE = {
  telefono: "3112815634",          // número para llamadas
  whatsapp: "573338110599",        // WhatsApp del chatbot (las llamadas siguen al 311)

  /* PRECIOS — reemplaza null por el valor en pesos (ej. 420000).
     Si un precio queda en null, la página muestra "Cotiza por WhatsApp". */
  precios: [
    { porciones: 20,  precio: 240000 },
    { porciones: 30,  precio: 280000 },
    { porciones: 40,  precio: 340000 },
    { porciones: 50,  precio: 440000 },
    { porciones: 60,  precio: 480000 },
    { porciones: 70,  precio: 520000 },
    { porciones: 80,  precio: 580000 },
    { porciones: 100, precio: 650000 },
    { porciones: 120, precio: 720000 },
    { porciones: 150, precio: 900000 },
    { porciones: 200, precio: 1200000 },
    { porciones: 250, precio: 1490000 }
  ],
  recargoTransporte: 20000,        // zonas muy alejadas del centro

  /* MEDICIÓN */
  googleAdsId: "AW-18629492201",   // cuenta Google Ads 748-903-6703 (lechoneriadelespinalia@gmail.com)
  // Crea estas conversiones en Google Ads (Objetivos > Conversiones) y pega la etiqueta:
  convLlamadaClic:   "LEKzCKi2psodEOn7nbNF",           // ej. "AbCdEfGhIjk"  (clic en "Llamar")
  convWhatsappClic:  "36G8CKW2psodEOn7nbNF",           // ej. "LmNoPqRsTuv"  (clic en "WhatsApp")
  convLlamadaWeb:    "ON3lCLvarModEOn7nbNF",           // etiqueta de "Llamadas a un número en tu sitio web" (número de desvío de Google)
  metaPixelId:       "1140147142140573"  // Pixel Lechoneria del Espinal (portafolio Meta)
};
