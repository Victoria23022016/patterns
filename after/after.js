// Создаем класс для IT-специалиста
var ITProfessional = /** @class */ (function () {
    function ITProfessional(name, role, mainTool, expertise, yearsOfExperience, softSkills, hardSkills) {
        this.name = name;
        this.role = role;
        this.mainTool = mainTool;
        this.expertise = expertise;
        this.yearsOfExperience = yearsOfExperience;
        this.softSkills = softSkills;
        this.hardSkills = hardSkills;
    }
    return ITProfessional;
}());
// Создаем билдер для IT-специалиста
var ITProfessionalBuilder = /** @class */ (function () {
    function ITProfessionalBuilder() {
        this.yearsOfExperience = 0;
        this.softSkills = [];
        this.hardSkills = [];
    }
    ITProfessionalBuilder.prototype.setName = function (name) {
        this.name = name;
        return this;
    };
    ITProfessionalBuilder.prototype.setRole = function (role) {
        this.role = role;
        return this;
    };
    ITProfessionalBuilder.prototype.setMainTool = function (mainTool) {
        this.mainTool = mainTool;
        return this;
    };
    ITProfessionalBuilder.prototype.setExpertise = function (expertise) {
        this.expertise = expertise;
        return this;
    };
    ITProfessionalBuilder.prototype.setYearsOfExperience = function (years) {
        this.yearsOfExperience = years;
        return this;
    };
    ITProfessionalBuilder.prototype.addSoftSkill = function (skill) {
        this.softSkills.push(skill);
        return this;
    };
    ITProfessionalBuilder.prototype.addHardSkill = function (skill) {
        this.hardSkills.push(skill);
        return this;
    };
    ITProfessionalBuilder.prototype.build = function () {
        return new ITProfessional(this.name, this.role, this.mainTool, this.expertise, this.yearsOfExperience, this.softSkills, this.hardSkills);
    };
    return ITProfessionalBuilder;
}());
// Пример создания разработчика через билдер
var developer = new ITProfessionalBuilder()
    .setName("Вика")
    .setRole("Developer")
    .setMainTool("Visual Studio Code")
    .setExpertise("Frontend")
    .setYearsOfExperience(2)
    .addSoftSkill("Критическое мышление")
    .addSoftSkill("Работа в команде")
    .addSoftSkill("Быстро видит манго в столовой")
    .addHardSkill("JavaScript")
    .addHardSkill("Angular")
    .addHardSkill("TypeScript")
    .addHardSkill("HTML")
    .addHardSkill("CSS")
    .build();
// Пример создания аналитика
var analyst = new ITProfessionalBuilder()
    .setName("Олег")
    .setRole("Analyst")
    .setMainTool("Youtrack")
    .setExpertise("System Analysis")
    .setYearsOfExperience(4)
    .addSoftSkill("Коммуникабельность")
    .addSoftSkill("Системное мышление")
    .addSoftSkill("Хороший игрок в кикер")
    .addHardSkill("SQL")
    .addHardSkill("PostgreSQL")
    .addHardSkill("Power BI")
    .addHardSkill("Excel")
    .addHardSkill("UML")
    .build();
// Пример создания тестировщика
var tester = new ITProfessionalBuilder()
    .setName("Петя")
    .setRole("Tester")
    .setMainTool("Postman")
    .setExpertise("QA Automation")
    .setYearsOfExperience(3)
    .addSoftSkill("Внимание к деталям")
    .addSoftSkill("Стрессоустойчивость")
    .addSoftSkill("Документирование")
    .addHardSkill("TestNG")
    .addHardSkill("Selenium")
    .addHardSkill("Cypress")
    .addHardSkill("JUnit")
    .addHardSkill("Allure")
    .build();
console.log(developer);
console.log(analyst);
console.log(tester);
