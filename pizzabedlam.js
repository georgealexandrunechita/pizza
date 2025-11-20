class Ingredient {
    constructor(name, price) {
        this.name = name.toUpperCase();
        this.price = price;
    }
}

class Pizza {
    constructor(name, initialPrice, ingredients = []) {
        this.name = name.toUpperCase();
        this.initialPrice = initialPrice;
        this.ingredients = ingredients;
        this.extras = [];
    }

    addExtra(extra) {
        this.extras.push(extra);
    }

    calculatePrice() {
        let extrasTotal = 0;
        for (const extra of this.extras) {
            extrasTotal += extra.price;
        }
        return Number((this.initialPrice + extrasTotal).toFixed(2));
    }

    generateReceipt() {
        let receipt = `${this.name} ${this.initialPrice.toFixed(2)}€\n`;
        for (const extra of this.extras) {
            receipt += `+ ${extra.name} ${extra.price.toFixed(2)}€\n`;
        }

        receipt += " ---------------\n";
        receipt += `TOTAL ${this.calculatePrice().toFixed(2)}€`;

        return receipt;
    }
}

const cheese = new Ingredient("Extra Cheese", 0.90);
const anchovies = new Ingredient("Anchovies", 2.20);

const pizza = new Pizza("Prosciuto e Funghi", 12.50);
pizza.addExtra(cheese);
pizza.addExtra(anchovies);

console.log(pizza.generateReceipt());