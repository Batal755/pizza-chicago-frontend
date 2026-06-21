import { Container, Section } from "@/shared/ui-kit";
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_URL,
  WORK_HOURS,
} from "@/shared/config";
import { SupportForm } from "@/features/support-form";

// Часто задаваемые вопросы.
const FAQ = [
  {
    q: "Сколько времени занимает доставка?",
    a: `В среднем 40 минут по Махачкале. В часы пик время может немного увеличиться. Работаем ${WORK_HOURS}.`,
  },
  {
    q: "Какая минимальная сумма заказа?",
    a: "Минимальной суммы нет — заказывайте даже одну пиццу. Условия бесплатной доставки уточняйте у оператора.",
  },
  {
    q: "Можно ли оплатить картой курьеру?",
    a: "Да, курьеры принимают оплату наличными и картой. Также можно оплатить онлайн при оформлении.",
  },
  {
    q: "Как отменить или изменить заказ?",
    a: "Позвоните нам сразу после оформления — пока заказ не уехал на кухню, мы поможем его изменить или отменить.",
  },
];

// Страница поддержки: контакты, FAQ и форма обращения.
export function SupportView() {
  return (
    <Section>
      <Container className="pc-support">
        <h1 className="pc-h1">Поддержка</h1>
        <p className="pc-support__lead">
          Мы на связи каждый день {WORK_HOURS}. Позвоните, напишите в WhatsApp
          или оставьте обращение через форму.
        </p>

        {/* Контакты */}
        <div className="pc-support__contacts">
          <a href={`tel:${PHONE_TEL}`} className="pc-contact-card">
            <span className="pc-contact-card__icon">📞</span>
            <span className="pc-contact-card__label">Телефон</span>
            <span className="pc-contact-card__value">{PHONE_DISPLAY}</span>
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="pc-contact-card"
          >
            <span className="pc-contact-card__icon">💬</span>
            <span className="pc-contact-card__label">WhatsApp</span>
            <span className="pc-contact-card__value">Написать в чат</span>
          </a>
        </div>

        <div className="pc-support__columns">
          {/* FAQ */}
          <div className="pc-support__faq">
            <h2 className="pc-h2">Частые вопросы</h2>
            <div className="pc-faq">
              {FAQ.map((item) => (
                <details key={item.q} className="pc-faq__item">
                  <summary className="pc-faq__q">{item.q}</summary>
                  <p className="pc-faq__a">{item.a}</p>
                </details>
              ))}
            </div>
          </div>

          {/* Форма */}
          <div className="pc-support__form">
            <h2 className="pc-h2">Напишите нам</h2>
            <div className="pc-auth__card">
              <SupportForm />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
