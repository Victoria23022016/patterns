// Определяем типы ролей в IT
type ITRole = "Developer" | "Analyst" | "Tester";

// Создаем класс для IT-специалиста
class ITProfessional {
  constructor(
    public name: string,
    public role: ITRole,
    public mainTool: string,
    public expertise: string,
    public yearsOfExperience: number,
    public hardSkills?: string[],
    public softSkills?: string[],
  ) {
    // Валидация соответствия роли и основного инструмента
    const roleTools: Record<ITRole, string[]> = {
      Developer: ["Visual Studio Code", "IntelliJ IDEA", "PyCharm", "WebStorm"],
      Analyst: ["Youtrack", "Jira", "Confluence", "Miro", "Draw.io"],
      Tester: ["Postman", "Selenium", "JIRA", "TestRail", "JMeter"],
    };

    if (!roleTools[role].includes(mainTool)) {
      throw new Error(
        `${role} обычно использует инструменты: ${roleTools[role].join(", ")}. ` +
          `Вы указали: ${mainTool}`,
      );
    }
  }
}

// Создаем юнит разработчика
const developer = new ITProfessional(
  "Вика",
  "Developer",
  "Visual Studio Code",
  "Frontend",
  2,
  ["JavaScript", "Angular", "TypeScript", "HTML", "CSS"],
  ["Критическое мышление", "Работа в команде", "Быстро видит манго в столовой"],
);

// Создаем юнит аналитика
const analyst = new ITProfessional(
  "Олег",
  "Analyst",
  "Youtrack",
  "System Analysis",
  4,
  ["SQL", "PostgreSQL", "Power BI", "Excel", "UML"],
);

// Создаем юнит тестировщика
const tester = new ITProfessional(
  "Петя",
  "Tester",
  "Postman",
  "QA Automation",
  3,
  undefined,
  ["Внимание к деталям", "Стрессоустойчивость", "Документирование"],
);

// Выводим результаты
console.log(developer);
console.log(analyst);
console.log(tester);

// Пример с ошибкой валидации (можно добавить для демонстрации в презентации)
try {
  const invalidTester = new ITProfessional(
    "Мария",
    "Tester",
    "Photoshop", // Неподходящий инструмент для тестировщика
    "QA Manual",
    1,
    ["Тест-кейсы", "Баг-репорты"],
  );
} catch (error: any) {
  console.log("Ошибка валидации:", error.message);
  // Выведет: "Tester обычно использует инструменты: Postman, Selenium, JIRA, TestRail, JMeter. Вы указали: Photoshop"
}
