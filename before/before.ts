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
  ) {}
}

// Создаем юнит разработчика
const developer = new ITProfessional(
  "Вика",
  "Developer",
  "Visual Studio Code",
  "Frontend",
  2,
);

// Создаем юнит аналитика
const analyst = new ITProfessional(
  "Олег",
  "Analyst",
  "Youtrack",
  "System Analysis",
  4,
);

// Создаем юнит тестировщика
const tester = new ITProfessional(
  "Петя",
  "Tester",
  "Postman",
  "QA Automation",
  3,
);

// Выводим результаты
console.log(developer);
console.log(analyst);
console.log(tester);
