export class Work2 {
    constructor(resultElement) {
        this.resultElement = resultElement;

        // Список навчальних груп
        this.groups = [
    "ІМ-51",
    "ІМ-52",
    "ІМ-53",
    "ІМ-54",
    "ІМ-55",
    "ІМ-О51"
];

        this.element = null;
    }

    start() {
        this.element = document.createElement("div");
        this.element.className = "dialog-overlay";

        const options = this.groups
            .map(group => `<option value="${group}">${group}</option>`)
            .join("");

        this.element.innerHTML = `
            <div class="dialog">
                <h2>Вибір навчальної групи</h2>
                <p>Оберіть свою групу зі списку:</p>

                <select id="groupList" size="5">
                    ${options}
                </select>

                <div class="dialog-buttons">
                    <button id="yesButton">Так</button>
                    <button id="cancelButton">Скасувати</button>
                </div>
            </div>
        `;

        document.body.appendChild(this.element);

        this.element.querySelector("#yesButton")
            .addEventListener("click", () => {
                const selectedGroup = this.element
                    .querySelector("#groupList").value;

                if (!selectedGroup) {
                    alert("Будь ласка, оберіть групу.");
                    return;
                }

                this.resultElement.textContent =
                    `Ви обрали групу: ${selectedGroup}`;

                this.close();
            });

        this.element.querySelector("#cancelButton")
            .addEventListener("click", () => {
                this.resultElement.textContent =
                    "Вибір групи скасовано.";

                this.close();
            });
    }

    close() {
        if (this.element) {
            this.element.remove();
            this.element = null;
        }
    }
}