'use strict';
module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false }
  }, {
    tableName: 'users',
    underscored: true,
    timestamps: true
  });

  User.associate = function(models) {
    User.belongsTo(models.Role, { foreignKey: 'role_id' });
    User.hasOne(models.Teacher, { foreignKey: 'user_id' });
    User.hasOne(models.Student, { foreignKey: 'user_id' });
  };

  return User;
};
