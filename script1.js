function requirements(){
    let username = document.forms["homePage"]["customerName"].value
    document.forms["homePage"]["customerName"].value = customerName.trim();
    if (username.trim() === ""){
        alert("Username must be filled.");
        return false;
    }

    return true;
}