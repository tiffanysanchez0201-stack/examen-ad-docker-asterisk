exports.seed = async function(knex) {
  await knex('paises').del();
  
  await knex('paises').insert([
    { nombre: 'Ecuador', continente: 'América', poblacion: 18000000 },
    { nombre: 'Argentina', continente: 'América', poblacion: 45000000 },
    { nombre: 'España', continente: 'Europa', poblacion: 47000000 },
    { nombre: 'Francia', continente: 'Europa', poblacion: 67000000 },
    { nombre: 'Japón', continente: 'Asia', poblacion: 125000000 },
    { nombre: 'China', continente: 'Asia', poblacion: 1400000000 },
    { nombre: 'Egipto', continente: 'África', poblacion: 100000000 },
    { nombre: 'Nigeria', continente: 'África', poblacion: 200000000 },
    { nombre: 'Australia', continente: 'Oceanía', poblacion: 25000000 },
    { nombre: 'Canadá', continente: 'América', poblacion: 38000000 },
  ]);
};
