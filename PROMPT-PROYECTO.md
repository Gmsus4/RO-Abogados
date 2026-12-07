# PROMPT-PROYECTO.md
# Rediseño web — Ruiz / Olmos · Despacho Jurídico

> **Documento maestro de proyecto y prompt de desarrollo.**  
> Utiliza este archivo como contexto principal al trabajar con una IA de programación (Cursor, Claude Code, Codex u otra). La IA debe leerlo completo antes de modificar o crear archivos.

---

## 1. Rol y objetivo

Actúa como **desarrollador frontend senior y diseñador UI/UX especializado en sitios institucionales y corporativos**.

Tu tarea es diseñar y desarrollar un sitio web informativo, moderno y responsive para **Ruiz / Olmos – Despacho Jurídico**, tomando como referencia de contenido el sitio actual:

- Sitio de referencia: <https://sites.google.com/view/ruiz-olmos-asesoriajuridica/inicio>

El objetivo es reemplazar la presentación visual limitada de la referencia por una experiencia web profesional, clara, confiable y visualmente atractiva, sin cambiar la identidad del despacho ni inventar servicios, credenciales o datos.

El sitio debe comunicar:

- Claridad y confianza.
- Acompañamiento durante los trámites.
- Atención cercana y profesional.
- Confidencialidad y compromiso.
- Facilidad para conocer los servicios y contactar al despacho.

**No construyas una aplicación web compleja.** Es un sitio estático de información y captación de contactos. No requiere autenticación, base de datos, panel administrativo ni backend.

---

## 2. Información general del proyecto

| Propiedad | Definición |
|---|---|
| Nombre | Ruiz / Olmos – Despacho Jurídico |
| Tipo de sitio | Sitio institucional informativo |
| Idioma | Español (México) |
| Ubicación | San Juanito de Escobedo, Jalisco, México |
| Arquitectura | One Page / landing page multip sección |
| Renderizado | Estático |
| Público | Personas que necesitan orientación o gestión de trámites personales, familiares, consulares, notariales y administrativos |
| Conversión principal | Contacto por WhatsApp |
| Conversión secundaria | Llamada telefónica o consulta de ubicación |
| Backend | No |
| Base de datos | No |
| Formulario con envío | No está contemplado |

### Principio de fidelidad del contenido

Conserva los servicios, categorías, nombres, datos de contacto y mensajes institucionales que se especifican en este documento. Puedes corregir ortografía, acentuación, puntuación y mejorar la redacción para hacerla más clara, pero **no alteres el significado ni agregues afirmaciones que no estén respaldadas**.

Si falta información, no la inventes. Deja un dato pendiente claramente identificado en el código o en el contenido para que pueda completarse después.

---

## 3. Stack tecnológico

Utiliza:

- **Astro** como framework principal.
- **Tailwind CSS** para estilos y responsive design.
- **TypeScript** para tipado.
- **Lucide** para iconografía.
- **CSS y JavaScript ligero** para interacciones y animaciones.
- **Google Fonts** o una alternativa optimizada para la tipografía.

### Criterios técnicos

1. Utiliza la integración oficial y compatible de Tailwind CSS con Astro disponible al iniciar el proyecto.
2. Mantén el sitio como generación estática (SSG).
3. No agregues React, Vue, Svelte ni otra librería de componentes salvo que exista una necesidad real y justificada. La implementación preferida es Astro nativo.
4. Evita dependencias innecesarias.
5. Usa componentes `.astro` reutilizables.
6. Mantén TypeScript en modo estricto cuando sea viable.
7. Usa HTML semántico y etiquetas accesibles.
8. No implementes una API ni un servidor para funcionalidades que pueden resolverse con enlaces.
9. Antes de instalar una dependencia, verifica que sea compatible con la versión de Astro y Tailwind del proyecto.
10. Si el repositorio ya existe, inspecciona su estructura y respeta las decisiones técnicas válidas antes de modificar configuraciones.

---

## 4. Dirección visual

### Estilo elegido: corporativo y profesional

La referencia visual es el lenguaje de diseño de sitios corporativos modernos: composición limpia, jerarquía tipográfica, espacios amplios, fotografías profesionales, bloques de contenido bien organizados y llamadas a la acción visibles.

