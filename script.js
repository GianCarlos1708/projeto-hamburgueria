const menu = document.getElementById("menu")
const cartBtn = document.getElementById("cart-btn")
const cartModal = document.getElementById("cart-modal")
const cartItemscotainer = document.getElementById("cart-items")
const cartTotal = document.getElementById("cart-total")
const checkoutbtn = document.getElementById("checkout-btn")
const closeModalbtn = document.getElementById("close-modal-btn")
const cartCounter = document.getElementById("cart-count")
const addressInput =document.getElementById("address")
const addressWarn = document.getElementById("address-warn")
const paymentMethodRadios = document.querySelectorAll('input[name="payment-method"]'); // NOVA LINHA: Seleciona os rádios de pagamento

let cart = [];

// abrir o modal do carrinho
cartBtn.addEventListener("click", function() {
 updatecartModal();   
cartModal.style.display = "flex"

})


// fechar o modal quando clicar fora
cartModal.addEventListener("click", function(event){
 if(event.target === cartModal){   
cartModal.style.display = "none"
 }
})

closeModalbtn.addEventListener("click",function (){
cartModal.style.display = "none"
})

menu.addEventListener("click",function(event){
    //console.log(event.target)

    let parentButton =  event.target.closest(".add-to-cart-btn")

    if(parentButton){
        const name = parentButton.getAttribute("data-name")
        const price = parseFloat(parentButton.getAttribute("data-price"))
         addTocart(name, price)
    }   
    

})

//função para adcionar no carrinho
function addTocart(name,price){
 const existingItem = cart.find(item => item.name === name)
 
 if(existingItem){
// se o item ja existe ,aumenta apenas a quantidade +1

existingItem.quantity += 1;
 }else{

    cart.push({
    name,
    price,
    quantity:1,

  })

 }

    updatecartModal()

}


//atualiza o carrinho
function updatecartModal(){
cartItemscotainer.innerHTML="";
let total = 0;

cart.forEach(item => {
   const cartItemElement = document.createElement("div");
   cartItemElement.classList.add("flex","justify-between","mb-4","flex-col")

// CORREÇÃO AQUI: data-name="${item.name}"
cartItemElement.innerHTML = `
<div class="flex items-center justify-between">
  <div>
    <p class="font-medium">${item.name}</p>
    <p>Qtd: ${item.quantity}</p>
    <p class="font-medium mt-2">R$ ${item.price.toFixed(2)}</p>
  </div>

  
  <button class="remove-from-cart-btn" data-name="${item.name}"> 
  Remover
  </button>
  
</div>
`
total += item.price * item.quantity;


cartItemscotainer.appendChild(cartItemElement)


})

cartTotal.textContent = total.toLocaleString("pt-BR", {
    style:"currency",
    currency:"BRL"
});

cartCounter.innerHTML = cart.length;


}
//funcão para remover o item do carrinho
cartItemscotainer.addEventListener("click", function (event){
  if(event.target.classList.contains("remove-from-cart-btn")){
    const name = event.target.getAttribute("data-name")

   removeItemcart(name);
  }
})

function removeItemcart(name){
  const index = cart.findIndex(item => item.name === name);

  if(index !== -1){
    const item = cart[index];
 
  if(item.quantity > 1){
    item.quantity -= 1;
    updatecartModal();
    return;
  }

cart.splice(index,1);
updatecartModal();

}

}

addressInput.addEventListener("input",function(event) {
let inputValue = event.target.value;

if(inputValue !== ""){
  addressInput.classList.remove("border-red-500")
  addressWarn.classList.add("hidden")
}

})

//finalizar pedido
checkoutbtn.addEventListener("click",function(){
  const isopen = checkHambutgueriaOpen();
  if(!isopen){

    Toastify({
  text: "Ops, a Hamburgueria está fechada!", // Mensagem corrigida
  duration: 3000,
  close: true,
  gravity: "top", // `top` or `bottom`
  position: "right", // `left`, `center` or `right`
  stopOnFocus: true, // Prevents dismissing of toast on hover
  style: {
    background: "#ef4444",
  }
  }).showToast();
   
   return;
}

  if(cart.length === 0 )return;
  if(addressInput.value === ""){
     addressWarn.classList.remove("hidden")
    addressInput.classList.add("border-red-500")
    return;
  }

  // NOVO: Obter a forma de pagamento selecionada
  let selectedPaymentMethod = '';
  for (const radio of paymentMethodRadios) {
      if (radio.checked) {
          selectedPaymentMethod = radio.value;
          break;
      }
  }

  // NOVO: Calcular o total para incluir na mensagem do WhatsApp
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const formattedTotal = total.toLocaleString("pt-BR", {
      style:"currency",
      currency:"BRL"
  });


  //enviar o pedido para api whats
  const cartItems = cart.map((item) => {
    return(
     ` ${item.name} quantidade:(${item.quantity}) Preço: R$ ${item.price.toFixed(2)}` //toFixed para garantir 2 casas decimais
    )
  }).join("\n") // Usar \n para quebrar linha no WhatsApp

  // NOVO: Montar a mensagem completa com todas as informações
  const message = encodeURIComponent(
      `*NOVO PEDIDO:* \n\n${cartItems}\n\nTotal: ${formattedTotal}\nEndereço: ${addressInput.value}\nForma de Pagamento: ${selectedPaymentMethod}`
  );
  const phone ="35999435802"

  window.open(`https://wa.me/${phone}?text=${message}`,"_blank") // Use _blank para abrir em nova aba

// NOVO: Limpar carrinho e fechar modal após o pedido
cart = []; // Limpa o array do carrinho
updatecartModal(); // Atualiza o modal para mostrar que está vazio
cartModal.style.display = "none"; // Fecha o modal
addressInput.value = ""; // Limpa o campo de endereço
addressInput.classList.remove("border-red-500"); // Remove a borda de aviso
addressWarn.classList.add("hidden"); // Esconde o aviso de endereço


})

// verificar a hora e manipular o card horario
function checkHambutgueriaOpen(){
  const data = new Date();
  const hora = data.getHours();
  return hora >= 18 && hora <23;
  //true = hambhurgueria está fechada
}

const spanItem = document.getElementById("date-span")
const isopen = checkHambutgueriaOpen ();

if(isopen){
  spanItem.classList.remove("bg-red-500");
  spanItem.classList.add("bg-green-600")
}else{
  spanItem.classList.remove("bg-green-600")
  spanItem.classList.add("bg-red-500")
}