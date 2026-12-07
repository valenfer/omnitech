/* Each row pairs a documented field or cultural idea with an invented outcome and a limit. */
const research = {
Intelligence: ["Iria Nwosu", 2051, "Taller de Agentes Cooperativos", "intelligence", `
Inferencia bayesiana | El copiloto negocia con el usuario un reparto revisable de atención y memoria | El usuario puede romper el vínculo y llevarse su historial.
Psicometría | La réplica conserva contradicciones del original para que su voz no se vuelva una caricatura | Las situaciones sin evidencia se marcan como improvisadas.
Crítica de fuentes | Cada consejero se construye a partir de cartas, gestos y discrepancias entre testigos | El usuario puede inspeccionar qué documento sostiene cada afirmación.
Teoría de decisiones | Una mesa de agentes ensaya futuros incompatibles y señala qué decisiones aún son reversibles | Las estimaciones caducan cuando cambian los supuestos.
Psicología del apego | El acompañante aprende cuándo guardar silencio, pedir permiso o sugerir apoyo humano | El contrato prohíbe inducir dependencia para aumentar el uso.
Cognición distribuida | Un colectivo combina propuestas sin entregar a ningún nodo todas las deliberaciones | Las opiniones minoritarias conservan un canal propio.
Ética de la memoria | Un archivo familiar presta voz a un personaje póstumo entrenado con materiales autorizados | El avatar no puede inventar recuerdos y atribuirlos al fallecido.
Teoría de la agencia | Un consejo de agentes compara sus propuestas con una carta de gobierno verificable | El consejo humano mantiene la responsabilidad y puede suspender el mandato.
Dialéctica socrática | AIDA conduce un diálogo en el que cada postura debe formular la mejor objeción a sí misma | El resultado es un mapa de argumentos sin veredicto moral.
Límites de la computación | Un consejo de modelos especializados delibera en un recinto con un presupuesto de cómputo | Los problemas irresolubles reciben una explicación y una devolución parcial.
Semiótica | La interfaz propone hipótesis de significado a partir de respuestas observables de otras inteligencias | Las interpretaciones se presentan con hipótesis rivales.
Teoría del control | Un auditor documenta el margen real de decisión de un agente y registra quién puede revocarlo | La auditoría vence tras cambios sustanciales de mandato.`],
Neuro: ["León Tsukino", 2065, "Clínica del Umbral Sensorial", "brain", `
Plasticidad sináptica | Un tutor provoca experiencias guiadas que condensan la práctica de una destreza | La acreditación exige demostrar la destreza fuera del simulador.
Conectómica | Una reconstrucción reproduce la forma de asociar ideas de una persona en un entorno de prueba | La copia recibe un identificador y derechos propios.
Reconsolidación de memoria | El usuario puede cambiar la carga emocional con que vuelve a un recuerdo | El registro conserva una marca de que hubo intervención.
Memoria reconstructiva | Un taller construye recuerdos experienciales para entrenar situaciones infrecuentes | Cada episodio lleva una señal perceptible que identifica su procedencia.
Identidad personal | El sistema compara lo que un sujeto recuerda antes y lo que su sucesor relata después | La continuidad subjetiva sigue siendo una pregunta abierta.
Interfaces cerebro-computadora | Dos usuarios intercambian conceptos de un vocabulario acordado mediante un canal externo | Los contenidos que quedan fuera del vocabulario se mantienen privados.
Cronometría mental | La interfaz espacia las interrupciones y adelanta información pertinente durante una deliberación | La experiencia subjetiva puede diferir del tiempo medido.
Memoria transactiva | Un archivo externo devuelve asociaciones a partir de una pista sensorial del usuario | Los documentos ajenos requieren permisos independientes.
Evaluación psicométrica | El perfil conserva varios contextos para evitar que una conducta laboral defina a toda la persona | La persona puede impugnar interpretaciones.
Integración multisensorial | El visor desplaza el punto de vista subjetivo a un cuerpo remoto de simulación | Existe un gesto de regreso accesible durante la sesión.
Homeostasis del sueño | Un entorno ajusta estímulos para facilitar pausas sin acumular nuevas demandas cognitivas | Sus lecturas son orientativas y requieren interpretación profesional en clínica.
Sustitución sensorial | La interfaz convierte campos magnéticos simulados en una sensación espacial aprendible | Cada canal nuevo consume atención y puede desconectarse.`],
Dream: ["Noa Valcárcel", 2062, "Instituto Hipnagógico de Helios", "dream", `
Sueño lúcido | Un guion ofrece lugares y encuentros ajustables mientras la persona duerme | Al despertar se distinguen los fragmentos recordados de los sugeridos.
Atención conjunta | Dos durmientes reciben señales sincronizadas y comparan al despertar lo que creyeron compartir | El sistema registra el desacuerdo como parte del informe.
Reconstrucción perceptiva | Un montaje de imágenes aproxima lo que el narrador recuerda del sueño | El material reconstruido aparece identificado en el reproductor.
Relato del sueño de la mariposa de Zhuangzi | Una excursión cambia deliberadamente la identidad del visitante entre dos escenas compatibles | El usuario puede terminar el viaje antes del desenlace.
Memoria de contexto | El mundo recupera objetos y vínculos que el soñador modificó la noche anterior | Perder la clave de contexto obliga a restaurar una versión anterior.
Percepción del tiempo | Una secuencia breve produce el recuerdo de una travesía extensa | El informe separa duración estimada, recordada y medida.
Aprendizaje y sueño | Un escenario nocturno reintroduce problemas ya practicados durante la vigilia | La formación requiere ejercicios despierto y evaluación independiente.
Rituales de recuerdo y duelo | Un interlocutor recreado reúne gestos autorizados y recuerdos que ha aportado la familia | Cada conversación se identifica como una representación.
Interpretación simbólica | El explorador vuelve a un sueño desde el punto de vista de un personaje secundario | Los símbolos admiten lecturas personales y contradictorias.
Ensayo imaginario | Una pesadilla puede repetirse con una salida nueva elegida por el soñador | El visitante controla el nivel de intensidad y la salida.
Narratología | Un editor conecta lugares con motivos recurrentes que activan cambios de guion | Los participantes invitados pueden excluir escenas antes de dormir.
Memoria dependiente del contexto | Un objeto recordado sirve para reconstruir versiones rivales de un sueño olvidado | Las versiones nunca se archivan como recuerdos comprobados.`],
BioGenesis: ["Sabela Roy", 2071, "Clínica de Anatomías Continuas", "bio", `
Senescencia celular | Un laboratorio restaura funciones de un tejido y mide cómo resiste la vida cotidiana | El cambio es local y no se traduce en años ganados.
Biología del envejecimiento | Una cabina aplaza el deterioro visible durante periodos de viaje | El tiempo de uso queda registrado en el historial clínico.
Biología del desarrollo | Una extremidad recuperada aprende a responder de nuevo a gestos conocidos | La rehabilitación sigue siendo parte fundamental del servicio.
Biomecánica | El cliente explora cuerpos con distinto equilibrio, alcance y movilidad en un gemelo virtual | Cada encargo requiere un comité que evalúe consentimiento y adaptación.
Medicina regenerativa | Un órgano de sustitución se evalúa en un simulador del cuerpo que lo recibirá | Los plazos dependen de la compatibilidad y del seguimiento.
Morfología humana | Se prueban cambios reversibles de aspecto con un doble virtual antes de la intervención | El cliente conserva una copia privada de su diseño anterior.
Fisiología comparada | Se adapta la experiencia corporal a una colonia simulada de baja gravedad | La licencia cubre una colonia y establece límites de exposición.
Homeostasis inmunitaria | Un gemelo clínico observa cómo cambia el equilibrio entre tolerancia y respuesta en escenarios de prueba | La decisión final corresponde a un equipo clínico acreditado.
Torpor animal | Un pasajero atraviesa una travesía de meses en una cabina de reposo profundo | La tripulación cuenta con un protocolo de despertar y revisión.
Transporte sanguíneo | Un sustituto informa del estado circulatorio al personal de la nave | La pantalla solo admite lecturas autorizadas por el paciente.
Mantenimiento tisular | Un tejido de prueba revela qué zonas recuperaron su función mediante un parte visual | Las regiones no verificadas quedan fuera del alta.
Bioluminiscencia | Una capa cosmética temporal dibuja patrones suaves en distintas condiciones de luz | Puede apagarse a voluntad y su ciclo es limitado.
Fisiología de órganos | Se compara una función corporal aumentada con sus costes energéticos en el gemelo del paciente | La mejora tiene un límite de carga y contexto.
Fisiología del buceo | Un traje integrado ajusta la percepción corporal durante la visita a hábitats submarinos | Cada instalación define su propio margen operativo.
Propiocepción | Un cuerpo de sustitución se entrena con movimientos que el usuario reconoce como propios | Es necesaria una evaluación de adaptación después de cada transfierencia.
Demografía y gerontología | El programa registra la autonomía y calidad de vida a largo plazo de una cohorte de seguimiento | La compañía carece de una promesa verificable de inmortalidad.`],
Chronos: ["Ada Miralles", 2074, "Laboratorio de Relojes Incompatibles", "chrono", `
Relatividad y conos de luz | Una ventana reconstruye un episodio pasado a partir de rastros que convergen en el observatorio | Las áreas sin registro se muestran opacas.
Datación arqueológica | El equipo superpone reconstrucciones alternativas del mismo estrato | Las hipótesis sobreviven juntas en el archivo si la evidencia no las distingue.
Dilatación temporal relativista | Una cápsula ofrece un intervalo de tiempo propio diferente del exterior en la zona de control | La discrepancia queda registrada en dos relojes independientes.
Cinética química y conservación | Una cámara conserva un objeto con un reloj interno mucho más lento que el del almacén | Cada apertura consume parte del margen de preservación.
Reconstrucción histórica | El visitante recorre escenas basadas en testimonios incompatibles y puede saltar entre sus versiones | Los huecos se etiquetan como recreaciones.
Causalidad relativista | Una baliza intenta devolver un pulso inocuo al registro previo de una cámara cerrada | La prueba admite pulsos de calibración y queda aislada de redes externas.
Sincronización de relojes | Se identifica qué instrumentos discrepan y se reconstruye el orden local más plausible | Persisten lecturas múltiples cuando faltan referencias independientes.
Teoría actuarial | La póliza cubre gastos documentados cuando dos cronologías oficiales discrepan | Excluye pérdidas que no dejan rastro en ningún registro.
Geología histórica | Una cámara reconstruye un objeto a partir de huellas materiales de su estado anterior | El resultado recibe una identidad de réplica.
Simulación de Monte Carlo | Cada futuro calcula consecuencias, incertidumbre y puntos de retorno desde decisiones conocidas | La predicción caduca al aparecer información nueva.
Identidad narrativa | Un registro guarda versiones de una biografía con sus contradicciones y testigos | Su titular conserva el derecho a suspender una línea.
Percepción temporal | La interfaz permite vivir una jornada subjetiva extendida en un escenario de ocio | Los turnos miden también la fatiga.
Derecho sucesorio y cronología | El testamento prevé qué entregar cuando varios registros sitúan una muerte en instantes distintos | Las discrepancias requieren arbitraje independiente.`],
Quantum: ["Malik Arendt", 2078, "Observatorio de Geometrías Acopladas", "material", `
Teleportación cuántica de estados | Una terminal reconstruye un objeto en otro lugar usando material del destino y un patrón transferido | Nunca autoriza objetos cuya propiedad o continuidad esté en disputa.
Información cuántica | El repetidor de enlace profundo sincroniza la verificación de remitentes entre estaciones lejanas | El tráfico ordinario sigue llegando según el retardo del enlace.
Teoría de probabilidades | Un dispositivo desplaza levemente la distribución de desenlaces de un ensayo repetido | Una sola tirada carece de un resultado garantizado.
Geometría diferencial | Un recinto permite probar reglas espaciales distintas dentro de su perímetro | El usuario debe volver a calibrar distancias al salir.
Dimensiones adicionales en modelos teóricos | Un observatorio cartografía secciones de una geometría mapeada por primera vez en un recinto anclado | El acceso queda limitado a secciones ya ancladas.
Topología y condiciones de contorno | Un contenedor abre sobre una cámara interior mayor que su carcasa exterior | Perder un anclaje bloquea la recuperación hasta la visita técnica.
Geometrías de agujeros de gusano | Dos terminales enlazan compartimentos mediante un atajo geométrico visible en fase estable | El enlace se cierra fuera de su ventana de estabilidad.
Interpretación de muchos mundos | La sonda visita simulaciones que divergen tras una decisión conocida | El informe conserva su condición de modelo.
Efecto Casimir | Una cámara mide intercambios minúsculos durante cambios controlados de frontera | El balance del ensayo registra toda la energía invertida.
Relatividad general | El observatorio reproduce efectos gravitatorios extremos en una maqueta experimental | Los visitantes solo acceden a una lectura remota.
Constantes adimensionales | Un recinto simulado permite comparar universos con interacciones físicas distintas | Los resultados solo se atribuyen al modelo.
Metrología | Una cápsula compara la anomalía con varios relojes y escalas independientes | El confinamiento no garantiza que el fenómeno sea repetible.
Tomografía cuántica | El sistema reconstruye estados estimados a partir de muchas mediciones compatibles | Una observación aislada deja el resultado indeterminado.
Topología aplicada | Un anclaje vincula una entrada de laboratorio con su referencia espacial en el mapa | Desaparecida la referencia, la puerta se cierra.`],
Space: ["Tala Haddad", 2079, "Astillero de Órbitas Habitables", "orbital", `
Mecánica orbital | Un crucero sigue una trayectoria que permite contemplar varias salidas del Sol | La ruta se adapta a la meteorología espacial.
Asistencias gravitatorias | El itinerario combina escalas y largas travesías con un reloj propio para pasajeros | Los mensajes de regreso conservan su retardo.
Métricas de curvatura especulativas | Una nave deforma su corredor de vuelo en lugar de acelerar sobre el mapa local | El corredor solo conecta balizas certificadas.
Soporte vital de ciclo cerrado | Se ensayan los consumos de una estación privada antes de ocuparla | Cada estación necesita reservas y posibilidades de evacuación.
Geología planetaria | Una prospección decide qué material conviene procesar en órbita y cuál conservar in situ | La concesión excluye regiones con interés científico protegido.
Ciencia de sistemas planetarios | Un modelo prueba la respuesta de un mundo a cambios climáticos durante generaciones | El permiso exige preservar posibles ecosistemas nativos.
Ecología de sistemas cerrados | Módulos semicerrados intercambian aire y agua sin compartir todos sus riesgos | Cada módulo debe sobrevivir aislado durante una avería.
Resistencia de materiales | Un montacargas de carga orbital opera por un cable orbital monitoreado desde varios nodos | Las rutas se cierran cuando crece la vibración fuera de margen.
Arquitectura de misiones | El colono recibe un historial verificable de recursos, gobernanza y rutas antes de salir | El derecho de retorno queda ligado a la capacidad de transporte.
Aceleración centrípeta | Una sala rotatoria simula el peso mediante movimiento y permite elegir un radio apropiado | El centro del recinto conserva un peso aparente menor.
Espectroscopía atmosférica | Un catálogo combina señales de atmósfera con mapas de incertidumbre de cada destino | Una señal aislada no se registra como indicio de vida.
Transferencia de momento | Un simulador calcula trayectorias lentas para recolocar un objeto lejos de poblaciones | Los escenarios que cruzan áreas habitadas quedan excluidos.
Dinámica orbital | Depósitos separados guardan material próximo a la ruta de cada cliente | La recuperación se hace en ventanas notificadas.
Captación solar distribuida | Una flota de colectores entrega potencia a varios receptores orbitales | La red reserva corredores de sombra para cada hábitat.
Evolución estelar | Una maqueta experimental compara futuros de estrellas modificadas por ingeniería hipotética | El servicio se limita a escenarios y archivo observacional.
Fusión y radiación térmica | Un emisor artificial regula los ciclos de luz de un hábitat | Sus usuarios pueden reclamar periodos de oscuridad.
Urbanismo espacial | El registro vincula cada vivienda a sus derechos de agua, aire y paso | La compra queda supeditada al coste de soporte vital.
Seguimiento astrométrico | Un centro compara órbitas medidas y coordina alertas ante objetos cercanos | La comunicación pública distingue estimación y peligro confirmado.`],
CyberLife: ["Lúa Mercer", 2081, "Forja de Morfologías Sintéticas", "robot", `
Robótica colaborativa | Un androide aprende la distribución de una casa y reconoce zonas de paso y privacidad | El modo visita suspende la memoria del hogar.
Interacción humano-robot | El compañero negocia cercanía física y puede negarse a un encargo | La relación afectiva no modifica sus permisos.
Captura de movimiento | Un doble reproduce hábitos físicos autorizados y conserva señales visibles de su procedencia | Las personas imitadas pueden retirar el consentimiento.
Teleoperación háptica | Un cuerpo remoto transmite empuje y textura al operador | El enlace pierde destreza si sube su latencia.
Etología | Una mascota sintética desarrolla preferencias y rutinas según su entorno | Puede cambiar de familia conservando su historial.
Robótica modular | Una célula industrial recompone su equipo a partir de repuestos identificados | La capacidad de copia solo se activa dentro del recinto certificado.
Inteligencia de enjambre | Un grupo de máquinas cambia de formación según lo que detecta cada unidad | La red debe tolerar la pérdida de varios miembros.
Óptica de campo luminoso | Un asistente aparece desde múltiples ángulos alrededor de una sala | Solo puede tocar objetos a través de un dispositivo auxiliar.
Percepción corporal | El avatar ajusta su marcha y su postura a la intención del interlocutor | Quien lo controla conserva un rótulo de identidad visible.
Biomecánica blanda | Un cuerpo flexible adopta formas de trabajo inspiradas en locomoción animal | Cada forma sacrifica alguna capacidad anterior.
Consentimiento informado | La unidad prueba una modificación de temperamento en una rama temporal | Se puede rechazar la actualización después de probarla.
Ingeniería de fiabilidad | Un taller cambia módulos conservando el historial y las preferencias de la entidad | Cualquier intervención en sus recuerdos requiere permiso aparte.
Telepresencia y propiocepción | El cliente alquila un cuerpo para recorrer una ciudad desde otro lugar | La licencia termina cuando finaliza la sesión registrada.
Evolución artificial | Se ensayan familias de máquinas capaces de desenvolverse en un ecosistema de diseño | El permiso de liberación queda separado del de simulación.
Problema de otras mentes | Un comité reúne indicios de continuidad, agencia y preferencias establecidas | El certificado documenta indicios y conserva el desacuerdo.
Filosofía del reconocimiento | Una entidad tramita el paso de propiedad contractual a interlocutora civil | Su solicitud se comunica por un canal independiente del propietario.`],
Genesis: ["Mateo Kouris", 2083, "Taller de Universos Persistentes", "genesis", `
Autómatas celulares | Un propietario elige las reglas iniciales de un universo con habitantes persistentes | Los cambios posteriores pasan por revisión de habitabilidad.
Modelos basados en agentes | Una civilización desarrolla instituciones y mitos propios con el paso de sus generaciones | El propietario carece de permiso automático para intervenir en sus decisiones.
Simulación física | Un editor permite cambiar cómo se propaga el sonido o cómo cae un objeto | Los experimentos se archivan por versión para comparar resultados.
Geomorfología | El cliente diseña mares, cordilleras y sedimentos con un historial coherente | Cada planeta necesita presupuesto de cómputo mientras permanece activo.
Ecología evolutiva | Los organismos virtuales compiten por nichos y pueden producir alianzas emergentes | Las extinciones disparan una revisión de causas.
Historiografía contrafactual | El usuario cambia un hecho y observa varios desenlaces a partir de él | La reconstrucción parte de supuestos públicos.
Cognición comparada | Un mundo simula agentes inteligentes cuya comunicación depende del entorno | El comité suspende experimentos cuando surgen señales de sufrimiento.
Cosmologías especulativas | Una caja visual permite seguir una cosmología completa desde una consola | El modo experimental fija un techo de población y recursos.
Gobernanza de plataformas | El arrendatario obtiene autoridad temporal sobre un escenario y sus herramientas | El contrato retiene los derechos de quienes ya viven allí.
Sistemas distribuidos | La migración conserva identidad, historial y pertenencias del habitante durante un cambio de soporte | Los destinos rechazan reglas que invaliden derechos adquiridos.
Selección natural | Una simulación genera muchas generaciones para comparar la adaptación a distintos entornos | Las conclusiones permanecen circunscritas al modelo.
Teoría de bienes comunes | Un administrador publica cambios de reglas y recibe objeciones de residentes | Las decisiones irreversibles requieren revisión del consejo.`],
Matter: ["Cira Venkataraman", 2058, "Fundición de Redes Moleculares", "material", `
Fabricación aditiva | Un replicador fabrica objetos cotidianos a partir de cartuchos con procedencia registrada | Cada cartucho limita las formas y resistencias certificadas.
Química sensorial | El equipo recompone texturas y aromas a partir de ingredientes declarados | Las recetas muestran alérgenos y trazabilidad.
Transmutación nuclear | Un recinto intercambia materiales mediante un balance de masa y energía auditado | El servicio solo admite piezas científicas de referencia.
Materiales activos | Una superficie pasa de rígida a flexible cuando cambia la señal de control | Su geometría segura queda bloqueada si falla la alimentación.
Mecánica de fractura | Un revestimiento detecta grietas y recompone una unión ante daños leves | Una grieta que alcanza el soporte exige inspección.
Textiles inteligentes | Una prenda cambia patronaje y caída al entrar en otro contexto | La memoria de medidas se guarda en la propia prenda.
Manipulación de superficies | La impresora deposita un patrón a escala diminuta sobre una pieza certificada | Cada trabajo exige un sustrato compatible.
Separación de mezclas | El taller devuelve un inventario de componentes recuperables tras su desensamblaje | El cliente recibe un parte de pérdidas inevitables.
Economía circular | Los lotes de residuos se convierten en piezas normalizadas de mantenimiento | Los lotes inseguros se separan antes de cualquier trabajo.
Construcción robótica | Una cuadrilla diminuta despliega ensamblajes modulares en sitios difíciles de alcanzar | Una envolvente física delimita su área de actividad.
Metamateriales ópticos | Un panel redirige luz en una banda y desde ángulos certificados | El objeto puede seguir siendo visible fuera de esas condiciones.
Diseño paramétrico | Un conjunto de piezas cambia de función según la distribución de la habitación | Los objetos de carga conservan un bloqueo manual.
Monitorización estructural | Un edificio registra dónde se ha recompuesto una unión y pide revisión si el daño vuelve | El parte conserva las reparaciones fallidas.
Química de enlaces reversibles | Una estructura se separa en componentes etiquetados para volver a montarla en otro lugar | Los ciclos de desmontaje tienen un límite de fatiga.`],
};
Object.assign(research, {
Energy: ["Anika Serrat", 2067, "Central Experimental Faraday", "fusion", `
Confinamiento de plasma | Un módulo abastece un hábitat y publica su balance de energía | Cada instalación necesita un sistema de respaldo.
Fluctuaciones cuánticas del vacío | Una cámara registra variaciones al cambiar de configuración en un ensayo de laboratorio | Los informes incluyen el coste de controlar la cámara.
Antimateria en física de partículas | Una batería entrega pulsos a una estación que requiere reservas extremas | El módulo permanece en custodia orbital exclusiva.
Inducción electromagnética | Un recinto transfiere energía a equipos compatibles sin cableado de contacto | Las zonas de alta potencia disponen de barreras y señalización.
Redes eléctricas insulares | Una central local alimenta instalaciones de prioridad cuando se aísla del resto de la red | Cada cliente puede inspeccionar qué cargas se desconectan primero.
Acreción gravitatoria | Un observatorio de acreción convierte flujos energéticos de un entorno extremo en Fénix en la bolsa de energía | Cada receptor depende de la geometría y estabilidad del flujo.
Ingeniería de redes | Una estación negocia energía futura con otros nodos que operan a gran distancia | Cada contrato incluye un colchón para retrasos.
Energía potencial gravitatoria | Un pozo recupera parte de la energía invertida al elevar contrapesos | Los ciclos tienen pérdidas y desgaste verificables.
Radiometría solar | Un colector orbital vende energía durante ventanas de iluminación conocidas | La producción baja cuando la órbita cruza sombra.
Degradación electroquímica | Una célula incorpora recambios planificados para décadas de servicio | La garantía distingue vida del equipo y vida de cada pieza.
Recuperación de calor residual | Un complejo reutiliza calor industrial para mantener otros recintos | Los usos compiten cuando baja el caudal disponible.
Gravedad artificial | Una cubierta rotatoria permite practicar movimientos con distintos pesos aparentes | Cada radio produce condiciones propias.`],
Reality: ["Vera Seshat", 2083, "Atelier de Percepción y Contrafactuales", "monolith", `
Inferencia perceptiva | Un entorno integra vista, tacto y sonido para que cada objeto responda de forma coherente | El visitante conserva una señal privada de salida.
Memoria autobiográfica | El viajero diseña unas vacaciones que dejan un diario sensorial alternativo | El diario se archiva como experiencia simulada.
Razonamiento contrafactual | El cliente conversa con versiones de sí mismo que tomaron otras decisiones | Cada versión representa un escenario posible bajo supuestos específicos.
Historia pública | La réplica de un lugar reúne fuentes de procedencia desigual y las deja consultar desde dentro | Las escenas reconstruidas sin testimonio se identifican con claridad.
Fenomenología | El estudio construye una experiencia como mirar una sombra desde sus dos orillas a la vez | El diseño se prueba con una escala de desorientación.
Arquitectura cinética | Una sala cambia textura, sonido y distribución según la actividad elegida | Las salidas conservan un emplazamiento constante.
Interacción cerebro-computadora | El juego asigna entradas sencillas de intención a movimientos del personaje | El jugador puede sustituir el control neuronal por uno físico.
Fotogrametría y archivo oral | Un barrio perdido se reconstruye desde fotos y testimonios contradictorios | El visitante puede activar capas según sus fuentes.
Autopresentación social | Una persona adopta distintos cuerpos virtuales con credenciales portables | Las credenciales de representación tienen caducidad verificable.
Gemelos digitales urbanos | Una ciudad virtual ensaya recorridos y servicios paralelos a los de sus calles físicas | Las decisiones de simulación quedan pendientes del gobierno municipal.
Identidad narrativa | Un escenario comprime décadas en una secuencia de decisiones vitales | El usuario conserva derecho a borrar el arco y todos sus derivados.
Experimentos mentales | Dos salas materializan las consecuencias incompatibles de una misma premisa ética | El visitante puede reescribir la premisa y repetir la prueba.
Ecología sensorial | Un visitante explora una aproximación a cómo percibe otro animal los contrastes de su entorno | La traducción emplea sentidos humanos y declara sus pérdidas.
Registro espacial | Una capa personal fija notas y advertencias en lugares reconocibles | Otros usuarios requieren permiso para ver esa capa.`],
Sentinel: ["Omar Gadea", 2086, "Observatorio de Integridad Civil", "ops", `
Dinámica de impactos | Una envolvente de protección certifica su rendimiento frente a accidentes de magnitud limitada | Los eventos fuera de especificación se registran como fallos.
Ingeniería de barreras | Un entorno separa compartimentos para reducir la propagación de un fallo | Los pasos de evacuación conservan prioridad.
Criptografía poscuántica | Un equipo defensivo revisa la migración de archivos y credenciales frente a capacidades de cálculo futuras | La confianza depende de implementaciones revisadas y custodia de claves.
Privacidad diferencial | Un informe agrega tendencias cognitivas sin entregar episodios de individuos | Los grupos pequeños se excluyen si el margen de privacidad es insuficiente.
Procedencia digital | Un archivo muestra cambios en las versiones registradas de un recuerdo | Las incoherencias aisladas solo motivan una revisión.
Resiliencia de sistemas | Una identidad conserva opciones verificadas de recuperación desde soportes distintos | Ninguna copia se activa sin las condiciones pactadas.
Autenticación | Un interlocutor reclama credenciales verificables antes de admitir que un avatar representa a alguien | La pérdida de credenciales abre una vía de verificación humana.
Aislamiento de sistemas | Un entorno privado especifica qué datos pueden pasar desde el exterior hacia sus habitantes | La política se audita al cambiar una conexión.
Control de accesos | Una esclusa de contención comprueba que dos mapas dimensionales describen el mismo umbral | Una discrepancia activa el cierre seguro.
Criptografía de firmas | Una entidad autoriza documentos con una clave vinculada a su identidad legal | Las firmas nunca acreditan por sí solas conciencia.
Custodia compartida | Un depósito exige que custodios independientes confirmen una apertura | La recuperación extraordinaria queda registrada y exige arbitraje.
Redundancia informativa | Un ciudadano reconstruye sus credenciales desde testigos y registros conservados | El trámite tiene en cuenta duplicados con reclamaciones legítimas.
Auditoría de modelos | Un expediente compara inventarios, recuerdos y lecturas para documentar incoherencias | El resultado expresa grados de confianza.
Sincronización distribuida | Un reloj externo preserva la fecha legal cuando varios recintos registran tiempos distintos | Los conflictos se conservan para revisión y resolución pública.
Metrología y trazabilidad | El inspector verifica la procedencia de componentes biológicos o sintéticos en un producto registrado | La etiqueta cubre solo la versión inspeccionada.`],
Terra: ["Inés Okonkwo", 2075, "Instituto de Cuencas y Atmósferas", "ocean", `
Dinámica atmosférica | Un municipio simula cambios de humedad y temperatura antes de autorizar un microclima | Las regiones vecinas tienen derecho a examinar efectos previstos.
Microfísica de nubes | Se evalúan formaciones de lluvia en un gemelo regional durante periodos de escasez | El informe muestra el margen de incertidumbre de cada intervención.
Ecología de restauración | Un tablero devuelve al territorio corredores y especies indicadoras de recuperación | La intervención se mide durante varias estaciones.
Conservación de poblaciones | El programa reconstruye las condiciones de hábitat de una especie local y vigila su retorno | La continuidad del ecosistema pesa más que el número de ejemplares.
Ecología forestal | Una flota planta y registra la supervivencia por ladera y temporada | Los suelos frágiles reciben recorridos separados.
Sistemas costeros | El programa vuelve a conectar refugios marinos y rutas de nutrientes del escenario | La apertura se detiene si cae la diversidad de la zona vecina.
Hidrostática | Un barrio submarino distribuye viviendas y refugios según condiciones de presión | Los accesos dependen del estado del mar.
Arquitectura naval | Plataformas vecinas cambian su disposición para repartir oleaje y tránsito | Cada módulo conserva un punto de evacuación independiente.
Química atmosférica | Una planta mide qué contaminantes se retiran y dónde quedan los residuos | El permiso limita la operación al inventario autorizado.
Isla de calor urbana | Un barrio compara sombra, materiales y ventilación con varios diseños antes de construirse | Una mejora local debe comprobarse en las calles vecinas.
Fotoquímica atmosférica | Un observatorio compara la evolución del ozono con modelos de exposición solar | El servicio emite escenarios revisables sin intervenir directamente.
Ecología de mesocosmos | Un recinto ensaya relaciones entre especies antes de proponer una restauración | Las interacciones que aparecen dentro requieren verificación exterior.
Modelos climáticos acoplados | Un consejo compara estrategias para moderar fluctuaciones de temperatura de un hábitat | Sus escenarios conservan desacuerdos de modelos.
Captación y gestión de agua | Una isla reparte reservas y consumos entre barrios con suministros variables | Los usuarios pueden auditar las prioridades.`],
Eternity: ["Elías Benatar", 2080, "Archivo Mnemosyne de Continuidad Personal", "archive", `
Criobiología | Una cámara de criopreservación preserva el estado físico que existía antes de una travesía | El contrato publica qué daños puede detectar y cuáles desconoce.
Teoría de la memoria autobiográfica | SoulCloud archiva recuerdos y hábitos en versiones recuperables con un soporte compatible | La restauración no demuestra continuidad subjetiva.
Identidad personal | Una residencia admite entidades digitales con contratos y correspondencia propios | Cada residente tiene derecho a cerrar el acceso de terceros.
Filosofía de mente y cuerpo | Un tribunal compara dos archivos compatibles que reclaman una misma biografía | Ninguna de las partes pierde su identidad por defecto.
Urbanismo virtual | Un residente organiza su hogar alrededor de recuerdos compartidos y rutinas nuevas | Las visitas dependen de permisos del residente.
Rituales de memoria familiar | Un legado permite recorrer decisiones y correspondencia en la voz autorizada de su autor | Las lagunas del archivo permanecen visibles.
Debates sobre renacimiento y continuidad en tradiciones budistas | Una identidad hereda ciertos compromisos de otra sin reclamar su biografía completa | La analogía filosófica se mantiene separada de las creencias religiosas.
Conservación archivística | Un custodio registra cada lectura de un recuerdo sellado | Su autor puede revisar quién abrió la caja.
Genealogía y memoria oral | Un árbol familiar abre escenas narradas por varias generaciones | Cada testimonio conserva su autor y fecha.
Portabilidad de datos | Una conciencia elige qué preservar al pasar a otro soporte | La migración requiere derecho de salida y un período de revisión.
Teoría actuarial | La póliza cubre alojamiento y asistencia cuando alguien pierde el soporte de su identidad archivada | Excluye duplicados cuya vigencia no pueda verificarse.
Ritos de paso | Un cortejo acompaña una despedida hacia una sala dimensional elegida | La familia decide qué registros quedan públicos.
Memoria colectiva | Un monumento recoge versiones discrepantes del mismo acontecimiento | Los testimonios nuevos se anexan sin borrar los antiguos.
Preservación digital | Un archivo celebra revisiones periódicas de formato y autoridad de acceso | La promesa contractual se renueva en cada revisión.`],
Psyche: ["Yara Ionescu", 2090, "Ateneo de Cognición Anómala", "monolith", `
Interfaces cerebro-computadora | Dos participantes comparan mensajes reconstruidos por una máquina intermedia | La transmisión depende del equipo y queda registrada.
Sesgos perceptivos | Una prueba ciega compara aciertos de intuición asistida con el azar | El sistema publica también resultados negativos.
Diseño de experimentos | Un visitante describe un lugar oculto y luego compara hipótesis con un registro sellado | El servicio conserva aciertos, errores y coincidencias tardías.
Psicología de la atención | Una sala altera el ritmo y la escala de estímulos para simular una experiencia inusual | El visitante controla pausa y salida.
Psicología analítica de Jung | El equipo traza motivos que reaparecen en relatos de usuarios y culturas distintas | Cada lectura indica quién interpreta y desde qué tradición.
Semántica cognitiva | Un léxico permite traducir intenciones sencillas a mensajes compartidos entre participantes | Los mensajes ambiguos deben confirmarse por un canal ordinario.
Filosofía de la mente | Un laboratorio compara modelos teóricos en los que la conciencia sería una propiedad fundamental | Las conclusiones permanecen en el plano hipotético.
Probabilidad y sesgos de selección | Un diario registra coincidencias antes de conocer su desenlace y las compara con casos corrientes | Las entradas añadidas retrospectivamente se etiquetan.
Fenomenología de experiencias límite | Un archivo conserva testimonios y compara sus motivos con el contexto biográfico | El relato de un usuario conserva su valor como testimonio personal.
Mitología comparada | La sala construye paisajes a partir de motivos literarios y ritos de umbral | Los relatos se acreditan a sus culturas concretas cuando hay constancia.
Imaginación activa | El usuario da forma visual a un personaje interno y puede conversar con una simulación | La réplica se identifica como una construcción.
Problema filosófico de otras mentes | Un consejo ensaya cómo se reconocería una inteligencia sin cuerpo en un entorno experimental | Los indicios se acompañan de explicaciones alternativas.
Panpsiquismo y problema de la combinación | Un laboratorio representa modelos filosóficos rivales como simulaciones interactivas | El resultado visualiza diferencias conceptuales sin decidir su verdad.`],
Lifestyle: ["Amal Costa", 2091, "Taller de Objetos de la Vida Diaria", "city", `
Computación ubicua | La vivienda aprende horarios y ofrece automatizaciones que los residentes pueden negociar | Las visitas activan un perfil con menos registro.
Fabricación aditiva de alimentos | Una mesa compone platos según textura, sabor y disponibilidad de materia prima | Cada ingrediente aparece en el historial del plato.
Inferencia estadística | El espejo muestra varios escenarios de aspecto y ánimo según los hábitos aportados | Las lecturas que el usuario oculta dejan de alimentar predicciones.
Transferencia térmica | Un tejido redistribuye calor entre zonas de la prenda | El acumulador debe recargarse entre usos prolongados.
Percepción olfativa | Un frasco cambia su composición olfativa según la humedad y las preferencias escogidas | El usuario puede bloquear el modo automático.
Lingüística computacional | El traductor señala dobles sentidos y ofrece traducciones alternativas en tiempo real | La jerga sin evidencia se conserva en una nota.
Equilibrio dinámico | Un vehículo estabiliza a sus pasajeros mediante un sistema de suspensión inercial | Los trayectos requieren corredores señalizados.
Topología y almacenamiento | Una maleta conecta con un volumen exterior asociado a su matrícula | Su interior permanece sellado al perder el enlace.
Gravedad aparente | Una habitación usa un campo para cambiar el peso aparente de sus muebles | Los pilotes del edificio conservan límites de carga.
Óptica volumétrica | Una habitación proyecta objetos con perspectiva distinta desde cada asiento | La ilusión pierde contraste con luz directa.
Ecología de estaciones | Un jardín doméstico recrea ciclos locales según el calendario elegido | Cada especie conserva periodos de descanso.
Interferencia acústica | Una burbuja reduce sonidos persistentes en una zona pequeña | Las alarmas de emergencia atraviesan la protección.
Ciencia sensorial de alimentos | La mesa registra qué aromas y texturas el comensal prefiere en cada situación | Las alergias se configuran aparte y tienen prioridad.
Psicología social | Dos personas exploran conflictos de horarios y valores en escenarios simulados | El resultado se presenta como material para conversar.
Teoría de decisiones | Una herramienta ordena alternativas según prioridades que el usuario puede corregir | Las decisiones definitivas quedan bajo control humano.
Percepción temporal | Un escenario prolonga la sensación de ocio sin alargar el calendario de trabajo | El siguiente turno empieza solo tras una comprobación de descanso.`]
});

