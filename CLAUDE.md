# kreox.es: instrucciones para Claude

Web estática de KREOX (titular: KREOX 2026 S.L.; datos legales en `src/data/site.ts`) construida con Astro 5. Se publica en un hosting cPanel/Apache por FTPS con GitHub Actions.

## Prioridad de negocio
La línea principal es **nivelación con mortero autonivelante**: PIKO (suelo radiante) y Nivelador Universal (recrecidos), más los recambios. **Rama `nuevo2` (comparativa en nuevo2.kreox.es):** la colocación de azulejos (Kalzo, Kuñas, Alikates) se ha retirado de la web por decisión del cliente (13/12/2026): no hay páginas, menú, FAQ ni noticias de azulejos y sus URLs redirigen (301) a la gama de nivelación. El menú de productos es una sola línea, "Aplicación de mortero"; los productos sin ficha todavía llevan `soon: true`. Todo cambio de contenido debe reforzar esta prioridad.

## Reglas de contenido
- **No inventar datos técnicos.** Los datos de producto están en `src/data/site.ts` (`PRODUCTOS`) y salen de la web original y de los planos del fabricante. Si falta un dato (rango de regulación, material, EAN, distribuidores…), se pregunta; no se rellena.
- Nombres de producto siempre iguales: "PIKO" y "Nivelador Universal" (nombre completo: "Nivelador Recrecido Universal"). Nunca "pico", "PiKo" ni "Pikos".
- **Densidad: 1 nivelador por m²** en cuadrícula de 1 m, igual que la calculadora oficial (calculadora.kreox.es), confirmado por el cliente. Constantes en `src/data/site.ts`: `M2_POR_NIVELADOR`, `SEPARACION_M` y `MORTERO_KG_M2_MM` (1,8 kg/m²·mm, orientativo). La calculadora completa es `CalculadoraObra.astro` (zonas, altura, producto, pedido por WhatsApp); la corta de las fichas, `Calculadora.astro`.
- **Nivelador Universal: la anilla metálica de la base es de acero zincado (electrocincado), color plata** (novedad dic. 2026; antes era negra). Toda imagen o vídeo nuevo del Universal debe mostrarla plateada; la foto real de referencia es `src/assets/img/noticias/nivelador-universal-anilla-zincada.jpg`.
- PIKO y Nivelador Universal valen para autonivelante **de cemento y de anhidrita** (confirmado por el cliente; `morteros` en `PRODUCTOS`).
- Teléfonos, emails y dirección solo en `src/data/site.ts`.
- Las FAQ visibles y el schema FAQPage salen del mismo array (`src/data/faqs.ts` o el frontmatter `faq` de cada noticia).

## Tono y estilo (identidad KREOX)
- Posicionamiento: **especialistas en productos para aplicadores de mortero autonivelante**. KREOX fabrica productos **para** el mortero autonivelante (niveladores, recambios), **no el mortero**: nunca "fabricante de/especialista en mortero autonivelante" a secas; fabricantes nacionales que hablan de obra. **No** mencionar "empresa familiar", "tres generaciones" ni Talleres La Paz, e Ibi / Foia de Castalla solo en la dirección (contacto, pie, datos legales), no como mensaje (decisión del cliente). Estilo: tú, frases concretas y vocabulario del oficio (cota, anilla, vertido, solera, forjado, recrecido, cejas, tirar el láser). Con el láser se dice siempre **"tirar el láser"**, nunca "marcar con el láser" (petición del cliente).
- Evitar copy genérico o "de IA": "solución innovadora", "eficiente/eficiencia", "perfecto", "descubre", "precisión y eficiencia" y titulares de dos frases cortas tipo eslogan ("X. Y.").
- No repetir el mismo argumento en una página ni en bloques seguidos: la comparativa completa con el trípode vive en /tripodes-de-nivelacion/ (página que ataca la búsqueda "trípodes de nivelación" / "arañas"); en la portada solo el peso (`WeightBars`); en las fichas, la tabla (`CompareTripode`).
- Cierre de cada página: `CtaContacto` con su `tema` (home, nivelacion, calculadora, tripode, lamina, empresa, guia), no el mismo texto en todas.

## Noticias
Archivo Markdown nuevo en `src/content/noticias/<slug>.md` con este frontmatter: `title`, `seoTitle` (opcional, ≤65), `description` (≤170), `date`, `category` (nivelacion | empresa | comunidad), `products`, `image`, `imageAlt`, `faq`. El primer párrafo debe responder directamente a la pregunta del título. Hay que enlazar al menos una ficha de producto.

