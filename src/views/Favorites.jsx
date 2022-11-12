const React = require('react');

const Layout = require('./Layout');

module.exports = function Favorites({ parties, userName }) {
  return (
    <Layout userName={userName}>
      <link rel="stylesheet" href="/styles/Favorites.css" />
      <div className="container" id="firstDiv">
        {parties.map((party) => (
          <div id={`${party.id}`} className="party">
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
            <a id="href" href={`/party/${party.id}`}>
              <button className="floating-button" id="href" type="submit">Подробнее</button>
            </a>
            <form action="/delete" method="DELETE">
              <button className="floating-button" type="button" id="btn-like">Убрать из избранных</button>
            </form>
          </div>
        ))}
      </div>
      <script defer src="js/deleteFavParty.js" />
    </Layout>
  );
};
