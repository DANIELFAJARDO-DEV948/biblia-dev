let bibliaData = {};
let librosLista = [];
let libroActual = '';

const CANON_BIBLICO = [
  { testamento: 'Antiguo Testamento', variantes: ['Génesis', 'Genesis'] },
  { testamento: 'Antiguo Testamento', variantes: ['Éxodo', 'Exodo'] },
  { testamento: 'Antiguo Testamento', variantes: ['Levítico', 'Levitico'] },
  { testamento: 'Antiguo Testamento', variantes: ['Números', 'Numeros'] },
  { testamento: 'Antiguo Testamento', variantes: ['Deuteronomio'] },
  { testamento: 'Antiguo Testamento', variantes: ['Josué', 'Josue'] },
  { testamento: 'Antiguo Testamento', variantes: ['Jueces'] },
  { testamento: 'Antiguo Testamento', variantes: ['Rut'] },
  { testamento: 'Antiguo Testamento', variantes: ['1 Samuel', 'I Samuel', '1Samuel'] },
  { testamento: 'Antiguo Testamento', variantes: ['2 Samuel', 'II Samuel', '2Samuel'] },
  { testamento: 'Antiguo Testamento', variantes: ['1 Reyes', 'I Reyes', '1Reyes'] },
  { testamento: 'Antiguo Testamento', variantes: ['2 Reyes', 'II Reyes', '2Reyes'] },
  { testamento: 'Antiguo Testamento', variantes: ['1 Crónicas', '1 Cronicas', 'I Crónicas', '1Crónicas'] },
  { testamento: 'Antiguo Testamento', variantes: ['2 Crónicas', '2 Cronicas', 'II Crónicas', '2Crónicas'] },
  { testamento: 'Antiguo Testamento', variantes: ['Esdras'] },
  { testamento: 'Antiguo Testamento', variantes: ['Nehemías', 'Nehemias'] },
  { testamento: 'Antiguo Testamento', variantes: ['Ester'] },
  { testamento: 'Antiguo Testamento', variantes: ['Job'] },
  { testamento: 'Antiguo Testamento', variantes: ['Salmos', 'Salmo'] },
  { testamento: 'Antiguo Testamento', variantes: ['Proverbios'] },
  { testamento: 'Antiguo Testamento', variantes: ['Eclesiastés', 'Eclesiastes'] },
  { testamento: 'Antiguo Testamento', variantes: ['Cantares', 'Cantar de los Cantares'] },
  { testamento: 'Antiguo Testamento', variantes: ['Isaías', 'Isaias'] },
  { testamento: 'Antiguo Testamento', variantes: ['Jeremías', 'Jeremias'] },
  { testamento: 'Antiguo Testamento', variantes: ['Lamentaciones'] },
  { testamento: 'Antiguo Testamento', variantes: ['Ezequiel'] },
  { testamento: 'Antiguo Testamento', variantes: ['Daniel'] },
  { testamento: 'Antiguo Testamento', variantes: ['Oseas'] },
  { testamento: 'Antiguo Testamento', variantes: ['Joel'] },
  { testamento: 'Antiguo Testamento', variantes: ['Amós', 'Amos'] },
  { testamento: 'Antiguo Testamento', variantes: ['Abdías', 'Abdias'] },
  { testamento: 'Antiguo Testamento', variantes: ['Jonás', 'Jonas'] },
  { testamento: 'Antiguo Testamento', variantes: ['Miqueas'] },
  { testamento: 'Antiguo Testamento', variantes: ['Nahúm', 'Nahum'] },
  { testamento: 'Antiguo Testamento', variantes: ['Habacuc'] },
  { testamento: 'Antiguo Testamento', variantes: ['Sofonías', 'Sofonias'] },
  { testamento: 'Antiguo Testamento', variantes: ['Hageo'] },
  { testamento: 'Antiguo Testamento', variantes: ['Zacarías', 'Zacarias'] },
  { testamento: 'Antiguo Testamento', variantes: ['Malaquías', 'Malaquias'] },

  { testamento: 'Nuevo Testamento', variantes: ['Mateo', 'San Mateo'] },
  { testamento: 'Nuevo Testamento', variantes: ['Marcos', 'San Marcos'] },
  { testamento: 'Nuevo Testamento', variantes: ['Lucas', 'San Lucas'] },
  { testamento: 'Nuevo Testamento', variantes: ['Juan', 'San Juan'] },
  { testamento: 'Nuevo Testamento', variantes: ['Hechos', 'Hechos de los Apóstoles'] },
  { testamento: 'Nuevo Testamento', variantes: ['Romanos'] },
  { testamento: 'Nuevo Testamento', variantes: ['1 Corintios', 'I Corintios', '1Corintios'] },
  { testamento: 'Nuevo Testamento', variantes: ['2 Corintios', 'II Corintios', '2Corintios'] },
  { testamento: 'Nuevo Testamento', variantes: ['Gálatas', 'Galatas'] },
  { testamento: 'Nuevo Testamento', variantes: ['Efesios'] },
  { testamento: 'Nuevo Testamento', variantes: ['Filipenses'] },
  { testamento: 'Nuevo Testamento', variantes: ['Colosenses'] },
  { testamento: 'Nuevo Testamento', variantes: ['1 Tesalonicenses', 'I Tesalonicenses', '1Tesalonicenses'] },
  { testamento: 'Nuevo Testamento', variantes: ['2 Tesalonicenses', 'II Tesalonicenses', '2Tesalonicenses'] },
  { testamento: 'Nuevo Testamento', variantes: ['1 Timoteo', 'I Timoteo', '1Timoteo'] },
  { testamento: 'Nuevo Testamento', variantes: ['2 Timoteo', 'II Timoteo', '2Timoteo'] },
  { testamento: 'Nuevo Testamento', variantes: ['Tito'] },
  { testamento: 'Nuevo Testamento', variantes: ['Filemón', 'Filemon'] },
  { testamento: 'Nuevo Testamento', variantes: ['Hebreos'] },
  { testamento: 'Nuevo Testamento', variantes: ['Santiago'] },
  { testamento: 'Nuevo Testamento', variantes: ['1 Pedro', 'I Pedro', '1Pedro'] },
  { testamento: 'Nuevo Testamento', variantes: ['2 Pedro', 'II Pedro', '2Pedro'] },
  { testamento: 'Nuevo Testamento', variantes: ['1 Juan', 'I Juan', '1Juan'] },
  { testamento: 'Nuevo Testamento', variantes: ['2 Juan', 'II Juan', '2Juan'] },
  { testamento: 'Nuevo Testamento', variantes: ['3 Juan', 'III Juan', '3Juan'] },
  { testamento: 'Nuevo Testamento', variantes: ['Judas'] },
  { testamento: 'Nuevo Testamento', variantes: ['Apocalipsis'] }
];

