export class FirstDialog {
    constructor(onNext, onCancel) {
        this.onNext = onNext;
        this.onCancel = onCancel;
        this.element = null;
    }

    show() {
        this.element = document.createElement("div");
        this.element.className = "dialog-overlay";

        this.element.innerHTML = `
            <div class="dialog">
                <h2>Перше діалогове вікно</h2>
                <p>Натисніть «Далі», щоб перейти до наступного вікна.</p>
                <div class="dialog-buttons">
                    <button id="nextButton">Далі</button>
                    <button id="cancelButton">Скасувати</button>
                </div>
            </div>
        `;

        document.body.appendChild(this.element);

        this.element.querySelector("#nextButton")
            .addEventListener("click", () => {
                this.close();
                this.onNext();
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