# IA en las escuelas – Carlo Serafín

Landing personal en español para llevar competencias de inteligencia artificial a escuelas de México. Sitio estático: HTML, CSS y JavaScript puros, sin frameworks, sin dependencias y sin paso de compilación.

> Sitio personal. No afiliado oficialmente a la IMLC.

## Estructura

```
imlc-embajador/
├── index.html          Landing (hero, quién soy, por qué México, plan, competencias, formulario)
├── styles.css          Estilos de todo el sitio (mobile-first)
├── main.js             Formulario mailto + revisión de exámenes
├── examenes/
│   ├── preescolar.html Preescolar – 2° primaria
│   ├── primaria.html   3° – 6° primaria
│   ├── secundaria.html Secundaria
│   └── prepa.html      Prepa
└── README.md
```

El formulario no usa backend: al enviarlo arma un enlace `mailto:` a faxics12mini1000@gmail.com con el asunto “Interés escuela – IA” y el cuerpo ya escrito, y abre la app de correo del visitante.

Los exámenes se revisan en el navegador. La respuesta correcta de cada pregunta está en el atributo `data-answer` del `<fieldset>` y la explicación en su bloque `.feedback`.

## Verlo en local

Opción 1, la más rápida: abre `index.html` con doble clic en tu navegador.

Opción 2, con un servidor local (recomendado, se comporta igual que en internet):

```bash
cd imlc-embajador
npx serve
```

Luego abre la dirección que aparece en la terminal (normalmente http://localhost:3000).

## Subirlo a GitHub

1. Crea un repositorio vacío en https://github.com/new (por ejemplo `imlc-embajador`), sin README ni .gitignore.
2. En la carpeta del proyecto:

```bash
cd imlc-embajador
git init
git add .
git commit -m "Primera versión del sitio"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/imlc-embajador.git
git push -u origin main
```

Con GitHub CLI puedes hacer los pasos 1 y 2 en uno: `gh repo create imlc-embajador --public --source . --push`.

## Desplegarlo en Vercel

1. Entra a https://vercel.com/new e inicia sesión con tu cuenta de GitHub.
2. Elige **Import** en el repositorio `imlc-embajador`.
3. Configuración del proyecto:
   - **Framework Preset:** Other
   - **Build Command:** vacío (desactívalo, no hay build)
   - **Output Directory:** la raíz del repositorio (`.` o déjalo vacío)
   - **Install Command:** vacío
4. Presiona **Deploy**.

Cada `git push` a `main` vuelve a publicar el sitio automáticamente.

También se puede desde la terminal con la CLI de Vercel: `npx vercel` (vista previa) y `npx vercel --prod` (producción).

## Editar contenido

- Textos de la landing: `index.html`.
- Correo y asunto del formulario: constantes `EMAIL` y `ASUNTO` al inicio de `main.js`.
- Color de acento y tipografías: variables en `:root` de `styles.css`.
- Preguntas: cada `<fieldset class="q">` en `examenes/*.html`. Cambia `data-answer` si cambias la respuesta correcta.
