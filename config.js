// ===================================================================
//  CONFIGURACIÓN · App de cuestionarios del Scanner Comercial 360® (Mercadeando, base kit v9)
//  Es el ÚNICO archivo de texto que se edita por cliente.
//  Cambia solo lo que está entre comillas o los true / false.
// ===================================================================
window.CONFIG = {

  // 1. Dirección del servidor del cliente (Paso 1 del manual, termina en /exec)
  API_URL: 'https://script.google.com/macros/s/AKfycbwH3yYl4gZAKyz5Brrfp1tESntpN4eHfaPJh2kDQkKHchwPJ30SPhSTeeLVG9hkIE-VHg/exec',

  // 2. Marca
  MARCA: {
    cliente: 'Mercadeando',   // aparece en textos de la app
    nombreApp: 'Scanner 360'           // nombre corto, máximo 12 caracteres
  },

  // 3. Colores (código hexadecimal). Borra una línea para dejar el color por defecto.
  COLORES: {
    principal:   '#003764',  // botones, títulos, cabecera
    acento:      '#00A0DF',  // botón Ingresar, barra de avance, subrayados
    acentoTexto: '#006E9A',  // acento cuando va como texto sobre blanco (más oscuro)
    fondoOscuro: '#00162B',  // fondo del ingreso y de la pantalla final
    campoOscuro: '#051C2C',  // campos de texto sobre fondo oscuro
    malla:       '#04FBF9'   // líneas decorativas del ingreso: un color o 'ninguna'
  },

  // 4. Funciones contratadas: true = activa, false = desactivada
  FUNCIONES: {
    grabacion:          true,  // pide consentimiento y graba la entrevista completa
    ficha:              true,  // ficha del encuestador en el primer ingreso (DNI, celular, zona)
    cambiarZona:        true,  // botón "Cambiar zona" (requiere ficha)
    gps:                true,  // registra la ubicación de cada encuesta
    fotos:              true,  // permite preguntas de tipo foto
    guardadoAutomatico: true,  // guarda el avance y permite retomar encuestas
    historial:          true   // pantalla "Encuestas hechas" con distintivo enviada/pendiente
  },

  // 5. Textos legales (deben ser aprobados por el cliente)
  TEXTOS: {
    consentimiento: 'Esta encuesta se grabará solo para control de calidad. ¿Está de acuerdo?',
    autorizacionDatos: 'Autorizo a {cliente} a usar estos datos solo para gestionar mi trabajo como encuestador, según la Ley 29733 de Protección de Datos Personales.'
  }
};
