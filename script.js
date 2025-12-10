
function printTask(title, content) {
    const output = document.getElementById('output');
    
    const taskHeader = document.createElement('h2');
    taskHeader.textContent = title;
    
    const taskContent = document.createElement('div');
    taskContent.className = 'result';
    taskContent.innerHTML = content;
    
    output.appendChild(taskHeader);
    output.appendChild(taskContent);
}

function task1() {
    let d = new Date(2021, 1, 20, 3, 12);
    
    printTask("Завдання №1: Створення дати", 
        `Створена дата: ${d.toLocaleString('uk-UA')} <br>
         <span class="note">(Об'єкт: ${d})</span>`
    );
}

function getWeekDay(date) {
    const days = ['НД', 'ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ'];
    return days[date.getDay()];
}

function task2() {
    let date = new Date(2012, 0, 3); 
    let result = getWeekDay(date);
    
    printTask("Завдання №2: День тижня", 
        `Дата: 03.01.2012 <br>
         День тижня: <strong>${result}</strong>`
    );
}

function getLastDayOfMonth(year, month) {
    let date = new Date(year, month + 1, 0);
    return date.getDate();
}

function task3_LastDay() {
    let year = 2020;
    let month = 1; 
    let lastDay = getLastDayOfMonth(year, month);
    
    printTask("Завдання №3 (а): Останній день місяця", 
        `Рік: ${year}, Місяць: ${month} (Лютий) <br>
         Останній день: <strong>${lastDay}</strong> <br>
         <span class="note">(2020 рік - високосний)</span>`
    );
}

function getSecondsToTomorrow() {
    let now = new Date();
    let tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    let diff = tomorrow - now;
    return Math.round(diff / 1000);
}

function task3_Seconds() {
    let seconds = getSecondsToTomorrow();
    
    printTask("Завдання №3 (б): Секунди до завтра", 
        `Поточний час: ${new Date().toLocaleTimeString()} <br>
         Секунд до завтра: <strong>${seconds}</strong>`
    );
}

function formatDate(date) {
    let diff = new Date() - date; 

    if (diff < 1000) {
        return "прямо зараз";
    }

    let sec = Math.floor(diff / 1000);
    if (sec < 60) {
        return `${sec} сек. назад`;
    }

    let min = Math.floor(diff / 60000);
    if (min < 60) {
        return `${min} хв. назад`;
    }

    let d = date;
    let day = d.getDate() < 10 ? '0' + d.getDate() : d.getDate();
    let month = (d.getMonth() + 1) < 10 ? '0' + (d.getMonth() + 1) : (d.getMonth() + 1);
    let year = d.getFullYear().toString().slice(-2);
    let hours = d.getHours() < 10 ? '0' + d.getHours() : d.getHours();
    let minutes = d.getMinutes() < 10 ? '0' + d.getMinutes() : d.getMinutes();

    return `${day}.${month}.${year} ${hours}:${minutes}`;
}

function task4() {
    let d1 = new Date(new Date - 1);
    let d2 = new Date(new Date - 30 * 1000);
    let d3 = new Date(new Date - 5 * 60 * 1000);
    let d4 = new Date(new Date - 86400 * 1000); 

    let outputHTML = `
        1. (new Date - 1ms): <strong>${formatDate(d1)}</strong> <br>
        2. (30 сек назад): <strong>${formatDate(d2)}</strong> <br>
        3. (5 хв назад): <strong>${formatDate(d3)}</strong> <br>
        4. (Вчора): <strong>${formatDate(d4)}</strong>
    `;

    printTask("Завдання №4: Форматування дати", outputHTML);
}

task1();
task2();
task3_LastDay();
task3_Seconds();
task4();