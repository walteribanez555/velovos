// Ejemplo de uso del endpoint de recomendaciones locales
// Este archivo demuestra cómo usar el nuevo endpoint sin dependencias externas

const BASE_URL = 'http://localhost:3000/api';

// Ejemplo 1: Buscar restaurantes románticos
async function buscarRestaurantesRomanticos() {
  try {
    const response = await fetch(`${BASE_URL}/places/recommendations/local`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt:
          'Quiero un restaurante romántico con precios medios y buena vista',
        limit: 3,
      }),
    });

    const data = await response.json();

    if (data.success) {
      console.log('Restaurantes románticos recomendados:');
      console.log('Mensaje de la IA:', data.data.recommendation.mensaje);
      console.log(
        'Lugares:',
        data.data.places.map((p: any) => p.name),
      );
    } else {
      console.error('Error en la respuesta:', data.error);
    }
  } catch (error) {
    console.error('Error de conexión:', error);
  }
}

// Ejemplo 2: Buscar hoteles económicos
async function buscarHotelesEconomicos() {
  try {
    const response = await fetch(`${BASE_URL}/places/recommendations/local`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt:
          'Necesito un hotel económico cerca del centro con habitaciones limpias',
        limit: 3,
      }),
    });

    const data = await response.json();

    if (data.success) {
      console.log('Hoteles económicos recomendados:');
      console.log('Mensaje de la IA:', data.data.recommendation.mensaje);
      console.log(
        'Lugares:',
        data.data.places.map((p: any) => p.name),
      );
    } else {
      console.error('Error en la respuesta:', data.error);
    }
  } catch (error) {
    console.error('Error de conexión:', error);
  }
}

// Ejemplo 3: Buscar lugares para eventos
async function buscarLugaresParaEventos() {
  try {
    const response = await fetch(`${BASE_URL}/places/recommendations/local`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt:
          'Busco un lugar para organizar una fiesta de cumpleaños con capacidad para 50 personas',
        limit: 3,
      }),
    });

    const data = await response.json();

    if (data.success) {
      console.log('Lugares para eventos recomendados:');
      console.log('Mensaje de la IA:', data.data.recommendation.mensaje);
      console.log(
        'Lugares:',
        data.data.places.map((p: any) => p.name),
      );
    } else {
      console.error('Error en la respuesta:', data.error);
    }
  } catch (error) {
    console.error('Error de conexión:', error);
  }
}

// Ejemplo 4: Función helper para probar cualquier prompt
async function probarPrompt(prompt: string, limit: number = 3) {
  try {
    console.log(`\n=== Probando prompt: "${prompt}" ===`);

    const response = await fetch(`${BASE_URL}/places/recommendations/local`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt, limit }),
    });

    const data = await response.json();

    if (data.success) {
      console.log('✅ Respuesta exitosa:');
      console.log('📝 Mensaje de la IA:', data.data.recommendation.mensaje);
      console.log('🏢 Lugares encontrados:', data.count);
      console.log(
        '📍 Nombres:',
        data.data.places.map((p: any) => p.name),
      );
      console.log('🆔 IDs:', data.data.recommendation.ids);
    } else {
      console.log('❌ Error en la respuesta:', data.error);
    }
  } catch (error) {
    console.error('❌ Error de conexión:', error);
  }
}

// Ejecutar ejemplos
async function ejecutarEjemplos() {
  console.log(
    '🚀 Iniciando pruebas del endpoint de recomendaciones locales...\n',
  );

  console.log('=== Ejemplo 1: Restaurantes Románticos ===');
  await buscarRestaurantesRomanticos();

  console.log('\n=== Ejemplo 2: Hoteles Económicos ===');
  await buscarHotelesEconomicos();

  console.log('\n=== Ejemplo 3: Lugares para Eventos ===');
  await buscarLugaresParaEventos();

  console.log('\n=== Ejemplos adicionales ===');
  await probarPrompt(
    'Quiero un café con wifi y ambiente tranquilo para trabajar',
  );
  await probarPrompt('Busco un bar con música en vivo y buena comida');
  await probarPrompt('Necesito un spa o centro de masajes relajante');
}

// Función para probar el endpoint manualmente
export async function testLocalRecommendations() {
  console.log('🧪 Iniciando test del endpoint de recomendaciones locales...');
  await ejecutarEjemplos();
  console.log('\n✅ Test completado');
}

// Función para ejecutar desde línea de comandos
export async function runExamples() {
  await ejecutarEjemplos();
}

export {
  buscarHotelesEconomicos,
  buscarLugaresParaEventos,
  buscarRestaurantesRomanticos,
  ejecutarEjemplos,
  probarPrompt,
};
