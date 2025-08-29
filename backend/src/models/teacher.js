'use strict';
module.exports = (sequelize, DataTypes) => {
  const Teacher = sequelize.define('Teacher', {
    subject: { type: DataTypes.STRING, allowNull: false }
  }, {
    tableName: 'teachers',
    underscored: true,
    timestamps: true
  });

  Teacher.associate = function(models) {
    Teacher.belongsTo(models.User, { foreignKey: 'user_id' });
    Teacher.belongsToMany(models.Classroom, { through: 'teacher_classes', foreignKey: 'teacher_id', otherKey: 'class_id' });
  };

  return Teacher;
};