function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function construirLibrosOrdenados(clavesJson) {
  const usadas = new Set();
  const ordenados = [];

  for (const item of CANON_BIBLICO) {
    const variantesNorm = item.variantes.map(normalizarTexto);
    const claveEncontrada = clavesJson.find(
      clave => !usadas.has(clave) && variantesNorm.includes(normalizarTexto(clave))
    );

    if (claveEncontrada) {
      usadas.add(claveEncontrada);
      ordenados.push({
        clave: claveEncontrada,
        testamento: item.testamento
      });
    }
  }

  for (const clave of clavesJson) {
    if (!usadas.has(clave)) {
      ordenados.push({
        clave,
        testamento: 'Antiguo Testamento'
      });
    }
  }

  return ordenados;
}

const portada = document.getElementById('portada');
const btnComenzar = document.getElementById('btn-comenzar');
const btnVerPortada = document.getElementById('btn-ver-portada');
const appLectura = document.getElementById('app-lectura');

const btnSelectLibro = document.getElementById('btn-select-libro');
const textoLibroActual = document.getElementById('texto-libro-actual');
const menuLibros = document.getElementById('menu-libros');
const selectCapitulo = document.getElementById('select-capitulo');
const selectVersiculo = document.getElementById('select-versiculo');

const contenedorTexto = document.getElementById('contenedor-texto');
const indicadorUbicacion = document.getElementById('indicador-ubicacion');
const btnPrevCap = document.getElementById('btn-prev-cap');
const btnNextCap = document.getElementById('btn-next-cap');

