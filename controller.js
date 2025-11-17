// сontroller — зв'язує Model та View
const Controller = (function() {
    // посилання на елементи DOM (View)
    const DOM = {
        fullName: document.getElementById("fullName"),
        description: document.getElementById("description"),
        contacts: document.getElementById("contacts"),
        educationList: document.getElementById("educationList"),
        experienceList: document.getElementById("experienceList")
    };

    // відображення всіх даних
    function render() {
        // основна інформація
        DOM.fullName.innerHTML = `${Model.lecturer.fullName}<br><span style="font-weight:normal;font-size:0.9em;">${Model.lecturer.position}</span>`;
        DOM.description.textContent = Model.lecturer.description;
        DOM.contacts.innerHTML = `Електронна пошта: ${Model.lecturer.email}<br>Номер телефону: ${Model.lecturer.phone}`;

        // освіта
        DOM.educationList.innerHTML = "";
        Model.education.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            DOM.educationList.appendChild(li);
        });

        // досвід
        DOM.experienceList.innerHTML = "";
        Model.experience.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            DOM.experienceList.appendChild(li);
        });
    }

    // публічний метод ініціалізації
    return {
        init: function() {
            console.log("MVC-додаток запущено. Автор: Маценко");
            render();
        }
    };
})();