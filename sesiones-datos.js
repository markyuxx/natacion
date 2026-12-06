/* Plan de 54 sesiones de piscina (18 semanas × 3 días: A, B, C).
   Piscina de 25 m. Cada objeto sigue el esquema acordado y total_m
   coincide con la suma de rep x dist_m de todas sus series.
   material: 'tabla' | 'pullbuoy' | 'aletas' | null. */
window.SESIONES = [
  {
    "semana": 1,
    "dia": "A",
    "nivel": "N0",
    "titulo": "Prueba inicial: tu punto de partida",
    "objetivo": "Perder el miedo al agua, soltar el aire y registrar cómo nadas 50 m de crol.",
    "pagina": "crol",
    "total_m": 1000,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave respirando cuando lo necesites; busca soltura, no velocidad.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada con tabla, cara al agua y piernas largas.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación ventral en flecha: brazos estirados, cabeza entre ellos y sopla despacio.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Respiración: sopla bajo el agua y gira a un lado solo para tomar aire.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Patada con tabla con la cadera en la superficie; cuenta tus patadas.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 1,
            "dist_m": 50,
            "que": "Prueba inicial: 50 m de crol cronometrados; cuenta las brazadas de los primeros 25 m y graba el nado.",
            "descanso_s": 120,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol con pausa de 2 s con la mano delante; siente el deslizamiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada suave con tabla para recuperar, sin hundir la cadera.",
            "descanso_s": 15,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Flotación dorsal con orejas dentro del agua y mirada al techo.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Espalda muy suave, brazos a los lados, para terminar tranquilo.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ],
    "prueba": "50 m de crol cronometrados, contando brazadas y grabándolo en vídeo para comparar más adelante."
  },
  {
    "semana": 1,
    "dia": "B",
    "nivel": "N1",
    "titulo": "Flotar y patalear sin prisa",
    "objetivo": "Mantener el cuerpo plano y la cara en el agua mientras encadenas patada y crol suave.",
    "pagina": "crol",
    "total_m": 1000,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave con respiración libre, sin buscar fuerza.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada con tabla, cara al agua y tobillos relajados.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación en flecha: brazos estirados, cabeza entre ellos y sopla poco a poco.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Respiración lateral con tabla: gira la cara sin levantar la cabeza.",
            "descanso_s": 25,
            "material": "tabla"
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Patada con tabla y cadera alta; que las rodillas se doblen apenas.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Patada sin tabla con los brazos en flecha; para si pierdes la línea.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol con pausa de 3 s con la mano delante, respirando a un lado.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Flotación dorsal para bajar pulsaciones.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave con brazos a los lados y cadera arriba.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Flotación ventral, soplando el aire despacio.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 1,
    "dia": "C",
    "nivel": "N1",
    "titulo": "Juegos de patada y respiración",
    "objetivo": "Jugar con la patada y la respiración para descubrir cuántas patadas das en cada largo.",
    "pagina": "crol",
    "total_m": 1050,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave, mirada al fondo y respiración cómoda.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada con tabla a ritmo tranquilo.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada lateral con un brazo extendido y la oreja pegada al brazo.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Cohete desde la pared: empuja, desliza en flecha y añade patada.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Respiración cada 2 brazadas con tabla, sin levantar la cabeza.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Juego: cuenta tus patadas por largo y trata de bajar 2 sin ir más rápido.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol con pausa de 3 s delante; fíjate en la mano que espera.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada sin tabla a ritmo cómodo, brazos en flecha.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave, cara al techo y respiración tranquila.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Flotación dorsal con brazos abiertos, como una estrella.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 2,
    "dia": "A",
    "nivel": "N1",
    "titulo": "Cuerpo de flecha, cadera arriba",
    "objetivo": "Unir flotación, respiración y patada sin tabla para nadar 25 m en línea.",
    "pagina": "crol",
    "total_m": 1100,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave para entrar en calor, respirando cada 3 si puedes.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Patada con tabla, cara al agua y cadera en la superficie.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación en flecha y soplo continuo; la cabeza no sale para respirar.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Respiración lateral cada 2 brazadas con tabla.",
            "descanso_s": 25,
            "material": "tabla"
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada sin tabla, brazos en flecha y mirada al fondo.",
            "descanso_s": 25,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Patada con tabla suave y continua, sin parar en el viraje.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol completo suave, respirando cuando lo necesites.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave con cadera alta y brazos a los lados.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Flotación ventral con exhalación lenta.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 2,
    "dia": "B",
    "nivel": "N1",
    "titulo": "Patada larga y respiración tranquila",
    "objetivo": "Sostener 50 m de patada y 50 m de crol suave sin perder la posición.",
    "pagina": "crol",
    "total_m": 1100,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 2,
            "dist_m": 50,
            "que": "Crol suave y continuo, sin prisa.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Patada con tabla con tobillos sueltos.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada lateral con brazo extendido; cadera cerca de la superficie.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Respiración lateral con tabla: gira la cara, no el cuerpo entero.",
            "descanso_s": 25,
            "material": "tabla"
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Patada sin tabla con pausa breve entre largos.",
            "descanso_s": 25,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol suave con pausa de 2 s y respiración cada 3.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Patada con tabla a ritmo constante, sin acelerones.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y flotación dorsal alternando.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave para soltar los hombros.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 2,
    "dia": "C",
    "nivel": "N1",
    "titulo": "Cierre N1: patada sin tabla",
    "objetivo": "Repasa la posición y la patada, y demuestra 25 m sin tabla con el cuerpo plano.",
    "pagina": "crol",
    "total_m": 1125,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave, respiración cómoda y mirada al fondo.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Patada con tabla para activar las piernas.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación en flecha y exhalación continua.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Respiración lateral cada 2 brazadas.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada lateral con un brazo delante.",
            "descanso_s": 25,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Patada sin tabla de preparación: cuerpo plano y cadera arriba.",
            "descanso_s": 30,
            "material": null
          },
          {
            "rep": 1,
            "dist_m": 25,
            "que": "Prueba N1: 25 m de patada sin tabla, cuerpo plano y sin parar.",
            "descanso_s": 90,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol suave con respiración cada 3, sin buscar tiempo.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Patada con tabla para recuperar el ritmo.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave, soltando el aire despacio.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ],
    "prueba": "25 m de patada sin tabla con el cuerpo plano y la cadera en la superficie, sin parar."
  },
  {
    "semana": 3,
    "dia": "A",
    "nivel": "N2",
    "titulo": "El codo alto entra en escena",
    "objetivo": "Sentir el agarre del agua con el codo alto y el antebrazo como remo.",
    "pagina": "crol",
    "total_m": 1150,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave con respiración cada 3.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Patada con tabla, cadera alta y piernas largas.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Catch-up: una mano espera a la otra delante antes de iniciar la brazada.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol a un brazo, el otro extendido delante; cambia de brazo cada 25 m.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Cremallera: la mano sube del muslo a la axila rozando el costado.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Pull-buoy: codo alto, antebrazo vertical y empuje hasta la cadera.",
            "descanso_s": 20,
            "material": "pullbuoy"
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Crol contando brazadas por largo; no sacrifices la técnica por bajar el número.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada con tabla para compensar la carga de brazos.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave, hombros relajados.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Flotación dorsal con respiración lenta.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 3,
    "dia": "B",
    "nivel": "N2",
    "titulo": "Agarre firme, ritmo suave",
    "objetivo": "Mantener el codo alto en series de 50 m y sumar algo de resistencia suave.",
    "pagina": "crol",
    "total_m": 1200,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave con respiración cada 3.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Patada con tabla a ritmo constante.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Puño cerrado: siente el antebrazo como una pala al empujar.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Catch-up para alargar la brazada delante.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Pull-buoy con codo alto y pausa breve en el agarre.",
            "descanso_s": 20,
            "material": "pullbuoy"
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 6,
            "dist_m": 50,
            "que": "Crol suave con codo alto, respirando cada 3.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Patada con tabla para mantener la resistencia sin cargar hombros.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave, exhalando sin prisa.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 3,
    "dia": "C",
    "nivel": "N2",
    "titulo": "Juego de brazadas: menos es más",
    "objetivo": "Bajar el número de brazadas por largo sin perder el codo alto ni el ritmo.",
    "pagina": "crol",
    "total_m": 1200,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave y respiración cómoda.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada con tabla para activar las piernas.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Catch-up: espera la mano delante y desliza.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Desliza y agarra: pausa de 2 s delante y luego empuja el agua.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Pull-buoy con codo alto, contando brazadas.",
            "descanso_s": 20,
            "material": "pullbuoy"
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Juego: cuenta brazadas y repite el largo bajando 1 sin ir más lento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol con pull-buoy a tempo constante, respirando cada 3.",
            "descanso_s": 20,
            "material": "pullbuoy"
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Juego de ritmo: 25 crol + 25 patada, sin parar entre ellos.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y respiración amplia.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Flotación dorsal para terminar.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 4,
    "dia": "A",
    "nivel": "N2",
    "titulo": "Codo alto bajo el agua",
    "objetivo": "Corregir el codo caído y empujar el agua hacia atrás hasta la cadera.",
    "pagina": "crol",
    "total_m": 1300,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave con respiración cada 3.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada con tabla, cadera alta y patada continua.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol a un brazo; el otro queda delante y solo se mueve el que trabaja.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Cremallera para llevar la mano del muslo a la axila con el codo alto.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Puño cerrado para sentir el antebrazo como remo.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Pull-buoy con pausa de 2 s en el agarre antes de empujar.",
            "descanso_s": 20,
            "material": "pullbuoy"
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol contando brazadas, con codo alto y empuje hasta la cadera.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Patada con tabla para descargar los brazos.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y hombros sueltos.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Flotación dorsal con exhalación larga.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 4,
    "dia": "B",
    "nivel": "N2",
    "titulo": "Resistencia con técnica de crol",
    "objetivo": "Nadar 100 m seguidos con el codo alto y la respiración ordenada.",
    "pagina": "crol",
    "total_m": 1350,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave con respiración cada 3.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada con tabla a ritmo constante.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Catch-up para mantener una mano delante.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol a un brazo con codo alto.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Pull-buoy con empuje completo hasta la cadera.",
            "descanso_s": 20,
            "material": "pullbuoy"
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 2,
            "dist_m": 100,
            "que": "Crol suave con codo alto y respiración cada 3.",
            "descanso_s": 30,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol con pausa de 2 s delante, sin perder el ritmo.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada fuerte con tabla para cerrar el bloque.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y respiración tranquila.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave para soltar.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 4,
    "dia": "C",
    "nivel": "N2",
    "titulo": "Cierre N2: tres brazadas menos",
    "objetivo": "Repasa el codo alto y demuestra 25 m con 3 brazadas menos que al principio.",
    "pagina": "crol",
    "total_m": 1425,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave con respiración cada 3.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada con tabla para activar las piernas.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave contando brazadas; anota tu número de partida.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Catch-up para alargar la brazada.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Pull-buoy con codo alto y empuje hasta la cadera.",
            "descanso_s": 20,
            "material": "pullbuoy"
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Busca tu número: cuenta brazadas y ajusta sin perder el codo alto.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 1,
            "dist_m": 25,
            "que": "Prueba N2: 25 m de crol con 3 brazadas menos que tu recuento inicial en 25 m.",
            "descanso_s": 90,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 100,
            "que": "Crol suave con respiración cada 3.",
            "descanso_s": 30,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol con pull-buoy a tempo constante.",
            "descanso_s": 20,
            "material": "pullbuoy"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada con tabla para terminar el trabajo de brazos.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave, exhalando despacio.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ],
    "prueba": "25 m de crol con 3 brazadas menos que en la prueba inicial, manteniendo el codo alto."
  },
  {
    "semana": 5,
    "dia": "A",
    "nivel": "N3",
    "titulo": "Respirar girando, no levantando",
    "objetivo": "Respirar de lado sin sacar la cabeza ni frenar el nado.",
    "pagina": "crol",
    "total_m": 1400,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave con respiración cada 3.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada con tabla, cadera alta y ritmo constante.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada lateral con un brazo extendido; la oreja pegada al brazo.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "6-3-6: 6 patadas de lado, 3 brazadas y 6 patadas al otro lado.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Aleta de tiburón: saca solo la boca y vuelve a mirar al fondo.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Pull-buoy respirando cada 3, girando el cuerpo en bloque.",
            "descanso_s": 20,
            "material": "pullbuoy"
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Crol respirando cada 3; la cabeza no se levanta, gira con el hombro.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol suave con respiración bilateral cada 3.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Patada sin tabla para mantener la línea.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave con respiración amplia.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Flotación dorsal, orejas dentro.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 5,
    "dia": "B",
    "nivel": "N3",
    "titulo": "Ritmo redondo con respiración cada 3",
    "objetivo": "Encadenar 50 m respirando cada 3 sin perder el ritmo ni la línea.",
    "pagina": "crol",
    "total_m": 1450,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave con respiración cada 3.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada con tabla a ritmo constante.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "6-3-6 para exagerar la rotación.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada lateral con brazo extendido.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Pull-buoy respirando cada 3, sin levantar la cabeza.",
            "descanso_s": 20,
            "material": "pullbuoy"
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 6,
            "dist_m": 50,
            "que": "Crol respirando cada 3, ritmo suave y constante.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Patada con tabla para sostener la resistencia sin cargar brazos.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave, exhalando bajo el agua.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y respiración lenta.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Flotación dorsal para bajar el pulso.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 5,
    "dia": "C",
    "nivel": "N3",
    "titulo": "Juego de respiraciones: 3, 2, 3",
    "objetivo": "Cambiar el patrón de respiración sin alterar el ritmo ni la posición de la cabeza.",
    "pagina": "crol",
    "total_m": 1500,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave con respiración cada 3.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada con tabla a ritmo tranquilo.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada lateral para recordar la rotación.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Mirada al fondo y respiración cada 5; paciencia.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Pull-buoy con respiración cada 3.",
            "descanso_s": 20,
            "material": "pullbuoy"
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Juego: respira 3, luego 2, luego 3, sin cambiar el ritmo.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Crol suave con respiración cada 3, sin cronómetro.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Patada con tabla para cerrar el bloque.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave con exhalación completa.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 6,
    "dia": "A",
    "nivel": "N3",
    "titulo": "Respiración bilateral y línea de crol",
    "objetivo": "Respirar a los dos lados y mantener el cuerpo largo en series de 100 m.",
    "pagina": "crol",
    "total_m": 1500,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave con respiración cada 3.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada con tabla, cadera alta.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada lateral con brazo extendido.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "6-3-6 para girar el cuerpo completo.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Solo una burbuja: respira cada 5 sin tensar el cuello.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol a un brazo con respiración lateral.",
            "descanso_s": 25,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 6,
            "dist_m": 50,
            "que": "Crol bilateral cada 3, ritmo suave.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 75,
            "que": "Crol suave y continuo, respirando cada 3.",
            "descanso_s": 25,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y hombros largos.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Flotación dorsal con respiración lenta.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 6,
    "dia": "B",
    "nivel": "N3",
    "titulo": "200 m en el horizonte",
    "objetivo": "Sostener 100 m con respiración cada 3 y llegar con aire para más.",
    "pagina": "crol",
    "total_m": 1550,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave con respiración cada 3.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada con tabla a ritmo constante.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "6-3-6 para exagerar la rotación.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada lateral con brazo extendido.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Pull-buoy respirando cada 3, sin levantar la cabeza.",
            "descanso_s": 20,
            "material": "pullbuoy"
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 2,
            "dist_m": 150,
            "que": "Crol respirando cada 3, ritmo suave y constante.",
            "descanso_s": 30,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol bilateral cada 3, sin cronómetro.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada con tabla para sostener la resistencia.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y respiración amplia.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Flotación dorsal para terminar.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 6,
    "dia": "C",
    "nivel": "N3",
    "titulo": "Cierre N3: 200 m seguidos",
    "objetivo": "Repasa la respiración y completa 200 m de crol sin parar respirando cada 3.",
    "pagina": "crol",
    "total_m": 1600,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave con respiración cada 3.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada con tabla para activar las piernas.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada lateral con brazo extendido.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "6-3-6 para recordar la rotación.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Pull-buoy con respiración cada 3.",
            "descanso_s": 20,
            "material": "pullbuoy"
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de preparación, respirando cada 3.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 1,
            "dist_m": 200,
            "que": "Prueba N3: 200 m de crol seguidos respirando cada 3, sin parar en el borde.",
            "descanso_s": 120,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 50,
            "que": "Crol suave para soltar y repasar la respiración después de la prueba.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada con tabla suave.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave con exhalación completa.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ],
    "prueba": "200 m de crol seguidos respirando cada 3 brazadas, sin parar en el borde."
  },
  {
    "semana": 7,
    "dia": "A",
    "nivel": "N4",
    "titulo": "Primer largo de espalda",
    "objetivo": "Flotar de espaldas con la cadera arriba y patalear sin hundir la cabeza.",
    "pagina": "espalda",
    "total_m": 1500,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento, respirando cada 3.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal con orejas dentro y mirada al techo.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de espalda con tabla sobre el pecho.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de espalda con tabla, cadera alta y pies cerca de la superficie.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de espalda sin tabla, brazos pegados al cuerpo.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda a un brazo, el otro pegado; rota el hombro sin mover la cabeza.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Burbuja en la frente: imagina que no se puede mover la cabeza.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol de mantenimiento para no perder la respiración lateral.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Espalda completa y suave, contando brazadas por largo.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Patada de espalda con tabla, ritmo constante.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Flotación dorsal para terminar el bloque.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave con brazos a los lados.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave y exhalación completa.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 7,
    "dia": "B",
    "nivel": "N4",
    "titulo": "Espalda larga, crol de mantenimiento",
    "objetivo": "Nadar varios 50 m de espalda con la cadera alta y usar el crol para recuperar.",
    "pagina": "espalda",
    "total_m": 1550,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de espalda con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal con brazos estirados detrás de la cabeza.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal y patada sin mover la cabeza.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada de espalda con tabla, tobillos sueltos.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda a un brazo, cambiando cada 25 m.",
            "descanso_s": 25,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Espalda suave con cadera alta, respirando con normalidad.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada de espalda sin tabla, cuerpo en línea.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 50,
            "que": "Espalda suave para sumar metros con buena técnica.",
            "descanso_s": 25,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda muy suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol suave para soltar hombros.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 7,
    "dia": "C",
    "nivel": "N4",
    "titulo": "Juegos boca arriba",
    "objetivo": "Jugar con el equilibrio dorsal y repasar la respiración lateral del crol.",
    "pagina": "espalda",
    "total_m": 1600,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal en estrella.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de espalda con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal en estrella y vuelta a la posición de flecha.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de espalda con tabla, piernas largas.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda a un brazo, sin mover la cabeza.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol respirando cada 3 para recordar la rotación.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Juego: espalda sin mover la cabeza; cuenta cuántas brazadas haces.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Patada de espalda con tabla a ritmo constante.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 8,
            "dist_m": 50,
            "que": "Crol suave de mantenimiento, respirando cada 3.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y respiración amplia.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Flotación dorsal para terminar.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 8,
    "dia": "A",
    "nivel": "N4",
    "titulo": "Brazos de espalda, hombros que giran",
    "objetivo": "Coordinar el recobro recto de espalda con la rotación del hombro.",
    "pagina": "espalda",
    "total_m": 1600,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento, respiración cada 3.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal y patada suave.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de espalda con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda a un brazo; el otro queda pegado al cuerpo.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Recobro recto: el pulgar sale del agua y el brazo pasa cerca de la oreja.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Rotación de hombros con pull-buoy, como una brocheta.",
            "descanso_s": 20,
            "material": "pullbuoy"
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Espalda completa contando brazadas, sin doblar la cadera.",
            "descanso_s": 25,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 4,
            "dist_m": 75,
            "que": "Espalda suave con recobro recto y cadera alta.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 50,
            "que": "Patada de espalda con tabla para sostener el ritmo.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y hombros relajados.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Flotación dorsal con respiración lenta.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 8,
    "dia": "B",
    "nivel": "N4",
    "titulo": "50 m de espalda con ritmo",
    "objetivo": "Nadar 50 m de espalda seguidos sin doblar la cadera ni perder la línea.",
    "pagina": "espalda",
    "total_m": 1650,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal y patada suave.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de espalda con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal con brazos en flecha.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Recobro recto, pulgar primero.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda a un brazo.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Pull-buoy de espalda para sentir la línea y la rotación.",
            "descanso_s": 20,
            "material": "pullbuoy"
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 6,
            "dist_m": 50,
            "que": "Espalda suave con cadera alta y respiración tranquila.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol de mantenimiento, respirando cada 3.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Patada de espalda sin tabla.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave para completar el volumen.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda muy suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol suave para soltar.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 8,
    "dia": "C",
    "nivel": "N4",
    "titulo": "Juego de brazadas de espalda",
    "objetivo": "Bajar brazadas por largo en espalda sin perder la cadera alta.",
    "pagina": "espalda",
    "total_m": 1700,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal en estrella.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de espalda con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda a un brazo con recobro recto.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Pulgar al aire: exagera la salida del brazo.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada de espalda con tabla, ritmo constante.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Juego: cuenta brazadas de espalda y baja 1 sin perder la línea.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Espalda suave y continua, sin cronómetro.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol suave de mantenimiento, respiración cada 3.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Flotación dorsal para terminar.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave con respiración amplia.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave, exhalando despacio.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 9,
    "dia": "A",
    "nivel": "N4",
    "titulo": "Espalda limpia y giro sencillo",
    "objetivo": "Unir brazada y patada de espalda con un giro abierto sin perder la línea.",
    "pagina": "espalda",
    "total_m": 1650,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal y patada suave.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de espalda con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal con brazos en flecha.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda a un brazo, cambiando de lado.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Recobro recto y mano relajada.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Pull-buoy de espalda con rotación de hombros.",
            "descanso_s": 20,
            "material": "pullbuoy"
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Espalda suave con cadera alta y respiración tranquila.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Patada de espalda sin tabla.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol de mantenimiento, respirando cada 3.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave para terminar.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 9,
    "dia": "B",
    "nivel": "N4",
    "titulo": "Preparar los 50 m de espalda",
    "objetivo": "Nadar varios 50 m de espalda controlando la cadera y la respiración.",
    "pagina": "espalda",
    "total_m": 1700,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal y patada suave.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de espalda con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal con brazos estirados.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda a un brazo.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada de espalda sin tabla, cadera alta.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 6,
            "dist_m": 50,
            "que": "Espalda suave y continua, sin hundir la cadera.",
            "descanso_s": 30,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 100,
            "que": "Espalda suave con ritmo constante.",
            "descanso_s": 30,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Espalda contando brazadas por largo.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda muy suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol suave para soltar.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 9,
    "dia": "C",
    "nivel": "N4",
    "titulo": "Cierre N4: 50 m de espalda",
    "objetivo": "Repasa la espalda y demuestra 50 m recto con la cadera en la superficie.",
    "pagina": "espalda",
    "total_m": 1750,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal y patada suave.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de espalda con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal con brazos en flecha.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda a un brazo, sin mover la cabeza.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Patada de espalda sin tabla.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave de preparación, sintiendo la cadera alta.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 1,
            "dist_m": 50,
            "que": "Prueba N4: 50 m de espalda recto, sin hundir la cadera.",
            "descanso_s": 120,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Espalda suave: repasa la línea y acumula metros.",
            "descanso_s": 30,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada con tabla suave.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y respiración amplia.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave con exhalación completa.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ],
    "prueba": "50 m de espalda con el cuerpo recto, la mirada arriba y sin hundir la cadera."
  },
  {
    "semana": 10,
    "dia": "A",
    "nivel": "N5",
    "titulo": "Primera patada de braza",
    "objetivo": "Aprender la patada de braza: talones a la cadera y empuje hacia atrás.",
    "pagina": "braza",
    "total_m": 1550,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de crol con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación ventral con exhalación continua.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de braza con tabla: recoge los talones y empuja hacia atrás.",
            "descanso_s": 25,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de braza de espaldas con tabla, rodillas dentro.",
            "descanso_s": 25,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de braza y desliza 2 s con los brazos delante.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Solo patada de braza, brazos en flecha, sin sacar la cabeza.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol de mantenimiento para recuperar.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada de braza con tabla, ritmo pausado.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Patada de braza suave, sintiendo el empuje.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave para terminar.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 10,
    "dia": "B",
    "nivel": "N5",
    "titulo": "Deslizar después de la patada",
    "objetivo": "Sostener 50 m de patada de braza y mantener el crol como recuperación.",
    "pagina": "braza",
    "total_m": 1600,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación ventral y exhalación.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de crol con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de braza con tabla, talones a la cadera.",
            "descanso_s": 25,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de braza de espaldas.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de braza con 2 s de deslizamiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 6,
            "dist_m": 50,
            "que": "Patada de braza suave y continua.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol de mantenimiento, respirando cada 3.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada de braza sin tabla, brazos delante.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 10,
    "dia": "C",
    "nivel": "N5",
    "titulo": "Juego de talones y deslizamiento",
    "objetivo": "Contar patadas por largo y jugar a deslizar un poco más en cada una.",
    "pagina": "braza",
    "total_m": 1650,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de crol con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación ventral.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de braza con tabla, talones juntos.",
            "descanso_s": 25,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de braza de espaldas, rodillas dentro.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Juego: patada de braza y cuenta cuánto deslizas.",
            "descanso_s": 25,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Patada de braza suave, con pausa en el deslizamiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada de braza sin tabla.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 11,
    "dia": "A",
    "nivel": "N5",
    "titulo": "Brazos de braza y respiración",
    "objetivo": "Barrer el agua con los brazos, sacar la cabeza y volver a deslizar.",
    "pagina": "braza",
    "total_m": 1700,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de crol con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación ventral.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Braza con patada de crol: aísla los brazos y la respiración.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Braza con pull-buoy: brazos y respiración, piernas pasivas.",
            "descanso_s": 20,
            "material": "pullbuoy"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Timing: tira, respira, patada y desliza.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Braza completa suave.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 6,
            "dist_m": 50,
            "que": "Braza suave con deslizamiento claro.",
            "descanso_s": 30,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Patada de braza para reforzar el empuje.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Flotación dorsal para terminar.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y respiración amplia.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 11,
    "dia": "B",
    "nivel": "N5",
    "titulo": "Braza con tiempo y calma",
    "objetivo": "Coordinar tirón, respiración y patada en series de 50 m sin perder el deslizamiento.",
    "pagina": "braza",
    "total_m": 1750,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de crol con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación ventral.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de braza con tabla.",
            "descanso_s": 25,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Brazos de braza con pull-buoy.",
            "descanso_s": 20,
            "material": "pullbuoy"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Braza completa suave.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 8,
            "dist_m": 50,
            "que": "Braza suave con pausa de deslizamiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Patada de braza.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Deslizamiento en flecha sin brazada.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 11,
    "dia": "C",
    "nivel": "N5",
    "titulo": "El juego del deslizamiento largo",
    "objetivo": "Ver cuánto avanzas tras cada patada de braza sin dar brazadas extra.",
    "pagina": "braza",
    "total_m": 1800,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de crol con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación ventral.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de braza con tabla.",
            "descanso_s": 25,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Braza completa suave.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Juego: patada, desliza y cuenta las brazadas del largo.",
            "descanso_s": 25,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 8,
            "dist_m": 50,
            "que": "Braza contando brazadas, con deslizamiento visible.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Patada de braza sin tabla.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y respiración tranquila.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 12,
    "dia": "A",
    "nivel": "N5",
    "titulo": "Braza redonda",
    "objetivo": "Unir brazos, respiración, patada y deslizamiento en un ciclo continuo.",
    "pagina": "braza",
    "total_m": 1750,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de crol con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación ventral.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de braza con tabla.",
            "descanso_s": 25,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Brazos de braza con pull-buoy.",
            "descanso_s": 20,
            "material": "pullbuoy"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "2 patadas y 1 brazada para exagerar el deslizamiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Braza completa suave.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Braza suave y continua, con deslizamiento claro.",
            "descanso_s": 30,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Patada de braza para reforzar.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 12,
    "dia": "B",
    "nivel": "N5",
    "titulo": "Preparar los 50 m de braza",
    "objetivo": "Nadar 50 m de braza con un deslizamiento visible después de cada patada.",
    "pagina": "braza",
    "total_m": 1800,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de crol con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación ventral.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de braza con tabla.",
            "descanso_s": 25,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Braza completa suave.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Timing: tira, respira, patada, desliza.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 6,
            "dist_m": 50,
            "que": "Braza suave con deslizamiento, sin prisa.",
            "descanso_s": 30,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 100,
            "que": "Braza suave y continua.",
            "descanso_s": 30,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada de braza sin tabla.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y respiración amplia.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 12,
    "dia": "C",
    "nivel": "N5",
    "titulo": "Cierre N5: 50 m de braza con deslizamiento",
    "objetivo": "Repasa la braza y demuestra 50 m con un deslizamiento claro tras cada patada.",
    "pagina": "braza",
    "total_m": 1850,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de crol con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación ventral.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de braza con tabla.",
            "descanso_s": 25,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Brazos de braza con pull-buoy.",
            "descanso_s": 20,
            "material": "pullbuoy"
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Braza con deslizamiento de 2 s tras la patada.",
            "descanso_s": 25,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Braza suave de preparación, sintiendo el deslizamiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 1,
            "dist_m": 50,
            "que": "Prueba N5: 50 m de braza con deslizamiento claro tras cada patada.",
            "descanso_s": 120,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Braza suave: repasa el deslizamiento y suma metros.",
            "descanso_s": 30,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 10,
            "dist_m": 25,
            "que": "Patada de braza sin tabla.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ],
    "prueba": "50 m de braza con deslizamiento claro tras cada patada, sin prisa y manteniendo la línea."
  },
  {
    "semana": 13,
    "dia": "A",
    "nivel": "N6",
    "titulo": "Descubre la ondulación",
    "objetivo": "Sentir cómo la cadera sube y baja en una ola, sin doblar la espalda.",
    "pagina": "mariposa",
    "total_m": 1700,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de delfín con tabla, movimiento desde el pecho.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal y patada suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de delfín con tabla: el pecho baja y la cadera sube.",
            "descanso_s": 25,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Delfín de lado con aletas, una pierna delante y otra detrás.",
            "descanso_s": 25,
            "material": "aletas"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Delfín de espaldas con tabla, rodillas juntas.",
            "descanso_s": 25,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Ola: 3 patadas de delfín y 3 brazadas de crol, sin parar.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada de delfín con aletas, ritmo constante.",
            "descanso_s": 25,
            "material": "aletas"
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Patada de delfín con tabla, sin doblar la espalda.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Ondulación suave, brazos en flecha.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 13,
    "dia": "B",
    "nivel": "N6",
    "titulo": "Ondulación con ritmo",
    "objetivo": "Encadenar 25 m de delfín con aletas sin perder la ola ni la respiración.",
    "pagina": "mariposa",
    "total_m": 1750,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de delfín con tabla, cadera alta.",
            "descanso_s": 25,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Delfín de espaldas para sentir el movimiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Ondulación continua con brazos en flecha.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada de delfín con aletas, sin prisa.",
            "descanso_s": 25,
            "material": "aletas"
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Flotación ventral y exhalación.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y respiración amplia.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 13,
    "dia": "C",
    "nivel": "N6",
    "titulo": "Juego de olas",
    "objetivo": "Jugar con la amplitud de la ondulación y mantener el crol como recuperación.",
    "pagina": "mariposa",
    "total_m": 1800,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Delfín de lado con aletas.",
            "descanso_s": 25,
            "material": "aletas"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Delfín de espaldas con tabla.",
            "descanso_s": 25,
            "material": "tabla"
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Juego: 3 patadas de delfín + 1 brazada de crol.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Delfín con aletas, buscando una ola amplia y cómoda.",
            "descanso_s": 25,
            "material": "aletas"
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Ondulación suave, brazos delante.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 14,
    "dia": "A",
    "nivel": "N6",
    "titulo": "Brazos de mariposa, dos patadas",
    "objetivo": "Coordinar dos patadas de delfín por cada brazada de mariposa.",
    "pagina": "mariposa",
    "total_m": 1800,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de delfín con tabla, pecho y cadera en ola.",
            "descanso_s": 25,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Mariposa a un brazo con 2 patadas por brazada.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "2 patadas y 1 brazo: exagera el tiempo de la patada.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Mariposa completa con aletas.",
            "descanso_s": 25,
            "material": "aletas"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Mariposa con aletas, sin perder las 2 patadas.",
            "descanso_s": 30,
            "material": "aletas"
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Ondulación con brazos en flecha.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y respiración tranquila.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 14,
    "dia": "B",
    "nivel": "N6",
    "titulo": "Mariposa corta y limpia",
    "objetivo": "Nadar 25 m de mariposa con dos patadas y un recobro bajo.",
    "pagina": "mariposa",
    "total_m": 1850,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Mariposa a un brazo, el otro delante.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "2 patadas por brazada, contando en voz alta.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Mariposa completa suave.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Mariposa suave con 2 patadas por brazada.",
            "descanso_s": 30,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 50,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Flotación dorsal.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y respiración amplia.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 14,
    "dia": "C",
    "nivel": "N6",
    "titulo": "Ritmo de mariposa",
    "objetivo": "Encontrar un ritmo de mariposa que puedas repetir sin quedarte sin aire.",
    "pagina": "mariposa",
    "total_m": 1900,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de delfín con aletas.",
            "descanso_s": 25,
            "material": "aletas"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Mariposa a un brazo, respirando una vez.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Mariposa completa suave.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 10,
            "dist_m": 25,
            "que": "Juego de ritmo: mariposa suave, descanso corto y repite.",
            "descanso_s": 30,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 50,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Ondulación con brazos delante.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 15,
    "dia": "A",
    "nivel": "N6",
    "titulo": "Mariposa completa en tramos de 25",
    "objetivo": "Unir brazos y dos patadas en 25 m de mariposa con la cabeza baja.",
    "pagina": "mariposa",
    "total_m": 1850,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 25,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Mariposa a un brazo.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Mariposa completa con aletas.",
            "descanso_s": 25,
            "material": "aletas"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Respira una vez: cabeza baja y mirada al fondo.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Mariposa completa con 2 patadas por brazada.",
            "descanso_s": 30,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 50,
            "que": "Crol suave y continuo.",
            "descanso_s": 25,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y respiración tranquila.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 15,
    "dia": "B",
    "nivel": "N6",
    "titulo": "Aguantar 50 m de mariposa por tramos",
    "objetivo": "Hacer 50 m de mariposa en dos tramos de 25 con técnica y descanso corto.",
    "pagina": "mariposa",
    "total_m": 1900,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Mariposa a un brazo.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Mariposa completa suave.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Delfín de espaldas para aflojar.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Mariposa con 2 patadas por brazada.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 50,
            "que": "2×50 m de mariposa en dos tramos de 25 con solo 5 s entre tramos; cuenta las patadas.",
            "descanso_s": 60,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 50,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y respiración amplia.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 15,
    "dia": "C",
    "nivel": "N6",
    "titulo": "Juego de mariposa y estilos",
    "objetivo": "Alternar mariposa con crol y espalda para mantener el ritmo sin perder la ola.",
    "pagina": "mariposa",
    "total_m": 1950,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Delfín de lado con aletas.",
            "descanso_s": 25,
            "material": "aletas"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Mariposa con aletas.",
            "descanso_s": 25,
            "material": "aletas"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Mariposa completa suave.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Juego de ritmo: mariposa suave, sin buscar velocidad.",
            "descanso_s": 30,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Espalda suave para cambiar de patrón.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 50,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 16,
    "dia": "A",
    "nivel": "N6",
    "titulo": "Pulir la mariposa",
    "objetivo": "Corregir el recobro y las dos patadas antes de la prueba de mariposa.",
    "pagina": "mariposa",
    "total_m": 1950,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 25,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Mariposa a un brazo con 2 patadas.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "2 patadas por brazada, contando cada una.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Mariposa completa suave.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Mariposa con 2 patadas por brazada.",
            "descanso_s": 30,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Crol suave y continuo.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y respiración tranquila.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 16,
    "dia": "B",
    "nivel": "N6",
    "titulo": "Ensayar la prueba de mariposa",
    "objetivo": "Probar 25 m de mariposa con dos patadas y ajustar el ritmo.",
    "pagina": "mariposa",
    "total_m": 1975,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Mariposa a un brazo.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Mariposa completa suave.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Delfín de espaldas.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Mariposa con 2 patadas por brazada.",
            "descanso_s": 30,
            "material": null
          },
          {
            "rep": 1,
            "dist_m": 25,
            "que": "Ensayo de prueba: 25 m de mariposa contando las 2 patadas.",
            "descanso_s": 60,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Crol suave y continuo.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Flotación dorsal.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y respiración amplia.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 16,
    "dia": "C",
    "nivel": "N6",
    "titulo": "Cierre N6: 25 m de mariposa",
    "objetivo": "Repasa la ondulación y demuestra 25 m de mariposa con dos patadas por brazada.",
    "pagina": "mariposa",
    "total_m": 2025,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 25,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Mariposa a un brazo.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Mariposa completa suave.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Repasa la mariposa: 25 m suaves de preparación.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 1,
            "dist_m": 25,
            "que": "Prueba N6: 25 m de mariposa con 2 patadas por brazada.",
            "descanso_s": 120,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Espalda suave para recuperar.",
            "descanso_s": 30,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Patada de delfín con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ],
    "prueba": "25 m de mariposa con 2 patadas por brazada, sin perder la ondulación ni el recobro bajo."
  },
  {
    "semana": 17,
    "dia": "A",
    "nivel": "N7",
    "titulo": "Viraje abierto de crol",
    "objetivo": "Girar cerca de la pared, empujar en flecha y salir nadando sin perder ritmo.",
    "pagina": "virajes",
    "total_m": 1950,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación ventral y exhalación.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Viraje abierto de crol por partes: toca, recoge y empuja.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Toca, recoge, empuja: una mano toca la pared y la otra se junta en flecha.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Salida de pared en flecha y 3 patadas antes de la primera brazada.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol con un viraje abierto en cada largo.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 8,
            "dist_m": 50,
            "que": "Crol con viraje abierto, ritmo suave.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Patada con tabla para descargar los brazos.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 25,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 17,
    "dia": "B",
    "nivel": "N7",
    "titulo": "Virajes de espalda y braza",
    "objetivo": "Practicar el viraje abierto de espalda y el viraje a dos manos de braza.",
    "pagina": "virajes",
    "total_m": 1950,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda con viraje abierto: gira por el hombro y empuja en flecha.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Braza con viraje a dos manos: toca, recoge rodillas y empuja.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Mariposa con viraje a dos manos, sin prisa.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Salida de pared en flecha y deslizamiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Espalda con viraje abierto.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Braza con viraje a dos manos.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y respiración amplia.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 17,
    "dia": "C",
    "nivel": "N7",
    "titulo": "Juego de virajes y llegadas",
    "objetivo": "Llegar a la pared con las manos correctas y salir en flecha sin miedo.",
    "pagina": "virajes",
    "total_m": 2000,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol con viraje abierto.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda con viraje abierto.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Braza con viraje a dos manos.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Juego: viraje de crol sin nadar el largo entero, solo acercarse y salir en flecha.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol con viraje abierto.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave para repasar la llegada.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 18,
    "dia": "A",
    "nivel": "N7",
    "titulo": "Salidas y transiciones de estilos",
    "objetivo": "Salir desde la pared y cambiar de estilo en el orden de los 100 m estilos.",
    "pagina": "virajes",
    "total_m": 1950,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación ventral.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Salida de pared: pies en la pared, brazos en flecha, empuja y desliza.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Transición mariposa-espalda: llega con las dos manos y gira.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Transición espalda-braza: toca de espaldas y cambia el patrón.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Transición braza-crol: llega a dos manos y sal con crol.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Estilos por tramos: 25 mariposa + 25 espalda, o 25 braza + 25 crol.",
            "descanso_s": 30,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Patada con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Crol suave y continuo.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y respiración tranquila.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 18,
    "dia": "B",
    "nivel": "N7",
    "titulo": "100 m estilos por partes",
    "objetivo": "Encadenar los cuatro estilos y ensayar la prueba final sin cronómetro.",
    "pagina": "virajes",
    "total_m": 2000,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Salida y viraje de crol.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Mariposa suave con 2 patadas por brazada.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave con cadera alta.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 6,
            "dist_m": 25,
            "que": "Crol de mantenimiento.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 2,
            "dist_m": 100,
            "que": "100 m estilos suaves: mariposa, espalda, braza y crol.",
            "descanso_s": 45,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Patada con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Crol suave y continuo.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Estilos por orden, sin cronómetro.",
            "descanso_s": 25,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y flotación dorsal.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ]
  },
  {
    "semana": 18,
    "dia": "C",
    "nivel": "N7",
    "titulo": "Cierre N7: 100 m estilos cronometrados",
    "objetivo": "Repasa los cuatro estilos y completa la prueba final de 100 m estilos.",
    "pagina": "virajes",
    "total_m": 2050,
    "bloques": [
      {
        "tipo": "calentamiento",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Patada con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Flotación dorsal.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "tecnica",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Crol suave y repaso de viraje.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Mariposa suave con 2 patadas por brazada.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave con cadera alta.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Braza suave con deslizamiento.",
            "descanso_s": 25,
            "material": null
          }
        ]
      },
      {
        "tipo": "principal",
        "series": [
          {
            "rep": 1,
            "dist_m": 100,
            "que": "Crol suave de preparación, sin cronómetro.",
            "descanso_s": 30,
            "material": null
          },
          {
            "rep": 1,
            "dist_m": 100,
            "que": "Prueba final: 100 m estilos cronometrados en orden mariposa, espalda, braza y crol.",
            "descanso_s": 180,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 100,
            "que": "Crol suave de mantenimiento.",
            "descanso_s": 25,
            "material": null
          },
          {
            "rep": 4,
            "dist_m": 50,
            "que": "Patada con tabla.",
            "descanso_s": 20,
            "material": "tabla"
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Estilos por orden, suaves, para repasar las transiciones.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 8,
            "dist_m": 25,
            "que": "Crol suave para terminar.",
            "descanso_s": 20,
            "material": null
          }
        ]
      },
      {
        "tipo": "vuelta-calma",
        "series": [
          {
            "rep": 4,
            "dist_m": 25,
            "que": "Espalda suave y respiración amplia.",
            "descanso_s": 20,
            "material": null
          },
          {
            "rep": 2,
            "dist_m": 25,
            "que": "Crol muy suave.",
            "descanso_s": 20,
            "material": null
          }
        ]
      }
    ],
    "prueba": "100 m de estilos cronometrados en orden mariposa, espalda, braza y crol, con llegadas y virajes válidos."
  }
];
