'use strict';
module.exports = (sequelize, DataTypes) => {
  const Student = sequelize.define('Student', {
    admission_number: { type: DataTypes.STRING, allowNull: false, unique: true }
  }, {
    tableName: 'students',
    underscored: true,
    timestamps: true
  });

  Student.associate = function(models) {
    Student.belongsTo(models.User, { foreignKey: 'user_id' });
    Student.belongsTo(models.Classroom, { foreignKey: 'class_id' });
  };

  return Student;
};
