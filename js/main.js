fetch("js/data.json")
    .then(response => {
        if (!response.ok) throw new Error("Ошибка загрузки данных");
        return response.json();
    })
    .then(data => {

        // Шапка и подвал
        const navigation = [
            ["index.html", "Главная"],
            ["places.html", "Места"],
            ["history.html", "История"],
            ["culture.html", "Культура"],
            ["feedback.html", "Отзывы"],
            ["student.html", "Студент"]
        ];

        const currentPage = location.pathname.split("/").pop();

        document.getElementById("site-header").innerHTML =
            '<nav class="nav">' +
            '<a class="logo" href="index.html">LONDON</a>' +
            '<div class="menu">' +
            navigation.map(item =>
                `<a class="${item[0] === currentPage ? "active" : ""}" href="${item[0]}">${item[1]}</a>`
            ).join("") +
            '</div></nav>';

        document.getElementById("site-footer").innerHTML =
            '<p>Информационный сайт о Лондоне</p>';


        // Карточки
        function showCards(id, list, group) {
            const container = document.getElementById(id);
            if (!container) return;

            container.innerHTML = list
                .filter(item => group === undefined || item.group === group)
                .map(item => `
                    <article class="card">
                        ${item.image ? `<img src="${item.image}" alt="${item.name}">` : ""}
                        <div class="card-text">
                            <h3>${item.name}</h3>
                            <p>${item.description}</p>
                        </div>
                    </article>
                `).join("");
        }

        // Достопримечательности
        showCards("historical-places", data.places.slice(0, 4));
        showCards("cultural-places", data.places.slice(4, 8));

        // История
        for (let i = 1; i <= 3; i++) {
            showCards(`history-group-${i}`, data.historyCards, i);
        }

        // Культура
        for (let i = 1; i <= 4; i++) {
            showCards(`culture-group-${i}`, data.cultureCards, i);
        }


        // Информация о студенте
        const student = document.getElementById("student-info");

        if (student) {
            student.innerHTML = `
                <img src="${data.student.photo}" alt="Фото студента">
                <h3>${data.student.name}</h3>

                <p>Email:
                    <a href="mailto:${data.student.email}">
                        ${data.student.email}
                    </a>
                </p>

                <p>Контрольная 1:
                    <a href="${data.student.work1}" target="_blank" rel="noopener noreferrer">
                        ${data.student.work1}
                    </a>
                </p>

                <p>Контрольная 2:
                    <a href="${data.student.work2}" target="_blank" rel="noopener noreferrer">
                        ${data.student.work2}
                    </a>
                </p>
            `;
        }


        // Образовательная программа
        const program = document.getElementById("program-info");

        if (program) {
            program.innerHTML = `
                <h2>Образовательная программа</h2>
                <p>${data.program.name}</p>
                <p>${data.program.description}</p>
                <p>
                    <a href="${data.program.url}" target="_blank" rel="noopener noreferrer">
                        Страница программы
                    </a>
                </p>
            `;
        }


        // Руководитель и менеджер
        const staff = document.getElementById("staff-info");

        if (staff) {
            staff.innerHTML = data.staff.map(person => `
                <article class="person">
                    <img src="${person.photo}" alt="${person.name}">
                    <h3>${person.name}</h3>
                    <p>${person.role}</p>

                    <p>Email:
                        <a href="mailto:${person.email}">
                            ${person.email}
                        </a>
                    </p>

                    <p>
                        <a href="${person.page}" target="_blank" rel="noopener noreferrer">
                            Страница сотрудника
                        </a>
                    </p>
                </article>
            `).join("");
        }

    })
    .catch(error => console.error("Ошибка загрузки данных:", error));