const { access } = require("fs");

module.exports = (sequelize, DataTypes) => {
  const ClientsModel = sequelize.define("clients", {
    org_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    contact_person: {
      type: DataTypes.STRING,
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
    category: {
      type: DataTypes.STRING,
    },
    address:{
        type: DataTypes.TEXT,
    },
    notes: {
      type: DataTypes.TEXT,
    },  
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "active",
    },
    access_period: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "active",
    },
  });

  return ClientsModel;
};
