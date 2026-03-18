// Создаем класс для IT-специалиста
var ITProfessional = /** @class */ (function () {
    function ITProfessional(name, role, mainTool, expertise, yearsOfExperience, hardSkills, softSkills) {
        this.name = name;
        this.role = role;
        this.mainTool = mainTool;
        this.expertise = expertise;
        this.yearsOfExperience = yearsOfExperience;
        this.hardSkills = hardSkills;
        this.softSkills = softSkills;
    }
    return ITProfessional;
}());
// Создаем билдер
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
    ITProfessionalBuilder.prototype.addHardSkills = function () {
        var _a;
        var skills = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            skills[_i] = arguments[_i];
        }
        (_a = this.hardSkills).push.apply(_a, skills);
        return this;
    };
    ITProfessionalBuilder.prototype.addSoftSkills = function () {
        var _a;
        var skills = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            skills[_i] = arguments[_i];
        }
        (_a = this.softSkills).push.apply(_a, skills);
        return this;
    };
    // МОДУЛИ НАВЫКОВ (кирпичики)
    ITProfessionalBuilder.prototype.addFrontendSkills = function () {
        this.hardSkills.push("JavaScript", "TypeScript", "HTML", "CSS", "React");
        return this;
    };
    ITProfessionalBuilder.prototype.addBackendSkills = function () {
        this.hardSkills.push("JavaScript", "TypeScript", "Node.js");
        return this;
    };
    ITProfessionalBuilder.prototype.addQaAutomationSkills = function () {
        this.hardSkills.push("Selenium", "Cypress", "JUnit");
        return this;
    };
    ITProfessionalBuilder.prototype.addAnalystSkills = function () {
        this.hardSkills.push("SQL", "UML", "Power BI");
        return this;
    };
    ////////////////////////////////////////////////////////
    ITProfessionalBuilder.prototype.build = function () {
        // Валидация соответствия роли и основного инструмента
        var roleTools = {
            Developer: ["Visual Studio Code", "IntelliJ IDEA", "PyCharm", "WebStorm"],
            Analyst: ["Youtrack", "Jira", "Confluence", "Miro", "Draw.io"],
            Tester: ["Postman", "Selenium", "JIRA", "TestRail", "JMeter"],
        };
        if (!roleTools[this.role].includes(this.mainTool)) {
            throw new Error("".concat(this.role, " \u043E\u0431\u044B\u0447\u043D\u043E \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B: ").concat(roleTools[this.role].join(", "), ". ") +
                "\u0412\u044B \u0443\u043A\u0430\u0437\u0430\u043B\u0438: ".concat(this.mainTool));
        }
        return new ITProfessional(this.name, this.role, this.mainTool, this.expertise, this.yearsOfExperience, this.hardSkills.length ? this.hardSkills : undefined, this.softSkills.length ? this.softSkills : undefined);
    };
    return ITProfessionalBuilder;
}());
// СБОРКА СПЕЦИАЛИСТОВ
// Обычный разработчик
var developer = new ITProfessionalBuilder()
    .setName("Вика")
    .setRole("Developer")
    .setMainTool("Visual Studio Code")
    .setExpertise("Frontend")
    .setYearsOfExperience(2)
    .addFrontendSkills()
    .addSoftSkills("Работа в команде", "Критическое мышление")
    .build();
// Гибрид: Developer + QA Automation
var hybridDeveloper = new ITProfessionalBuilder()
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
var hybridAnalyst = new ITProfessionalBuilder()
    .setName("Игорь")
    .setRole("Analyst")
    .setMainTool("Youtrack")
    .setExpertise("System Analysis")
    .setYearsOfExperience(5)
    .addAnalystSkills()
    .addQaAutomationSkills()
    .build();
//ДОБАВИМ addBackendSkills чтобы создать фуллстек разработчика
var fullstack = new ITProfessionalBuilder()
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
var baseFrontendDeveloper = new ITProfessionalBuilder()
    .setRole("Developer")
    .setMainTool("Visual Studio Code")
    .setExpertise("Frontend")
    .addFrontendSkills();
// СОБИРАЕМ ДЖУНА И СЕНЬЕРА ФРОНТЕНД-РАЗРАБОТКИ
var juniorDev = baseFrontendDeveloper
    .setName("Аня")
    .setYearsOfExperience(1)
    .build();
var seniorDev = baseFrontendDeveloper
    .setName("Максим")
    .setYearsOfExperience(8)
    .build();
var hybridDev = baseFrontendDeveloper
    .setName("Леонид")
    .setYearsOfExperience(4)
    .addQaAutomationSkills()
    .build();
// МАССОВАЯ СБОРКА СПЕЦИАЛИСТОВ
var baseTester = new ITProfessionalBuilder()
    .setRole("Tester")
    .setMainTool("Postman")
    .setExpertise("QA")
    .addQaAutomationSkills();
var team = [
    baseTester.setName("Айгуль").setYearsOfExperience(2).build(),
    baseTester.setName("Кирилл").setYearsOfExperience(3).build(),
    baseTester.setName("Борис").setYearsOfExperience(1).build(),
];
console.log(team);
