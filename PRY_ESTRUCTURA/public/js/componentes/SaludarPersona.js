// 1. Crear una clase
class SaludarPersona extends HTMLElement {
  // Método connectedCallback
  connectedCallback() {

    const shadow = this.attachShadow({ mode: 'open' });


    const nombres = this.getAttribute('nombres');
    const apellidos = this.getAttribute('apellidos');
    const edad = parseInt(this.getAttribute('edad')); // importante convertir a número

    // Inicializamos r_edad como cadena vacía
    let r_edad = '';

    if (edad >= 18) {
      r_edad = 'Es mayor de edad';
    } else {
      r_edad = 'Es menor de edad';
    }

    // Contenido HTML del componente
    shadow.innerHTML = `
      <style>
        .tarjeta {
          font-family: Arial, sans-serif;
          background: #f8f9fa;
          border: 1px solid #dee2e6;
          border-radius: 10px;
          padding: 15px;
          box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        }
        p { margin: 0; }
        strong { color: #0d6efd; }
      </style>

      <div class="tarjeta">
        <p>Hola, mi nombre es <strong>${nombres} ${apellidos}</strong> y tengo ${edad} años.</p>
        <p>${r_edad}</p>
      </div>
    `;
  }
}

// 2. Definir el elemento personalizado
customElements.define('saludar-persona', SaludarPersona);

