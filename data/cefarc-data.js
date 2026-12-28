/* ==========================================================================
   CEFARC — Base de datos estática del sitio multipágina
   Edite este archivo para agregar o modificar artículos del Blog, miembros
   del directorio, noticias de Actualidad, eventos, sesiones e investigación.
   ========================================================================== */

window.CEFARC_DATA = {
  site: {
    name: "CEFARC",
    fullName: "Círculo de Estudios y Formación en Arbitraje y Resolución de Conflictos",
    city: "Trujillo, Perú",
    email: "cefarccirculodeestudios@gmail.com",
    phone: "+51 961 303 561",
    phoneHref: "tel:+51961303561",
    linkedin: "https://www.linkedin.com/company/c%C3%ADrculo-de-estudios-y-formaci%C3%B3n-en-arbitraje-y-resoluci%C3%B3n-de-conflictos",
    logo: "./assets/logo-cefarc.png"
  },

  /* Directorio de representantes y miembros (quienes-somos.html) */
  members: [
    {
      id: "gabriel-cruz",
      name: "Gabriel Alejandro Cruz",
      role: "Dirección General",
      category: "Junta Directiva",
      affiliation: "[Facultad / Universidad — Trujillo]",
      email: "cefarccirculodeestudios@gmail.com",
      initials: "GC",
      bio: "Representante institucional de CEFARC. Coordina la estrategia académica, las líneas de investigación y la vinculación interinstitucional del círculo."
    },
    {
      id: "luis-crespo",
      name: "Luis Sebastian Crespo Herrera",
      role: "Secretaría General",
      category: "Junta Directiva",
      affiliation: "[Facultad / Universidad — Trujillo]",
      email: "cefarccirculodeestudios@gmail.com",
      initials: "LC",
      bio: "Responsable de la gestión administrativa, actas colegiadas, articulación de comisiones y seguimiento de los acuerdos académicos de CEFARC."
    },
    {
      id: "comision-editorial",
      name: "[Nombre y apellidos por designar]",
      role: "Comisión de Publicaciones y Editorial",
      category: "Comisiones",
      affiliation: "[Universidad — Perú]",
      email: "cefarccirculodeestudios@gmail.com",
      initials: "CE",
      bio: "Dirige la recepción, revisión preliminar, coordinación de pares y edición digital del Blog CEFARC y de los cuadernos de jurisprudencia."
    },
    {
      id: "comision-formacion",
      name: "[Nombre y apellidos por designar]",
      role: "Comisión de Formación y Eventos",
      category: "Comisiones",
      affiliation: "[Universidad — Perú]",
      email: "cefarccirculodeestudios@gmail.com",
      initials: "CF",
      bio: "Planifica los foros nacionales, conferencias magistrales, talleres prácticos y programas de preparación para competencias arbitrales."
    },
    {
      id: "secretaria-membresia",
      name: "[Nombre y apellidos por designar]",
      role: "Secretaría de Membresía y Relaciones Institucionales",
      category: "Comisiones",
      affiliation: "[Universidad — Perú]",
      email: "cefarccirculodeestudios@gmail.com",
      initials: "SM",
      bio: "Conduce las convocatorias semestrales de ingreso, la inducción de miembros aspirantes y la coordinación con círculos y centros arbitrales."
    },
    {
      id: "espacio-investigador",
      name: "[Investigador Asociado — Convocatoria 2027]",
      role: "Investigador Asociado",
      category: "Investigadores Asociados",
      affiliation: "[Universidad o Estudio Jurídico]",
      email: "",
      initials: "IA",
      bio: "Perfil reservado para egresados, docentes invitados y especialistas que colaboran con artículos doctrinales y sesiones académicas."
    },
    {
      id: "espacio-ordinario",
      name: "[Miembro Ordinario — Convocatoria 2027]",
      role: "Miembro Ordinario",
      category: "Miembros Ordinarios",
      affiliation: "[Facultad de Derecho — Trujillo]",
      email: "",
      initials: "MO",
      bio: "Espacio reservado para integrantes activos de los grupos permanentes de investigación en arbitraje comercial, contratación pública y MASC."
    }
  ],

  /* Artículos doctrinales del Blog CEFARC (blog.html & articulo.html) */
  articles: [
    {
      slug: "control-judicial-anulacion-laudo-contrataciones-estado",
      category: "Contrataciones con el Estado",
      title: "El alcance del control judicial por motivación aparente en la anulación de laudos de contratación pública",
      date: "15 Ene 2027",
      readingTime: "8 min de lectura",
      excerpt: "Un análisis doctrinal sobre la delicada frontera entre el defecto de motivación tutelable vía recurso de anulación y la prohibición de revisar el fondo de la controversia conforme al Decreto Legislativo N.º 1071.",
      author: {
        name: "Comisión de Investigación CEFARC",
        role: "Área de Arbitraje en Contratación Pública",
        initials: "CI",
        bio: "Nota doctrinal elaborada por el grupo permanente de estudio en contratación estatal y control judicial del laudo de CEFARC (Trujillo, Perú). Texto de muestra listo para ser atribuido a su autor definitivo."
      },
      sections: [
        {
          id: "seccion-i",
          heading: "I. Planteamiento del problema",
          paragraphs: [
            "El recurso de anulación de laudo arbitral constituye la única vía impugnatoria ordinaria prevista en el sistema arbitral peruano para garantizar la validez formal y el respeto de las garantías mínimas del debido proceso [1]. Sin embargo, en las controversias derivadas de contratos con el Estado, la práctica judicial evidencia una tensión recurrente entre la deferencia hacia la decisión arbitral y el control constitucional de la motivación.",
            "Cuando las salas comerciales o civiles examinan un supuesto de motivación aparente o incongruente, el riesgo institucional consiste en transformar un mecanismo extraordinario de control de validez en una segunda instancia encubierta que desnaturaliza la definitividad del laudo."
          ]
        },
        {
          id: "seccion-ii",
          heading: "II. La prohibición de revisar el fondo en la Ley de Arbitraje",
          paragraphs: [
            "El artículo 62 del Decreto Legislativo N.º 1071 consagra de forma expresa que la autoridad judicial se encuentra prohibida, bajo responsabilidad, de pronunciarse sobre el fondo de la controversia, el contenido de la decisión o calificar los criterios, motivaciones o interpretaciones expuestas por el tribunal arbitral [2].",
            "Esta regla legal responde a un estándar comparado consolidado: la anulación solo puede prosperar ante vicios taxativos de naturaleza estructural, como la inexistencia o invalidez del convenio, la afectación grave del derecho de defensa o la resolución fuera del marco de la competencia conferida por las partes."
          ]
        },
        {
          id: "seccion-iii",
          heading: "III. Diferenciación entre motivación insuficiente y discrepancia interpretativa",
          paragraphs: [
            "En sede de anulación, únicamente debería configurarse un defecto invalidante cuando el razonamiento del tribunal resulte puramente formal, carezca de conexión lógica con los hechos probados o ignore por completo una pretensión o defensa determinante debidamente alegada durante el proceso [3].",
            "Por el contrario, la sola circunstancia de que una de las partes —o incluso el órgano judicial— prefiera una lectura alternativa de la norma de contrataciones o de la cláusula penal no autoriza a anular la decisión arbitral. El error de juicio o de interpretación no equivale a una vulneración al debido proceso."
          ]
        },
        {
          id: "seccion-iv",
          heading: "IV. Conclusiones operativas",
          paragraphs: [
            "Fortalecer la seguridad jurídica en los arbitrajes con el Estado exige una doble disciplina: de los tribunales arbitrales, una exposición ordenada, trazable y completa de los fundamentos fácticos y jurídicos que sostienen cada extremo resolutivo; y del Poder Judicial, un escrutinio estricto que invalide únicamente defectos manifiestos sin sustituir la valoración técnica del árbitro."
          ]
        }
      ],
      footnotes: [
        {
          num: 1,
          text: "Decreto Legislativo N.º 1071, Decreto Legislativo que norma el Arbitraje, artículos 62 y 63 (causales taxativas del recurso de anulación de laudo arbitral)."
        },
        {
          num: 2,
          text: "Sobre la prohibición de revisión del fondo y la deferencia hacia la jurisdicción arbitral en el Perú, véase la doctrina nacional consolidada en comentarios sistemáticos al artículo 62 del D. Leg. N.º 1071."
        },
        {
          num: 3,
          text: "El test de motivación constitucional exige distinguir entre inexistencia o apariencia de motivación y el mero desacuerdo respecto de la corrección interpretativa del laudo."
        }
      ]
    },
    {
      slug: "estandar-probatorio-bifurcacion-arbitraje-comercial",
      category: "Arbitraje Comercial",
      title: "Bifurcación procesal y estándares probatorios en controversias comerciales complejas",
      date: "28 Ene 2027",
      readingTime: "7 min de lectura",
      excerpt: "Criterios prácticos para decidir cuándo conviene dividir la fase de jurisdicción o responsabilidad respecto de la cuantificación de daños, y cómo gestionar la carga de la prueba con eficiencia procesal.",
      author: {
        name: "Comisión de Investigación CEFARC",
        role: "Área de Arbitraje Comercial",
        initials: "CI",
        bio: "Ensayo de muestra redactado para el Blog CEFARC - Edición 2027. Reemplace estos datos con el perfil académico del autor correspondiente."
      },
      sections: [
        {
          id: "seccion-i",
          heading: "I. La bifurcación como herramienta de eficiencia",
          paragraphs: [
            "En controversias comerciales de alta cuantía o marcada complejidad técnica, los tribunales arbitrales enfrentan el desafío de evitar costos desproporcionados derivados de pericias económicas extensas cuando existe una objeción preliminar capaz de poner fin al proceso o delimitar sustancialmente su alcance [1].",
            "La bifurcación procesal permite separar cuestiones discretas —como jurisdicción, prescripción o determinación de responsabilidad— de la fase de cuantificación del daño, siempre que concurra una probabilidad razonable de ahorro real de tiempo y recursos."
          ]
        },
        {
          id: "seccion-ii",
          heading: "II. Criterios para conceder o denegar la bifurcación",
          paragraphs: [
            "La práctica arbitral contemporánea suele ponderar tres factores acumulados: la seriedad prima facie de la objeción preliminar, su aptitud para resolver total o parcialmente el litigio, y el grado de autonomía fáctica entre la cuestión preliminar y el fondo [2].",
            "Cuando la prueba de la jurisdicción o de la responsabilidad se superpone estrechamente con la valoración de los daños, bifurcar puede resultar contraproducente y duplicar audiencias, declaraciones testimoniales y escritos postulatorios."
          ]
        },
        {
          id: "seccion-iii",
          heading: "III. Gestión del estándar probatorio",
          paragraphs: [
            "A diferencia de los códigos procesales estatales rígidos, las reglas arbitrales reconocen amplia flexibilidad al tribunal para determinar la admisibilidad, pertinencia y peso de la prueba. Las Reglas de la IBA sobre Práctica de Prueba sirven frecuentemente como referencia orientadora para equilibrar el acceso a documentos y la carga argumentativa de quien alega un hecho constitutivo o extintivo."
          ]
        }
      ],
      footnotes: [
        {
          num: 1,
          text: "El principio de conducción eficiente y económica del procedimiento arbitral obliga a ponderar la proporcionalidad de los actos probatorios frente a la cuantía y complejidad del caso."
        },
        {
          num: 2,
          text: "En el arbitraje comercial comparado, los tres criterios clásicos de bifurcación (seriedad prima facie, potencial dispositivo y separabilidad fáctica) constituyen la pauta más difundida en órdenes procesales."
        }
      ]
    },
    {
      slug: "juntas-resolucion-disputas-prevencion-conflictos-obra",
      category: "MASC y JRD",
      title: "Las Juntas de Resolución de Disputas como mecanismo preventivo en contratos de infraestructura pública",
      date: "10 Feb 2027",
      readingTime: "6 min de lectura",
      excerpt: "El valor de la intervención temprana y el acompañamiento técnico permanente durante la ejecución de obras para reducir paralizaciones, sobrecostos y arbitrajes posteriores.",
      author: {
        name: "Comisión de Investigación CEFARC",
        role: "Área de Mecanismos Alternativos y JRD",
        initials: "CI",
        bio: "Artículo de muestra del Blog CEFARC sobre prevención y gestión colaborativa de controversias en contratos de construcción e infraestructura."
      },
      sections: [
        {
          id: "seccion-i",
          heading: "I. Del litigio posterior a la gestión en tiempo real",
          paragraphs: [
            "La ejecución de proyectos de infraestructura pública suele verse expuesta a variaciones de ingeniería, interferencias, retrasos climáticos y adicionales de obra. Cuando estas divergencias se postergan hasta el cierre del contrato, la pérdida de trazabilidad técnica incrementa el riesgo de paralizaciones prolongadas [1].",
            "Las Juntas de Resolución de Disputas (JRD) —inspiradas en los dispute boards internacionales— ofrecen una respuesta preventiva al acompañar la obra desde sus etapas iniciales y emitir recomendaciones u opiniones vinculantes de manera oportuna."
          ]
        },
        {
          id: "seccion-ii",
          heading: "II. Función consultiva y función decisoria",
          paragraphs: [
            "Uno de los rasgos más valiosos de la JRD permanente reside en su doble rol: la asistencia informal para desactivar tensiones técnicas antes de que escalen, y la emisión de decisiones motivadas de cumplimiento obligatorio inmediato mientras las partes no obtengan una revisión arbitral posterior [2].",
            "Esta continuidad operativa protege el interés público comprometido en la entrega de infraestructura esencial y permite que las controversias sobre costos o plazos se resuelvan con el conocimiento fresco de los hechos en campo."
          ]
        },
        {
          id: "seccion-iii",
          heading: "III. Desafíos para su consolidación institucional",
          paragraphs: [
            "El éxito de las JRD en el país depende de la especialización ética y técnica de sus miembros, la definición clara de cronogramas de visitas de obra y la disposición de entidades y contratistas para utilizar el mecanismo de buena fe, evitando convertirlo en un simple trámite previo al arbitraje."
          ]
        }
      ],
      footnotes: [
        {
          num: 1,
          text: "Las controversias de construcción se caracterizan por una alta densidad técnica y probatoria, cuyo registro simultáneo disminuye sustancialmente las asimetrías de información."
        },
        {
          num: 2,
          text: "La obligatoriedad inmediata de la decisión de la JRD busca asegurar el flujo contractual de la obra sin privar a las partes del derecho a someter eventualmente el diferendo a arbitraje."
        }
      ]
    },
    {
      slug: "medidas-cautelares-arbitro-emergencia-tutela-efectiva",
      category: "Arbitraje Internacional",
      title: "Tutela cautelar y árbitro de emergencia: criterios de apariencia del derecho y peligro en la demora",
      date: "24 Feb 2027",
      readingTime: "7 min de lectura",
      excerpt: "Evaluación de la eficacia y los límites de las medidas dictadas antes de la constitución del tribunal arbitral, así como su coordinación con el apoyo cautelar de los jueces nacionales.",
      author: {
        name: "Comisión de Investigación CEFARC",
        role: "Área de Arbitraje Internacional",
        initials: "CI",
        bio: "Nota académica de muestra preparada para el Blog CEFARC sobre tutela cautelar urgente en reglamentos arbitrales modernos."
      },
      sections: [
        {
          id: "seccion-i",
          heading: "I. La urgencia antes de la constitución del tribunal",
          paragraphs: [
            "Entre el surgimiento de la disputa y la instalación formal del tribunal arbitral puede transcurrir un lapso crítico en el cual existe riesgo de ejecución de garantías, dispersión de activos o alteración irreversible de la situación contractual [1].",
            "La figura del árbitro de emergencia ha sido incorporada por los principales reglamentos institucionales para brindar una respuesta cautelar especializada en plazos breves, preservando el carácter confidencial y técnico del arbitraje."
          ]
        },
        {
          id: "seccion-ii",
          heading: "II. Estándares de concesión y proporcionalidad",
          paragraphs: [
            "Además de la apariencia del derecho (fumus boni iuris) y el peligro en la demora (periculum in mora), la práctica internacional exige analizar la urgencia cualificada —es decir, por qué la medida no puede esperar a la constitución del tribunal ordinario— y el balance de perjuicios entre las partes [2].",
            "Asimismo, el dictado de una medida cautelar suele acompañarse de la evaluación de una contracautela adecuada que cubra los eventuales daños derivados de una orden posteriormente modificada o dejada sin efecto."
          ]
        },
        {
          id: "seccion-iii",
          heading: "III. Coexistencia con la tutela cautelar judicial",
          paragraphs: [
            "La disponibilidad del árbitro de emergencia no desplaza necesariamente el rol complementario de los tribunales estatales, especialmente cuando se requiere el auxilio coercitivo sobre terceros o la ejecución expedita en jurisdicciones específicas. La elección estratégica del foro exige evaluar ejecutabilidad, tiempos y reserva del proceso."
          ]
        }
      ],
      footnotes: [
        {
          num: 1,
          text: "Los reglamentos arbitrales modernos suelen establecer plazos de pocos días hábiles desde la designación del árbitro de emergencia hasta la emisión de la decisión cautelar provisional."
        },
        {
          num: 2,
          text: "El requisito de urgencia cualificada evita utilizar la vía de emergencia para peticiones que podrían tramitarse regularmente una vez constituido el tribunal arbitral definitivo."
        }
      ]
    }
  ],

  /* Noticias, convocatorias y comunicados (actualidad.html) */
  news: [
    {
      id: "convocatoria-blog-2027",
      category: "Convocatoria Editorial",
      date: "Ene 2027",
      title: "Apertura de recepción de artículos para el Blog CEFARC — Edición 2027",
      summary: "Se invita a estudiantes, egresados y especialistas a remitir artículos breves, comentarios de laudo y notas críticas sobre arbitraje y MASC bajo nuestros lineamientos editoriales.",
      body: [
        "La Comisión de Publicaciones y Editorial de CEFARC informa la apertura de la convocatoria permanente para la Edición 2027 del Blog CEFARC de Arbitraje y Resolución de Conflictos.",
        "Se recibirán contribuciones originales en materia de arbitraje comercial, contratación pública, arbitraje de inversiones, negociación, mediación y juntas de resolución de disputas. Los textos deberán remitirse en formato editable (.docx) al correo cefarccirculodeestudios@gmail.com.",
        "Consulte la extensión sugerida, formato de citación y criterios de evaluación en la sección de Investigación y Lineamientos Editoriales."
      ],
      ctaLink: "./investigacion.html#lineamientos",
      ctaLabel: "Ver lineamientos editoriales"
    },
    {
      id: "convocatoria-membresia-2027",
      category: "Institucional",
      date: "Feb 2027",
      title: "Cronograma referencial de la próxima convocatoria de nuevos miembros",
      summary: "CEFARC abrirá inscripciones semestrales para integrar los grupos permanentes de investigación en las modalidades de miembro aspirante, ordinario e investigador asociado.",
      body: [
        "El Círculo de Estudios y Formación en Arbitraje y Resolución de Conflictos (CEFARC) prepara su próxima convocatoria semestral dirigida a estudiantes y jóvenes egresados con vocación por la investigación jurídica y el debate arbitral.",
        "El proceso comprende evaluación curricular, manifestación de interés en un grupo permanente de estudio y entrevista académica con representantes del círculo. Las fechas exactas se confirmarán a través de nuestros canales oficiales.",
        "Los interesados pueden registrar su preinscripción en el apartado de Membresía o escribir a cefarccirculodeestudios@gmail.com."
      ],
      ctaLink: "./membresia.html",
      ctaLabel: "Ir a Membresía"
    },
    {
      id: "nota-jurisprudencial-2027",
      category: "Nota Jurisprudencial",
      date: "Mar 2027",
      title: "Observatorio de criterios sobre anulación de laudos y control de motivación",
      summary: "Nuestro grupo permanente de Contrataciones con el Estado sistematizará resoluciones relevantes emitidas en materia arbitral para su publicación periódica en el Blog.",
      body: [
        "Como parte del plan de trabajo académico 2027, el grupo de estudio en Contrataciones con el Estado elaborará fichas de seguimiento jurisprudencial centradas en el alcance de las causales taxativas del artículo 63 del Decreto Legislativo N.º 1071.",
        "Cada entrega destacará el problema jurídico planteado, el criterio adoptado por la sala revisora y una reflexión crítica orientadora para la práctica arbitral y la redacción de laudos.",
        "Las notas completas se irán incorporando de forma abierta en el apartado de Blog CEFARC."
      ],
      ctaLink: "./blog.html",
      ctaLabel: "Explorar el Blog"
    }
  ],

  /* Eventos próximos (index.html y formacion.html) */
  events: [
    {
      day: "18",
      month: "May",
      ariaDate: "18 de mayo de 2027",
      category: "Foro",
      title: "Foro Nacional sobre Arbitraje en Contrataciones con el Estado y Control Judicial del Laudo",
      meta: "Modalidad híbrida · 18:00 – 20:30 h · [Auditorio / Plataforma virtual]",
      modalValue: "Foro Nacional sobre Arbitraje en Contrataciones con el Estado y Control Judicial del Laudo (18 MAY)"
    },
    {
      day: "06",
      month: "Jun",
      ariaDate: "06 de junio de 2027",
      category: "Conferencia",
      title: "Conferencia Magistral: Estándares Probatorios y Bifurcación en el Arbitraje Comercial",
      meta: "Modalidad virtual · 19:00 – 20:30 h · [Transmisión vía Zoom]",
      modalValue: "Conferencia Magistral: Estándares Probatorios y Bifurcación en el Arbitraje Comercial (06 JUN)"
    },
    {
      day: "22",
      month: "Jul",
      ariaDate: "22 de julio de 2027",
      category: "Taller",
      title: "Taller Práctico de Redacción de Convenios Arbitrales y Escritos Postulatorios",
      meta: "Modalidad presencial · 16:00 – 19:00 h · [Sede académica], Trujillo",
      modalValue: "Taller Práctico de Redacción de Convenios Arbitrales y Escritos Postulatorios (22 JUL)"
    }
  ],

  /* Videoteca / sesiones grabadas (carrusel en formacion.html) */
  sessions: [
    {
      tag: "Sesión académica",
      title: "Introducción al Convenio Arbitral y Patologías Frecuentes",
      meta: "Duración: [60 min] · Ponente: [Por confirmar]",
      summary: "Elementos esenciales de la cláusula arbitral, supuestos de extensión a partes no signatarias y buenas prácticas de redacción preventiva.",
      linkLabel: "Ver grabación [Próximamente]"
    },
    {
      tag: "Conversatorio",
      title: "Ética, Independencia e Imparcialidad en la Función Arbitral",
      meta: "Duración: [75 min] · Ponente: [Por confirmar]",
      summary: "Deber de revelación, aplicación orientadora de las Directrices de la IBA sobre Conflictos de Intereses y causales de recusación.",
      linkLabel: "Ver grabación [Próximamente]"
    },
    {
      tag: "Seminario",
      title: "Cálculo y Acreditación de Daños en Arbitraje de Construcción",
      meta: "Duración: [90 min] · Ponente: [Por confirmar]",
      summary: "Articulación entre pericia técnica de ingeniería y valoración económica del daño emergente, lucro cesante y gastos generales.",
      linkLabel: "Ver grabación [Próximamente]"
    }
  ],

  /* Grupos de investigación y documentos institucionales (investigacion.html) */
  researchGroups: [
    {
      number: "01",
      title: "Arbitraje Comercial y Societario",
      text: "Estudio de controversias contractuales complejas, acuerdos de accionistas, responsabilidad civil, bifurcación procesal y ejecución de laudos comerciales."
    },
    {
      number: "02",
      title: "Contrataciones con el Estado",
      text: "Análisis de la normativa de contratación pública, ampliaciones de plazo, adicionales de obra, liquidación y control judicial vía anulación."
    },
    {
      number: "03",
      title: "Arbitraje Internacional y de Inversiones",
      text: "Seguimiento de tratados bilaterales de inversión, estándares de protección internacional, tutela cautelar urgente y práctica arbitral comparada."
    },
    {
      number: "04",
      title: "MASC, Mediación y JRD",
      text: "Investigación aplicada en negociación colaborativa, conciliación especializada, mediación comercial y Juntas de Resolución de Disputas."
    }
  ],

  institutionalPapers: [
    {
      type: "Documento de trabajo",
      date: "Edición 2027",
      title: "Guía Básica de Verificación de Convenios Arbitrales y Cláusulas Escalonadas",
      summary: "Herramienta académica de consulta rápida para identificar elementos indispensables y evitar cláusulas patológicas en contratos civiles y comerciales.",
      status: "Próximamente · PDF"
    },
    {
      type: "Opinión institucional",
      date: "Edición 2027",
      title: "Reflexiones sobre Transparencia y Publicidad de Laudos en Contratación Pública",
      summary: "Documento colegiado sobre el equilibrio entre acceso a la información, predictibilidad arbitral y confidencialidad de secretos comerciales.",
      status: "En elaboración"
    },
    {
      type: "Cuaderno de jurisprudencia",
      date: "Edición 2027",
      title: "Compendio de Criterios Judiciales sobre Recursos de Anulación de Laudo",
      summary: "Sistematización anual de resoluciones relevantes que delimitan el alcance del artículo 63 del Decreto Legislativo N.º 1071.",
      status: "En elaboración"
    }
  ],

  /* Documentos estatutarios y normativas (normativas.html) */
  regulations: [
    {
      code: "REG-01",
      title: "Reglamento de Membresía y Convocatorias",
      summary: "Define las categorías de miembro (aspirante, ordinario e investigador asociado), requisitos de postulación, derechos, deberes y causales de renovación.",
      status: "Documento institucional · [Enlace PDF pendiente]"
    },
    {
      code: "REG-02",
      title: "Reglamento Editorial del Blog CEFARC",
      summary: "Establece los criterios de originalidad, extensión, sistema de citación, evaluación por pares y cronograma de publicación para autores invitados y miembros.",
      status: "Documento institucional · [Enlace PDF pendiente]"
    },
    {
      code: "REG-03",
      title: "Código de Ética Académica e Integridad",
      summary: "Recoge los estándares de probidad científica, atribución de fuentes, respeto al debate plural, confidencialidad interna y prevención de conflictos de interés.",
      status: "Documento institucional · [Enlace PDF pendiente]"
    }
  ]
};
