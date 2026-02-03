# Insight Media - Documentación del Sitio Web

## Información General

**Nombre del proyecto:** Insight Media Website  
**Período de desarrollo:** 2017-2019  
**Tipo:** Sitio web de portafolio para agencia de marketing digital  
**URL de producción:** https://insightmedia.com.mx  
**Idioma principal:** Español

---

## Estructura del Proyecto

```
IMSITE2019/
├── index.html              # Página principal (portafolio)
├── mobile.html             # Versión móvil del sitio
├── grupo.html              # Página del grupo empresarial (iframe Canva)
├── avada.html              # Página AVADA 360 (iframe Canva)
├── live_site.html          # Página de sitio en vivo
├── css/
│   ├── home.css            # Estilos principales
│   ├── mobile.css          # Estilos para versión móvil
│   ├── shared.css          # Estilos compartidos
│   └── stylesheet.css      # Estilos adicionales
├── js/
│   ├── home.js             # Lógica principal del sitio (1091 líneas)
│   ├── mobile.js           # Lógica para versión móvil
│   ├── shared.js           # Funciones compartidas
│   └── lib/
│       ├── mootools-core-1.4.5-full-compat.js
│       ├── mootools-more-1.3.2.1.js
│       ├── powertools-1.1.0.js
│       └── spin.min.js
├── fonts/
│   └── InsightRegular      # Fuente tipográfica personalizada
├── images/
│   ├── proyecto1-10/       # Imágenes de cada proyecto
│   ├── logo-white.png      # Logo principal
│   ├── play.png / pause.png  # Iconos de autoplay
│   ├── bollonzo.png        # Elemento gráfico decorativo
│   └── share-bollonzo.png  # Gráfico para sección de compartir
├── reels/                  # Sección de Demo Reel (video Wistia)
├── grupo/                  # Subcarpeta con información del grupo
└── es/                     # Versiones alternativas del index
```

---

## Librerías y Tecnologías

### Framework Principal: MooTools

El sitio utiliza **MooTools** como librería principal de JavaScript, una alternativa a jQuery popular en la época 2008-2015.

| Librería | Versión | Propósito |
|----------|---------|-----------|
| `mootools-core` | 1.4.5 | Framework base para manipulación del DOM, eventos y efectos |
| `mootools-more` | 1.3.2.1 | Extensiones adicionales (Fx.Scroll, transiciones, Date parsing) |
| `powertools` | 1.1.0 | Herramientas adicionales para MooTools |
| `spin.min.js` | - | Spinner de carga animado |

### Tipografía Personalizada

- **Fuente:** `InsightRegular` (fuente corporativa personalizada)
- **Formatos:** `.eot`, `.woff`, `.ttf`, `.svg`
- **Generada por:** Font Squirrel (Julio 2012)

### Transiciones y Efectos

```javascript
Fx.Transitions.Expo.easeInOut  // Transición principal para animaciones
Fx.Transitions.Back.easeInOut  // Transición de scroll vertical
Fx.Scroll                      // Scroll animado horizontal y vertical
```

---

## Funcionamiento del Index (Página Principal)

### Estructura HTML de cada Proyecto

Cada proyecto del portafolio tiene la siguiente estructura:

```html
<div class="project-container" name="(nombre_proyecto)">
    <div class="project proyecto[N]">
        <!-- Slide de portada -->
        <div class="block loaded" id="proyecto[N]-cover">
            <div class="highlight loaded">
                <div class="title-sx|title-dx">
                    <span class="project-name first">Título línea 1</span>
                    <span class="project-name second">Título línea 2</span>
                    <span class="description">Descripción del proyecto</span>
                </div>
            </div>
            <div class="bollonzo">
                <div>
                    <div>
                        <img src="/images/bollonzo.png">
                        <span>Nombre<br/>Cliente</span>
                    </div>
                </div>
            </div>
        </div>
        <!-- Slides adicionales -->
        <div url="/images/proyecto[N]/interior1.jpg" class="block second"></div>
        <div url="/images/proyecto[N]/interior2.jpg" class="block third"></div>
        <!-- ... más slides ... -->
    </div>
</div>
```

### Proyectos del Portafolio (en orden de aparición)