La preferencia por el azul corresponde principalmente a la **apariencia y composición del diseño**, no a una obligación de utilizar azul como color dominante.

### Paleta sugerida

Propón una paleta sobria y flexible que transmita confianza:

- Azul marino o azul grisáceo: posible color institucional principal.
- Blanco: fondos y superficies principales.
- Gris muy claro: fondos alternos y separación de secciones.
- Gris oscuro: textos principales.
- Un acento discreto para botones, enlaces y detalles.

No satures el sitio de azul. Prioriza contraste, equilibrio y legibilidad. Centraliza los colores en variables CSS o en la configuración de Tailwind para poder ajustarlos fácilmente.

### Tipografía

Busca una combinación contemporánea y profesional:

- Encabezados con personalidad, de buena presencia editorial.
- Texto de lectura con una sans serif clara y cómoda.
- Titulares grandes, con pesos y anchos bien controlados.
- Jerarquía consistente entre H1, H2, H3, párrafos, etiquetas y botones.

Puedes elegir una combinación como **Manrope + Inter** o una alternativa equivalente. Evita tipografías ornamentales o excesivamente clásicas.

### Composición

- Diseño editorial dentro de una identidad corporativa.
- Titulares grandes y memorables.
- Composiciones asimétricas controladas.
- Fotografías integradas al diseño, no colocadas como decoración aleatoria.
- Tarjetas de servicios con jerarquía clara y buena separación.
- Alternancia de fondos para dar ritmo a la página.
- Bordes, sombras y radios discretos.
- Botones sólidos y claramente identificables.
- Espacios en blanco generosos.
- Diseño responsive pensado desde móvil, no adaptado al final.

### Evitar

- Apariencia de plantilla genérica.
- Exceso de tarjetas idénticas.
- Gradientes llamativos sin propósito.
- Sombras fuertes y bordes excesivos.
- Iconos decorativos en cada elemento.
- Animaciones constantes o exageradas.
- Fotografías de mazos, balanzas o tribunales en todas las secciones.
- Textos ficticios de relleno.
- Contadores, estadísticas, reseñas o testimonios inventados.
- Afirmaciones como “líderes”, “número uno”, “más de 20 años” o similares si no están verificadas.

---

## 5. Recursos gráficos e imágenes

El despacho no cuenta actualmente con logotipo ni fotografías originales disponibles para este desarrollo.

Por lo tanto:

1. Utiliza fotografías profesionales de stock relacionadas con asesoría jurídica, atención a clientes, oficinas profesionales, documentación y trabajo administrativo.
2. Prioriza imágenes naturales, contemporáneas y sobrias.
3. Evita imágenes excesivamente posadas, clichés legales y fotografías que sugieran instalaciones o integrantes reales del despacho.
4. No presentes a modelos de stock como si fueran las abogadas Berenice Ruiz o Ibeth Olmos.
5. Para la sección del equipo, utiliza una composición tipográfica elegante, iniciales o espacios reservados para fotografías reales. Si se usan imágenes de stock, deben identificarse visualmente como imágenes ilustrativas y no como retratos de las abogadas.
6. Si se utiliza una imagen remota, verifica su licencia, disponibilidad y estabilidad. Preferentemente descarga recursos con licencia adecuada y guárdalos localmente en `public/images/`.
7. Optimiza imágenes en WebP o AVIF cuando sea posible, con dimensiones adecuadas y `alt` descriptivo.
8. No generes un logotipo ficticio complejo. Mientras no exista un archivo original, utiliza un tratamiento tipográfico temporal con el nombre **RUIZ / OLMOS** y una leyenda secundaria **DESPACHO JURÍDICO**. Debe ser fácil sustituirlo por el logotipo real.

---

## 6. Estructura del sitio

Desarrolla una sola página con navegación por anclas. Orden recomendado:

1. Header / navegación.
2. Hero / presentación principal.
3. Nosotros / misión.
4. Servicios.
5. Equipo.
6. Mensaje institucional / valores.
7. Preguntas frecuentes.
8. Contacto y ubicación.
9. Footer.

El orden puede ajustarse ligeramente si mejora el flujo narrativo, pero todas las secciones deben estar presentes.

### 6.1 Header

Debe incluir:

