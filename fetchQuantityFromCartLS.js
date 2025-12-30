import { getCartProductFromLS } from "./getCartProductFromLS"

export const fetchQuantityFromCartLS = (id, price) => {
    let cartProducts = getCartProductFromLS();

    let existingProduct = cartProducts.find((curProd) => curProd.id === id);
    let quantity = 1;

    if(existingProduct){
        quantity = existingProduct.quantity;
        price = `£${existingProduct.price.toFixed(2)}`;

    }

    return{quantity, price}
};

