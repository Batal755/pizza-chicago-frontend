import { Container, Section } from "@/shared/ui-kit";
import { RegisterForm } from "@/features/auth";

// Страница регистрации.
export function RegisterView() {
  return (
    <Section>
      <Container className="pc-auth">
        <div className="pc-auth__card">
          <h1 className="pc-auth__title">Регистрация</h1>
          <p className="pc-auth__subtitle">
            Создайте аккаунт, чтобы заказывать быстрее.
          </p>
          <RegisterForm />
        </div>
      </Container>
    </Section>
  );
}
