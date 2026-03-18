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

// Создаем билдер для IT-специалиста
class ITProfessionalBuilder {
  private name!: string;
  private role!: ITRole;
  private mainTool!: string;
  private expertise!: string;
  private yearsOfExperience!: number;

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

  build(): ITProfessional {
    return new ITProfessional(
      this.name,
      this.role,
      this.mainTool,
      this.expertise,
      this.yearsOfExperience,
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
  .build();

// Создаем юнит аналитика через билдер
const analyst = new ITProfessionalBuilder()
  .setName("Олег")
  .setRole("Analyst")
  .setMainTool("Youtrack")
  .setExpertise("System Analysis")
  .setYearsOfExperience(4)
  .build();

// Создаем юнит тестировщика через билдер
const tester = new ITProfessionalBuilder()
  .setName("Петя")
  .setRole("Tester")
  .setMainTool("Postman")
  .setExpertise("QA Automation")
  .setYearsOfExperience(3)
  .build();

console.log(developer);
console.log(analyst);
console.log(tester);
