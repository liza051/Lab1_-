import { FirstDialog } from "./module1/dialog1.js";
import { SecondDialog } from "./module1/dialog2.js";

export class Work1 {
    constructor(resultElement) {
        this.resultElement = resultElement;
    }

    start() {
        this.showFirstDialog();
    }

    showFirstDialog() {
        const dialog = new FirstDialog(
            () => this.showSecondDialog(),
            () => {
                this.resultElement.textContent = "Роботу 1 скасовано.";
            }
        );

        dialog.show();
    }

    showSecondDialog() {
        const dialog = new SecondDialog(
            () => this.showFirstDialog(),
            () => {
                this.resultElement.textContent = "Ви підтвердили виконання Роботи 1.";
            },
            () => {
                this.resultElement.textContent = "Роботу 1 скасовано.";
            }
        );

        dialog.show();
    }
}