const shoppingListArr = [];
const shoppingListUI = document.getElementById("shoppingList");


displayEmptyMessage();


function displayEmptyMessage() {
    if (!document.getElementById("emptyMessage")) {
        let emptyMessage = document.createElement("p");
        emptyMessage.id = "emptyMessage";
        emptyMessage.textContent = "Your shopping list is empty.";
        document.body.appendChild(emptyMessage);
    }
}


function getItem(event) {
    event.preventDefault();  // Prevents page from reloading when an event is triggered

    const item = document.getElementById("item").value.trim();
    console.log(item);

    if (item) {

        const emptyMessage = document.getElementById("emptyMessage");

        if (emptyMessage) {
            emptyMessage.remove();
        }


        let duplicate = false;

        for (let arrItem of shoppingListArr) {
            if (arrItem.toLowerCase() === item.toLowerCase()) {
                duplicate = true;
                break;
            }
        }

        if (duplicate){
            alert(`Item ${item} already exists in your shopping list.`)
        } else {
            shoppingListArr.push(item);
            shoppingListArr.sort();
        }


        removeList();  // Clear shopping list currently displayed
        makeList();  // Display updated shopping list        

        document.getElementById("myForm").reset();
        console.log(shoppingListArr);

    } else {
        alert("You must enter an item.");
    }
}


function removeList() {
    while (shoppingListUI.firstChild) {
        shoppingListUI.removeChild(shoppingListUI.firstChild);
    }
}


function makeList() {    
    if (shoppingListArr.length === 0) {
        addOrRemovePrintBtn();
        displayEmptyMessage();
        return;
    }

    for (let arrItem of shoppingListArr) {        
        let listItem = document.createElement("li");
        listItem.textContent = arrItem;
        listItem.addEventListener("click", removeItem);
        shoppingListUI.appendChild(listItem);
    }

    addOrRemovePrintBtn();
}


function removeItem(event) {
    const item = event.currentTarget.textContent.toLowerCase();

    try {

        let found = false;
        
        for (let i = 0; i < shoppingListArr.length; i++) {
            if (shoppingListArr[i].toLowerCase() === item) {
                found = true;
                shoppingListArr.splice(i, 1);
                removeList();
                makeList();
                break;
            } 
        } 

        if (!found) {
            throw new Error(`Could not remove ${item} from list. Item not found.`);
        }     
    } catch (error) {
        alert(error.message);
    }
}


function addOrRemovePrintBtn() {
    const printBtn = document.getElementById("printButton");

    if (shoppingListArr.length > 0) {

        if (printBtn) {  // If Print button already exists (prevents duplicate buttons)
            return;
        } else {          
            let printButton = document.createElement("button");
            printButton.id = "printButton";
            printButton.textContent = "Print Shopping List";
            printButton.classList.add("no-print");
            printButton.addEventListener("click", function() {
                window.print();
            });
            document.body.appendChild(printButton);
        }
    } else {        
        if (printBtn) {
            printBtn.remove();
        }
    }
}