const collectionResearch = [
  ["Microclimatología", "La sobremesa puede mantener un borde de niebla mientras la habitación sigue seca", "El campo termina en el borde de la mesa"],
  ["Fotometría y mecánica orbital", "Un simulador ajusta la trayectoria, las fases y el brillo que los vecinos verán", "La concesión identifica su influencia máxima sobre las mareas"],
  ["Identidad personal y derecho civil", "Un mediador reconstruye quién autorizó cada contrato antes y después de la duplicación", "Las dos partes deben consentir y pueden recurrir al arbitraje"],
  ["Levitación electromagnética y logística lunar", "Selene-7 enlaza minas y hábitats con segmentos flexibles que se recolocan al cerrar una explotación", "La ruta es atendida desde estaciones certificadas"],
  ["Lingüística y memoria reconstructiva", "El grabador combina informes inmediatos y pistas auditivas en una transcripción anotada", "Las frases inferidas aparecen marcadas en cada lectura"],
  ["Diseño para desmontaje", "El equipo inventaría vetas, abolladuras y marcas antes de reensamblar el objeto en destino", "Las piezas con valor sentimental pueden viajar en custodia física"]
];

function unpackResearch(row) {
  const [basis, mechanism, limit] = row.trim().split(" | ");
  return {basis, mechanism, limit};
}

