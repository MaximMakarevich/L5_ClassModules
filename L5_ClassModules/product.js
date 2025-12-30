export class Product {
    constructor(name, price, inStock) {
        this._name = name;
        this._price = price;
        this._inStock = inStock;
    }

    get name() {
        return this._name;
    }

    set name(value) {
        this._name = value;
    }

    get price() {
        return this._price;
    }

    set price(value) {
        this._price = value;
    }

    get inStock() {
        return this._inStock;
    }

    set inStock(value) {
        this._inStock = value;
    }

    #checkAvailability() {
        this._inStock = true;
    }

    show() {
        console.log(`Name: ${this._name}, Price: ${this._price}, In Stock: ${this._inStock}`);
    }

    delete() {
        Object.keys(this).forEach(key => delete this[key]);
        this.show = undefined;
        this.copy = undefined;
        this.delete = undefined;
    }

    copy() {
        return this;
    }

    static clone(obj) {
        return new Product(obj.name, obj.price, obj.inStock);
    }
}