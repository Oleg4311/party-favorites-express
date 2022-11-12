const React = require('react');

const Layout = require('./Layout');

function Party({
  party, userName, description, currentUser,
}) {
  return (
    <Layout userName={userName}>
      <div className="container">
        <div className="text">
          <p>
            Название вечеринки:
            {' '}
            {party.partyName}
          </p>
          <p>
            Адрес:
            {' '}
            {party.location}
          </p>
          <p>
            Что вас ожидает:
            {' '}
            {party.description}
          </p>

        </div>
      </div>
    </Layout>
  );
}

module.exports = Party;
