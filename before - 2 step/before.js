var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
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
        // ВАЛИДАЦИЯ: соответствие роли и основного инструмента
        var roleTools = {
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
            throw new Error("".concat(role, " \u043E\u0431\u044B\u0447\u043D\u043E \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B: ").concat(roleTools[role].join(", "), ". ") +
                "\u0412\u044B \u0443\u043A\u0430\u0437\u0430\u043B\u0438: ".concat(mainTool));
        }
    }
    return ITProfessional;
}());
// МОДУЛИ НАВЫКОВ
function frontendSkills() {
    return ["JavaScript", "TypeScript", "HTML", "CSS", "React"];
}
function qaAutomationSkills() {
    return ["Selenium", "Cypress", "JUnit"];
}
function analystSkills() {
    return ["SQL", "UML", "Power BI"];
}
// СОЗДАНИЕ ГИБРИДНОГО СПЕЦИАЛИСТА
// Developer + QA Automation
var hybridDeveloper = new ITProfessional("Аня", "Developer", "Visual Studio Code", "Frontend", 3, __spreadArray(__spreadArray([], frontendSkills(), true), qaAutomationSkills(), true), ["Работа в команде", "Ответственность"]);
// Analyst + QA
var hybridAnalyst = new ITProfessional("Игорь", "Analyst", "Youtrack", "System Analysis", 5, __spreadArray(__spreadArray([], analystSkills(), true), qaAutomationSkills(), true), ["Коммуникабельность", "Аналитическое мышление"]);
console.log(hybridDeveloper);
console.log(hybridAnalyst);
// МАССОВАЯ СБОРКА СПЕЦИАЛИСТОВ
var team = [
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
