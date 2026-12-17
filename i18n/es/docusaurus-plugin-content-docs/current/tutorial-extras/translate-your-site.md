---
sidebar_position: 2
---

# Traduce tu sitio web {/* #translate-your-site */}

Traduzcamos `docs/intro.md` al francés.

## Configurar i18n {/* #configure-i18n */}

Modifique `docusaurus.config.js` para agregar soporte para la configuración regional `fr`:

```js title="docusaurus.config.js"
export default {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
  },
};
```

## Traducir el documento {/* #translate-a-doc */}

Copie el archivo `docs/intro.md` a la carpeta `i18n/fr`:

```bash
mkdir -p i18n/fr/docusaurus-plugin-content-docs/current/

cp docs/intro.md i18n/fr/docusaurus-plugin-content-docs/current/intro.md
```

Traducir `i18n/fr/docusaurus-plugin-content-docs/current/intro.md` en francés.

## Inicie su sitio localizado {/* #start-your-localized-site */}

Inicie su sitio en la configuración regional francesa:

```bash
npm run start -- --locale fr
```

Se puede acceder a su sitio localizado en [http://localhost:3000/fr/](http://localhost:3000/fr/) y la página `Getting Started` está traducida.

:::precaución

En desarrollo, solo puedes usar una configuración regional a la vez.

:::

## Agregar un menú desplegable de configuración regional {/* #add-a-locale-dropdown */}

Para navegar sin problemas entre idiomas, agregue un menú desplegable de configuración regional.

Modifique el archivo `docusaurus.config.js`:

```js title="docusaurus.config.js"
export default {
  themeConfig: {
    navbar: {
      items: [
        // highlight-start
        {
          type: 'localeDropdown',
        },
        // highlight-end
      ],
    },
  },
};
```

El menú desplegable de configuración regional ahora aparece en su barra de navegación:

![Mensaje desplegable de configuración regional](./img/localeDropdown.png)

## Construya su sitio localizado {/* #build-your-localized-site */}

Construya su sitio para una ubicación específica:

```bash
npm run build -- --locale fr
```

O cree su sitio para incluir todas las configuraciones regionales a la vez:

```bash
npm run build
```
