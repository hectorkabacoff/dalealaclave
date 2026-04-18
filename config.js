/* ============================================================
   DALE A LA CLAVE - ARCHIVO DE CONFIGURACIÓN
   ============================================================
   Edita este archivo para actualizar el contenido de la web.
   NO NECESITAS tocar ningún otro archivo.
   Tras guardar los cambios, recarga la web (Ctrl+F5) y listo.
   ============================================================ */

const CONFIG = {

  // ---------- DATOS GENERALES ----------
  escuela: {
    nombre: "DALE A LA CLAVE",
    slogan: "Escuela de Salsa y Bachata",
    descripcionCorta: "Siente el ritmo. Vive la pasión. Baila con nosotros.",
    instagram: "dalealaclave_salsaybachata",   // sin la @
    whatsapp: "",                              // opcional, con código país (ej: 34600000000)
    email: "",                                 // opcional
    direccion: "",                             // opcional - tu dirección física
    ciudad: ""                                 // opcional
  },

  // ---------- SOBRE NOSOTROS ----------
  sobreNosotros: {
    titulo: "Sobre Nosotros",
    parrafos: [
      "En DALE A LA CLAVE somos más que una escuela de baile: somos una familia unida por la pasión del ritmo latino. Llevamos años enseñando salsa y bachata a alumnos de todos los niveles, desde los que nunca han pisado una pista hasta los que quieren llevar su baile al siguiente nivel.",
      "Nuestra metodología combina técnica, musicalidad y diversión. Creemos que bailar es sentir, conectar y disfrutar. Por eso, cada clase es una experiencia única donde aprenderás, sudarás y sobre todo... ¡te lo pasarás increíble!"
    ]
  },

  // ---------- PROFESORES ----------
  profesores: [
    {
      nombre: "Nombre del Profesor 1",
      especialidad: "Salsa Cubana",
      bio: "Escribe aquí la bio del profesor. Experiencia, estilo, certificaciones...",
      foto: "assets/profesor1.jpg"   // coloca la foto en /assets/
    },
    {
      nombre: "Nombre del Profesor 2",
      especialidad: "Bachata Sensual",
      bio: "Escribe aquí la bio del profesor. Experiencia, estilo, certificaciones...",
      foto: "assets/profesor2.jpg"
    }
  ],

  // ---------- HORARIOS DE CLASES ----------
  // Puedes añadir, quitar o modificar filas libremente
  horarios: [
    { dia: "Lunes",     hora: "19:00 - 20:00", clase: "Bachata Iniciación",   nivel: "Principiante" },
    { dia: "Lunes",     hora: "20:00 - 21:00", clase: "Bachata Intermedio",   nivel: "Intermedio" },
    { dia: "Martes",    hora: "19:00 - 20:00", clase: "Salsa Cubana",         nivel: "Principiante" },
    { dia: "Martes",    hora: "20:00 - 21:00", clase: "Salsa LA",             nivel: "Intermedio" },
    { dia: "Miércoles", hora: "19:00 - 20:00", clase: "Bachata Sensual",      nivel: "Todos los niveles" },
    { dia: "Jueves",    hora: "19:00 - 20:00", clase: "Salsa Avanzado",       nivel: "Avanzado" },
    { dia: "Viernes",   hora: "21:00 - 23:00", clase: "Práctica libre",       nivel: "Todos los niveles" }
  ],

  // ---------- PRECIOS / PLANES ----------
  precios: [
    {
      nombre: "Clase Suelta",
      precio: "12€",
      periodo: "por clase",
      features: ["Acceso a 1 clase", "Sin compromiso", "Ideal para probar"],
      destacado: false
    },
    {
      nombre: "Bono Mensual",
      precio: "45€",
      periodo: "al mes",
      features: ["1 clase semanal", "Acceso a prácticas libres", "Descuento en eventos"],
      destacado: true   // Este es el plan destacado (más grande)
    },
    {
      nombre: "Pack Ilimitado",
      precio: "75€",
      periodo: "al mes",
      features: ["Clases ilimitadas", "Todos los estilos y niveles", "Prácticas libres", "Merchandising incluido"],
      destacado: false
    }
  ],

  // ---------- EVENTOS ----------
  eventos: [
    {
      titulo: "Social de Bachata",
      fecha: "Próximamente",
      hora: "22:00",
      lugar: "Sala por confirmar",
      descripcion: "Noche de baile social con los mejores DJs de la ciudad.",
      imagen: "assets/evento1.jpg"
    },
    {
      titulo: "Workshop Internacional",
      fecha: "Próximamente",
      hora: "17:00",
      lugar: "Escuela Dale a la Clave",
      descripcion: "Taller intensivo con profesor invitado de nivel internacional.",
      imagen: "assets/evento2.jpg"
    }
  ],

  // ---------- GALERÍA ----------
  // Simplemente coloca los archivos en /assets/ y añade la ruta aquí.
  // Acepta: .jpg, .png, .webp (fotos) y .mp4, .webm (videos)
  galeria: {

    fotosClases: [
      // "assets/clase1.jpg",
      // "assets/clase2.jpg"
    ],

    fotosEventos: [
      // "assets/evento1.jpg"
    ],

    videosClases: [
      // "assets/video-clase1.mp4"
    ],

    videosEventos: [
      // "assets/video-evento1.mp4"
    ]
  },

  // ---------- TEXTOS DE LA LANDING (CAMPAÑAS META) ----------
  landing: {
    // Título que se verá grande en la portada
    tituloHero: "DALE A LA CLAVE",
    subtituloHero: "Salsa & Bachata",
    // Llamadas a la acción
    ctaPrincipal: "¡ATÚNTATE AHORA!",
    ctaSecundario: "Ver horarios",
    // Mensaje prerellenado al hacer clic en "Enviar mensaje por Instagram"
    mensajeInstagram: "¡Hola! Vi vuestra web y me gustaría información sobre las clases 💃🕺"
  }

};
