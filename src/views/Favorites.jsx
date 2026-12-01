const React = require('react');

const Layout = require('./Layout');

module.exports = function Favorites({ parties, userName }) {
  return (
    <Layout userName={userName}>
      <link rel="stylesheet" href="/styles/Favorites.css" />
      <div className="container" id="firstDiv">
        {parties.map((party) => (
          <div key={party.id} data-id={party.id} className="party">
            <p id="partyName">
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
            <a className="floating-button" href={`/party/${party.id}`}>Подробнее</a>
            <button className="floating-button removeBtn" type="button">Убрать из избранных</button>
          </div>
        ))}
      </div>
      <script defer src="/js/deleteFavParty.js" />
    </Layout>
  );
};
