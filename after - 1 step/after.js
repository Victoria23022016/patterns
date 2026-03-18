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
// Пример разработчика
var developer = new ITProfessionalBuilder()
    .setName("Вика")
    .setRole("Developer")
    .setMainTool("Visual Studio Code")
    .setExpertise("Frontend")
    .setYearsOfExperience(2)
    .addHardSkills("JavaScript", "Angular", "TypeScript", "HTML", "CSS")
    .addSoftSkills("Критическое мышление", "Работа в команде", "Быстро видит манго в столовой")
    .build();
// Пример аналитика
var analyst = new ITProfessionalBuilder()
    .setName("Олег")
    .setRole("Analyst")
    .setMainTool("Youtrack")
    .setExpertise("System Analysis")
    .setYearsOfExperience(4)
    .addHardSkills("SQL", "PostgreSQL", "Power BI", "Excel", "UML")
    .build();
// Пример тестировщика (исправлена экспертиза)
var tester = new ITProfessionalBuilder()
    .setName("Петя")
    .setRole("Tester")
    .setMainTool("Postman")
    .setExpertise("QA Automation")
    .setYearsOfExperience(3)
    .addSoftSkills("Внимание к деталям", "Стрессоустойчивость", "Документирование")
    .build();
// Пример с ошибкой валидации (для демонстрации)
try {
    var invalidDeveloper = new ITProfessionalBuilder()
        .setName("Иван")
        .setRole("Developer")
        .setMainTool("Photoshop") // Неподходящий инструмент для разработчика
        .setExpertise("Backend")
        .setYearsOfExperience(1)
        .addHardSkills("Java", "Spring")
        .build();
}
catch (error) {
    console.log("Ошибка валидации в Builder:", error.message);
}
console.log(developer);
console.log(analyst);
console.log(tester);