## Versión en inglés (/en/)
- **Inglés británico** (mercado del Reino Unido) con los términos del sector: "screed levellers", "liquid screed", "underfloor heating (UFH)", "insulation board", "datum height", "metal tripod", "levelling", "colour", "fibre", "metres".
- **Nombres de producto en inglés:** el PIKO se llama **"Insulation Screed Leveller"** y el Nivelador Universal **"Universal Screed Leveller"** (en frases sucesivas: "the insulation leveller" / "the universal leveller"). "PIKO" y "Nivelador Universal" solo se usan en español y como `alternateName` del schema (y en el aviso legal, como marcas). Kalzo, Kuña y Alikates (solo en el aviso legal, como marcas) no se traducen. Textos compartidos: claves `prodPiko` / `prodUni` de `src/i18n/ui.ts`.
- Rutas: /en/screed-levellers/ (insulation-screed-leveller, universal-screed-leveller, spare-parts, calculator, screed-leveller-vs-metal-tripod, underslab-polythene-sheet).
- Al cambiar palabras en inglés, no tocar CSS, JS, identificadores ni nombres de archivo (p. ej. `color`, `center`, `piko-nuevo-color.jpg`).
- El idioma sale de la URL (`/en/…`, `/it/…`). Textos de interfaz compartidos: `src/i18n/ui.ts` (`useT(Astro.url)` devuelve `lang`, `t()` y las rutas `P`). Rutas ES↔EN: `src/i18n/routes.ts` (alimenta hreflang, selector de idioma y sitemap). Página nueva con versión inglesa = añadir su pareja ahí.
- Datos en inglés: `src/data/en/` (FAQ) y `NAV_EN`; WhatsApp en inglés con `waTarifa(interes, 'en')` y `waInfo('en')`.
- Portada, contacto y FAQ son vistas compartidas (`src/views/`) con los textos de los dos idiomas; el resto de páginas inglesas están en `src/pages/en/`. Si cambia un texto o dato en español, actualizar también el inglés.
- Noticias en inglés: colección `news` (`src/content/news/`); su pareja española se declara en `NEWS_PAIRS` de `src/i18n/routes.ts`.

## Versión en italiano (/it/)
- **Italiano de Italia** (it-IT), con "tu" y el vocabulario del oficio: "massetto autolivellante" (cementizio / in anidrite), "riscaldamento a pavimento", "pannello isolante", "massetto su solaio" (recrecido), "solaio", "sottofondo", "quota" (cota), "getto" (vertido), "anello", "rondella", "treppiedi in acciaio" (trípodes/arañas), "laser con ricevitore", "dislivelli", "scatola", "pz". "Tirar el láser" = **"prendere la quota col laser"**.
- **Nombres de producto:** "PIKO" se queda igual y el Nivelador Universal es **"Livellatore Universale"** (claves `prodPiko` / `prodUni` de `ui.ts`). Kalzo, Kuña y Alikates no se traducen (Kalzo distanziatore, Kuña cuneo livellante, Kuña antimacchia, Alikates pinza).
- Rutas en `PATHS.it` (`src/i18n/routes.ts`): /it/livellatori-massetto/ (piko, livellatore-universale, ricambi, telo-polietilene-sotto-massetto, calcolatore, treppiedi-per-massetto), /it/notizie/, /it/azienda/, /it/contatti/, /it/domande-frequenti/.
- Datos en italiano: `src/data/it/` (FAQ), `NAV_IT` y `WA_MSG.it` en `site.ts`. Los componentes eligen el texto con `{ es, en, it }[lang]`; no volver a ternarios `lang === 'en' ? … : …`.
- Noticias en italiano: colección `notizie` (`src/content/notizie/`), solo las guías de nivelación; su pareja española se declara en `NOTIZIE_PAIRS` de `routes.ts`.
- Si cambia un texto o dato en español, actualizar también el inglés y el italiano.

## Portada por familias, vídeos y aviso (rama nuevo2, 14/12/2026)
- Portada: `FamiliasGama.astro` (tras el `Marquee`) monta una tarjeta con foto por cada sección del menú de productos (`NAV*.products.groups[0]`); un producto nuevo del menú aparece solo ahí.
- Página de vídeos: vista `src/views/Videos.astro`, rutas `PATHS.*.videos` (/videos-de-obra/, /en/videos/, /it/video/). Enlazada desde el pie y desde `VideosAyuda` (no va en el menú de arriba). Mismas reglas de vídeo: sin controles, sonido con "Activar sonido".
- Aviso de vacaciones / plazos de envío: `src/data/aviso.json` (`activo`, `hasta` AAAA-MM-DD, textos `es`/`en`/`it`; si falta un idioma sale el español). Se edita en el panel (`?p=aviso`). Sale como franja dentro de la cabecera y desaparece solo después de `hasta`.

- Fichas provisionales (18/12/2026) de banda perimetral, barra de batir, nivelador adhesivo graduado y testigo adhesivo graduado: vista `src/views/FichaObra.astro` con textos y datos ES/EN/IT en `src/data/productos-obra.ts`. Los datos se tomaron de productos equivalentes de la competencia por indicación del cliente y están pendientes de que KREOX confirme los suyos y mande fotos (TAR-0059, TAR-0082). Sus imágenes (`*-ia.png`) están generadas con IA por decisión de Juan (18/12): son orientativas, la ficha lo dice («Imagen orientativa») y se sustituyen por fotos reales en cuanto lleguen. Nunca usar fotos de webs de terceros.

