# Cómo agregar un producto nuevo

Todos los productos están en **`products.json`**. No hace falta tocar ningún otro archivo.

## Paso a paso

1. **Abrí `products.json`** con un editor de texto (Bloc de notas, VS Code, etc.).

2. **Buscá el último producto.** Termina con `}` justo antes del `]` final.

3. **Agregá una coma** después de ese `}`.

4. **Pegá este modelo** debajo de la coma y cambiá los textos:

   ```json
   {
     "nombre": "Nombre del curso",
     "descripcion": "Una o dos frases sobre qué enseña.",
     "imagen": "img/mi-curso.jpg",
     "precio": "US$ 30",
     "enlace": "https://tu-link-de-afiliado.com/...",
     "categoria": "Autos"
   }
   ```

5. **Imagen:** copiá la foto a la carpeta `img/` y escribí su nombre en `"imagen"`
   (por ejemplo `"img/mi-curso.jpg"`). También podés pegar la URL completa de una imagen.
   Si la dejás vacía (`""`), se muestra una imagen genérica.

6. **Guardá el archivo** y recargá la página.

## Cómo queda al final del archivo

```json
  {
    "nombre": "Mantenimiento Básico para Conductores",
    ...
    "categoria": "Autos"
  },                         <- la coma que agregaste
  {
    "nombre": "Nombre del curso",
    ...
    "categoria": "Autos"
  }                          <- el último NO lleva coma
]
```

## Reglas para no romper nada

- Todos los textos van entre **comillas dobles** `"así"`.
- Entre un producto y otro va **una coma**; después del último, **ninguna**.
- Si un texto necesita comillas adentro, usá comillas simples: `"El curso 'Pro'"`.
- `categoria` es opcional: crea los botones de filtro. Si escribís una categoría nueva,
  aparece un botón nuevo solo.
- Si te equivocás, la página muestra un aviso naranja con el error en vez de los productos.

## Ver el sitio en tu computadora

Si abrís `index.html` con doble clic, el navegador **no deja leer** `products.json`
y vas a ver un aviso. Tenés dos opciones:

- **Subirlo a un hosting** (Netlify, GitHub Pages, tu hosting): ahí funciona directo.
- **Servidor local:** en VS Code, instalá la extensión *Live Server* y hacé clic en
  "Go Live". O, si tenés Python, abrí una terminal en esta carpeta y ejecutá
  `python -m http.server`, y entrá a http://localhost:8000