| # | Nombre | Cliente | Tipo de Proyecto | Slides |
|---|--------|---------|------------------|--------|
| 1 | Social Media NFL México | NFL México | Agencia Digital | 7 |
| 2 | Don Gato y su Pandilla | Warner Bros. | Publicidad Richmedia | 4 |
| 3 | Díselo a Mamá con Serenata | Sólo Sanborns | Facebook App | 5 |
| 4 | Dove Channel | Unilever México | Sitio Web | 8 |
| 5 | Furia de Titanes 2 | Warner Bros. | Takeover Richmedia | 4 |
| 6 | Gadget NFL | NFL México | Smart TV App | 4 |
| 7 | Motorokr Déjate Llevar | Motorola México | Plataforma Social/Web | 8 |
| 8 | Dark Knight Rises | Warner Bros. | Takeover Richmedia | 5 |
| 9 | Boletines NFL | NFL México | Email MKT/Landing Pages | 5 |
| 10 | Messenger Móvil | Microsoft México | Sitio Web | 4 |

---

## Sistema de Animaciones

### Secuencia de Entrada de Proyecto (Pixel Perfect)

Cuando un proyecto entra en pantalla, ocurre la siguiente secuencia de animaciones:

1. **Carga de imagen B/N** (Blanco y Negro)
   - La imagen de portada se carga primero en escala de grises
   - CSS: `background: url('../images/proyecto[N]/portada_BW.jpg')`

2. **Transición a Color (Efecto de Saturación)**
   - El elemento `.highlight` se superpone con la imagen a color
   - CSS: `background: url('../images/proyecto[N]/portada.jpg')`
   - Se anima `opacity` de 0 a 1 con duración `timeOfActivate` (500ms)

3. **Animación del Bollonzo (Texto del Cliente)**
   - El "bollonzo" es un cuadro decorativo con el nombre del cliente
   - **Posición inicial:** `right: 0` o `top: 850`
   - **Animación:** Se desliza hacia la derecha con `tween('right', -1200)`
   - **Duración:** `timeOfActivate` (500ms)
   - **Transición:** `Fx.Transitions.Expo.easeInOut`

4. **Animación de Textos (Título y Descripción)**
   - Los elementos `.project-name` y `.description` caen desde arriba
   - **Animación:** `morph({ 'opacity': 1, 'margin-top': [-10, 0] })`
   - **Delay escalonado:** 100ms entre cada elemento de texto
   - **Duración total:** `timeOfActivate + 300 + index * 100`

### Secuencia de Salida de Proyecto (deActivateProject)

```javascript
function deActivateProject(project, callback, outTime) {
    // 1. Fade out del mapa de navegación
    $('map').fade('out');
    
    // 2. Fade out de textos con animación inversa
    project.getElements('.block > .highlight > div > span').each(function(item, index) {
        item.morph({ 'opacity': 0, 'margin-top': [0, -10] });
    });
    
    // 3. Fade out del highlight
    project.getElements('.block > .highlight').tween('opacity', 0);
    
    // 4. Reset del bollonzo
    project.getElements('.block > .bollonzo').setStyle('right', 0);
    
    // 5. Ejecutar callback después de timeOfActivate * 2
}
```

### Variables de Tiempo

```javascript
var timeOfActivate = 500;       // Duración de animación de entrada/salida
var timeOfVerticalScroll = 400; // Duración del scroll vertical entre proyectos
var secureDelay = 30;           // Delay de seguridad para evitar conflictos
```

---

## Sistema de Navegación

### Navegación Horizontal (Slides dentro de un Proyecto)

- **Click derecho de la imagen:** Avanza al siguiente slide
- **Click izquierdo de la imagen:** Retrocede al slide anterior
- **Tecla →:** Avanza al siguiente slide
- **Tecla ←:** Retrocede al slide anterior

```javascript
if (event.page.x >= window.getSize().x / 2 || currentBlock == 0) {
    // Click en lado derecho → avanzar
    scrollToBlock(this.getNext());
} else {
    // Click en lado izquierdo → retroceder
    scrollToBlock(this.getPrevious());
}
```

### Navegación Vertical (Entre Proyectos)

- **Scroll del mouse:** Detecta dirección y cambia de proyecto
- **Tecla ↑:** Proyecto anterior
- **Tecla ↓ o Espacio:** Proyecto siguiente
- El sistema "ancla" al proyecto más cercano después de detectar scroll

```javascript
function scrollAnchor() {
    // Calcula el proyecto actual basado en scroll position
    var currentProjectTemp = Math.min(
        Math.round(window.getScroll().y / blockHeight), 
        totalProjects
    );
    // Anima hacia la posición del proyecto calculado
}
```

### Función de AutoSlide (Reproduce automáticamente)

- **Activación:** Click en el logotipo principal
- **Comportamiento:** Al hacer hover sobre el logo, aparece un ícono de Play/Pause
- **Intervalo:** 3000ms entre cada slide
- **Función:** `autoSlide()` en `home.js`

