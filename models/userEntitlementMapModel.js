module.exports = (sequelize, DataTypes) => {
	const userEntitlementMappingModel = sequelize.define("user_entitlement_mapping", {
		user_id: {
			type: DataTypes.INTEGER,
			allowNull: false,
		},
        entitlement_id: {
			type: DataTypes.INTEGER,
			allowNull: false,
		},
	});
	return userEntitlementMappingModel;
};