const React = require('react');
const Layout = require('./Layout');

module.exports = function CreateParty({ userName, error }) {
  return (
    <Layout userName={userName}>
      <link rel="stylesheet" href="/styles/createParty.css" />

      <div className="container2">

        <h2> Создать вечеринку </h2>
        {error && <p className="alert alert-danger">{error}</p>}

        <form id="addUser" method="post" action="/createparty" className="mainForm">

          <div className="mb-3">
            <label className="did-floating-label" htmlFor="partyName">Название вечеринки</label>
            <input type="text" required className="form-control" id="partyName" name="partyName" />
          </div>

          <div className="mb-3">
            <label className="did-floating-label" htmlFor="location">Адрес вечеринки</label>
            <input type="text" required className="form-control" id="location" name="location" />
          </div>

          <div className="mb-3">
            <label className="did-floating-label" htmlFor="description">Что вас ожидает</label>
            <textarea required className="form-control" id="description" name="description" />
          </div>

          <button type="submit" className="btn floating-button" id="submit">Создать</button>
        </form>
      </div>

    </Layout>
  );
};
