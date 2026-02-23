import Head from 'next/head'

export default function Contact() {
  return (
    <>
      <Head>
        <title>Contact — Entreprise</title>
      </Head>
      <section>
        <h1>Contact</h1>
        <p>Pour nous contacter, envoyez un message via le formulaire ci-dessous.</p>

        <form className="form">
          <label>
            <span>Nom</span>
            <input className="form-input" type="text" name="name" />
          </label>
          <label>
            <span>Email</span>
            <input className="form-input" type="email" name="email" />
          </label>
          <label>
            <span>Message</span>
            <textarea className="form-textarea" rows={6} name="message"></textarea>
          </label>
          <button className="btn-primary">Envoyer</button>
        </form>
      </section>
    </>
  )
}
