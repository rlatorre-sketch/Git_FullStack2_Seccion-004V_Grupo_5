// 1. Arreglo de regiones y comunas
const regionesYComunas = [
  {
    region: "Región Metropolitana de Santiago",
    comunas: ["Santiago", "Maipú", "Providencia", "Puente Alto", "Las Condes", "San Bernardo", "Ñuñoa", "La Florida", "Pudahuel"]
  },
  {
    region: "Valparaíso",
    comunas: ["Valparaíso", "Viña del Mar", "Concón", "Quilpué", "Villa Alemana", "San Antonio"]
  },
  {
    region: "Biobío",
    comunas: ["Concepción", "Talcahuano", "San Pedro de la Paz", "Chiguayante", "Los Ángeles"]
  },
  {
    region: "La Araucanía",
    comunas: ["Temuco", "Padre Las Casas", "Villarrica", "Pucón"]
  }
];

// 2. Lógica autónoma para llenar los selectores (sin tocar app.js)
document.addEventListener("DOMContentLoaded", function () {
  const regionSelect = document.getElementById("regionSelect");
  const comunaSelect = document.getElementById("comunaSelect");

  if (!regionSelect || !comunaSelect) return;

  // Llenar la lista de Regiones al cargar la página
  regionesYComunas.forEach(item => {
    const option = document.createElement("option");
    option.value = item.region;
    option.textContent = item.region;
    regionSelect.appendChild(option);
  });

  // Escuchar el cambio en Región para actualizar las Comunas
  regionSelect.addEventListener("change", function () {
    const regionElegida = this.value;

    // Resetear las comunas
    comunaSelect.innerHTML = '<option value="" selected>-- Seleccione la comuna --</option>';

    // Buscar y cargar las comunas pertenecientes a la región
    const seleccion = regionesYComunas.find(item => item.region === regionElegida);
    if (seleccion) {
      seleccion.comunas.forEach(comuna => {
        const option = document.createElement("option");
        option.value = comuna;
        option.textContent = comuna;
        comunaSelect.appendChild(option);
      });
    }
  });
});