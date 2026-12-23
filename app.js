const API = 'https://dummyjson.com/products';
const lista = document.querySelector('#lista');
const estado = document.querySelector('#estado');
const botones = document.querySelectorAll('button');

function mostrarEstado(texto, esError = false) {
  estado.textContent = texto;
  estado.classList.toggle('error', esError);
}

// fetch solo falla si no hay respuesta (red, CORS); un 404 o 500 se revisa con response.ok
async function pedirJSON(url) {
  const respuesta = await fetch(url);
  if (!respuesta.ok) {
    throw new Error(`El servidor respondió con el código ${respuesta.status}.`);
  }
  return respuesta.json(); // convierte el texto JSON en un objeto JavaScript
}

// textContent evita que lo recibido se interprete como HTML
function crearElemento(etiqueta, texto, clase = '') {
  const elemento = document.createElement(etiqueta);
  elemento.textContent = texto;
  elemento.className = clase;
  return elemento;
}

function pintar(productos) {
  for (const p of productos) {
    const item = document.createElement('li');
    item.append(
      crearElemento('span', p.title),
      crearElemento('span', `$${p.price.toFixed(2)}`, 'precio'),
      crearElemento('span', `Categoría: ${p.category}`, 'categoria')
    );
    lista.append(item);
  }
}

async function ejecutar(tarea) {
  botones.forEach(b => (b.disabled = true));
  lista.replaceChildren();
  mostrarEstado('Consultando el servicio…');
  try {
    await tarea();
  } catch (error) {
    mostrarEstado(`No se pudo completar la consulta. ${error.message}`, true);
  } finally {
    botones.forEach(b => (b.disabled = false));
  }
}

document.querySelector('#consultar').addEventListener('click', () =>
  ejecutar(async () => {
    const datos = await pedirJSON(`${API}?limit=5`);
    pintar(datos.products);
    mostrarEstado(`Se muestran ${datos.products.length} de ${datos.total} productos.`);
  })
);

document.querySelector('#probar404').addEventListener('click', () =>
  ejecutar(() => pedirJSON(`${API}/999999`))
);
