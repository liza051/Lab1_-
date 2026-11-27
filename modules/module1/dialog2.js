export class SecondDialog {
    constructor(onBack, onYes, onCancel) {
        this.onBack = onBack;
        this.onYes = onYes;
        this.onCancel = onCancel;
        this.element = null;
    }

    show() {
        this.element = document.createElement("div");
        this.element.className = "dialog-overlay";

        this.element.innerHTML = `
            <div class="dialog">
                <h2>Друге діалогове вікно</h2>
                <p>Оберіть одну з доступних дій.</p>

                <div class="dialog-buttons">
                    <button id="backButton">Назад</button>
                    <button id="yesButton">Так</button>
                    <button id="cancelButton">Скасувати</button>
                </div>
            </div>
        `;

        document.body.appendChild(this.element);

        this.element.querySelector("#backButton")
            .addEventListener("click", () => {
                this.close();
                this.onBack();
            });

        this.element.querySelector("#yesButton")
            .addEventListener("click", () => {
                this.close();
                this.onYes();
            });

        this.element.querySelector("#cancelButton")
            .addEventListener("click", () => {
                this.close();
                this.onCancel();
            });
    }

    close() {
        if (this.element) {
            this.element.remove();
            this.element = null;
        }
    }
}