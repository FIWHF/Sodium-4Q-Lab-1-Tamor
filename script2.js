const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY)

function pricing() {   
    let cucumber = 50;
    let lettuce = 40;
    let tomato = 35;
    let saladDressing = 60;

    let customerName = PARAMS.get("customerName");
    document.getElementById("greet").innerText = `Hello ${customerName}`;

    let cucumberPricing = PARAMS.get("cucumberSelect")
    let lettucePricing = PARAMS.get("lettuceSelect")
    let tomatoPricing = PARAMS.get("tomatoSelect")
    let saladDressingPricing = PARAMS.get("saladDressingSelect")

    let budget = PARAMS.get("groceryBudget")

    let totalCost = (cucumber(cucumberPricing)) + (lettuce(lettucePricing)) + (tomato(tomatoPricing)) + (saladDressing(saladDressingPricing))


}