import { FoodProduct } from './foodProduct.js';

const item1 = new FoodProduct('Пиво тёмное', 1.5, true, true);
const item2 = new FoodProduct('Пиво светлое', 0.5, false, false);

const products = [item1, item2];

products.forEach(product => {
    product.show();
});