- Marca tipográfica temporal “RUIZ / OLMOS”.
- Leyenda “DESPACHO JURÍDICO”.
- Navegación: Inicio, Nosotros, Servicios, Equipo y Contacto.
- Botón de contacto destacado, preferentemente “Contactar por WhatsApp”.
- Menú móvil accesible con botón de abrir/cerrar.
- Header sticky o fixed solo si mejora la experiencia; no debe ocupar demasiado espacio.

Comportamiento:

- Los enlaces deben desplazarse a la sección correspondiente.
- Considera `scroll-margin-top` para que los títulos no queden ocultos por el header.
- En móvil, el menú debe cerrarse después de seleccionar una sección.
- El botón del menú debe tener `aria-expanded`, `aria-controls` y un nombre accesible.

### 6.2 Hero

**Estilo elegido: editorial.**

No utilizar el típico hero corporativo de dos columnas simétricas ni una fotografía de fondo con texto encima como única solución.

Crear una composición editorial con:

- Un titular principal de gran tamaño.
- Un texto breve que explique el acompañamiento del despacho.
- Una llamada a la acción principal hacia WhatsApp.
- Una acción secundaria para conocer los servicios.
- Fotografía profesional integrada de forma asimétrica.
- Un pequeño elemento de contexto, como ubicación o enfoque de atención, solo si ayuda a la composición.

Mensajes institucionales existentes que pueden servir como base:

- “CLARIDAD LEGAL PARA LO QUE MÁS TE IMPORTA”.
- “TE ACOMPAÑAMOS EN TU TRÁMITE DE PRINCIPIO A FIN”.

Puedes corregir acentos y adaptar la puntuación, pero conserva la intención de estos mensajes. El H1 debe ser claro y no demasiado extenso.

### 6.3 Nosotros / misión

Presentar al despacho con una composición visual clara y profesional.

**Misión publicada en la referencia:**

> Brindar asesoría y gestión legal eficiente, transparente y confidencial, garantizando que cada trámite se realice con precisión, claridad en costos, tiempos, y total compromiso con nuestros clientes.

Se permite mejorar puntuación y fluidez sin cambiar el sentido.

No inventar fecha de fundación, años de experiencia, cantidad de clientes, especializaciones o reconocimientos.

### 6.4 Servicios

Es una sección prioritaria. Debe permitir identificar rápidamente qué trámites gestiona el despacho.

Conserva exactamente las categorías y los servicios listados a continuación. Puedes mejorar acentos y errores ortográficos evidentes, pero no eliminar, sustituir ni agregar servicios.

#### Introducción de la sección

**Categoría general:** Trámites de vida y familia.

Texto base:

> Gestionamos tus documentos personales y familiares más importantes, de principio a fin. Si no encuentras tu trámite en la lista, pregúntanos, tenemos un amplio catálogo.

Se puede pulir la puntuación y la redacción sin modificar la promesa.

#### Categoría 1: Pasaporte / Documentos

- Trámites de pasaporte.
- Renovación de pasaporte mexicano.
- Renovación de pasaporte americano.

#### Categoría 2: Visas / Trámites consulares

- Trámites de visa.
- Renovación de visa.
- Doble nacionalidad.
- Asesoría para trámites en consulado.

#### Categoría 3: Notarial

- Trámites notariales.
- Poderes notariales.
- Escrituras.
- Contratos.
- Compraventas.

#### Categoría 4: Administrativo / Catastral

- Asesoría y trámites jurídicos.
- Constancias del SAT.
- CURP.
- Levantamientos topográficos.
- Fusiones y subdivisiones.
- Deslindes y planos.
- Lotificaciones.
- Avalúos.

#### Diseño de los servicios

- No presentar todos los servicios como una lista interminable.
- Agrupar cada categoría en un bloque visual reconocible.
- Utilizar iconografía Lucide de manera moderada y coherente.
- Dar prioridad a la legibilidad del nombre de cada trámite.
- Considerar tarjetas de tamaños variados o una composición editorial.
- Cada categoría puede incluir un botón “Consultar por WhatsApp”.
- Si el usuario selecciona un servicio, el enlace de WhatsApp puede abrir un mensaje prellenado con el nombre de la categoría o trámite.
- No afirmar que el despacho realiza directamente funciones reservadas a notarías, consulados o autoridades. Mantener la redacción de asesoría y gestión según el contenido original.