btnComenzar.addEventListener('click', () => {
  portada.classList.add('desaparecer');
  appLectura.classList.remove('oculto');
});

btnVerPortada.addEventListener('click', () => {
  portada.classList.remove('desaparecer');
});

const themeButtons = document.querySelectorAll('.theme-btn');
const savedTheme = localStorage.getItem('biblia-theme') || 'crema';
aplicarTema(savedTheme);

themeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const tema = btn.getAttribute('data-set-theme');
    aplicarTema(tema);
    localStorage.setItem('biblia-theme', tema);
  });
});

function aplicarTema(tema) {
  document.documentElement.setAttribute('data-theme', tema);
  themeButtons.forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-set-theme') === tema);
  });
}

btnSelectLibro.addEventListener('click', (e) => {
  e.stopPropagation();
  menuLibros.classList.toggle('oculto');
});

document.addEventListener('click', () => {
  menuLibros.classList.add('oculto');
});

menuLibros.addEventListener('click', (e) => {
  e.stopPropagation();
});

async function iniciarBiblia() {
  try {
    const respuesta = await fetch('./biblia.json');
    if (!respuesta.ok) throw new Error('No se encontró biblia.json');

    bibliaData = await respuesta.json();
    const clavesJson = Object.keys(bibliaData);
    librosLista = construirLibrosOrdenados(clavesJson);

    renderizarMenuLibros();

    const primerLibro = librosLista[0]?.clave || clavesJson[0];
    const ultimoLibro = localStorage.getItem('ultimo-libro');
    const ultimoCap = localStorage.getItem('ultimo-cap') || '1';

    const libroInicial =
      ultimoLibro && librosLista.some(l => l.clave === ultimoLibro)
        ? ultimoLibro
        : primerLibro;

    seleccionarLibro(libroInicial, ultimoCap, false);
  } catch (error) {
    contenedorTexto.innerHTML = `
      <div class="mensaje-estado">
        No se pudo cargar el archivo <strong>biblia.json</strong>.<br>
        Asegúrate de abrir este proyecto usando <em>Live Server</em> en VS Code o desde GitHub Pages.
      </div>`;
    console.error(error);
  }
}

function renderizarMenuLibros() {
  menuLibros.innerHTML = '';

  const atLibros = librosLista.filter(item => item.testamento === 'Antiguo Testamento');
  const ntLibros = librosLista.filter(item => item.testamento === 'Nuevo Testamento');

  if (atLibros.length > 0) {
    const sepAT = document.createElement('div');
    sepAT.className = 'separador-testamento';
    sepAT.textContent = 'Antiguo Testamento';
    menuLibros.appendChild(sepAT);

    atLibros.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'opcion-libro-item';
      btn.dataset.libro = item.clave;
      btn.textContent = item.clave;
      btn.addEventListener('click', () => {
        seleccionarLibro(item.clave, '1', true);
        menuLibros.classList.add('oculto');
      });
      menuLibros.appendChild(btn);
    });
  }

  if (ntLibros.length > 0) {
    const sepNT = document.createElement('div');
    sepNT.className = 'separador-testamento';
    sepNT.textContent = 'Nuevo Testamento';
    menuLibros.appendChild(sepNT);

    ntLibros.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'opcion-libro-item';
      btn.dataset.libro = item.clave;
      btn.textContent = item.clave;
      btn.addEventListener('click', () => {
        seleccionarLibro(item.clave, '1', true);
        menuLibros.classList.add('oculto');
      });
      menuLibros.appendChild(btn);
    });
  }
}

function seleccionarLibro(libro, capSeleccionado = '1', scrollArriba = true) {
  libroActual = libro;
  textoLibroActual.textContent = libro;

  document.querySelectorAll('.opcion-libro-item').forEach(el => {
    el.classList.toggle('activo', el.dataset.libro === libro);
  });

  llenarSelectCapitulos(libro, capSeleccionado);
  renderizarCapitulo(libro, selectCapitulo.value, scrollArriba);
}

