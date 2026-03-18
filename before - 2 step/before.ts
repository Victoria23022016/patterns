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
    // ВАЛИДАЦИЯ: соответствие роли и основного инструмента
    const roleTools: Record<ITRole, string[]> = {
      Developer: [
        "Visual Studio Code",
        "IntelliJ IDEA",
        "PyCharm",
        "WebStorm",
        "Eclipse",
      ],
      Analyst: ["Youtrack", "Jira", "Confluence", "Miro", "Draw.io", "Figma"],
      Tester: [
        "Postman",
        "Selenium",
        "JIRA",
        "TestRail",
        "JMeter",
        "SoapUI",
        "Charles Proxy",
      ],
    };

    if (!roleTools[role].includes(mainTool)) {
      throw new Error(
        `${role} обычно использует инструменты: ${roleTools[role].join(", ")}. ` +
          `Вы указали: ${mainTool}`,
      );
    }
  }
}

// МОДУЛИ НАВЫКОВ

function frontendSkills(): string[] {
  return ["JavaScript", "TypeScript", "HTML", "CSS", "React"];
}

function qaAutomationSkills(): string[] {
  return ["Selenium", "Cypress", "JUnit"];
}

function analystSkills(): string[] {
  return ["SQL", "UML", "Power BI"];
}

// СОЗДАНИЕ ГИБРИДНОГО СПЕЦИАЛИСТА

// Developer + QA Automation
const hybridDeveloper = new ITProfessional(
  "Аня",
  "Developer",
  "Visual Studio Code",
  "Frontend",
  3,
  [...frontendSkills(), ...qaAutomationSkills()],
  ["Работа в команде", "Ответственность"],
);

// Analyst + QA
const hybridAnalyst = new ITProfessional(
  "Игорь",
  "Analyst",
  "Youtrack",
  "System Analysis",
  5,
  [...analystSkills(), ...qaAutomationSkills()],
  ["Коммуникабельность", "Аналитическое мышление"],
);

console.log(hybridDeveloper);
console.log(hybridAnalyst);

// МАССОВАЯ СБОРКА СПЕЦИАЛИСТОВ

const team = [
  new ITProfessional("Айгуль", "Tester", "Postman", "QA", 2, [
    "Selenium",
    "Cypress",
    "JUnit",
  ]),

  new ITProfessional("Кирилл", "Tester", "Postman", "QA", 3, [
    "Selenium",
    "Cypress",
    "JUnit",
  ]),

  new ITProfessional("Борис", "Tester", "Postman", "QA", 1, [
    "Selenium",
    "Cypress",
    "JUnit",
  ]),
];

console.log(team);