### 6.5 Equipo

Presentar a las dos integrantes que aparecen en la referencia.

#### Lic. Berenice Ruiz

Texto base:

> Atención integral, confidencial y con seguimiento personalizado en cada expediente.

#### Lic. Ibeth Olmos

Texto base:

> Te acompaña con claridad y paciencia en cada paso de tu trámite, hasta que quede resuelto.

Corregir errores ortográficos del texto original si aparecen, sin cambiar el significado.

Diseño:

- Dos perfiles visualmente equilibrados.
- Nombre y título profesional claramente visibles.
- Descripción breve.
- Botón individual de WhatsApp.
- No inventar cédulas profesionales, grados académicos, especialidades, biografías o fotografías.
- Mientras no existan retratos reales, utilizar iniciales o recursos gráficos abstractos y elegantes. Dejar preparada la estructura para incorporar fotografías reales posteriormente.

### 6.6 Mensaje institucional / valores

La referencia utiliza estos mensajes:

> “NO SOLO LLEVAMOS TU CASO, TE ACOMPAÑAMOS EN CADA PASO HASTA QUE QUEDE RESUELTO”.

**CLARIDAD | CERCANÍA | COMPROMISO**

Y el texto:

> Te escuchamos, te acompañamos y trabajamos para lograr el mejor resultado para ti.

Construye una sección visual que dé protagonismo a esta declaración. Puede funcionar como una pausa entre equipo y preguntas frecuentes, con tipografía amplia y fondo contrastante.

No convertir “mejor resultado” en una garantía legal de éxito. Conserva el mensaje como declaración institucional, sin añadir promesas de resultados.

### 6.7 Preguntas frecuentes

Implementa una sección de preguntas frecuentes mediante acordeones accesibles.

Las preguntas deben ser generales y relacionadas con el proceso de contacto y los servicios. Propuestas iniciales:

- ¿Qué tipo de trámites puedo consultar con el despacho?
- ¿Cómo puedo solicitar información sobre un trámite?
- ¿Puedo preguntar por un trámite que no aparece en la lista?
- ¿Cómo puedo contactar a Berenice Ruiz o Ibeth Olmos?
- ¿Dónde se encuentra el despacho?
- ¿Qué información debo tener a la mano antes de realizar una consulta?

Las respuestas deben limitarse a la información confirmada en este documento. Cuando un detalle dependa del trámite, indicar que se debe consultar directamente con el despacho.

No inventar costos, tiempos de resolución, requisitos, documentos, probabilidades de aprobación ni criterios de autoridades. No presentar las respuestas como asesoría legal personalizada.

Requisitos de accesibilidad:

- Usar botones reales para abrir y cerrar.
- `aria-expanded` y `aria-controls`.
- Navegación por teclado.
- Indicador visual de estado.
- Transiciones breves y no intrusivas.

### 6.8 Contacto y ubicación

Debe ser una sección clara y fácil de utilizar.

**Dirección publicada:**

Vicente Guerrero No. 49, San Juanito de Escobedo, Jalisco, México.

**Contactos confirmados:**

| Persona | WhatsApp | Número internacional |
|---|---|---|
| Lic. Berenice Ruiz | +52 33 2184 2691 | `523321842691` |
| Lic. Ibeth Olmos | +52 386 104 7941 | `523861047941` |

Utiliza enlaces de WhatsApp con formato:

- `https://wa.me/523321842691`
- `https://wa.me/523861047941`

Puedes añadir un texto inicial prellenado y codificado correctamente, por ejemplo: “Hola, quiero información sobre sus servicios”.

La sección debe incluir:

- Dirección.
- Botones para contactar a cada abogada.
- Enlace para abrir la ubicación en Google Maps.
- Mapa integrado si se puede obtener una URL de inserción válida para la dirección.
- En móvil, priorizar los botones de contacto sobre el mapa.

**Importante:** no inventes coordenadas. Si no se consigue una URL de inserción fiable, utiliza un enlace de Google Maps con búsqueda por dirección en lugar de un iframe incorrecto.

No agregues correo electrónico, teléfono fijo, horario de atención ni redes sociales mientras no se proporcionen.

