const propiedades_venta = [
  {
    nombre: 'Casa moderna en Vitacura',
    src: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994',
    descripcion: 'Casa amplia con piscina y quincho',
    ubicacion: 'Vitacura, Santiago',
    habitaciones: 4,
    costo: 520000000,
    smoke: false,
    pets: true
  },
  {
    nombre: 'Departamento en Las Condes',
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
    descripcion: 'Cercano al metro y centros comerciales',
    ubicacion: 'Las Condes, Santiago',
    habitaciones: 3,
    costo: 310000000,
    smoke: false,
    pets: false
  },
  {
    nombre: 'Casa en La Serena',
    src: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae',
    descripcion: 'Casa familiar con vista al mar',
    ubicacion: 'La Serena, Coquimbo',
    habitaciones: 5,
    costo: 420000000,
    smoke: true,
    pets: true
  },
  {
    nombre: 'Departamento en Ñuñoa',
    src: 'https://images.unsplash.com/photo-1501183638710-841dd1904471',
    descripcion: 'Excelente conectividad y áreas verdes',
    ubicacion: 'Ñuñoa, Santiago',
    habitaciones: 2,
    costo: 250000000,
    smoke: false,
    pets: true
  }
];

const propiedades_alquiler = [
  {
    nombre: 'Depto en Providencia',
    src: 'https://images.unsplash.com/photo-1599423300746-b62533397364',
    descripcion: 'Cercano a universidades y metro',
    ubicacion: 'Providencia, Santiago',
    habitaciones: 2,
    costo: 850000,
    smoke: false,
    pets: true
  },
  {
    nombre: 'Casa en Reñaca',
    src: 'https://images.unsplash.com/photo-1599423300746-b62533397364',
    descripcion: 'Vista al mar, ideal para familias',
    ubicacion: 'Reñaca, Viña del Mar',
    habitaciones: 4,
    costo: 1200000,
    smoke: true,
    pets: false
  },
  {
    nombre: 'Loft en Valdivia',
    src: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6',
    descripcion: 'Moderno y cómodo loft céntrico',
    ubicacion: 'Valdivia, Los Ríos',
    habitaciones: 1,
    costo: 650000,
    smoke: false,
    pets: false
  },
  {
    nombre: 'Departamento en Puerto Varas',
    src: 'https://images.unsplash.com/photo-1599423300746-b62533397364',
    descripcion: 'Hermosa vista al lago Llanquihue',
    ubicacion: 'Puerto Varas, Los Lagos',
    habitaciones: 3,
    costo: 950000,
    smoke: true,
    pets: true
  }
];

function renderizarPropiedades(tipo, limite) {
  const contenedor = document.getElementById(`${tipo}-container`);
  const propiedades = tipo === 'venta' ? propiedades_venta : propiedades_alquiler;
  contenedor.innerHTML = '';
  const props = limite ? propiedades.slice(0, limite) : propiedades;

  props.forEach(prop => {
    const fumar = prop.smoke
      ? '<p class="text-success"><i class="fas fa-smoking"></i> Permitido fumar</p>'
      : '<p class="text-danger"><i class="fas fa-smoking-ban"></i> No se permite fumar</p>';
    const mascotas = prop.pets
      ? '<p class="text-success"><i class="fas fa-paw"></i> Mascotas permitidas</p>'
      : '<p class="text-danger"><i class="fas fa-ban"></i> No se permiten mascotas</p>';

    contenedor.innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card">
          <img src="${prop.src}" class="card-img-top" alt="${prop.nombre}">
          <div class="card-body">
            <h5 class="card-title">${prop.nombre}</h5>
            <p>${prop.descripcion}</p>
            <p><i class="fas fa-map-marker-alt"></i> ${prop.ubicacion}</p>
            <p><i class="fas fa-bed"></i> ${prop.habitaciones} Habitaciones</p>
            <p><i class="fas fa-dollar-sign"></i> ${prop.costo.toLocaleString()}</p>
            ${fumar}
            ${mascotas}
          </div>
        </div>
      </div>`;
  });
}
