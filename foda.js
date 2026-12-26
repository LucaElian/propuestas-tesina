'use strict';

const analisis = {
  "idea-01": {
    "resumen": [
      "Una sola carga actualiza el catálogo en varias tiendas.",
      "Los comercios que suman otra tienda necesitan mantener ambos catálogos al día.",
      "Cada tienda exige una conexión y mantenimiento propios.",
      "Una plataforma puede negar el permiso para publicar."
    ],
    "incluye": [
      "Vincular las cuentas comerciales.",
      "Crear y editar productos.",
      "Adaptar la ficha a cada tienda.",
      "Publicar un producto o varios a la vez.",
      "Actualizar precios, imágenes y descripciones.",
      "Comprobar el estado en cada canal.",
      "Identificar y corregir errores de publicación.",
      "Consultar el historial de cambios."
    ],
    "listas": [
      [
        "Un comercio administra todas sus publicaciones desde un solo lugar.",
        "Carga los datos una sola vez y ahorra tiempo al actualizar productos.",
        "Reduce errores al copiar precios, fotos y descripciones entre tiendas.",
        "Identifica qué publicaciones necesitan correcciones.",
        "El equipo puede demostrar el problema y su solución en vivo durante la defensa.",
        "Combina programación, bases de datos, seguridad e integración entre sistemas.",
        "El prototipo puede convertirse en un producto comercial después de la carrera."
      ],
      [
        "Comercios que quieren vender en más de una plataforma.",
        "Emprendedores sin personal dedicado a mantener el catálogo.",
        "Otras tiendas podrían sumarse si habilitan el acceso necesario.",
        "Una opción económica podría atraer a quienes no pueden pagar herramientas similares.",
        "La IA podría redactar descripciones y adaptarlas a cada canal.",
        "El sistema podría crecer hacia la sincronización de stock, la gestión de pedidos y el análisis de ventas."
      ],
      [
        "Cada tienda requiere una conexión propia y mantenimiento por separado.",
        "Un mismo producto puede exigir datos diferentes en cada plataforma.",
        "La primera versión cubre solo dos tiendas.",
        "El equipo necesita aprender a conectar y autorizar servicios externos.",
        "Si el vendedor también edita en la tienda, hay que decidir qué cambios conservar.",
        "Gestionar permisos sobre cuentas comerciales exige proteger los accesos.",
        "Quien vende en una sola tienda obtiene poco beneficio."
      ],
      [
        "Una plataforma puede limitar o rechazar el acceso de la aplicación.",
        "El alta podría exigir documentación comercial o verificar la identidad del vendedor.",
        "Los requisitos de publicación pueden cambiar durante la tesina.",
        "Los proveedores podrían empezar a cobrar por algunos servicios.",
        "Competidores consolidados pueden ofrecer más funciones.",
        "Los límites de envíos por período pueden demorar una actualización masiva.",
        "Una caída del servicio externo puede interrumpir las publicaciones.",
        "Las cuentas de prueba podrían no permitir verificar todas las funciones.",
        "El vendedor puede desconfiar de una aplicación con permisos para editar su catálogo."
      ]
    ],
    "alcance": "Aplicación web para publicar y actualizar productos en Mercado Libre y Tiendanube desde un único catálogo. Cada tienda debe autorizar el acceso y devolver un resultado verificable.",
    "fuera": "Gestión de ventas, envíos, facturación, sincronización automática de stock e incorporación de otras tiendas."
  },
  "idea-03": {
    "resumen": [
      "Detecta ventas sin cobrar y diferencias entre lo esperado y lo recibido.",
      "Muchos comercios todavía controlan sus cobros con planillas.",
      "Sin referencias, dos cobros iguales se pueden confundir.",
      "El medio de pago puede omitir el origen de un ingreso."
    ],
    "incluye": [
      "Importar archivos de ventas y movimientos.",
      "Registrar productos y costos de compra.",
      "Relacionar ventas y cobros cuando haya evidencia suficiente.",
      "Separar ingresos comerciales de transferencias ajenas a las ventas.",
      "Registrar comisiones, impuestos, descuentos y envíos.",
      "Gestionar devoluciones totales y parciales.",
      "Detectar cobros pendientes, incompletos o con diferencias.",
      "Detectar movimientos duplicados.",
      "Revisar y vincular a mano los casos dudosos.",
      "Estimar ingresos y ganancias por producto, venta y período.",
      "Comparar estadísticas entre períodos.",
      "Generar y exportar informes.",
      "Consultar operaciones y correcciones anteriores."
    ],
    "listas": [
      [
        "El comercio puede ver cuánto dinero recibió realmente por sus ventas.",
        "Detecta cobros pendientes, descuentos inesperados y diferencias de importe.",
        "Ahorra tiempo al comparar ventas y movimientos de dinero.",
        "Reúne información que suele estar repartida entre varias plataformas.",
        "Estima la ganancia por producto al descontar costos, comisiones y otros gastos.",
        "Permite descubrir productos que se venden mucho y dejan poco margen.",
        "La carga de archivos reduce la dependencia de conexiones externas.",
        "La defensa puede incluir casos comerciales reales o simulados.",
        "El cruce de operaciones ofrece un desafío que se puede acotar al plazo de la tesina.",
        "Permite aplicar programación, bases de datos, algoritmos, automatización y análisis de datos."
      ],
      [
        "Comercios que todavía revisan los ingresos a mano o con planillas.",
        "Emprendedores que desconocen cuánto ganan después de cubrir gastos.",
        "Contadores y administradores que trabajan con varias tiendas.",
        "Conexiones automáticas con tiendas y servicios de cobro en una etapa posterior.",
        "Comercios físicos que también cobran por medios digitales.",
        "Simulación de precios para alcanzar una ganancia determinada.",
        "La IA podría señalar movimientos inusuales, explicar diferencias y sugerir acciones.",
        "Una alternativa más económica para comercios que no necesitan un sistema contable completo."
      ],
      [
        "Cada plataforma organiza sus reportes de manera diferente.",
        "Datos incompletos o mal cargados reducen la precisión del resultado.",
        "Dos operaciones del mismo importe pueden confundirse si faltan referencias.",
        "Una venta puede incluir pagos parciales, comisiones, envíos y devoluciones.",
        "Devolver un solo artículo de un pedido obliga a recalcular su margen.",
        "Importar períodos superpuestos puede duplicar movimientos.",
        "Los casos dudosos requieren revisión manual.",
        "El comercio debe aportar los costos de compra y otros gastos para estimar ganancias.",
        "El equipo necesita entender cómo se cobran las ventas, se liquidan los fondos y se aplican comisiones y devoluciones.",
        "Los reportes contienen datos comerciales y económicos que deben mantenerse privados."
      ],
      [
        "Los proveedores pueden cambiar el formato de sus archivos.",
        "El medio de pago podría no identificar el origen de un ingreso.",
        "Puede ser difícil conseguir reportes reales para probar casos completos.",
        "El acceso automático a los movimientos podría exigir permisos comerciales.",
        "Los cambios en comisiones, impuestos y condiciones de venta pueden alterar los cálculos.",
        "Otros sistemas comerciales y contables ya cubren parte de estas necesidades.",
        "Los comerciantes pueden ser reacios a compartir ventas e ingresos.",
        "Una acreditación demorada puede disparar una falsa alerta de cobro pendiente.",
        "Una diferencia mal interpretada podría llevar al comercio a tomar decisiones equivocadas."
      ]
    ],
    "alcance": "Aplicación web para comparar cuánto esperaba cobrar una tienda con lo que recibió y explicar las diferencias. Se propone empezar con Mercado Libre y Mercado Pago si sus reportes permiten vincular las operaciones.",
    "fuera": "Pagos y transferencias, conexión directa a bancos y tarjetas, facturación electrónica, presentación de impuestos, inventario y contabilidad completa. La conexión automática mediante API queda sujeta a disponibilidad y tiempo."
  },
  "idea-04": {
    "resumen": [
      "Anticipa cuánto quedará disponible cada mes al comprar en cuotas.",
      "Quienes usan varias tarjetas necesitan coordinar cierres y vencimientos.",
      "Si faltan ingresos o gastos, el presupuesto pierde precisión.",
      "Los cambios de cotización pueden alterar las proyecciones en pesos."
    ],
    "incluye": [
      "Registrar ingresos y gastos.",
      "Personalizar las categorías.",
      "Administrar cuentas y medios de pago.",
      "Registrar transferencias entre cuentas propias.",
      "Identificar tarjetas por alias, límite, cierre y vencimiento.",
      "Administrar cuotas con y sin intereses.",
      "Estimar los próximos resúmenes de tarjeta.",
      "Registrar pagos totales y parciales.",
      "Administrar gastos en pesos y dólares.",
      "Guardar cotizaciones y conversiones.",
      "Importar archivos compatibles.",
      "Detectar movimientos duplicados.",
      "Programar gastos recurrentes, como alquileres y servicios.",
      "Definir presupuestos mensuales por categoría.",
      "Crear metas de ahorro y seguir su progreso.",
      "Crear grupos familiares o de convivencia.",
      "Repartir consumos por importe o porcentaje.",
      "Separar gastos privados y compartidos.",
      "Proyectar ingresos, gastos y saldo disponible.",
      "Simular el impacto de nuevas compras.",
      "Avisar sobre vencimientos, límites y pagos pendientes.",
      "Consultar estadísticas e informes financieros."
    ],
    "listas": [
      [
        "Resuelve un problema cotidiano para personas de distintas edades e ingresos.",
        "Muestra en qué se va el dinero y ayuda a detectar gastos prescindibles.",
        "Proyecta gastos y compromisos para planificar los próximos meses.",
        "Permite anticipar cómo una nueva compra en cuotas afectaría al presupuesto.",
        "Reúne pagos en efectivo, tarjetas, transferencias y billeteras virtuales.",
        "Permite llevar cuentas en pesos y dólares.",
        "Facilita el reparto entre familiares, parejas o convivientes.",
        "Muestra el progreso hacia cada objetivo de ahorro.",
        "Puede funcionar sin conexión directa a bancos.",
        "El equipo puede detectar problemas al probar situaciones personales y familiares.",
        "Los conocimientos actuales del equipo permiten acotar la dificultad.",
        "Aplica programación, bases de datos, algoritmos, estadística, seguridad y análisis de datos."
      ],
      [
        "Personas que llevan las cuentas en Excel, en papel o de memoria.",
        "Usuarios con varias tarjetas, cierres y vencimientos.",
        "Familias que quieren compartir un presupuesto y mantener privados los gastos individuales.",
        "Personas que compran en dólares y necesitan prever el impacto en pesos.",
        "El contexto argentino permite diferenciar el producto al contemplar inflación, cuotas y distintas cotizaciones.",
        "La IA podría clasificar gastos, detectar hábitos y sugerir cambios.",
        "La lectura de fotos y documentos podría agilizar la carga de tickets, facturas y resúmenes.",
        "Bancos y billeteras con acceso autorizado podrían aportar movimientos automáticamente.",
        "Una versión móvil facilitaría registrar gastos en el momento.",
        "Las simulaciones podrían ampliarse a préstamos y cambios de ingresos."
      ],
      [
        "El presupuesto pierde precisión si el usuario deja de registrar ingresos o gastos.",
        "La carga manual repetitiva puede desalentar el uso cotidiano.",
        "Sin conexión bancaria, parte de la carga seguirá a cargo del usuario.",
        "Para proyectar cuotas hay que considerar cierres, vencimientos, intereses y pagos pendientes.",
        "Una compra en dólares puede costar un importe distinto al pagarla.",
        "Sumar el consumo y el pago del resumen duplica el gasto.",
        "Mover dinero entre cuentas propias puede inflar los ingresos y gastos.",
        "Los aportes desiguales y pagos parciales complican el reparto familiar.",
        "Ingresos variables e imprevistos reducen la precisión de las proyecciones.",
        "Separar datos privados y compartidos exige controles de acceso cuidadosos.",
        "Demasiadas funciones pueden dificultar el registro de una compra sencilla.",
        "Si se limita a cargar datos y mostrar gráficos, el desafío puede quedar corto para tres integrantes."
      ],
      [
        "Otras aplicaciones de finanzas personales ofrecen funciones parecidas.",
        "Los bancos y las billeteras pueden clasificar gastos desde sus propias aplicaciones.",
        "Algunas entidades podrían restringir la consulta automática de movimientos.",
        "Un cambio en el formato de los resúmenes puede impedir su importación.",
        "Los cambios económicos, impositivos y cambiarios afectan las proyecciones.",
        "Un servicio de cotizaciones o indicadores puede fallar o dejar de estar disponible.",
        "Los usuarios pueden desconfiar de compartir consumos, ahorros y deudas.",
        "Algunas personas preferirán conservar su planilla habitual.",
        "Una filtración expondría hábitos de consumo e información económica privada.",
        "El interés inicial por ordenar las finanzas puede disminuir con el tiempo."
      ]
    ],
    "alcance": "Aplicación web para manejar un presupuesto individual o familiar. Permite consultar cuánto queda disponible, anticipar pagos y simular el efecto de una compra antes de hacerla.",
    "fuera": "Conectar bancos o tarjetas reales, guardar credenciales bancarias, ejecutar pagos o transferencias, gestionar inversiones, comprar o vender moneda, pedir préstamos y dar asesoramiento financiero con IA. Las cotizaciones automáticas serían opcionales y siempre se podrían ingresar a mano."
  },
  "idea-05": {
    "resumen": [
      "Calcula y reparte las expensas entre las unidades.",
      "Los consorcios autoadministrados necesitan una solución económica y sencilla.",
      "Cada edificio puede tener reglas de reparto distintas.",
      "Un error de liquidación puede generar conflictos entre vecinos y administración."
    ],
    "incluye": [
      "Configurar el consorcio.",
      "Administrar departamentos, locales y cocheras.",
      "Registrar propietarios e inquilinos.",
      "Asignar usuarios y permisos.",
      "Definir porcentajes por unidad.",
      "Clasificar gastos ordinarios y extraordinarios.",
      "Adjuntar facturas, recibos y comprobantes.",
      "Distribuir gastos según las reglas del edificio.",
      "Asignar gastos solo a las unidades afectadas.",
      "Generar las liquidaciones mensuales.",
      "Emitir comprobantes y liquidaciones en PDF.",
      "Registrar pagos totales y parciales.",
      "Presentar y verificar comprobantes de pago.",
      "Administrar deudas y saldos a favor.",
      "Calcular intereses por mora según las reglas configuradas.",
      "Administrar fondos de reserva.",
      "Consultar liquidaciones y movimientos anteriores.",
      "Registrar quién hizo cambios y correcciones.",
      "Consultar ingresos, egresos y fondos disponibles.",
      "Publicar comunicados generales.",
      "Registrar y seguir reclamos.",
      "Avisar sobre vencimientos y pagos pendientes.",
      "Generar estadísticas e informes económicos."
    ],
    "listas": [
      [
        "Resuelve tareas económicas y organizativas de edificios y complejos residenciales.",
        "Reúne información dispersa en planillas, correos, documentos y mensajes.",
        "Automatiza el cálculo y reparto de expensas entre las unidades.",
        "Identifica pagos pendientes, deudas y saldos a favor.",
        "Permite a propietarios e inquilinos saber en qué se usa el dinero.",
        "El detalle de los cálculos facilita que los vecinos revisen las cuentas de la administración.",
        "Conserva el historial de gastos, liquidaciones, pagos y cambios.",
        "Reduce errores de cálculo y registros duplicados.",
        "Centraliza la comunicación entre administración y residentes.",
        "Puede funcionar sin servicios externos de pago.",
        "El equipo ya trabajó con permisos y datos privados por usuario.",
        "Combina programación, bases de datos, seguridad, automatización y administración empresarial.",
        "La dificultad es manejable en el plazo previsto si se priorizan las liquidaciones."
      ],
      [
        "Edificios pequeños y medianos que aún usan papel o planillas.",
        "Consorcios autoadministrados que necesitan una solución sencilla y económica.",
        "Administradores que quieren centralizar varios edificios.",
        "Una opción accesible para quienes no necesitan un sistema profesional completo.",
        "Los pagos en línea podrían simplificar el cobro de expensas.",
        "Bancos y billeteras podrían ayudar a identificar pagos automáticamente.",
        "Se podría ampliar a presupuestos, proveedores y contratos de mantenimiento.",
        "Las votaciones digitales podrían facilitar ciertas decisiones internas.",
        "La IA podría leer facturas, clasificar gastos y señalar consumos fuera de lo habitual.",
        "Barrios privados, oficinas y otros espacios compartidos tienen necesidades similares.",
        "Una suscripción por unidades o edificios permitiría ofrecer el producto comercialmente."
      ],
      [
        "Alguien debe cargar gastos, comprobar pagos y autorizar cada cierre.",
        "Los saldos pierden vigencia si la administración demora las actualizaciones.",
        "Cada edificio puede tener reglas de reparto diferentes.",
        "Algunos gastos corresponden solo a determinadas unidades.",
        "Pagos parciales, intereses, deudas y saldos a favor complican los cálculos.",
        "Corregir un mes anterior puede modificar saldos posteriores.",
        "Las transferencias externas requieren verificación contra la cuenta receptora.",
        "Un comprobante por sí solo no demuestra la acreditación.",
        "Hay que separar permisos y responsabilidades de administradores, propietarios e inquilinos.",
        "Un cambio de ocupante exige conservar el historial sin revelar datos del residente anterior.",
        "El equipo necesita aprender cómo se administra un consorcio.",
        "Sumar reclamos, reservas, proveedores y mantenimiento puede exceder el plazo.",
        "Si solo registra vecinos y gastos, se parece demasiado a trabajos anteriores de la carrera."
      ],
      [
        "Existen competidores especializados con años de experiencia.",
        "Cambios normativos pueden exigir nuevos documentos o cálculos.",
        "Los reglamentos particulares pueden dificultar la adaptación a otros edificios.",
        "Algunos vecinos y administradores pueden resistirse al cambio de hábitos.",
        "Podría ser difícil conseguir liquidaciones reales y un administrador que valide los resultados.",
        "Pueden presentarse comprobantes falsos, alterados o de otro pago.",
        "Las pasarelas pueden cambiar comisiones, restricciones y condiciones.",
        "Las demoras bancarias pueden dejar pagos reales como pendientes.",
        "Los residentes podrían desconfiar de compartir datos económicos y personales.",
        "Errores de cálculo o de asignación pueden provocar conflictos entre residentes y administración.",
        "Una filtración podría exponer domicilios, deudas y movimientos privados."
      ]
    ],
    "alcance": "Aplicación web para un edificio pequeño o mediano. El administrador, profesional o propietario designado, configura el reparto, liquida y verifica pagos. El propietario consulta sus unidades y documentación. El inquilino consulta lo que le corresponde, presenta comprobantes y hace reclamos.",
    "fuera": "Conexión bancaria, gestión de empleados y salarios, contratación de proveedores, asambleas formales, procesos judiciales, contabilidad completa y varios edificios simultáneos. Mercado Pago y las reservas de espacios comunes quedan como ampliaciones si hay tiempo."
  },
  "idea-09": {
    "resumen": [
      "Descubre conexiones entre documentos que al leerlos por separado pasan inadvertidas.",
      "El uso sin conexión puede atraer a quienes priorizan la privacidad.",
      "La IA puede dar una respuesta convincente que contradiga la fuente.",
      "Algunas computadoras podrían carecer de memoria para ejecutar el modelo local."
    ],
    "incluye": [
      "Administrar usuarios.",
      "Crear espacios de trabajo independientes.",
      "Incorporar uno o varios archivos.",
      "Admitir PDF con texto, TXT, Markdown y DOCX.",
      "Extraer el contenido automáticamente.",
      "Identificar temas y conceptos principales.",
      "Organizar documentos por contenido.",
      "Sugerir relaciones entre archivos.",
      "Mostrar conceptos y conexiones en un mapa.",
      "Buscar por palabras clave.",
      "Buscar por significado y contexto.",
      "Hacer preguntas en lenguaje cotidiano.",
      "Responder con información de los documentos.",
      "Citar archivos y fragmentos utilizados.",
      "Indicar cuándo falta información para responder.",
      "Resumir documentos individuales.",
      "Consultar el historial de preguntas.",
      "Actualizar el índice al modificar o quitar archivos.",
      "Eliminar el archivo y los datos derivados.",
      "Ajustar límites de procesamiento y almacenamiento al equipo disponible."
    ],
    "listas": [
      [
        "Reúne documentos y apuntes dispersos en distintas carpetas.",
        "Permite buscar sin recordar el nombre ni la ubicación del archivo.",
        "Encuentra ideas aunque la consulta y el documento usen palabras distintas.",
        "Reduce el tiempo de revisión manual de grandes colecciones.",
        "El usuario puede preguntar con sus propias palabras sobre el material cargado.",
        "Puede descubrir relaciones entre documentos que pasan inadvertidas al leerlos por separado.",
        "Un mapa visual permite explorar conexiones entre temas y archivos.",
        "Las fuentes y los fragmentos originales permiten comprobar las respuestas.",
        "El procesamiento local permite mantener los documentos en el equipo del usuario.",
        "Una demostración con preguntas y fuentes ofrece material para la defensa y el portafolio.",
        "El equipo aprendería sobre IA, procesamiento de información, búsqueda, grafos y análisis de datos.",
        "Se pueden medir precisión, velocidad y utilidad frente a una búsqueda convencional."
      ],
      [
        "Estudiantes con bibliografía repartida entre varias materias.",
        "Profesionales que consultan manuales, informes y documentación especializada.",
        "Desarrolladores que trabajan con proyectos, documentos técnicos y código.",
        "Empresas que necesitan consultar documentación interna sin compartirla con terceros.",
        "Investigadores que buscan vínculos entre artículos y estudios.",
        "Modelos abiertos ya entrenados permiten evitar el desarrollo de una IA propia.",
        "El uso sin conexión ni suscripción podría atraer a quienes priorizan privacidad y autonomía.",
        "El reconocimiento de texto podría incluir escaneos, imágenes y apuntes manuscritos.",
        "La consulta podría extenderse a audios, clases grabadas y videos.",
        "Se podrían conectar Google Drive, OneDrive y Dropbox.",
        "Se podrían generar guías de estudio, cuestionarios, mapas conceptuales y resúmenes temáticos.",
        "Grupos de estudiantes y equipos de trabajo podrían compartir colecciones."
      ],
      [
        "El equipo tiene poca experiencia con IA y grafos.",
        "Aprender las herramientas requiere tiempo adicional de investigación.",
        "La orientación docente podría ser limitada en temas ajenos a la carrera.",
        "El modelo puede interpretar mal el contenido de un documento.",
        "Palabras iguales en contextos distintos pueden crear vínculos falsos.",
        "La IA puede dar una respuesta convincente que contradiga el texto.",
        "Tablas, fórmulas, imágenes y diseños complejos dificultan la lectura.",
        "El modelo solo puede consultar una cantidad limitada de texto a la vez.",
        "Dividir archivos en fragmentos puede separar una idea de su contexto.",
        "Procesar muchos archivos consume memoria, espacio y capacidad de cálculo.",
        "La velocidad depende del equipo donde se ejecuta el modelo.",
        "Al editar o borrar archivos, hay que actualizar la información y sus relaciones.",
        "Demasiadas conexiones vuelven difícil de leer el mapa.",
        "El sistema puede detectar similitudes que no le sirven al usuario.",
        "Si hay que corregir vínculos a mano, se pierde el ahorro de tiempo.",
        "Evaluar respuestas abiertas es más difícil que comprobar un cálculo exacto.",
        "Puede costar explicar la utilidad a personas poco familiarizadas con estas herramientas.",
        "Combinar búsqueda, respuestas y mapas puede exceder los cuatro o cinco meses."
      ],
      [
        "ChatGPT, NotebookLM y Obsidian cubren parte de las mismas necesidades.",
        "La rápida evolución de la IA puede reducir el diferencial durante la tesina.",
        "Los servicios externos pueden cambiar precios, límites y condiciones.",
        "Si se usa una API paga, es difícil prever el costo de todas las consultas.",
        "Algunas computadoras podrían no tener memoria suficiente para ejecutar el modelo.",
        "Las políticas de privacidad pueden impedir el uso de documentos confidenciales.",
        "Fuentes incorrectas, contradictorias o antiguas pueden inducir respuestas erróneas.",
        "Archivos dañados, con contraseña o incompatibles pueden quedar fuera de la búsqueda.",
        "Un documento puede incluir instrucciones maliciosas que alteren la respuesta del modelo.",
        "Los usuarios pueden desconfiar de una respuesta generada automáticamente.",
        "Una herramienta conocida puede resultar más atractiva que aprender a usar Trama.",
        "Las licencias de algunos modelos pueden limitar su distribución o uso comercial.",
        "Herramientas externas pueden cambiar o perder mantenimiento durante el desarrollo."
      ]
    ],
    "alcance": "Aplicación para consultar archivos seleccionados por el usuario. El sistema organiza los textos y sugiere vínculos sin exigir que el usuario los defina. Se evaluaría un modelo ya entrenado que funcione localmente con Ollama. Cada respuesta debe permitir revisar la fuente.",
    "fuera": "Entrenar una IA propia, analizar toda la computadora, interpretar imágenes y escaneos, procesar audio o video, integrar almacenamiento en la nube y colaborar en simultáneo. Solo se evaluaría una API externa si el modelo local no alcanza la velocidad o precisión necesarias."
  }
};
