import { getCartProductFromLS } from "./getCartProductFromLS";
import { showToast } from "./showToast";
import { updateCartValue } from "./updateCartValue";

getCartProductFromLS()

export const addToCart = (event, id, stock)=>{

    let arrLOcalStorageProduct = getCartProductFromLS()

    const currentProdElem = document.querySelector(`#card${id}`);
    
    let quantity = currentProdElem.querySelector(".productQuantity").innerText;

    let price = currentProdElem.querySelector(".productPrice").innerText;

    // console.log(quantity, price);
    price = price.replace("£", "");


    let existingProd = arrLOcalStorageProduct.find((currProd) => currProd.id === id)

    if(existingProd && quantity > 1){
        quantity = Number(existingProd.quantity) + Number(quantity); 
        price = Number(price * quantity);
        let updatedCart = {id, quantity, price};
        updatedCart = arrLOcalStorageProduct.map((currProd)=>{
            return currProd.id === id ? updatedCart : currProd;
        });
        // console.log(updatedCart);
        
        localStorage.setItem("cartProductLS", JSON.stringify(updatedCart));

        showToast("add", id);


    };

    if(existingProd){
        return false;
    }

    price = Number(price * quantity);
    quantity = Number(quantity)

    arrLOcalStorageProduct.push({id, quantity, price});

    localStorage.setItem("cartProductLS", JSON.stringify(arrLOcalStorageProduct));

    updateCartValue(arrLOcalStorageProduct)

    showToast("add", id);


};