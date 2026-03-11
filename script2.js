const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY)

function pricing(){   
    let cucumber = 50;
    let lettuce = 40;
    let tomato = 35;
    let saladDressing = 60;

    let customerName = PARAMS.get("customerName");
    document.getElementById("greet").innerText = `Hello ${customerName}!`;

    let cucumberPricing = PARAMS.get("cucumberSelect")
    let lettucePricing = PARAMS.get("lettuceSelect")
    let tomatoPricing = PARAMS.get("tomatoSelect")
    let saladDressingPricing = PARAMS.get("saladDressingSelect")

    let budget = PARAMS.get("groceryBudget")

    let totalCost = (cucumber*cucumberPricing) + (lettuce*lettucePricing) + (tomato*tomatoPricing) + (saladDressing*saladDressingPricing)
    document.getElementById("total").innerText = `Your total is ${totalCost} dollars`

    let change = budget - totalCost
    let urgentMessage = "You do not have enough budget, return to Home Page"

    if (change > 0){
        document.getElementById("result").innerText = `Your change is ${change} dollars, thank you for buying our products!`

        return
    } else {
        document.getElementById("result").innerText = `You do not have enough budget, please return to Home Page`
        alert(urgentMessage)
    }
    
    

}