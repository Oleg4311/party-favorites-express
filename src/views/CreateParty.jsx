const React = require('react');
const Layout = require('./Layout');

module.exports = function CreateBook({ userName, parties }) {
  return (
    <Layout userName={userName}>
      <link rel="stylesheet" href="/styles/createParty.css" />

      <div className="container2">

        <h2> Создать вечеринку </h2>

        <form id="addUser" method="post" action="/createparty" className="mainForm">

          <div className="mb-3">
            <label className="did-floating-label">Название вечеринки</label>
            <input type="name" required className="form-control" id="exampleInputUsername" name="partyName" placeholder="" />
          </div>

          <div className="mb-3">
            <label className="did-floating-label">Адрес вечеринки</label>
            <input type="author" required className="form-control" id="exampleInputUsername" name="author" placeholder="" />
          </div>

          <div className="mb-3">
            <label className="did-floating-label">Что вас ожидает</label>
            <textarea type="comments" required className="form-control" id="exampleInputUsername" name="comments" placeholder="" />
          </div>

          <div className="button-form" />
          <button type="submit" className="btn floating-button" id="submit">Создать</button>
        </form>
      </div>

    </Layout>
  );
};
