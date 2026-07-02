export default function ContactPage() {
  return (
    <section className="page contact-page">
      <div className="section-header">
        <h2>Contact</h2>
        <p>Let’s talk about your next project or collaboration.</p>
      </div>
      <div className="contact-grid">
        <div className="contact-card">
          <h3>Get in touch</h3>
          <p>Email: <a href="mailto:roqiastanikzai5@gmail.com">roqiastanikzai5@gmail.com</a></p>
          <p>Phone: <a href="tel:+93764927235">+93 76 492 7235</a></p>
          <p>Location: Remote / Global</p>
        </div>
        <form className="contact-form">
          <label>
            Name
            <input type="text" name="name" placeholder="Your name" />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="Your email" />
          </label>
          <label>
            Message
            <textarea name="message" placeholder="Tell me about your project" rows="5" />
          </label>
          <button type="submit" className="button">Send Message</button>
        </form>
      </div>
    </section>
  );
}