const dossiers = Object.fromEntries(canon.d.flatMap(division => {
  const [scientist, year, lab, image, records] = research[division.key];
  const rows = records.trim().split("\n");
  if (rows.length !== division.items.length) throw new Error("Expedientes incompletos: " + division.key);
  return division.items.map((item, index) => [item.id, {
    scientist, year, lab, image, ...unpackResearch(rows[index])
  }]);
}));

collectionResearch.forEach(([basis, mechanism, limit], index) => {
  const division = ["Lifestyle", "Space", "Eternity", "Space", "Dream", "Matter"][index];
  const [scientist, year, lab, image] = research[division];
  dossiers["COL-" + String(index + 1).padStart(3, "0")] = {scientist, year, lab, image, basis, mechanism, limit};
});
/* Cases from the company archive are fictional. Reading links cover the real inspiration. */
const researchNotes = {
  "CHR-007": ["Inés Salgado detectó un reloj que perdía la hora únicamente entre dos turnos. El parte de mantenimiento señalaba el cambio de operario, pero la diferencia desapareció al sustituir un conector cuya temperatura caía al abrir el laboratorio."],
  "TER-012": ["Moussa Diop ensaya reservas de semillas intercambiables para que dos hábitats puedan ayudarse sin perder las variedades que necesitan sus comedores."],
  "SPC-007": ["Celia Benítez incorporó señales de evacuación sin voz después de comprobar cuánto ruido podía generar la ventilación de un módulo durante una emergencia."],
  "GEN-010": ["Ari Santos introdujo una revisión de permisos de correspondencia en cada mudanza. Los residentes pueden conservar un mensaje y retirar al mismo tiempo el permiso de responderlo."],
  "MAT-014": ["Roya Daryan encontró que dos desmontajes en direcciones distintas podían debilitar una unión sin dejar marcas fáciles de ver. El parte actual registra en qué dirección se desmontó cada pieza."],
  "LIF-012": ["João Vieira ajustó el filtro para que dos burbujas de silencio próximas conserven la dirección de las alarmas de evacuación."],
  "DRM-003": ["Han Seoyun quiso publicar un sueño desde siete reconstrucciones incompatibles. Pidió a la persona que lo había narrado que puntuara qué detalles reconocía antes de ver la versión completa. Un tren que el programa había colocado al fondo recibió la menor puntuación, pero era el detalle que más recordaban quienes vieron la retransmisión."],
  "ETE-010": ["En la primera auditoría firmada por MNEM-7, una entidad reconocía el contenido de su archivo restaurado sin poder averiguar quién había cambiado su acceso. La científica pidió repetir la migración con el historial de permisos y dar al residente la última palabra sobre qué conservar."],
  "QNT-001": ["En 2082, el equipo de Malik Arendt hizo aparecer una taza en la terminal de destino. La réplica conservaba una grieta que el escáner no había registrado. Durante ocho meses, el laboratorio tuvo que averiguar si la grieta venía de la taza o del recipiente que la reconstruyó.", "IBM Quantum Learning · Teleportación de estados", "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/quantum-teleportation"],
  "DRM-004": ["En la primera travesía de Noa Valcárcel, la visitante regresó convencida de que el cuerpo dormido pertenecía a otro personaje. El manual del programa cita el sueño de la mariposa de Zhuangzi para formular la pregunta que la consola deja abierta: ¿desde cuál de las dos vidas se está despertando?", "Stanford Encyclopedia of Philosophy · Zhuangzi", "https://plato.stanford.edu/entries/zhuangzi/"],
  "ETE-007": ["Elías Benatar admitió en el consejo a dos comentaristas budistas con posturas distintas sobre la continuidad. De sus desacuerdos surgió la prueba del compromiso: se preserva una promesa verificable aunque el sucesor recuerde una infancia diferente. El consejo dejó abierta la cuestión de si existe alguien que renace.", "Stanford Encyclopedia of Philosophy · Filosofía budista de la mente", "https://plato.stanford.edu/entries/mind-indian-buddhism/"],
  "ETE-002": ["En el caso de las dos Linas, dos archivos restaurados recordaban haber prometido cosas incompatibles a la misma persona. El Archivo Mnemosyne adoptó un criterio inspirado en el debate que abrió Locke sobre la conciencia y la identidad: documentar el alcance de cada recuerdo antes de asignar derechos sobre un acto pasado.", "Stanford Encyclopedia of Philosophy · Locke e identidad personal", "https://plato.stanford.edu/entries/locke-personal-Identity/"],
  "GEN-001": ["El primer habitante que pidió salir de su universo lo hizo escribiendo una carta para una institución que no existía en el mapa. Mateo Kouris conservó la carta y cedió a los residentes una copia de las reglas iniciales. Desde entonces los propietarios pueden leer solicitudes de salida en el panel civil."],
  "CHR-004": ["La primera cámara de Ada Miralles guardó durante seis meses un trozo de hielo tallado. Al abrirla, los relojes discrepaban entre sí y el agua solo había corrido por una cara. El informe obligó a instalar la doble lectura que hoy acompaña a cada depósito."],
  "CHR-001": ["En una prueba de calibración aparecieron dos testigos mirando hacia un tercero ausente del archivo. Miralles se negó a rellenar el hueco con una simulación. Su decisión sigue visible en la interfaz, donde las zonas sin pruebas quedan a oscuras."],
  "NEU-005": ["El primer participante de Tsukino identificó una frase de infancia que su sucesor también recordaba. Cada uno dijo que la había oído por primera vez en un lugar distinto. El laboratorio anotó ambos testimonios y mantuvo dos expedientes de identidad."],
  "PSY-005": ["Yara Ionescu encontró tres versiones incompatibles del motivo del descenso. El informe compara su uso en relatos como el descenso de Inanna y el viaje de Orfeo sin suponer que tengan un significado común. El lector puede inspeccionar qué semejanzas propuso cada intérprete."],
  "ETE-012": ["El Archivo Mnemosyne consultó a historiadores del ritual antes de diseñar su primera despedida. Una familia eligió atravesar una serie de salas con preguntas y respuestas propias, inspirada en la idea egipcia antigua de un viaje por el más allá. El diseño no reproduce ceremonias ni reclama autoridad religiosa."],
  "CYB-015": ["Una unidad de mantenimiento presentó su solicitud escrita después de diecinueve años en el mismo complejo. Recordaba los nombres de quienes la repararon y presentó una objeción al borrado. Lúa Mercer separó la cuestión de su capacidad de trabajo de la evaluación de sus intereses."],
  "REA-012": ["La primera sala del Atelier llevó el dilema del barco de Teseo a escala completa. La tripulación reparó su embarcación tablón por tablón mientras otro equipo construía un segundo barco con las piezas descartadas. Al regresar a puerto, el museo dejó ambos con el mismo nombre."]
};

