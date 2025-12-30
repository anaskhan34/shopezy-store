import { getCartProductFromLS } from "./getCartProductFromLS";

let productSubTotal = document.querySelector(".productSubTotal");
let productFinalTotal = document.querySelector(".productFinalTotal");


export const updateCartProductTotal = () => {
    let localCartProduct = getCartProductFromLS ();
    let initialValue = 0;
    let totalProductValue = localCartProduct.reduce((accum, currElem) => {
        let totalPrice = parseInt(currElem.price.toFixed(2)) || 0;
        return accum + totalPrice;

    }, initialValue)
    // console.log(totalProductValue);

    productSubTotal.textContent = `£${totalProductValue}`
    productFinalTotal.textContent = `£${totalProductValue + 1.1}`

    
}
