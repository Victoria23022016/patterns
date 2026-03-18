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
        // Валидация соответствия роли и основного инструмента
        var roleTools = {
            Developer: ["Visual Studio Code", "IntelliJ IDEA", "PyCharm", "WebStorm"],
            Analyst: ["Youtrack", "Jira", "Confluence", "Miro", "Draw.io"],
            Tester: ["Postman", "Selenium", "JIRA", "TestRail", "JMeter"],
        };
        if (!roleTools[role].includes(mainTool)) {
            throw new Error("".concat(role, " \u043E\u0431\u044B\u0447\u043D\u043E \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B: ").concat(roleTools[role].join(", "), ". ") +
                "\u0412\u044B \u0443\u043A\u0430\u0437\u0430\u043B\u0438: ".concat(mainTool));
        }
    }
    return ITProfessional;
}());
// Создаем пример разработчика
var developer = new ITProfessional("Вика", "Developer", "Visual Studio Code", "Frontend", 2, ["JavaScript", "Angular", "TypeScript", "HTML", "CSS"], ["Критическое мышление", "Работа в команде", "Быстро видит манго в столовой"]);
// Создаем пример аналитика
var analyst = new ITProfessional("Олег", "Analyst", "Youtrack", "System Analysis", 4, ["SQL", "PostgreSQL", "Power BI", "Excel", "UML"]);
// Создаем пример тестировщика
var tester = new ITProfessional("Петя", "Tester", "Postman", "QA Automation", 3, undefined, ["Внимание к деталям", "Стрессоустойчивость", "Документирование"]);
// Выводим результаты
console.log(developer);
console.log(analyst);
console.log(tester);
// Пример с ошибкой валидации (можно добавить для демонстрации в презентации)
try {
    var invalidTester = new ITProfessional("Мария", "Tester", "Photoshop", // Неподходящий инструмент для тестировщика
    "QA Manual", 1, ["Тест-кейсы", "Баг-репорты"]);
}
catch (error) {
    console.log("Ошибка валидации:", error.message);
    // Выведет: "Tester обычно использует инструменты: Postman, Selenium, JIRA, TestRail, JMeter. Вы указали: Photoshop"
}