```javascript
$('logo').addEvent('click', function(event) {
    if (timerAutoSlide) {
        clearInterval(timerAutoSlide);
        timerAutoSlide = false;
    } else {
        autoSlide();
        timerAutoSlide = setInterval(function() { autoSlide(); }, 3000);
    }
    playPauseButton();
});
```

### Mapa de Navegación (#map - "Puntitos")

Ubicado en la esquina superior derecha, muestra:

1. **Indicador de posición actual:** Punto activo con `opacity: 1`
2. **Estado de carga:** Puntos con clase `.loading` tienen `opacity: 0.12`
3. **Navegación directa:** Click en un punto navega a ese slide específico

```css
#map > a {
    width: 8px;
    height: 8px;
    background: #ffffff;
    opacity: 0.4;
    border-radius: 5px;
    transition: all 0.2s;
}

#map > a.active {
    opacity: 1;
}

#map > a.loading {
    opacity: 0.12;
}
```

**Estructura de coordenadas:**
- Posición vertical (`top`): Corresponde al índice del proyecto
- Posición horizontal (`left`): Corresponde al índice del slide

---

## Sistema de Carga de Imágenes

### Carga Inicial (Pre-loading)

1. Al cargar el DOM, se escanean todos los elementos con clase `.loaded`
2. Se crea un elemento `<img>` temporal para cada imagen
3. La barra de carga (`#loadbar`) se actualiza progresivamente

```javascript
$$('.loaded').each(function(item) {
    new Element('img', { 
        src: item.getStyle('background-image')... 
    }).addEvent('load', function() {
        $('loadbar').setStyle('width', Math.round(85 * (loadedImage / loadingLength)));
    });
});
```

### Carga Lazy de Slides Interiores

- Los slides interiores tienen atributo `url` con la ruta de la imagen
- Se cargan bajo demanda en secuencia
- Array `toLoad[]` mantiene la cola de imágenes pendientes

```javascript
if (item.get('url')) {
    var IMG = new Element('img')
        .store('url', item.get('url'))
        .addEvent('load', function() {
            $$('.block')[IMG.retrieve('indexBlock')].fade('hide').addClass('loaded').fade('in');
            $$('#map > a')[IMG.retrieve('indexBlock')].removeClass('loading');
        });
    toLoad.push(IMG);
}
```

---

## Animación de Entrada Inicial

### Secuencia de Carga del Sitio

1. **Layer negro** (`#layer`) cubre toda la pantalla
2. **Texto "Interactive Agency"** aparece con fade-in
3. **Texto "that creates great online brand experiences."** aparece debajo
4. **Logo rota** suavemente (transform rotate)
5. **Menú se expande** mostrando opciones
6. **Menú se colapsa** después de 1 segundo
7. **Layer se desliza** hacia abajo revelando el contenido
8. **Primera animación de proyecto** se ejecuta

```javascript
var firstLoad = new Element('div', { 
    'class': 'loading-claim', 
    'html': 'Interactive Agency<span></span>' 
}).morph({ 'opacity': 1, 'left': window.getSize().x / 2 - 180 });
```

---

## Sección de Staff ("Quienes Somos")

### Estructura Especial

Los slides del staff tienen animaciones personalizadas definidas con atributos:
- `animation-in="enterStaff"`
- `animation-out="leaveStaff"`

### Miembros del Equipo Registrados

| Nombre | Rol | Twitter |
|--------|-----|---------|
| Edgar Barrios | Director / Director Creativo | @edbarrios |
| Raul Fermin | Social Media | @ferminraul |
| Rodrigo López | Tecnología | @rlmapps |
| Fer Valdespino | Analytics | - |
| Giovanni Castorela | Diseñador Web | - |
| Yesika Díaz | Cuentas | - |
| Rodrigo Monroy | Diseñador UX | @lafabricaweb |
| Adrian Barrios | Tecnología | @abarrios_abs |
| Juan Francisco Hinojosa | Social Media | @Juanfranph |

---

## Sección de Contacto (Footer)

### Elementos del Footer

- **Email:** equipo@insightmedia.com.mx
- **Widgets sociales:** Facebook Like, Twitter, Google+
- **Copyright:** Insight Media® All Rights Reserved
- **Dirección:** Álamo Plateado 44-501, Los Alamos. Naucalpan, Edo. Méx.

### Comportamiento Especial

El footer tiene comportamiento especial cuando está activo:
- Colores cambian a tonos más claros
- El menú del header se oculta
- `isFooterActive = true`

