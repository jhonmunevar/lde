/* ==========================================================
   CONFIGURACIÓN DE LA CAMPAÑA — Lechonería del Espinal
   Edita SOLO este archivo para precios e IDs de medición.
   ========================================================== */
window.LDE = {
  telefono: "3112815634",          // número para llamadas
  whatsapp: "573112815634",        // número WhatsApp con indicativo

  /* PRECIOS — reemplaza null por el valor en pesos (ej. 420000).
     Si un precio queda en null, la página muestra "Cotiza por WhatsApp". */
  precios: [
    { porciones: 20,           precio: 250000 },
    { porciones: 30,           precio: 290000 },
    { porciones: 40,           precio: 350000 },
    { porciones: 50,           precio: 450000 },
    { porciones: 60,           precio: 490000 },
    { porciones: 70,           precio: 530000 },
    { porciones: 80,           precio: 600000 },
    { porciones: 100,          precio: 750000 },
    { porciones: 120,          precio: 840000 },
    { porciones: 150,          precio: 980000 },
    { porciones: 200,          precio: 1300000 }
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
