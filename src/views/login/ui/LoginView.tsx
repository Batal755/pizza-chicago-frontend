import { Container, Section } from "@/shared/ui-kit";
import { LoginForm } from "@/features/auth";

// Страница входа.
export function LoginView() {
  return (
    <Section>
      <Container className="pc-auth">
        <div className="pc-auth__card">
          <h1 className="pc-auth__title">Вход</h1>
          <p className="pc-auth__subtitle">
            Войдите, чтобы видеть историю заказов.
          </p>
          <LoginForm />
        </div>
      </Container>
    </Section>
  );
}
