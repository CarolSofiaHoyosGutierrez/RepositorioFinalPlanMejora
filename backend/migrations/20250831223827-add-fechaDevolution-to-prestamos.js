'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // FK a usuarios
    await queryInterface.addConstraint('prestamos', {
      fields: ['usuario_id'],
      type: 'foreign key',
      name: 'fk_prestamos_usuario', // nombre único
      references: {
        table: 'usuarios',
        field: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    });

    // FK a libros
    await queryInterface.addConstraint('prestamos', {
      fields: ['libro_id'],
      type: 'foreign key',
      name: 'fk_prestamos_libro', // nombre único
      references: {
        table: 'libros',
        field: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeConstraint('prestamos', 'fk_prestamos_usuario');
    await queryInterface.removeConstraint('prestamos', 'fk_prestamos_libro');
  }
};