## Panel (/panel/) y Analytics
- El panel (PHP, `public/panel/`) guarda cambios en `main` y lanza el despliegue. Guía: `docs/panel.md`.
- `src/data/seo-overrides.json` lo escribe el panel: `{ "/ruta/": { "title", "description" } }`. Base.astro lo aplica; no cambiar su forma.
- Noticias creadas en el panel: imagen en `src/assets/img/noticias/`, mismo frontmatter. Las reglas de "Noticias" se validan también en el panel (`public/panel/_lib/noticias.php`); si cambian, actualizar ambos.
- La configuración del panel (usuarios, tokens) se escribe en el job de despliegue desde GitHub Secrets. Nunca en el repositorio ni en el artefacto.
- **Sin cookies ni banner** (decisión del cliente): la web no usa Google Analytics ni ninguna herramienta con cookies. Las métricas del panel salen de Search Console. Si algún día se añade algo con cookies, hace falta un banner de consentimiento (Aceptar y Rechazar con el mismo peso) y actualizar las dos políticas de cookies.

## TikTok
- Carrusel en la portada (`TikTokCarrusel.astro`, oculto si no hay vídeos) con `src/data/tiktok.json` y portadas en `src/assets/img/tiktok/`, que actualiza cada día `.github/workflows/tiktok.yml` (`scripts/tiktok-sync.mjs`, Display API). No editar a mano. Solo portada + enlace a TikTok: **nunca** el widget/embed oficial (pondría cookies y obligaría a volver a poner el banner).
- Conexión una vez desde el panel (`?p=tiktok`, vuelta en `/panel/tiktok/`). Secretos: `TIKTOK_CLIENT_KEY`, `TIKTOK_CLIENT_SECRET`, `TIKTOK_REFRESH_TOKEN` (lo guarda el panel). Guía en `docs/panel.md`.

## Comprobaciones antes de hacer commit
```
npm run build && npm run check
```
`check` falla si una página no tiene exactamente un H1, si falta la meta description o el canonical, si hay imágenes sin alt, JSON-LD inválido, enlaces internos rotos o páginas fuera del sitemap.

## Redirecciones
Las URLs de la web WordPress anterior se redirigen en `public/.htaccess`. Si cambia una URL, hay que añadir su 301 ahí.

## Accesibilidad y rendimiento (no romper)
- Objetivo: Lighthouse 100 en accesibilidad, buenas prácticas y SEO, y ≥ 95 en rendimiento (móvil). axe sin errores WCAG 2.2 AA.
- Texto arena sobre fondo claro: usar `var(--sand-strong)` (#7d6447). `var(--sand)` solo sobre fondo oscuro (`.section--dark`, `.on-dark`).
- Los vídeos y el `Marquee` se reproducen solos **sin botones de play/pausa visibles** (decisión del cliente). Para cumplir WCAG 2.2.2 se pausan tocándolos y llevan un botón de pausa que solo aparece con el foco del teclado (`.av-toggle`, `.mq-toggle`). Con `prefers-reduced-motion` no arrancan solos.
- Vídeos con sonido (reel, instalación): `data-inview` + botón "Activar sonido"; sin `controls`.
- El titular (H1) del hero no lleva animación de opacidad: es el elemento LCP.
- Al sustituir un vídeo o una imagen de `public/`, cambia el nombre del archivo (p. ej. `-v2`): el navegador los guarda 30 días y seguiría mostrando el antiguo.
- Vídeo real de fábrica (de kreox.es/empresa): `/videos/fabrica-kreox-ibi.mp4`, en el banner de Empresa (`PageHero` con `bgVideo`) y en "Quiénes somos" de la portada.
- Vídeos: siempre con `AutoVideo` (preload none, póster diferido). No poner `poster` directo en vídeos fuera de la primera pantalla.
- Cabecera: píldora flotante fija (cristal oscuro, separada de los bordes; `--header-h` = margen + altura). Menú: `NAV` / `NAV_EN` en `src/data/site.ts`. Arriba solo "Productos" (panel por líneas + calculadora), Noticias, Empresa, Ayuda y Contacto. Árbol de productos (Juan, 18/12/2026): Niveladores (Plástico · Accesorios y repuestos), Banda perimetral, Retenidas, Lámina bajo solera, Herramientas (Barras de batir); cada `NavItem` lleva `section` y, si toca, `sub`. Un producto nuevo se añade a su grupo; las comparativas y guías no van en el menú. Panel: botón con `aria-expanded`; Escape cierra.

## Contacto (WhatsApp)
- **No hay botones de tarifa** en la web (decisión del cliente). El contacto principal es WhatsApp con `waConsulta(interes, lang)` de `src/data/site.ts`: `interes` = piko | universal | recambios | nivelacion | general, y el mensaje ya escrito cambia según el producto de la página.
- Barra fija del móvil: "WhatsApp" (principal) y "Llamar". En escritorio, botón flotante de WhatsApp; la cabecera no lleva botón.
- Bloque final de cada página: `CtaContacto` (WhatsApp + llamar) con el `interes` de la página.
- El formulario de /contacto/ es para consultas técnicas o por email.
