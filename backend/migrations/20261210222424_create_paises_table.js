exports.up = function(knex) {
  return knex.schema.createTable('paises', (table) => {
    table.increments('id').primary();
    table.string('nombre').notNullable();
    table.string('continente').notNullable();
    table.integer('poblacion').notNullable();
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('paises');
};
