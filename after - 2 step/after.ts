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

  // МОДУЛИ НАВЫКОВ

  addFrontendSkills(): this {
    this.hardSkills.push("JavaScript", "TypeScript", "HTML", "CSS", "React");
    return this;
  }

  addBackendSkills(): this {
    this.hardSkills.push("JavaScript", "TypeScript", "Node.js");
    return this;
  }

  addQaAutomationSkills(): this {
    this.hardSkills.push("Selenium", "Cypress", "JUnit");
    return this;
  }

  addAnalystSkills(): this {
    this.hardSkills.push("SQL", "UML", "Power BI");
    return this;
  }

  ////////////////////////////////////////////////////////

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

// СБОРКА СПЕЦИАЛИСТОВ

// Обычный разработчик
const developer = new ITProfessionalBuilder()
  .setName("Вика")
  .setRole("Developer")
  .setMainTool("Visual Studio Code")
  .setExpertise("Frontend")
  .setYearsOfExperience(2)
  .addFrontendSkills()
  .addSoftSkills("Работа в команде", "Критическое мышление")
  .build();

// Гибрид: Developer + QA Automation
const hybridDeveloper = new ITProfessionalBuilder()
  .setName("Аня")
  .setRole("Developer")
  .setMainTool("Visual Studio Code")
  .setExpertise("Frontend")
  .setYearsOfExperience(3)
  .addFrontendSkills()
  .addQaAutomationSkills()
  .addSoftSkills("Ответственность", "Командная работа")
  .build();

// Гибрид: Analyst + QA
const hybridAnalyst = new ITProfessionalBuilder()
  .setName("Игорь")
  .setRole("Analyst")
  .setMainTool("Youtrack")
  .setExpertise("System Analysis")
  .setYearsOfExperience(5)
  .addAnalystSkills()
  .addQaAutomationSkills()
  .build();

//ДОБАВИМ addBackendSkills чтобы создать фуллстек разработчика

const fullstack = new ITProfessionalBuilder()
  .setName("Андрей")
  .setRole("Developer")
  .setMainTool("Visual Studio Code")
  .setExpertise("Fullstack")
  .addFrontendSkills()
  .addBackendSkills()
  .setYearsOfExperience(5)
  .build();

console.log(developer);
console.log(hybridDeveloper);
console.log(hybridAnalyst);

// СБОРКА СПЕЦИАЛИСТОВ из заготовок

const baseFrontendDeveloper = new ITProfessionalBuilder()
  .setRole("Developer")
  .setMainTool("Visual Studio Code")
  .setExpertise("Frontend")
  .addFrontendSkills();

// СОБИРАЕМ ДЖУНА И СЕНЬЕРА ФРОНТЕНД-РАЗРАБОТКИ

const juniorDev = baseFrontendDeveloper
  .setName("Аня")
  .setYearsOfExperience(1)
  .build();

const seniorDev = baseFrontendDeveloper
  .setName("Максим")
  .setYearsOfExperience(8)
  .build();

const hybridDev = baseFrontendDeveloper
  .setName("Леонид")
  .setYearsOfExperience(4)
  .addQaAutomationSkills()
  .build();

// МАССОВАЯ СБОРКА СПЕЦИАЛИСТОВ

const baseTester = new ITProfessionalBuilder()
  .setRole("Tester")
  .setMainTool("Postman")
  .setExpertise("QA")
  .addQaAutomationSkills();

const team = [
  baseTester.setName("Айгуль").setYearsOfExperience(2).build(),
  baseTester.setName("Кирилл").setYearsOfExperience(3).build(),
  baseTester.setName("Борис").setYearsOfExperience(1).build(),
];

console.log(team);
