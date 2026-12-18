/*
==== SHOPPING LIST ======

[✓] Milk
[ ] Bread
[ ] Coffee

*/

/* let itemName = "Milk";
let purchased = false;

console.log(itemName);
console.log(purchased);

 */

interface ShoppingItem {
    id: number;
    name: string;
    quantity: number;
    purchased: boolean;
};


const items: ShoppingItem[] = [
    {
        id: 1,
        name: "Milk",
        quantity: 2,
        purchased: true
    },
    {
        id: 2,
        name: "Coffee",
        quantity: 1,
        purchased: false
    },
    {
        id: 3,
        name: "Bread",
        quantity: 2,
        purchased: true
    },
    {
        id: 4,
        name: "apples",
        quantity: 3,
        purchased: false
    }
];


function addItem(id: number, name: string, quantity: number): void {
    const newItem: ShoppingItem = {
        id,
        name,
        quantity,
        purchased: false
    };

    items.push(newItem);
}


function markAsPurchased(id: number): void {
    for (const item of items) {
        if (item.id === id) {
            item.purchased = true;
        }
    }
}


function showItems(): void {
    console.log("==== SHOPPING LIST ====");
    for (const item of items) {
        if (item.purchased) {
            console.log(`[✓] ${item.name}`);
        } else {
            console.log(`[ ] ${item.name}`);
        }
        
    }
}


function removeItem(id: number): void {
    for (let i = 0; i < items.length; i++) {
        const item = items[i];

        if (item.id === id) {
            items.splice(i, 1);
            return;
        }
    }
}



function sortItemsByName(): void {
    items.sort((a, b) => {
        return a.name.localeCompare(b.name);
    });
}


function sortItemsByStatus(): void {
    items.sort((a, b) => {
        if (a.purchased === b.purchased) {
            return 0;
        }

        if (a.purchased === false) {
            return -1;
        }

        return 1;
    })
}



showItems();

removeItem(2);

/* sortItemsByStatus(); */
/* sortItemsByName(); */
/* markAsPurchased(2); */

showItems();


/* console.log(items);
console.log("");
addItem(3, "Bread", 1);
addItem(3, "Salad", 2);
console.log(items);

 */