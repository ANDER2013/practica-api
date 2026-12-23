# Práctica: consumo de una API REST

Abrir `index.html` en el navegador (requiere internet).

## Registro de pruebas
Resultados observados en Postman y en la pestaña Red del navegador.

| Método | Endpoint                 | Estado esperado | Estado obtenido | Campos de interés            |
|--------|--------------------------|-----------------|-----------------|------------------------------|
| GET    | /products?limit=5        | 200             | 200             | products, total, skip, limit |
| GET    | /products/1              | 200             | 200             | id, title, price, category   |
| GET    | /products/search?q=phone | 200             | 200             | products, total              |
| GET    | /products/999999         | 404             | 404             | message                      |
| POST   | /products/add            | 201             | 201             | id nuevo y datos enviados    |
| DELETE | /products/1              | 200             | 200             | isDeleted, deletedOn         |

URL base: https://dummyjson.com

## POST en Postman
Body > raw > JSON:

```json
{ "title": "Teclado de prueba", "price": 25.5, "category": "accesorios" }
```

## Después del DELETE
Al ejecutar de nuevo GET /products/1, el producto sigue ahí, porque DummyJSON solo simula el borrado.

## Capturas (carpeta evidencias)
1. Página con los cinco productos.
2. Página con el mensaje de error