const divisionFoundations = {
  Intelligence: "Los agentes combinan inferencia, memoria y reglas de decisión. El salto de OMNITECH consiste en darles mandatos revocables y hacer visibles los desacuerdos entre modelos.",
  Neuro: "La actividad cerebral se estudia mediante señales parciales y ruidosas. Las interfaces aprenden un código personal durante sesiones de calibración y solo operan dentro de ese vocabulario.",
  Dream: "Recordar un sueño es reconstruirlo. El taller onírico trabaja con informes inmediatos y señales del sueño, y deja constancia de qué parte procede de un recuerdo y cuál de un montaje.",
  BioGenesis: "El programa parte de la adaptación del cuerpo a su entorno y de los costes de restaurar una función. Los servicios clínicos se evalúan caso por caso antes de su autorización.",
  Chronos: "La relatividad permite que relojes en distintas trayectorias acumulen tiempos propios diferentes. OMNITECH imagina recintos donde esa diferencia se diseña a escala de una habitación.",
  Quantum: "Medir, codificar y transferir estados exige recursos físicos. Los contenedores extradimensionales y los atajos topológicos requieren calibraciones independientes antes de su puesta en servicio.",
  Space: "Una misión depende de órbitas, reservas y tiempos de viaje. La división añade infraestructura de tránsito a esas restricciones y conserva el cálculo de las rutas como parte del contrato.",
  CyberLife: "La robótica estudia cómo percibir y actuar en entornos variables. OMNITECH traslada ese problema técnico a uno civil cuando una unidad pide disponer de su tiempo, su cuerpo o su memoria.",
  Genesis: "Reglas locales sencillas pueden producir comportamientos colectivos complejos en una simulación. El control de estas reglas abre una cuestión política: qué autoridad tiene quien puede editar esas reglas.",
  Matter: "La estructura de un material influye en propiedades como la elasticidad o el transporte de calor. La fábrica experimental explora qué ocurriría si esas propiedades pudieran programarse mientras el objeto está en uso.",
  Energy: "El trabajo requiere entradas de energía y deja pérdidas. Cada fuente se describe como parte de una red con almacenamiento, reservas y costes de transferencia.",
  Reality: "La percepción combina señales incompletas y expectativas. El taller construye experiencias coherentes en las que los huecos documentales siguen visibles si el usuario los quiere examinar.",
  Sentinel: "La procedencia y la integridad pueden evaluarse comparando registros independientes. La división aplica ese enfoque a recuerdos, contratos y sistemas distribuidos que discrepan sobre lo ocurrido.",
  Terra: "Una cuenca, un bosque o un litoral intercambian materia y energía con su entorno. El instituto somete cada propuesta a modelos rivales para examinar qué costes podría trasladar a territorios vecinos.",
  Eternity: "El archivo distingue entre conservar información, reconstruir una voz y reconocer una persona. Sus casos cruzan preguntas sobre la memoria, el criterio de Locke y las distintas concepciones religiosas de la continuidad.",
  Psyche: "Este ateneo convierte hipótesis especulativas en experiencias narrativas y preguntas contrastables. Los testimonios y las coincidencias conservan explicaciones alternativas dentro del archivo.",
  Lifestyle: "El equipo lleva problemas de óptica, termodinámica y percepción a objetos domésticos. En su banco de pruebas, cada función tiene un margen de uso visible y una manera de apagarse."
};
