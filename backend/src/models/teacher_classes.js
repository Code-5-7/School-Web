'use strict';
module.exports = (sequelize, DataTypes) => {
  const TeacherClasses = sequelize.define('TeacherClasses', {
    teacher_id: { type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
    class_id: { type: DataTypes.INTEGER, allowNull: false, primaryKey: true }
  }, {
    tableName: 'teacher_classes',
    timestamps: false,
    underscored: true
  });

  return TeacherClasses;
};