### 6.9 Footer

Incluir:

- Marca tipográfica “RUIZ / OLMOS”.
- “Despacho Jurídico”.
- Enlaces a secciones principales.
- Dirección resumida.
- Accesos de WhatsApp.
- Aviso de derechos reservados con año dinámico.

No inventar perfiles de redes sociales ni enlaces legales. Si se crea un enlace de aviso de privacidad, debe existir un contenido real revisado; no generar una página vacía o un texto legal presentado como definitivo.

---

## 7. Funcionalidades e interacciones

Implementar únicamente las siguientes funcionalidades:

### 7.1 Botón flotante de WhatsApp

- Visible durante la navegación.
- Fijo en una esquina, sin cubrir contenido ni controles móviles.
- Icono reconocible y etiqueta accesible.
- Enlace a un contacto principal definido de forma centralizada.
- Abrir en una pestaña nueva con `target="_blank"` y `rel="noopener noreferrer"`.
- El contacto principal debe poder cambiarse fácilmente desde un archivo de configuración.

No asumas cuál de las dos abogadas debe recibir todos los mensajes. Como opción inicial, utiliza un pequeño selector o enlaza el botón a una sección donde el visitante pueda elegir con quién contactar. Si esto complica innecesariamente la experiencia, enlaza al contacto principal que se defina en configuración.

### 7.2 Botones de contacto

- Reutilizar enlaces de WhatsApp.
- Mensajes prellenados según el contexto cuando sea útil.
- Mantener textos de acción claros: “Contactar”, “Consultar servicio” o “Escribir por WhatsApp”.
- No crear botones sin acción real.

### 7.3 Google Maps

- Integrar mapa únicamente con dirección confirmada.
- Añadir enlace externo para abrir la ubicación en Google Maps.
- Cargar el mapa de forma diferida si se utiliza iframe.
- Definir un título accesible para el iframe.
- No inventar coordenadas ni asegurar una ubicación exacta sin validarla.

### 7.4 Preguntas frecuentes

- Acordeón accesible.
- Puede permitir varias preguntas abiertas o solo una; elegir la interacción más sencilla y consistente.
- Sin dependencias pesadas.

### 7.5 Menú móvil

- Botón hamburguesa accesible.
- Apertura y cierre con teclado y toque.
- Cierre al seleccionar un enlace.
- Evitar desbordamientos y scroll horizontal.
- Mantener visibles las acciones principales.

### 7.6 Animaciones sutiles

- Apariciones discretas al entrar las secciones en viewport.
- Transiciones breves en botones, enlaces y tarjetas.
- Desplazamiento suave entre anclas, respetando las preferencias del sistema.
- Implementar `prefers-reduced-motion`.
- Evitar animar cada párrafo o elemento individual.
- No utilizar librerías de animación grandes si CSS y `IntersectionObserver` son suficientes.
- La página debe seguir siendo completamente usable si JavaScript está deshabilitado o una animación no se ejecuta.

### No implementar

- Formulario de contacto que simule enviar mensajes sin backend.
- Inicio de sesión.
- Registro de usuarios.
- Base de datos.
- Panel de administración.
- Chatbot.
- Pagos.
- Reservas automáticas.
- Integraciones no solicitadas.

Si se considera que un formulario es importante en el futuro, documentarlo como mejora futura y no presentarlo como funcional sin un servicio real de recepción.

---

## 8. Arquitectura y organización del código

Utiliza una estructura clara, por ejemplo:

```text
/
├── public/
│   ├── images/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── MobileMenu.astro
│   │   ├── Hero.astro
│   │   ├── About.astro
│   │   ├── Services.astro
│   │   ├── ServiceCard.astro
│   │   ├── Team.astro
│   │   ├── Values.astro
│   │   ├── FAQ.astro
│   │   ├── Contact.astro
│   │   ├── WhatsAppButton.astro
│   │   └── Footer.astro
│   ├── data/
│   │   ├── site.ts
│   │   ├── services.ts
│   │   └── faq.ts
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── package.json
├── tsconfig.json
└── PROMPT-PROYECTO.md
```

Esta estructura es orientativa. Puedes ajustarla si una organización más sencilla resulta suficiente. Evita crear componentes excesivamente pequeños o abstraer elementos que solo se utilizan una vez sin necesidad.

