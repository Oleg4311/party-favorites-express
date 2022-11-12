const React = require('react');

const Layout = require('./Layout');

function Main({ parties, userName }) {
  return (
    <Layout userName={userName}>
      <link rel="stylesheet" href="/styles/main.css" />
      <div className="container1" id="firstDiv">
        <div className="container">
          {parties.map((party) => (
            <div className="party" id={`${party.id}`}>
              <p>
                Название вечеринки:
                {' '}
                <span>
                  {party.partyName}
                </span>
              </p>
              <p>
                Адрес:
                {' '}
                <span>
                  {party.location}
                </span>
              </p>
              <p>
                Что вас ожидает:
                {' '}
                <span>
                  {party.description}
                </span>
              </p>

              <a type="submit" id="href" href={`/party/${party.id}`}>
                <button type="submit" className="viewBook floating-button" id={`${party.id}`}>Показать вечеринку</button>
              </a>

              <button type="button" className="addBtn floating-button" id={`${party.id}`}>В избранное</button>

            </div>
          ))}
        </div>
      </div>
      <script defer src="/js/addParties.js" />
    </Layout>
  );
}

module.exports = Main;
