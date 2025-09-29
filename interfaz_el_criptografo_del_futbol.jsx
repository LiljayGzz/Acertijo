<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>El Criptógrafo del Fútbol</title>
  <script defer src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-50 min-h-screen">
  <div id="app" class="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-6 mt-6"></div>

  <script>
    const puzzles = [
      {id: 1, title: "Adivinanza", prompt: "En el campo ruedo sin parar; me pasan, me patean y cuando entro todos celebran.", answer: "BALON", hint: "Es redondo y protagonista."},
      {id: 2, title: "Números → Letras (A=1)", prompt: "7 - 15 - 12", answer: "GOL", hint: "Celebración."},
      {id: 3, title: "Palabra al revés", prompt: "ORETROP", answer: "PORTERO", hint: "El guardián del arco."},
      {id: 4, title: "Suma de goles", prompt: "Un equipo marca 3 en la primera mitad y 2 en la segunda.", answer: "5", hint: "3 + 2"},
      {id: 5, title: "Adivinanza sencilla", prompt: "Soy de tela y ondeo en el aire. El árbitro me usa para señalar.", answer: "BANDERIN", hint: "Se usa en las esquinas."},
      {id: 6, title: "Sustitución simple (A=1)", prompt: "3 - 1 - 13 - 16 - 5 - 15 - 14", answer: "CAMPEON", hint: "El ganador."},
      {id: 7, title: "Persona en el partido", prompt: "Llevo el silbato, aplico reglas y doy tarjetas.", answer: "ARBITRO", hint: "Controla el partido."},
      {id: 8, title: "Conteo simple", prompt: "2 tarjetas amarillas + 1 roja directa. Total?", answer: "3", hint: "Suma simple."}
    ];

    let responses = {};
    let checked = {};
    let showAnswers = false;

    function render() {
      const app = document.getElementById("app");
      app.innerHTML = `
        <header class="flex items-center gap-4">
          <div class="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center">
            <span class="text-sm text-gray-500">Logo</span>
          </div>
          <div>
            <h1 class="text-2xl font-extrabold">El Criptógrafo del Fútbol</h1>
            <p class="text-sm text-gray-600 mt-1">Resuelve los acertijos y gana la VICTORIA.</p>
          </div>
        </header>
        <main class="mt-6 grid grid-cols-1 gap-4">
          ${puzzles.map(p => `
            <div class="border rounded-lg p-4 bg-gradient-to-b from-white to-gray-50 shadow-sm">
              <div class="flex items-start justify-between">
                <div>
                  <h2 class="font-semibold">${p.id}. ${p.title}</h2>
                  <p class="text-sm text-gray-700 mt-1">${p.prompt}</p>
                </div>
                <div class="text-right">
                  <span class="text-xs px-2 py-1 rounded ${checked[p.id] ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}">
                    ${checked[p.id] ? 'Correcto' : 'Sin revisar'}
                  </span>
                </div>
              </div>
              <div class="mt-3 flex gap-2 items-center">
                <input placeholder="Respuesta..." class="flex-1 border rounded-md px-3 py-2" value="${responses[p.id] || ''}" oninput="responses[${p.id}]=this.value" />
                <button class="px-3 py-2 rounded-md bg-indigo-600 text-white" onclick="checkAnswer(${p.id})">Comprobar</button>
                <button class="px-3 py-2 rounded-md bg-gray-200 text-gray-700" onclick="alert('${p.hint}')">Pista</button>
              </div>
              ${showAnswers ? `<div class="mt-2 text-sm text-gray-700"><strong>Respuesta:</strong> ${p.answer}</div>` : ''}
            </div>`).join("")}
        </main>
        <div class="flex items-center justify-between mt-4">
          <div class="flex gap-2 items-center">
            <button onclick="checkAll()" class="px-4 py-2 bg-green-600 text-white rounded-md">Comprobar todas</button>
            <button onclick="resetGame()" class="px-4 py-2 bg-gray-200 rounded-md">Reiniciar</button>
            <button onclick="toggleAnswers()" class="px-4 py-2 bg-yellow-500 text-white rounded-md">Revelar respuestas</button>
          </div>
          <div class="text-right">
            ${allCorrect() ? `<h3 class="text-lg font-bold text-green-700">¡Completado! Palabra final: VICTORIA</h3>` : `<h3 class="text-lg font-semibold">Sigue así</h3><p class="text-sm text-gray-600">Resuelve todos los acertijos.</p>`}
          </div>
        </div>
      `;
    }

    function checkAnswer(id) {
      const given = (responses[id] || '').trim().toUpperCase();
      const correct = puzzles.find(p=>p.id===id).answer.toUpperCase();
      checked[id] = given === correct;
      render();
    }

    function checkAll() {
      puzzles.forEach(p => checkAnswer(p.id));
    }

    function allCorrect() {
      return puzzles.every(p => checked[p.id]);
    }

    function toggleAnswers() {
      showAnswers = !showAnswers;
      render();
    }

    function resetGame() {
      responses = {};
      checked = {};
      showAnswers = false;
      render();
    }

    render();
  </script>
</body>
</html>
