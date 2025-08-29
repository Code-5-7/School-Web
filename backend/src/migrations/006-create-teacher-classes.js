'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('teacher_classes', {
      teacher_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'teachers', key: 'id' }, onDelete: 'CASCADE', onUpdate: 'CASCADE' },
      class_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'classes', key: 'id' }, onDelete: 'CASCADE', onUpdate: 'CASCADE' }
    });
    await queryInterface.addConstraint('teacher_classes', {
      fields: ['teacher_id', 'class_id'],
      type: 'primary key',
      name: 'teacher_classes_pkey'
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('teacher_classes');
  }
};
