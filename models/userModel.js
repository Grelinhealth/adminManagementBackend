module.exports = (sequelize, DataTypes) => {
  const UserModel = sequelize.define("user", {
    client_id: {
      type: DataTypes.INTEGER,
    },
    full_name: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    mobile_number: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    email_id: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    role: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "active",
    },
  });

  return UserModel;
};
