'use strict';
module.exports = (sequelize, DataTypes) => {
  const Classroom = sequelize.define('Classroom', {
    name: { type: DataTypes.STRING, allowNull: false },
    grade: { type: DataTypes.STRING, allowNull: false }
  }, {
    tableName: 'classes',
    underscored: true,
    timestamps: true
  });

  Classroom.associate = function(models) {
    Classroom.hasMany(models.Student, { foreignKey: 'class_id' });
    Classroom.belongsToMany(models.Teacher, { through: 'teacher_classes', foreignKey: 'class_id', otherKey: 'teacher_id' });
  };

  return Classroom;
};
