const {
  Model,
} = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Party extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsToMany(models.User, { through: models.Connect, foreignKey: 'partyId' });
    }
  }
  Party.init({
    partyName: DataTypes.TEXT,
    location: DataTypes.TEXT,
    description: DataTypes.TEXT,
  }, {
    sequelize,
    modelName: 'Party',
  });
  return Party;
};
