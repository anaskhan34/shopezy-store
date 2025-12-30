const cartValue = document.querySelector("#cartValue")

export const updateCartValue = (cartProducts)=>{
    // console.log(cartProducts);
    return (cartValue.innerHTML = `<i class="fa-solid fa-cart-shopping"> ${cartProducts.length} </i>`);
    
};