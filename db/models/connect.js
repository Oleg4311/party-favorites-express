const {
  Model,
} = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Connect extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Connect.init({
    userId: DataTypes.INTEGER,
    partyId: DataTypes.INTEGER,
  }, {
    sequelize,
    modelName: 'Connect',
  });
  return Connect;
};
