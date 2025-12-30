import { Product } from './product.js';

export class FoodProduct extends Product {
    constructor(name, price, inStock, isFresh) {
        super(name, price, inStock);
        this._isFresh = isFresh;
    }

    get isFresh() {
        return this._isFresh;
    }

    set isFresh(value) {
        this._isFresh = value;
    }

    show() {
        console.log(`Name: ${this._name}, Price: ${this._price}, In Stock: ${this._inStock}, Is Fresh: ${this._isFresh}`);
    }

    static clone(obj) {
        return new FoodProduct(obj.name, obj.price, obj.inStock, obj.isFresh);
    }
}