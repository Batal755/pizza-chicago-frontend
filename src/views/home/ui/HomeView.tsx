import Link from "next/link";
import { Badge, Button, Container, Section } from "@/shared/ui-kit";
import { PHONE_DISPLAY, PHONE_TEL, WORK_HOURS } from "@/shared/config";
import { MenuCatalog } from "@/widgets/menu-catalog";

// Преимущества для секции «Почему мы».
const ADVANTAGES = [
  {
    icon: "⏱️",
    title: "Быстрая доставка",
    text: "Привозим горячую пиццу в среднем за 40 минут по Махачкале.",
  },
  {
    icon: "🔥",
    title: "Дровяная печь",
    text: "Толстый чикагский корж с хрустящей корочкой и сочной начинкой.",
  },
  {
    icon: "🌙",
    title: "Работаем до утра",
    text: `Принимаем заказы каждый день с ${WORK_HOURS}.`,
  },
  {
    icon: "⭐",
    title: "Рейтинг 4.8",
    text: "Нас любят за вкус и сервис — это подтверждают оценки в 2ГИС.",
  },
];

// Точки продаж для секции адресов.
const POINTS = [
  { name: "Центр", address: "пр. Имама Шамиля, 48", hours: WORK_HOURS },
  { name: "Ленина", address: "ул. Ленина, 12", hours: WORK_HOURS },
  { name: "Гамидова", address: "пр. Гамидова, 30", hours: WORK_HOURS },
  { name: "Ярагского", address: "ул. Ярагского, 75", hours: WORK_HOURS },
];

// Главная страница.
export function HomeView() {
  return (
    <>
      {/* HERO */}
      <Section className="pc-hero">
        <Container className="pc-hero__inner">
          <Badge tone="gold">
            ⭐ Рейтинг 4.8 в 2ГИС · работаем до 06:00
          </Badge>
          <h1 className="pc-hero__title">
            Настоящая чикагская пицца с доставкой по Махачкале
          </h1>
          <p className="pc-hero__subtitle">
            Толстый корж, тянущийся сыр и щедрая начинка. Готовим с любовью,
            доставляем горячей.
          </p>
          <div className="pc-hero__actions">
            <Link href="#menu">
              <Button variant="gold" size="lg">
                Смотреть меню
              </Button>
            </Link>
            <a href={`tel:${PHONE_TEL}`}>
              <Button variant="outline" size="lg">
                {PHONE_DISPLAY}
              </Button>
            </a>
          </div>
        </Container>
      </Section>

      {/* ПОЧЕМУ МЫ */}
      <Section anchorId="delivery">
        <Container>
          <h2 className="pc-h2">Почему выбирают нас</h2>
          <div className="pc-features">
            {ADVANTAGES.map((item) => (
              <div key={item.title} className="pc-feature">
                <div className="pc-feature__icon">{item.icon}</div>
                <h3 className="pc-feature__title">{item.title}</h3>
                <p className="pc-feature__text">{item.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* МЕНЮ */}
      <Section anchorId="menu">
        <Container>
          <h2 className="pc-h2">Меню</h2>
        </Container>
        <MenuCatalog />
      </Section>

      {/* АДРЕСА */}
      <Section anchorId="addresses" className="pc-section--alt">
        <Container>
          <h2 className="pc-h2">Наши адреса</h2>
          <div className="pc-points">
            {POINTS.map((p) => (
              <div key={p.name} className="pc-point">
                <h3 className="pc-point__name">{p.name}</h3>
                <p className="pc-point__addr">{p.address}</p>
                <p className="pc-point__hours">Ежедневно {p.hours}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
