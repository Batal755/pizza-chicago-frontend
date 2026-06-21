// Глобальная настройка тестового окружения.
// Подключаем матчеры jest-dom (toBeInTheDocument, toHaveTextContent и т.п.).
import "@testing-library/jest-dom";

// localStorage предоставляется jsdom, поэтому отдельный мок не нужен.
// Конкретные тесты сами чистят хранилище и состояние сторов в beforeEach.
