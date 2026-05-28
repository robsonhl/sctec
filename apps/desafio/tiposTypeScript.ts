enum paymentMethods{
    CreditCard = "Crédito",
    DebitCard = "Débito",
    Transfer = "Ted",
}

console.log(paymentMethods.Transfer);


const cartao = paymentMethods.CreditCard;

function pagamento(){
    return paymentMethods.CreditCard;
}
let valor = 5;

if(pagamento() == paymentMethods.DebitCard){
   valor += 2;
    
}else{
   valor += 5;
    
}

console.log(valor);

