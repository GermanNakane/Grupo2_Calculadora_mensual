 // Variables y estructura de datos
    let gastos = []; // array para guardar los gastos
    // Referencias al DOM
    const montoInput = document.getElementById('monto');
    const categoriaSelect = document.getElementById('categoria');
    const agregarBtn = document.getElementById('agregarGasto');
    const listaGastos = document.getElementById('listaGastos');
    const totalGastosEl = document.getElementById('totalGastos');

    // Función principal: agregar gasto
    function agregarGasto() {
      const monto = parseFloat(montoInput.value);
      const categoria = categoriaSelect.value;
    
    // Validaciones
      if (isNaN(monto) || monto <= 0) {
        alert("Por favor, ingresa un monto válido.");
        return;
      }

      // Agregar gasto al array
      const gasto = { monto, categoria };
      gastos.push(gasto);

      // Limpiar campos
      montoInput.value = "";
      
      // Actualizar resumen
      actualizarResumen();
    }

    // Función para actualizar los cálculos
    function actualizarResumen() {
      listaGastos.innerHTML = "";
    
      // Recorrer el array con un bucle
      for (let i = 0; i < gastos.length; i++) {
        const item = document.createElement('div');
        item.classList.add('gasto-item');
        item.textContent = `${gastos[i].categoria}: $${gastos[i].monto}`;
        listaGastos.appendChild(item);
      }

      // Calcular total
      let total = 0;
      for (let gasto of gastos) {
        total += gasto.monto;
      }

      // Mostrar resultados en el DOM
      totalGastosEl.textContent = total.toFixed(2);

      totalGastosEl.style.color = "black";
    }
      // Evento
    agregarBtn.addEventListener('click', agregarGasto);