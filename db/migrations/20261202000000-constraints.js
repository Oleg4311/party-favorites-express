module.exports = {
  async up(queryInterface) {
    await queryInterface.addConstraint('Users', { fields: ['email'], type: 'unique', name: 'users_email_unique' });
    await queryInterface.addConstraint('Connects', { fields: ['userId', 'partyId'], type: 'unique', name: 'connects_user_party_unique' });
  },
  async down(queryInterface) {
    await queryInterface.removeConstraint('Connects', 'connects_user_party_unique');
    await queryInterface.removeConstraint('Users', 'users_email_unique');
  },
};
