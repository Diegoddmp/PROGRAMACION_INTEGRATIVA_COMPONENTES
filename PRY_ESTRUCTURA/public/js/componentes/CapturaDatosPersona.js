class CapturaDatosPersona extends HTMLElement {

  connectedCallback() {
    this.innerHTML = `
      <fieldset>
        <input type="text" id="txt_apellidos" placeholder="Ingrese sus apellidos">
        <input type="text" id="txt_nombres" placeholder="Ingrese su nombre">
        <input type="number" id="txt_edad" placeholder="Ingrese su edad" min="0">
        
        <select id="sel_sexo">
          <option value="">Seleccione su sexo</option>
          <option value="Masculino">Masculino</option>
          <option value="Femenino">Femenino</option>
          <option value="Otro">Otro</option>
        </select>

        <button type="button" id="btn_enviar">ENVIAR</button>
        <p id="txt_resultado"></p>
      </fieldset>
    `;

    // Obtener elementos
    const nombre = this.querySelector('#txt_nombres');
    const apellidos = this.querySelector('#txt_apellidos');
    const edad = this.querySelector('#txt_edad');
    const sexo = this.querySelector('#sel_sexo');
    const btn_enviar = this.querySelector('#btn_enviar');
    const resultado = this.querySelector('#txt_resultado');

    // Evento del botón
    btn_enviar.addEventListener('click', () => {
      let r_edad;

      // validacion ingresar datos 
      if (nombre.value === "" || apellidos.value === "" || edad.value === "" || sexo.value === "") {
        resultado.textContent = 'Por favor, complete todos los campos.';
        return;
      }

      // Determinar si es mayor o menor de edad
      if (edad.value >= 18) {
        r_edad = 'es mayor de edad';
      } else {
        r_edad = 'es menor de edad';
      }

      // Mostrar resultado
      resultado.textContent = `Hola, soy ${nombre.value} ${apellidos.value}, tengo ${edad.value} años, soy ${sexo.value} y ${r_edad}.`;
    });
  }
}

customElements.define('capturar-datos', CapturaDatosPersona);

