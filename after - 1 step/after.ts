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
  ) {}
}

// Создаем билдер
class ITProfessionalBuilder {
  private name!: string;
  private role!: ITRole;
  private mainTool!: string;
  private expertise!: string;
  private yearsOfExperience: number = 0;
  private softSkills: string[] = [];
  private hardSkills: string[] = [];

  constructor() {
    this.reset();
  }

  reset(): this {
    this.name = "";
    this.role = "Developer";
    this.mainTool = "";
    this.expertise = "";
    this.yearsOfExperience = 0;
    return this;
  }

  setName(name: string): this {
    this.name = name;
    return this;
  }

  setRole(role: ITRole): this {
    this.role = role;
    return this;
  }

  setMainTool(mainTool: string): this {
    this.mainTool = mainTool;
    return this;
  }

  setExpertise(expertise: string): this {
    this.expertise = expertise;
    return this;
  }

  setYearsOfExperience(years: number): this {
    this.yearsOfExperience = years;
    return this;
  }

  addHardSkills(...skills: string[]): this {
    this.hardSkills.push(...skills);
    return this;
  }

  addSoftSkills(...skills: string[]): this {
    this.softSkills.push(...skills);
    return this;
  }

  build(): ITProfessional {
    // Валидация соответствия роли и основного инструмента
    const roleTools: Record<ITRole, string[]> = {
      Developer: ["Visual Studio Code", "IntelliJ IDEA", "PyCharm", "WebStorm"],
      Analyst: ["Youtrack", "Jira", "Confluence", "Miro", "Draw.io"],
      Tester: ["Postman", "Selenium", "JIRA", "TestRail", "JMeter"],
    };

    if (!roleTools[this.role].includes(this.mainTool)) {
      throw new Error(
        `${this.role} обычно использует инструменты: ${roleTools[this.role].join(", ")}. ` +
          `Вы указали: ${this.mainTool}`,
      );
    }

    return new ITProfessional(
      this.name,
      this.role,
      this.mainTool,
      this.expertise,
      this.yearsOfExperience,
      this.hardSkills.length ? this.hardSkills : undefined,
      this.softSkills.length ? this.softSkills : undefined,
    );
  }
}

// Создаем юнит разработчика через билдер
const developer = new ITProfessionalBuilder()
  .setName("Вика")
  .setRole("Developer")
  .setMainTool("Visual Studio Code")
  .setExpertise("Frontend")
  .setYearsOfExperience(2)
  .addHardSkills("JavaScript", "Angular", "TypeScript", "HTML", "CSS")
  .addSoftSkills(
    "Критическое мышление",
    "Работа в команде",
    "Быстро видит манго в столовой",
  )
  .build();

// Создаем юнит аналитика через билдер
const analyst = new ITProfessionalBuilder()
  .setName("Олег")
  .setRole("Analyst")
  .setMainTool("Youtrack")
  .setExpertise("System Analysis")
  .setYearsOfExperience(4)
  .addHardSkills("SQL", "PostgreSQL", "Power BI", "Excel", "UML")
  .build();

// Создаем юнит тестировщика через билдер
const tester = new ITProfessionalBuilder()
  .setName("Петя")
  .setRole("Tester")
  .setMainTool("Postman")
  .setExpertise("QA Automation")
  .setYearsOfExperience(3)
  .addSoftSkills(
    "Внимание к деталям",
    "Стрессоустойчивость",
    "Документирование",
  )
  .build();

// Пример с ошибкой валидации (для демонстрации)
try {
  const invalidDeveloper = new ITProfessionalBuilder()
    .setName("Иван")
    .setRole("Developer")
    .setMainTool("Photoshop") // Неподходящий инструмент для разработчика
    .setExpertise("Backend")
    .setYearsOfExperience(1)
    .addHardSkills("Java", "Spring")
    .build();
} catch (error: any) {
  console.log("Ошибка валидации в Builder:", error.message);
}

console.log(developer);
console.log(analyst);
console.log(tester);