function llenarSelectCapitulos(libro, capSeleccionado = '1') {
  selectCapitulo.innerHTML = '';
  const capitulos = Object.keys(bibliaData[libro]).sort((a, b) => Number(a) - Number(b));

  capitulos.forEach(cap => {
    const option = document.createElement('option');
    option.value = cap;
    option.textContent = `Cap. ${cap}`;
    selectCapitulo.appendChild(option);
  });

  selectCapitulo.value = capitulos.includes(capSeleccionado) ? capSeleccionado : capitulos[0];
}

function llenarSelectVersiculos(libro, capitulo) {
  selectVersiculo.innerHTML = '';
  const versiculos = Object.keys(bibliaData[libro][capitulo]).sort((a, b) => Number(a) - Number(b));

  versiculos.forEach(ver => {
    const option = document.createElement('option');
    option.value = ver;
    option.textContent = `Ver. ${ver}`;
    selectVersiculo.appendChild(option);
  });
}

function renderizarCapitulo(libro, capitulo, scrollArriba = true) {
  const versiculosObj = bibliaData[libro][capitulo];
  const numerosVersiculos = Object.keys(versiculosObj).sort((a, b) => Number(a) - Number(b));

  indicadorUbicacion.textContent = `${libro} ${capitulo}`;
  llenarSelectVersiculos(libro, capitulo);

  localStorage.setItem('ultimo-libro', libro);
  localStorage.setItem('ultimo-cap', capitulo);

  let html = `<h2 class="capitulo-header">${libro} ${capitulo}</h2>`;

  numerosVersiculos.forEach(num => {
    html += `
      <p class="versiculo-item" id="v-${num}">
        <span class="versiculo-num">${num}</span>${versiculosObj[num]}
      </p>
    `;
  });

  contenedorTexto.innerHTML = html;
  if (scrollArriba) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

selectCapitulo.addEventListener('change', () => {
  renderizarCapitulo(libroActual, selectCapitulo.value, true);
});

selectVersiculo.addEventListener('change', () => {
  const numVer = selectVersiculo.value;
  const elementoVer = document.getElementById(`v-${numVer}`);

  if (elementoVer) {
    document.querySelectorAll('.versiculo-item.resaltado').forEach(el => {
      el.classList.remove('resaltado');
    });

    elementoVer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    elementoVer.classList.add('resaltado');
  }
});

btnPrevCap.addEventListener('click', () => {
  const capActual = Number(selectCapitulo.value);
  if (capActual > 1) {
    renderizarCapitulo(libroActual, String(capActual - 1), true);
    selectCapitulo.value = String(capActual - 1);
  } else {
    const idxLibro = librosLista.findIndex(item => item.clave === libroActual);
    if (idxLibro > 0) {
      const libroAnterior = librosLista[idxLibro - 1].clave;
      const capsAnterior = Object.keys(bibliaData[libroAnterior]).sort((a, b) => Number(a) - Number(b));
      const ultimoCap = capsAnterior[capsAnterior.length - 1];
      seleccionarLibro(libroAnterior, ultimoCap, true);
    }
  }
});

btnNextCap.addEventListener('click', () => {
  const capActual = Number(selectCapitulo.value);
  const capitulosOrdenados = Object.keys(bibliaData[libroActual]).sort((a, b) => Number(a) - Number(b));
  const ultimoCapActual = Number(capitulosOrdenados[capitulosOrdenados.length - 1]);

  if (capActual < ultimoCapActual) {
    const sigCap = String(capActual + 1);
    renderizarCapitulo(libroActual, sigCap, true);
    selectCapitulo.value = sigCap;
  } else {
    const idxLibro = librosLista.findIndex(item => item.clave === libroActual);
    if (idxLibro < librosLista.length - 1) {
      const libroSiguiente = librosLista[idxLibro + 1].clave;
      const capsSiguiente = Object.keys(bibliaData[libroSiguiente]).sort((a, b) => Number(a) - Number(b));
      const primerCapSiguiente = capsSiguiente[0];
      seleccionarLibro(libroSiguiente, primerCapSiguiente, true);
    }
  }
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(err => console.log('SW error:', err));
  });
}

iniciarBiblia();