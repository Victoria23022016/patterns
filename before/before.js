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
// Создаем пример разработчика
var developer = new ITProfessional("Иван Петров", "Developer", "Visual Studio Code", "Frontend Development", 2, ["Критическое мышление", "Работа в команде", "Хороший игрок в кикер"], ["JavaScript", "Angular", "TypeScript", "HTML", "CSS"]);
// Создаем пример аналитика
var analyst = new ITProfessional("Анна Сидорова", "Analyst", "Youtrack", "System Analysis", 4, ["Коммуникабельность", "Системное мышление", "Быстро видит манго в столовой"], ["SQL", "PostgreSQL", "Power BI", "Excel", "UML"]);
// Создаем пример тестировщика
var tester = new ITProfessional("Петр Иванов", "Tester", "Postman", "QA Automation", 3, ["Внимание к деталям", "Стрессоустойчивость", "Документирование"], ["TestNG", "Selenium", "Cypress", "JUnit", "Allure"]);
// Выводим результаты
console.log(developer);
console.log(analyst);
console.log(tester);
