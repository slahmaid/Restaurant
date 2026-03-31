import { HOME_FAQ } from '../../content/faqs'

export function FAQ() {
  return (
    <section id="faq" className="faq" aria-labelledby="faq-heading">
      <div className="faq__head">
        <p className="faq__label">Helpful answers</p>
        <h2 id="faq-heading" className="faq__title">
          Questions guests ask before they book
        </h2>
        <p className="faq__subtitle">
          We keep things simple: clear reservations, thoughtful dietary notes, and
          an easy path for groups.
        </p>
      </div>

      <div className="faq__items">
        {HOME_FAQ.map((item) => (
          <details key={item.q} className="faq-item">
            <summary className="faq-item__summary">{item.q}</summary>
            <div className="faq-item__answer">
              <p>{item.a}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}

