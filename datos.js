// Catálogo compartido por la página y el recuento privado. Conservar los identificadores.
const propuestas = [
  {
    "id": "idea-01",
    "titulo": "Publicación de productos en varias tiendas",
    "descripcion": "Una herramienta que permite administrar desde un solo lugar los productos que un comercio publica en distintas tiendas online. Adapta la información a cada plataforma y señala actualizaciones que necesitan revisión.",
    "ejemplo": "Un comercio modifica el precio y las fotos de unas zapatillas. La aplicación actualiza las publicaciones de las tiendas conectadas y muestra cuáles se sincronizaron correctamente.",
    "estado": "activa",
    "video": "assets/videos/idea-01.mp4",
    "portada": "assets/posters/idea-01.webp"
  },
  {
    "id": "idea-02",
    "titulo": "Protección de datos para pruebas de software",
    "descripcion": "Una herramienta para preparar copias de bases de datos con información ficticia en lugar de datos sensibles de clientes reales, conservando las relaciones necesarias para las pruebas del sistema.",
    "ejemplo": "Una empresa quiere probar una nueva función de su tienda online. Genera una copia que sustituye los datos personales y mantiene vinculadas las compras y los productos.",
    "estado": "descartada",
    "video": "assets/videos/idea-02.mp4",
    "portada": "assets/posters/idea-02.webp"
  },
  {
    "id": "idea-03",
    "titulo": "Control de ventas y cobros de tiendas online",
    "descripcion": "Una aplicación que centraliza ventas, cobros, comisiones, devoluciones y costos de distintas plataformas comerciales para conocer los ingresos y ganancias estimados y detectar diferencias o cobros pendientes.",
    "ejemplo": "Un comercio vende un producto por $100.000. La aplicación compara el importe esperado, descontando comisiones y gastos, con el importe recibido y avisa si existe una diferencia.",
    "estado": "activa",
    "video": "assets/videos/idea-03.mp4",
    "portada": "assets/posters/idea-03.webp"
  },
  {
    "id": "idea-04",
    "titulo": "Control de gastos personales",
    "descripcion": "Una aplicación para registrar gastos por categoría, medio de pago y moneda, administrar cierres y vencimientos de tarjetas de crédito, proyectar cuotas futuras y planificar metas de ahorro. También admite gastos compartidos entre convivientes.",
    "ejemplo": "Una persona registra una compra en cuotas y puede consultar cómo afectará sus próximos meses y su presupuesto disponible.",
    "estado": "activa",
    "video": "assets/videos/idea-04.mp4",
    "portada": "assets/posters/idea-04.webp"
  },
  {
    "id": "idea-05",
    "titulo": "Gestión de consorcios",
    "descripcion": "Una plataforma para administrar pequeños consorcios, calcular expensas ordinarias y extraordinarias según el porcentaje de cada unidad, registrar pagos y consultar deudas. Incorpora reclamos y reservas de espacios comunes.",
    "ejemplo": "Un administrador carga los gastos del mes y el sistema distribuye los importes entre las unidades, genera las expensas y permite consultar el estado de pago.",
    "estado": "activa",
    "video": "assets/videos/idea-05.mp4",
    "portada": "assets/posters/idea-05.webp"
  },
  {
    "id": "idea-06",
    "titulo": "Plataforma para partidos de pádel",
    "descripcion": "Una plataforma que conecta jugadores amateurs según su nivel y disponibilidad. Permite crear encuentros con fecha, hora, cancha y costo, validar asistencia, valorar jugadores y registrar resultados.",
    "ejemplo": "Un jugador sin grupo fijo busca un partido de su nivel, se suma al encuentro y posteriormente registra el resultado.",
    "estado": "descartada",
    "video": "assets/videos/idea-06.mp4",
    "portada": "assets/posters/idea-06.webp"
  },
  {
    "id": "idea-07",
    "titulo": "Torei",
    "descripcion": "Una herramienta para compartir archivos y textos entre dispositivos mediante salas temporales, sin necesidad de crear una cuenta.",
    "ejemplo": "Dos personas se unen a la misma sala y comparten documentos desde sus respectivos dispositivos.",
    "estado": "descartada",
    "video": "assets/videos/idea-07.mp4",
    "portada": "assets/posters/idea-07.webp"
  },
  {
    "id": "idea-08",
    "titulo": "Sonda",
    "descripcion": "Una herramienta para recibir notificaciones cuando cambia un contenido seleccionado de un sitio web compatible.",
    "ejemplo": "Una persona configura un aviso sobre el precio de un producto y recibe una notificación cuando se detecta una disminución.",
    "estado": "descartada",
    "video": "assets/videos/idea-08.mp4",
    "portada": "assets/posters/idea-08.webp"
  },
  {
    "id": "idea-09",
    "titulo": "Trama",
    "descripcion": "Una aplicación que organiza archivos y apuntes mediante nodos inteligentes según su contenido para reunir y relacionar información dispersa.",
    "ejemplo": "Una persona incorpora sus apuntes y consulta los temas relacionados a partir de la organización propuesta por la aplicación.",
    "estado": "activa",
    "video": "assets/videos/idea-09.mp4",
    "portada": "assets/posters/idea-09.webp"
  },
  {
    "id": "idea-10",
    "titulo": "Conexión entre proveedores y tiendas online",
    "descripcion": "Una plataforma que conecta comercios online con proveedores mayoristas y ayuda a comparar productos, precios, disponibilidad y plazos de entrega.",
    "ejemplo": "Ante un pedido de cinco productos, el sistema propone cómo distribuir las compras entre los proveedores más convenientes.",
    "estado": "descartada",
    "video": null,
    "portada": null
  },
  {
    "id": "idea-11",
    "titulo": "Entrega segura de proyectos informáticos",
    "descripcion": "Una plataforma para acordar entregables, revisar avances y confirmar que el cliente recibe los archivos, la documentación y los accesos correspondientes a un proyecto informático.",
    "ejemplo": "Un comercio comprueba que recibió todo lo necesario para continuar administrando su tienda online, incluso si cambia de desarrollador.",
    "estado": "descartada",
    "video": null,
    "portada": null
  },
  {
    "id": "idea-12",
    "titulo": "Aprovechamiento de materiales",
    "descripcion": "Una aplicación que optimiza los cortes de materiales planos y permite publicar sobrantes para venderlos o donarlos.",
    "ejemplo": "Una carpintería obtiene una distribución de cortes que conserva un retazo compatible con la necesidad de otro taller.",
    "estado": "descartada",
    "video": null,
    "portada": null
  },
  {
    "id": "idea-13",
    "titulo": "Beneficios compartidos entre comercios",
    "descripcion": "Una plataforma para que comercios independientes ofrezcan puntos, promociones y recompensas utilizables en distintos negocios adheridos.",
    "ejemplo": "Una compra en una cafetería genera puntos que se pueden utilizar en una librería del barrio.",
    "estado": "descartada",
    "video": null,
    "portada": null
  }
];
