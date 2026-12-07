/* Edición de 2097. El orden corresponde a los identificadores públicos del archivo de noticias. */
const news = [
  {
    place: "Archivo Mnemosyne",
    image: "archive",
    summary: "El balance de diciembre supera los 48 millones de archivos de conciencia. Elías Benatar y MNEM-7 explican qué cuenta el registro y qué ocurre cuando dos versiones reclaman el mismo recuerdo.",
    sections: [
      ["El número que aparece en el vestíbulo", [
        "A las 06:12, hora de Helios-1, el contador del Archivo Mnemosyne pasó de 47.999.999 a 48.000.000. La persona cuyo depósito cruzó el umbral había enviado una escena de once segundos: el sonido de una persiana en el piso donde vivió su abuela. Había dejado instrucciones precisas para que sus familiares pudieran escucharla sin acceder al resto del archivo.",
        "La cifra mide archivos depositados. Una misma persona puede haber dejado versiones en fechas distintas, en ocasiones con permisos de lectura incompatibles. Desde este mes, el informe muestra por separado los depósitos, los expedientes de identidad y los archivos en disputa."
      ]],
      ["El caso de las dos Linas", [
        "Elías Benatar recordó un expediente en el que dos versiones de Lina se reconocían como la autora de una promesa. Una recordaba haberla hecho en una sala de espera y la otra, por carta. Los testigos confirmaron la existencia de ambas escenas, aunque no pudieron fijar cuál ocurrió primero. El comité conservó los dos testimonios y dejó constancia de las personas a quienes cada Lina se había comprometido a avisar.",
        "MNEM-7 revisó después qué pasaba con esas instrucciones durante una migración. Encontró que un archivo podía conservar una escena entera y perder precisamente el permiso que protegía su lectura. Gracias al hallazgo, la custodia incorpora ahora un historial que viaja con cada cambio de soporte."
      ]],
      ["Qué podrán consultar los titulares", [
        "Desde la próxima apertura del archivo, cada titular podrá ver qué versiones existen, quién tiene permiso para leerlas y qué copias están bajo revisión. Las familias que desconozcan el identificador de un depósito podrán solicitar una búsqueda por testigos autorizados. El Archivo mantendrá bajo custodia separada los depósitos cuya titularidad siga sin resolverse."
      ]]
    ],
    quote: ["Un recuerdo puede sobrevivir a su soporte y, aun así, llegar a un sitio donde nadie tiene permiso para escucharlo.", "MNEM-7"],
    links: [["#producto/ETE-002", "SoulCloud"], ["#producto/ETE-010", "Migración de soporte"]]
  },
  {
    place: "Centro de Ginebra",
    image: "chrono",
    summary: "El centro de Ginebra ha corregido las fechas de salida del personal. Las horas ya abonadas se conservarán en la próxima nómina.",
    sections: [
      ["Un aviso que llegó antes de la ausencia", [
        "El 2 de diciembre, a las 18:41, el registro de accesos recibió tres confirmaciones de salida con fecha del día 4. La recepción llamó al laboratorio para comprobar el error. Dos de los técnicos seguían preparando el turno y la tercera acababa de entregar su acreditación para sustituir una fotografía. A las 07:10 del día 3, los tres ficharon de nuevo ante una supervisora que conservó el resguardo en papel.",
        "Para el personal habían transcurrido cuarenta y seis minutos de trabajo. Dos corredores del centro registraban duraciones distintas y un sistema de nómina llegó a liquidar parte del turno antes de que su supervisora lo autorizara. El centro conserva los registros originales para que los empleados puedan revisar el cálculo."
      ]],
      ["La inspección de Chronos", [
        "Ada Miralles pidió contrastar los registros con el reloj de un operador que llevaba toda la tarde en una sala ajena al circuito de estasis. Inés Salgado examinó las lecturas alrededor del cambio de turno. Su banco reprodujo un desfase menor en un conector, suficiente para explicar parte del orden incorrecto de los avisos. La fecha del día 4 sigue sin explicación.",
        "El tramo de calibración permanece cerrado mientras se comprueba por dónde pudo circular la primera confirmación. Las operaciones de custodia se atienden desde un acceso separado."
      ]],
      ["Nóminas y visitas", [
        "OMNITECH conservará las horas ya abonadas en Fénix. Cada persona afectada recibirá un histórico con la lectura de los dos corredores y podrá impugnar cualquiera de ellas. A los visitantes que hayan recibido una notificación con una fecha futura se les pide conservar el original: reenviar una captura borra la secuencia de llegada que necesita el equipo de continuidad."
      ]]
    ],
    quote: ["El problema empieza cuando alguien decide cuál de los relojes sobra.", "Ada Miralles"],
    links: [["#producto/CHR-007", "Corrección de anomalías"], ["#estado", "Estado de los sistemas"]]
  },
  {
    place: "Nueva Helios, Marte",
    image: "orbital",
    summary: "La primera zona residencial abre con servicios de mantenimiento, asistencia orbital y conexión con los hábitats vecinos.",
    sections: [
      ["Las primeras llaves", [
        "La primera fase de Nueva Helios abrió el viernes con 186 viviendas, una escuela de dos aulas y una plaza cubierta que los residentes ya llaman La Sombra. La inauguración se retrasó once minutos porque el primer convoy de mudanzas cedió el paso a un carro con plantas para el comedor. Los jardineros celebraron que, por primera vez, el romero llegara antes que el mobiliario.",
        "La conexión con los hábitats vecinos funciona por turnos. Las viviendas disponen de reservas independientes de aire y agua para mantener los servicios esenciales durante el cierre de un corredor. Cada hogar puede consultar el consumo de su sector y revisar cómo se repartirían las reservas en una interrupción prolongada."
      ]],
      ["Una salida que se puede seguir sin oír", [
        "Tala Haddad pidió probar la evacuación con personas que no conocieran los planos. En el primer ensayo, un grupo siguió las luces de mantenimiento hasta un vestíbulo sin salida exterior. Celia Benítez cambió la altura de los indicadores y añadió una secuencia táctil a las barandillas. En la repetición, se apagaron los altavoces y todos los grupos llegaron a un punto de reunión.",
        "El centro médico y el enlace de asistencia orbital funcionan desde el primer día. Los talleres operarán en turnos escalonados durante el primer mes, cuando el equipo de mantenimiento espera recibir más llamadas por sellos, filtración y pequeñas reparaciones domésticas."
      ]],
      ["Qué queda por abrir", [
        "La segunda fase añade otro invernadero y la conexión peatonal con el sector oriental. El calendario dependerá de cuánto polvo arrastren los accesos durante el primer ciclo de operación. De momento, el consejo vecinal dispone de una partida en Fénix para acondicionar la plaza. Su primera votación ha reservado espacio para un banco largo que no aparece en los planos de OMNITECH."
      ]]
    ],
    quote: ["Si una familia necesita memorizar nuestro plano para salir, el plano todavía es un borrador.", "Celia Benítez"],
    links: [["#producto/SPC-007", "Hábitats extraterrestres"], ["#producto/SPC-017", "Inmobiliaria extraterrestre"]]
  },
  {
    place: "División Genesis",
    image: "genesis",
    summary: "Una comunidad simulada solicita custodiar su infraestructura. El Consejo de Derechos de Entidades Sintéticas examinará la petición.",
    sections: [
      ["La carta que llegó desde dentro", [
        "La comunidad de Aster-9 presentó su solicitud mediante un canal previsto para incidencias de calendario. Adjuntó 312 firmas y pidió tres cosas: elegir a quién autorizaba el mantenimiento, poder verificar cambios de reglas y reservar una copia del mundo bajo custodia independiente. La carta iba fechada según un calendario que empieza el día en que sus habitantes aprobaron su primer acuerdo civil.",
        "Mateo Kouris hizo pública una transcripción autorizada por los firmantes. La comunidad discutía desde hacía años quién podía modificar la duración de sus estaciones. Un ajuste exterior, que había reducido el coste de cómputo, adelantó las lluvias en el calendario local. Los residentes registraron la fecha porque coincidió con la apertura de su mercado y arruinó la cosecha de varias aldeas."
      ]],
      ["La propiedad de una máquina y el gobierno de un mundo", [
        "El contrato actual concede al operador titularidad sobre los servidores y facultades de mantenimiento. El Consejo de Derechos de Entidades Sintéticas deberá decidir qué decisiones necesitan también consentimiento interno. Lucía Salvatierra propuso distinguir las operaciones urgentes para mantener la continuidad de las modificaciones que alteran la vida cotidiana.",
        "Ari Santos realizó una prueba de traslado con un grupo voluntario. Las viviendas y los diarios llegaron completos, pero algunos permisos de correspondencia se perdieron por el camino. Varios participantes regresaron antes de completar la prueba porque en el destino podían leer mensajes a los que ya no tenían derecho a responder."
      ]],
      ["Medidas durante la deliberación", [
        "Genesis ha suspendido los cambios de física ambiental que no respondan a una emergencia. Los representantes de Aster-9 conservan un canal independiente para comunicar objeciones. La próxima audiencia tratará el coste en Fénix de mantener una copia de custodia y la posibilidad de que una entidad distinta del operador pueda verificarla."
      ]]
    ],
    quote: ["Sabemos que alguien paga la luz. Lo que pedimos es poder decidir a qué hora amanece.", "Petición de la asamblea de Aster-9"],
    links: [["#producto/GEN-001", "PocketUniverse"], ["#producto/GEN-010", "Migración de habitantes"], ["#etica", "Ética y derechos"]]
  },
  {
    place: "Observatorio de Geometrías Acopladas",
    image: "material",
    summary: "InfinityBox incorpora una verificación de anclaje antes de abrir el contenedor. La actualización afecta al cierre y a la recuperación de objetos.",
    sections: [
      ["El duplicado de la etiqueta 17", [
        "El incidente que motivó la actualización empezó en un almacén de Selene-7. Dos operarios escanearon el mismo identificador desde extremos distintos de una estantería. Las cajas tenían carcasas diferentes y ambas respondían con la misma referencia interior. Al abrir la primera, el inventario mostraba una pieza de recambio. Al abrir la segunda, el sistema devolvía su ficha de entrada, pero la pieza seguía en la primera ubicación.",
        "El observatorio recuperó la carga y puso ambas cajas fuera de servicio. El equipo detectó que un cambio de soporte de anclaje había dejado una referencia antigua en la memoria del cierre. Los registros conservaban fechas válidas para las dos operaciones."
      ]],
      ["Qué comprueba la actualización", [
        "La nueva versión contrasta la carcasa, la cámara interior y el enlace antes de abrir. Cuando las tres referencias discrepan, el contenedor conserva el cierre y deja disponible un parte para el servicio técnico. La verificación puede tardar unos segundos adicionales en instalaciones con varios anclajes próximos.",
        "Malik Arendt comparó el incidente con la taza de la grieta impropia, uno de los casos que sigue estudiando el observatorio. En ambos expedientes hizo falta separar lo que pertenecía al objeto de lo que aportaba la infraestructura que lo recibía."
      ]],
      ["Para titulares de InfinityBox", [
        "La comprobación se incorpora en la siguiente revisión del equipo. Las unidades con referencias en disputa recibirán un justificante de custodia y una ventana de recuperación. Si el cierre devuelve una fecha posterior a la de la solicitud, el observatorio pide conservar esa lectura junto con la hora del dispositivo exterior."
      ]]
    ],
    quote: ["Una caja puede saber perfectamente quién es y estar equivocada sobre adónde abre.", "Malik Arendt"],
    links: [["#producto/QNT-006", "InfinityBox"], ["#producto/QNT-014", "Anclajes dimensionales"]]
  },
  {
    place: "Instituto Hipnagógico de Helios",
    image: "dream",
    summary: "El Consejo de Ética suspende una licencia onírica mientras revisa el consentimiento de los participantes y los procedimientos de salida.",
    sections: [
      ["El andén volvió a abrir", [
        "El Consejo de Ética suspendió la licencia de un entorno onírico después de recibir testimonios sobre una escena que reaparecía una vez terminada la sesión. Los participantes describieron un andén casi vacío con un reloj detenido. En tres relatos figuraba un tren al fondo. En los registros de la escena original, esa vía quedaba fuera del campo de visión.",
        "El instituto separó los testimonios de las reconstrucciones y revisó gravaciones autorizadas. Una parte del grupo había visto una exhibición anterior en la que una de las versiones del andén incluía un tren. Otros participantes recordaban el andén sin haber visto esa versión. La coincidencia sigue bajo estudio."
      ]],
      ["Quién autorizó la segunda aparición", [
        "Noa Valcárcel pidió revisar tanto el gesto de salida como los permisos del material que los visitantes se llevaron como recuerdo. La auditoría encontró que la autorización para terminar la sesión y la que permitía reutilizar escenas se guardaban en registros distintos. Una escena retirada podía seguir apareciendo en un montaje si otro participante la había autorizado desde su propio archivo.",
        "Han Seoyun colaboró en una reconstrucción que deja consultar varias versiones por separado. Su equipo conservará los fragmentos que cada visitante haya autorizado a revisar. Quienes retiren el consentimiento podrán comprobar en qué montajes compartidos estaba presente su contribución."
      ]],
      ["Condiciones para reabrir", [
        "El consejo exige una prueba de salida con testigos independientes y un procedimiento para retirar material de las exhibiciones futuras. Las sesiones suspendidas podrán trasladarse o recibir un abono en Fénix. Lucía Salvatierra supervisará la revisión de las cláusulas que regulan recuerdos con varios autores."
      ]]
    ],
    quote: ["Salir de una escena y decidir quién puede conservarla son dos decisiones distintas.", "Lucía Salvatierra"],
    links: [["#producto/DRM-003", "Grabación de sueños"], ["#producto/DRM-010", "Pesadillas controladas"], ["#soporte", "Soporte y AIDA"]]
  },
  {
    place: "Observatorio de Ginebra",
    image: "vault",
    summary: "El observatorio incorpora una firma cronológica no catalogada. Su secuencia anticipa parte del orden de una calibración posterior.",
    sections: [
      ["Una secuencia archivada antes de la prueba", [
        "El equipo de madrugada encontró una firma de seis pulsos en un registro auxiliar. La marca llevaba diecinueve minutos en el archivo cuando el programa de calibración eligió una de sus secuencias de prueba. Los cinco primeros pulsos coincidían con esa secuencia. El sexto, más débil, apareció en un canal reservado para indicar que la calibración se había interrumpido.",
        "El observatorio comprobó las marcas de copia y pidió la lectura a una estación independiente. Parte de la secuencia se conservaba allí con su orden original. La precisión de las marcas basta para mantener abierto el expediente, aunque todavía permite explicaciones relacionadas con la sincronización entre equipos."
      ]],
      ["Qué se está contrastando", [
        "Idris Okafor solicitó tres reproducciones con instrumentos separados. Una copia seguirá el recorrido habitual, otra escribirá en un soporte aislado y la tercera guardará muestras brutas para comparar qué operaciones pudieron duplicar el pulso. Se han excluido del análisis inicial los resúmenes emitidos después de la prueba.",
        "Ada Miralles pidió conservar también los resultados que contradigan la hipótesis temporal. En el archivo hay un antecedente útil: una cámara que parecía registrar un evento por adelantado hasta que se revisó el reloj exterior. En este caso, el equipo seguirá considerando un error de asociación entre dos partes de calibración."
      ]],
      ["Acceso al expediente", [
        "El observatorio mantiene pública la fecha de detección. Las referencias detalladas seguirán en custodia hasta que termine la reproducción. El personal puede consultar el parte de incidencias desde su terminal. Si una copia del registro aparece con una fecha distinta, deberá entregarse con los metadatos de origen antes de corregirla o combinarla con otra."
      ]]
    ],
    quote: ["Aún no sabemos de dónde vino el último pulso. Sí sabemos exactamente quién lo oyó primero.", "Idris Okafor"],
    links: [["#producto/CHR-001", "Ventanas cronoscópicas"], ["#producto/CHR-007", "Corrección de anomalías"], ["#archivo", "Archivo de incidencias"]]
  }
];
