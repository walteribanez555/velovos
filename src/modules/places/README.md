# Places Module - Local Recommendations

Este módulo maneja las recomendaciones locales usando IA para sugerir lugares basados en las preferencias del usuario.

## Nuevo Endpoint: Recomendaciones Locales

### POST `/places/recommendations/local`

Genera recomendaciones locales usando IA basadas en un prompt del usuario.

#### Request Body:

```json
{
  "prompt": "Quiero un restaurante romántico con precios medios y buena vista",
  "limit": 3
}
```

#### Response:

```json
{
  "success": true,
  "data": {
    "places": [
      {
        "id": "1",
        "name": "La Terraza",
        "lat": -16.5,
        "long": -68.15,
        "summary": "Restaurante con vista panorámica de la ciudad",
        "prices": { "min": 50, "max": 100 },
        "tags": ["romántico", "vista"],
        "type_rooms": [],
        "social_links": [],
        "image": "url",
        "created_at": "2024-01-01T00:00:00.000Z",
        "updated_at": "2024-01-01T00:00:00.000Z"
      }
    ],
    "recommendation": {
      "mensaje": "Seleccionamos estos tres restaurantes porque ofrecen un ambiente romántico, precios moderados y entornos con buenas vistas, ideales para una cena especial.",
      "ids": ["1", "2", "3"]
    }
  },
  "count": 3,
  "message": "Local recommendations generated successfully"
}
```

#### Parámetros:

- `prompt` (string, requerido): La descripción de lo que busca el usuario
- `limit` (number, opcional): Número máximo de lugares a recomendar (default: 3)

#### Características:

- Usa VertexAI para generar recomendaciones inteligentes
- Manejo robusto de errores con respuestas de fallback
- Formato de respuesta estandarizado
- Soporte para diferentes rangos de precios ($, $$, $$$, $$$$)

## Flujo de Trabajo

1. El usuario envía un prompt describiendo sus preferencias
2. El sistema obtiene lugares de la base de datos
3. Se transforman los datos al formato esperado por la IA
4. Se genera una recomendación usando VertexAI
5. Se devuelve la respuesta con lugares y recomendación

## Manejo de Errores

Si la IA falla, el sistema devuelve:

- Los lugares seleccionados
- Una recomendación de fallback
- Mensaje de error en logs para debugging

## Configuración

Asegúrate de tener configuradas las variables de entorno:

- `VERTEX_AI_PROJECT`
- `VERTEX_AI_LOCATION`
- `VERTEX_AI_MODEL`

## Pruebas

### Usando el script de prueba

```bash
# Asegúrate de que el servidor esté corriendo en localhost:3000
node test-recommendations.mjs
```

### Usando curl

```bash
curl -X POST http://localhost:3000/api/places/recommendations/local \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Quiero un restaurante romántico con precios medios y buena vista",
    "limit": 3
  }'
```

### Usando el ejemplo TypeScript

```typescript
import {
  testLocalRecommendations,
  runExamples,
} from './src/modules/places/examples/local-recommendations.example';

// Ejecutar todas las pruebas
await testLocalRecommendations();

// O ejecutar ejemplos básicos
await runExamples();

// O probar un prompt específico
import { probarPrompt } from './src/modules/places/examples/local-recommendations.example';
await probarPrompt(
  'Quiero un café con wifi y ambiente tranquilo para trabajar',
);
```

## Casos de Uso

### Ejemplo 1: Restaurantes Románticos

```json
{
  "prompt": "Quiero un restaurante romántico con precios medios y buena vista"
}
```

### Ejemplo 2: Hoteles Económicos

```json
{
  "prompt": "Necesito un hotel económico cerca del centro con habitaciones limpias"
}
```

### Ejemplo 3: Lugares para Eventos

```json
{
  "prompt": "Busco un lugar para organizar una fiesta de cumpleaños con capacidad para 50 personas"
}
```

### Ejemplo 4: Cafés para Trabajar

```json
{
  "prompt": "Quiero un café con wifi y ambiente tranquilo para trabajar"
}
```