### Datos centralizados

Mantén en archivos de datos:

- Nombre del despacho.
- Nombres y descripciones del equipo.
- Dirección.
- Números de WhatsApp.
- Servicios y categorías.
- Preguntas frecuentes.
- Enlaces de navegación.

No repitas números telefónicos o datos de contacto en múltiples componentes.

---

## 9. Responsive design

El sitio debe funcionar correctamente en:

- Móviles pequeños.
- Móviles grandes.
- Tablets.
- Laptops.
- Monitores de escritorio.

Criterios:

- Navegación móvil cómoda.
- Titulares fluidos con `clamp()` cuando corresponda.
- Imágenes que no deformen su proporción.
- Tarjetas que cambien de columnas según el ancho.
- Botones con áreas táctiles suficientes.
- Padding horizontal consistente.
- Nada debe producir scroll horizontal accidental.
- El mapa no debe desbordarse.
- El contenido debe conservar jerarquía y legibilidad en pantallas pequeñas.

No basta con que el sitio “quepa” en móvil: la experiencia debe sentirse diseñada para ese formato.

---

## 10. SEO y metadatos

Configura:

- `lang="es-MX"`.
- Título SEO: `Ruiz / Olmos | Despacho Jurídico`.
- Meta description en español, clara y natural.
- Canonical solo cuando se conozca el dominio definitivo.
- Open Graph title, description e imagen cuando exista un recurso adecuado.
- Favicon temporal coherente con la marca tipográfica.
- Jerarquía correcta de encabezados.
- Textos alternativos descriptivos en imágenes.
- `robots.txt`.
- Sitemap de Astro si corresponde.
- Datos estructurados solo cuando los datos sean verificables.

No inventar dirección adicional, horarios, reseñas, puntuación, premios ni perfiles sociales en los datos estructurados.

---

## 11. Accesibilidad y calidad

Cumplir buenas prácticas de accesibilidad:

- Contraste suficiente entre texto y fondo.
- Navegación completa con teclado.
- Estados `focus-visible` perceptibles.
- Etiquetas y nombres accesibles para controles.
- Uso semántico de encabezados, listas, navegación y botones.
- Imágenes con `alt` adecuado; `alt=""` para imágenes puramente decorativas.
- No depender exclusivamente del color para comunicar estados.
- Respetar `prefers-reduced-motion`.
- Evitar texto incrustado dentro de imágenes.

### Rendimiento

- Optimizar imágenes.
- Evitar JavaScript innecesario.
- Cargar imágenes fuera de pantalla con lazy loading.
- Evitar fuentes y recursos externos excesivos.
- Reservar dimensiones de imágenes para evitar saltos de layout.
- Mantener el CSS organizado.
- Evitar animaciones que causen cambios de layout.

---

## 12. Tono y redacción

Toda la página debe estar en español de México.

El tono debe ser:

- Profesional.
- Cercano.
- Claro.
- Respetuoso.
- Confiable.
- Sin tecnicismos innecesarios.

Hablar de los servicios de manera comprensible para personas que no necesariamente conocen términos jurídicos.

Evitar:

- Frases exageradas de marketing.
- Promesas de ganar casos o garantizar resultados.
- Afirmaciones no comprobadas sobre experiencia o trayectoria.
- Texto de relleno.
- Lorem ipsum.
- Testimonios ficticios.
- Nombres, títulos o credenciales inventadas.

---

## 13. Plan de implementación

Trabaja en este orden:

### Fase 1 — Inspección y preparación

1. Inspecciona el repositorio y sus dependencias.
2. Verifica si Astro está instalado y cómo está configurado.
3. Revisa la integración de Tailwind.
4. Identifica archivos existentes que deban conservarse.
5. Si el proyecto está vacío, inicializa Astro con TypeScript y Tailwind.
6. No sobrescribas configuraciones existentes sin revisarlas.

### Fase 2 — Sistema visual

1. Define paleta y variables de diseño.
2. Configura tipografías.
3. Define escala tipográfica.
4. Define contenedores, espaciado, radios y sombras.
5. Prepara estilos responsive.
6. Selecciona y optimiza imágenes de stock.

