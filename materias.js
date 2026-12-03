const CURRICULUM = [
  {
    "id": "m1",
    "year": 1,
    "optional": false,
    "name": "Introducción a la Filosofía",
    "hours": 84
  },
  {
    "id": "m2",
    "year": 1,
    "optional": false,
    "name": "Problemática del Conocimiento",
    "hours": 42
  },
  {
    "id": "m3",
    "year": 1,
    "optional": false,
    "name": "Introducción al Derecho",
    "hours": 70
  },
  {
    "id": "m4",
    "year": 1,
    "optional": false,
    "name": "Derecho Romano",
    "hours": 84
  },
  {
    "id": "m5",
    "year": 1,
    "optional": false,
    "name": "Historia de las Instituciones Argentinas y Latinoamericanas",
    "hours": 70
  },
  {
    "id": "m6",
    "year": 1,
    "optional": false,
    "name": "Derecho Político",
    "hours": 70
  },
  {
    "id": "m7",
    "year": 1,
    "optional": false,
    "name": "Derecho Civil",
    "hours": 84
  },
  {
    "id": "m8",
    "year": 1,
    "optional": false,
    "name": "Inglés I",
    "hours": 42
  },
  {
    "id": "m9",
    "year": 2,
    "optional": false,
    "name": "Derecho Penal Parte General I",
    "hours": 56
  },
  {
    "id": "m10",
    "year": 2,
    "optional": false,
    "name": "Derecho Constitucional",
    "hours": 84
  },
  {
    "id": "m11",
    "year": 2,
    "optional": false,
    "name": "Principios de la Economía",
    "hours": 70
  },
  {
    "id": "m12",
    "year": 2,
    "optional": false,
    "name": "Derecho de las Obligaciones I",
    "hours": 56
  },
  {
    "id": "m13",
    "year": 2,
    "optional": false,
    "name": "Inglés II",
    "hours": 56
  },
  {
    "id": "m14",
    "year": 2,
    "optional": false,
    "name": "Práctica Profesional Supervisada I",
    "hours": 42
  },
  {
    "id": "m15",
    "year": 2,
    "optional": false,
    "name": "Derecho Penal Parte General II",
    "hours": 56
  },
  {
    "id": "m16",
    "year": 2,
    "optional": false,
    "name": "Finanzas Públicas y Derecho Tributario",
    "hours": 70
  },
  {
    "id": "m17",
    "year": 2,
    "optional": false,
    "name": "Derecho de las Obligaciones II",
    "hours": 56
  },
  {
    "id": "m18",
    "year": 2,
    "optional": false,
    "name": "Derecho del Consumidor y Defensa de la Competencia",
    "hours": 70
  },
  {
    "id": "m19",
    "year": 2,
    "optional": false,
    "name": "Inglés III",
    "hours": 56
  },
  {
    "id": "m20",
    "year": 2,
    "optional": false,
    "name": "Práctica Profesional Supervisada II",
    "hours": 42
  },
  {
    "id": "m21",
    "year": 3,
    "optional": false,
    "name": "Derecho Penal Parte Especial I",
    "hours": 56
  },
  {
    "id": "m22",
    "year": 3,
    "optional": false,
    "name": "Derecho Comercial y Societario I",
    "hours": 56
  },
  {
    "id": "m23",
    "year": 3,
    "optional": false,
    "name": "Contratos Civiles y Comerciales I",
    "hours": 56
  },
  {
    "id": "m24",
    "year": 3,
    "optional": false,
    "name": "Sociología del Derecho",
    "hours": 70
  },
  {
    "id": "m25",
    "year": 3,
    "optional": false,
    "name": "Práctica Profesional Supervisada III",
    "hours": 42
  },
  {
    "id": "m26",
    "year": 3,
    "optional": false,
    "name": "Derecho Penal Parte Especial II",
    "hours": 56
  },
  {
    "id": "m27",
    "year": 3,
    "optional": false,
    "name": "Derecho Comercial y Societario II",
    "hours": 56
  },
  {
    "id": "m28",
    "year": 3,
    "optional": false,
    "name": "Contratos Civiles y Comerciales II",
    "hours": 56
  },
  {
    "id": "m29",
    "year": 3,
    "optional": false,
    "name": "Filosofía del Derecho",
    "hours": 70
  },
  {
    "id": "m30",
    "year": 3,
    "optional": false,
    "name": "Mediación I",
    "hours": 42
  },
  {
    "id": "m31",
    "year": 3,
    "optional": false,
    "name": "Práctica Profesional Supervisada IV",
    "hours": 42
  },
  {
    "id": "m32",
    "year": 4,
    "optional": false,
    "name": "Derechos Reales I",
    "hours": 56
  },
  {
    "id": "m33",
    "year": 4,
    "optional": false,
    "name": "Títulos Valores",
    "hours": 56
  },
  {
    "id": "m34",
    "year": 4,
    "optional": false,
    "name": "Derecho del Trabajo y la Seguridad Social",
    "hours": 84
  },
  {
    "id": "m35",
    "year": 4,
    "optional": false,
    "name": "Derecho Procesal Civil y Comercial. Parte General",
    "hours": 70
  },
  {
    "id": "m36",
    "year": 4,
    "optional": false,
    "name": "Mediación II",
    "hours": 42
  },
  {
    "id": "m37",
    "year": 4,
    "optional": false,
    "name": "Práctica Profesional Supervisada V",
    "hours": 42
  },
  {
    "id": "m38",
    "year": 4,
    "optional": false,
    "name": "Derechos Reales II",
    "hours": 56
  },
  {
    "id": "m39",
    "year": 4,
    "optional": false,
    "name": "Derecho Procesal Civil y Comercial. Parte Especial",
    "hours": 70
  },
  {
    "id": "m40",
    "year": 4,
    "optional": false,
    "name": "Derecho Concursal",
    "hours": 56
  },
  {
    "id": "m41",
    "year": 4,
    "optional": false,
    "name": "Derecho de las Familias",
    "hours": 70
  },
  {
    "id": "m42",
    "year": 4,
    "optional": false,
    "name": "Derechos Humanos",
    "hours": 42
  },
  {
    "id": "m43",
    "year": 4,
    "optional": false,
    "name": "Metodología de la Investigación I",
    "hours": 56
  },
  {
    "id": "m44",
    "year": 4,
    "optional": false,
    "name": "Práctica Profesional Supervisada VI",
    "hours": 42
  },
  {
    "id": "m45",
    "year": 5,
    "optional": false,
    "name": "Derecho Sucesorio",
    "hours": 70
  },
  {
    "id": "m46",
    "year": 5,
    "optional": false,
    "name": "Derecho Administrativo I",
    "hours": 70
  },
  {
    "id": "m47",
    "year": 5,
    "optional": false,
    "name": "Derecho Procesal Penal I",
    "hours": 70
  },
  {
    "id": "m48",
    "year": 5,
    "optional": false,
    "name": "Derecho Internacional Público y de la Integración",
    "hours": 70
  },
  {
    "id": "m49",
    "year": 5,
    "optional": false,
    "name": "Mediación III",
    "hours": 42
  },
  {
    "id": "m50",
    "year": 5,
    "optional": false,
    "name": "Práctica Profesional Supervisada VII",
    "hours": 56
  },
  {
    "id": "m51",
    "year": 5,
    "optional": false,
    "name": "Derecho Administrativo II",
    "hours": 70
  },
  {
    "id": "m52",
    "year": 5,
    "optional": false,
    "name": "Derecho Procesal Penal II",
    "hours": 70
  },
  {
    "id": "m53",
    "year": 5,
    "optional": false,
    "name": "Derecho de los Recursos Naturales, Aguas; y Protección del Medio Ambiente",
    "hours": 70
  },
  {
    "id": "m54",
    "year": 5,
    "optional": false,
    "name": "Derecho Internacional Privado",
    "hours": 70
  },
  {
    "id": "m55",
    "year": 5,
    "optional": false,
    "name": "Metodología de la Investigación II",
    "hours": 56
  },
  {
    "id": "m56",
    "year": 5,
    "optional": false,
    "name": "Práctica Profesional Supervisada VIII",
    "hours": 56
  },
  {
    "id": "m57",
    "year": 3,
    "optional": true,
    "name": "Derecho Público Provincial y Municipal",
    "hours": 42
  },
  {
    "id": "m58",
    "year": 3,
    "optional": true,
    "name": "Derecho de la Salud y Responsabilidad Médica",
    "hours": 42
  },
  {
    "id": "m59",
    "year": 3,
    "optional": true,
    "name": "Criminología",
    "hours": 42
  },
  {
    "id": "m60",
    "year": 3,
    "optional": true,
    "name": "Derecho del Transporte",
    "hours": 42
  },
  {
    "id": "m61",
    "year": 4,
    "optional": true,
    "name": "Derecho Electoral",
    "hours": 42
  },
  {
    "id": "m62",
    "year": 4,
    "optional": true,
    "name": "Derecho del Deporte",
    "hours": 42
  },
  {
    "id": "m63",
    "year": 4,
    "optional": true,
    "name": "Inteligencia Criminal y Crimen Organizado",
    "hours": 42
  },
  {
    "id": "m64",
    "year": 4,
    "optional": true,
    "name": "Derecho Aeronáutico",
    "hours": 42
  },
  {
    "id": "m65",
    "year": 4,
    "optional": true,
    "name": "Derecho Aduanero",
    "hours": 42
  },
  {
    "id": "m66",
    "year": 4,
    "optional": true,
    "name": "Derecho Procesal",
    "hours": 42
  },
  {
    "id": "m67",
    "year": 4,
    "optional": true,
    "name": "Constitucional",
    "hours": 42
  },
  {
    "id": "m68",
    "year": 4,
    "optional": true,
    "name": "Derecho Informático",
    "hours": 42
  },
  {
    "id": "m69",
    "year": 4,
    "optional": true,
    "name": "Análisis Económico del Derecho",
    "hours": 42
  },
  {
    "id": "m70",
    "year": 4,
    "optional": true,
    "name": "Derecho Bancario Bursátil y Seguros",
    "hours": 42
  },
  {
    "id": "m71",
    "year": 4,
    "optional": true,
    "name": "Propiedad Horizontal y Conjuntos Inmobiliarios",
    "hours": 42
  },
  {
    "id": "m72",
    "year": 5,
    "optional": true,
    "name": "Derecho Penal Económico",
    "hours": 42
  },
  {
    "id": "m73",
    "year": 5,
    "optional": true,
    "name": "Procedimientos y Procesos Administrativos Especiales",
    "hours": 42
  },
  {
    "id": "m74",
    "year": 5,
    "optional": true,
    "name": "Empresa Familiar",
    "hours": 42
  },
  {
    "id": "m75",
    "year": 5,
    "optional": true,
    "name": "Integración Regional",
    "hours": 42
  },
  {
    "id": "m76",
    "year": 5,
    "optional": true,
    "name": "Derecho de los Negocios Internacionales",
    "hours": 42
  },
  {
    "id": "m77",
    "year": 5,
    "optional": true,
    "name": "Derecho Notarial y Registral",
    "hours": 42
  }
];