---

## Páginas Adicionales

### mobile.html
- Versión adaptada para dispositivos iOS
- Detectada automáticamente con `Browser.Platform.ios`
- Redirección: `location.href = '/mobile.html'`

### grupo.html
- Muestra presentación de grupo empresarial
- Contenido via iframe de Canva

### avada.html
- Página de AVADA 360
- Contenido via iframe de Canva

### reels/index.html
- Demo Reel de la agencia
- Video embebido de Wistia
- Reproductor: MediaElement.js

---

## Herramientas de Tracking y Analytics

| Herramienta | ID/Token | Propósito |
|-------------|----------|-----------|
| Google Analytics | UA-102311-2 | Métricas web |
| Facebook Pixel | 627164157420547 | Remarketing |
| Zendesk Chat (Zopim) | 4PxfY7DK6oYNzLMOD8u6r95QS4C6n1LT | Chat en vivo |
| Cloudflare Web Analytics | 0931f9e13ef445d8be58cbefdf2008a8 | Métricas alternativas |

---

## Schema.org (Datos Estructurados)

```json
{
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Insight Media",
    "alternateName": "Insight Media Agencia Digital",
    "url": "https://insightmedia.com.mx",
    "sameAs": [
        "https://www.facebook.com/insightmediamx/",
        "https://www.instagram.com/insightmediamx/",
        "https://twitter.com/insightmedia_mx",
        "https://www.linkedin.com/insightmedia"
    ],
    "contactPoint": {
        "telephone": "+1 52 (55) 2625-4096",
        "contactType": "sales"
    }
}
```

---

## Variables Globales en home.js

```javascript
var blockHeight = 650;          // Altura fija de cada bloque/proyecto
var totalProjects = 0;          // Total de proyectos (calculado dinámicamente)
var currentProject = 0;         // Índice del proyecto actual
var totalBlocks = 0;            // Total de slides
var currentBlock = 0;           // Índice del slide actual
var isAnimating = 0;            // Contador de animaciones en curso
var isScrolling = false;        // Flag de scroll activo
var windowWidth = false;        // Ancho de ventana para cálculos
var timerAutoSlide = false;     // Timer para autoplay
var toLoad = [];                // Cola de imágenes por cargar
var actualAnchor = '';          // Hash actual para deep linking
```

---

## Sistema de Deep Linking (Hash URLs)

El sitio soporta navegación directa via URL hash:
- **Formato:** `https://insightmedia.com.mx/#(nombre_proyecto)`
- **Ejemplo:** `#(dongato_warner)`, `#(batman_warner)`

```javascript
function checkHash() {
    if (location.hash != '' && actualAnchor != location.hash.substring(1)) {
        actualAnchor = location.hash.substring(1);
        anchor = $$('div[name="' + location.hash.substring(1) + '"]');
        if (anchor.length) {
            new Fx.Scroll(window, {...}).toElement(anchor[0]);
        }
    }
}
// Se ejecuta cada 100ms
setInterval(function() { checkHash(); }, 100);
```

---

## Consideraciones Técnicas

### Compatibilidad

- **Navegadores:** IE9+, Chrome, Firefox, Safari
- **Detección iOS:** Redirección automática a versión móvil
- **Responsive:** Redimensionamiento de slides basado en `window.getSize().x`

### Rendimiento

- Carga lazy de imágenes interiores
- Sprites para elementos repetitivos
- Imágenes optimizadas en JPG

### Limitaciones Conocidas

1. MooTools es una librería legacy sin soporte activo
2. Las transiciones CSS prefijadas (-webkit-, -moz-, -o-)
3. Dependencia de Flash para algunas versiones antiguas del reproductor de video
4. El sistema de scroll puede conflictuar con touchpads modernos

---

## Notas para Modificaciones Futuras

> [!IMPORTANT]
> Las animaciones están diseñadas "pixel perfect" y cualquier modificación debe respetar los tiempos (`timeOfActivate: 500ms`) y transiciones (`Expo.easeInOut`) para mantener la coherencia visual.

> [!WARNING]  
> MooTools utiliza sintaxis diferente a jQuery. Por ejemplo:
> - `$('elemento')` en lugar de `$('#elemento')`
> - `.tween()` para animaciones simples
> - `.morph()` para animaciones complejas
> - `.set()` para configurar propiedades de animación

> [!CAUTION]
> El archivo `home.js` tiene 1091 líneas y las funciones están altamente interconectadas. Se recomienda pruebas exhaustivas después de cualquier modificación.
