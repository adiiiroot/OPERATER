document.addEventListener("DOMContentLoaded", () => {
  const products = [
    { id: 1, name: "product-1", price: 29.99 },
    { id: 2, name: "product-2", price: 19.99 },
    { id: 3, name: "product-3", price: 59.99 }
  ];

  const cart = [];
  const productList = document.getElementById("product-list");
  const cartItems = document.getElementById("cart-items");
  const emptyCartMessage = document.getElementById("empty-cart");
  const cartTotal = document.getElementById("cart-total");
  const totalPrice = document.getElementById("total-price");
  const checkoutBtn = document.getElementById("checkout-btn");

    products.forEach(product =>{
        const productdiv=document.createElement('div');
        productdiv.classList.add("product-card");
        productdiv.innerHTML = `
        <span>${product.name} - $${product.price.toFixed(2)}</span>
        <button data-id=${product.id}>add to cart</button>
        `;
        productList.appendChild(productdiv);
    


        


        


    });



    productList.addEventListener("click",(e)=>{
        if(e.target.tagName=="BUTTON"){
            const productid=parseInt(e.target.getAttribute("data-id"));
            const product= products.find(p=> p.id === productid);
            addtoCart(product);
                
        }


    });
    function addtoCart(product){
        cart.push(product);
        
        rendercart();

        
    }
    function rendercart(){
        cartItems.innerText="";
        let totalprice=0;
        if(cart.length>0){
            emptyCartMessage.classList.add("hidden");
            cartTotal.classList.remove("hidden");
            cart.forEach((item,index)=>{
                totalprice+=item.price;
                const cartItem=document.createElement('div');
                cartItem.innerHTML=
                `${item.name}-${item.price.toFixed(2)}`; 

                cartItems.appendChild(cartItem);

                
            })
            totalPrice.textContent=`$${totalprice.toFixed(2)}`;




        }else{
            emptyCartMessage.classList.remove("hidden");
            totalPrice.textContent=`$${totalprice.toFixed(2)}`;
        }
        
    }


    checkoutBtn.addEventListener("click",()=>{
        cart.length=0;
        alert("ckeckout sucessfully");
    })

    

    

        
        
    



});