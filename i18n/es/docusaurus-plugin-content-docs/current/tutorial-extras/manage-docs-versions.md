---
sidebar_position: 1
---

# Administrar versiones de documentos {/* #manage-docs-versions */}

Docusaurus puede administrar múltiples versiones de sus documentos.

## Crear una versión de documentos {/* #create-a-docs-version */}

Lanza una versión 1.0 de tu proyecto:

```bash
npm run docusaurus docs:version 1.0
```

La carpeta `docs` se copia en `versioned_docs/version-1.0` y se crea `versions.json`.

Tus documentos ahora tienen 2 versiones:

- `1.0` en `http://localhost:3000/docs/` para los documentos de la versión 1.0
- `current` en `http://localhost:3000/docs/next/` para los **próximos documentos inéditos**

## Agregar un menú desplegable de versiones {/* #add-a-version-dropdown */}

Para navegar sin problemas entre las versiones, agregue un menú desplegable de versiones.

Modifique el archivo `docusaurus.config.js`:

```js title="docusaurus.config.js"
export default {
  themeConfig: {
    navbar: {
      items: [
        // highlight-start
        {
          type: 'docsVersionDropdown',
        },
        // highlight-end
      ],
    },
  },
};
```

El menú desplegable de versión de documentos aparece en su barra de navegación:

![Mensaje desplegable de versión de documentos](./img/docsVersionDropdown.png)

## Actualizar una versión existente {/* #update-an-existing-version */}

Es posible editar documentos versionados en su respectiva carpeta:

- `versioned_docs/version-1.0/hello.md` actualiza `http://localhost:3000/docs/hello`
- `docs/hello.md` actualiza `http://localhost:3000/docs/next/hello`