### Fase 3 — Componentes y contenido

1. Construye el layout base.
2. Implementa header y menú móvil.
3. Implementa hero editorial.
4. Implementa misión.
5. Implementa servicios con los datos especificados.
6. Implementa equipo.
7. Implementa valores.
8. Implementa preguntas frecuentes.
9. Implementa contacto y mapa.
10. Implementa footer y botón flotante de WhatsApp.

### Fase 4 — Interacciones

1. Verifica navegación por anclas.
2. Verifica menú móvil.
3. Verifica acordeones.
4. Verifica enlaces y mensajes de WhatsApp.
5. Verifica enlace y carga del mapa.
6. Añade animaciones sutiles y soporte para movimiento reducido.

### Fase 5 — Validación

1. Ejecuta el servidor de desarrollo.
2. Revisa visualmente escritorio y móvil.
3. Ejecuta `astro check` si está disponible.
4. Ejecuta el build de producción.
5. Corrige errores de consola, TypeScript, accesibilidad y layout.
6. Comprueba que todos los botones y enlaces tengan una acción real.
7. Comprueba que no haya textos ficticios ni datos inventados.

---

## 14. Criterios de aceptación

El proyecto se considera terminado cuando:

- [ ] La página representa correctamente a Ruiz / Olmos – Despacho Jurídico.
- [ ] Todas las secciones acordadas están implementadas.
- [ ] Los servicios y categorías se conservan sin omisiones.
- [ ] Los nombres y descripciones de las abogadas están incluidos.
- [ ] La dirección y ambos WhatsApp están correctamente configurados.
- [ ] El hero tiene una composición editorial.
- [ ] La apariencia general es corporativa, moderna y profesional.
- [ ] El diseño no depende de tener fotografías reales del equipo.
- [ ] Las imágenes de stock no se presentan como integrantes reales del despacho.
- [ ] El menú móvil funciona.
- [ ] El botón flotante de WhatsApp funciona.
- [ ] Los botones de contacto funcionan.
- [ ] Las preguntas frecuentes funcionan con teclado y lector de pantalla.
- [ ] Google Maps muestra la dirección correcta o existe un enlace externo válido.
- [ ] Las animaciones son discretas y respetan `prefers-reduced-motion`.
- [ ] No existe scroll horizontal accidental.
- [ ] El sitio es responsive.
- [ ] Los metadatos SEO básicos están configurados.
- [ ] No hay formularios falsos, enlaces vacíos ni botones decorativos que aparenten funcionar.
- [ ] El proyecto compila correctamente para producción.

---

## 15. Instrucción final para la IA de desarrollo

Antes de escribir código:

1. Lee este documento completo.
2. Inspecciona el proyecto actual.
3. Resume brevemente el plan de implementación.
4. Identifica cualquier dato que falte y que realmente impida implementar una funcionalidad.
5. No detengas el desarrollo por detalles visuales menores: toma decisiones coherentes con esta dirección de diseño.

Después, desarrolla el sitio completo.

**Prioridad absoluta:** lograr un sitio institucional visualmente sólido, profesional, moderno y bien terminado. No sacrifiques la calidad visual por construir demasiados componentes o funcionalidades.

No te limites a entregar una estructura básica o un wireframe. Implementa el diseño completo, el contenido real, las interacciones solicitadas, los estados responsive y los detalles de acabado.

Al finalizar, informa:

- Qué secciones y componentes desarrollaste.
- Qué funcionalidades están operativas.
- Qué datos o recursos quedaron pendientes.
- Qué comandos ejecutar para probar y compilar el proyecto.
- El resultado de la validación y del build.

---

## 16. Fuente de contenido y datos

La referencia principal para validar el contenido es:

<https://sites.google.com/view/ruiz-olmos-asesoriajuridica/inicio>

Los datos de contacto se confirmaron para este proyecto:

- Lic. Berenice Ruiz — `+52 33 2184 2691`.
- Lic. Ibeth Olmos — `+52 386 104 7941`.
- Vicente Guerrero No. 49, San Juanito de Escobedo, Jalisco, México.

Si la referencia cambia o algún dato parece contradictorio, no lo sustituyas automáticamente: conserva los datos confirmados en este documento y señala la discrepancia para revisión.
