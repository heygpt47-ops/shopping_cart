#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// ─────────────────────────────────────────────
//  LINKED LIST NODE — each cart item
// ─────────────────────────────────────────────
typedef struct Node {
    int id;
    char name[50];
    float price;
    int qty;
    struct Node* next;
} Node;

// ─────────────────────────────────────────────
//  STACK NODE — for undo feature
// ─────────────────────────────────────────────
typedef struct StackNode {
    Node item;              // snapshot of the removed item
    struct StackNode* next;
} StackNode;

// ─────────────────────────────────────────────
//  GLOBALS
// ─────────────────────────────────────────────
Node* cart = NULL;          // head of linked list
StackNode* undoStack = NULL;
int idCounter = 1;

// ─────────────────────────────────────────────
//  LINKED LIST — Add item to cart
// ─────────────────────────────────────────────
void addItem(char* name, float price, int qty) {
    Node* newNode = (Node*)malloc(sizeof(Node));
    newNode->id = idCounter++;
    strcpy(newNode->name, name);
    newNode->price = price;
    newNode->qty = qty;
    newNode->next = NULL;

    if (cart == NULL) {
        cart = newNode;
    } else {
        Node* temp = cart;
        while (temp->next != NULL) temp = temp->next;
        temp->next = newNode;
    }
    printf("✅ Added: %s (x%d) @ ₹%.2f\n", name, qty, price);
}

// ─────────────────────────────────────────────
//  STACK — Push removed item for undo
// ─────────────────────────────────────────────
void pushUndo(Node item) {
    StackNode* s = (StackNode*)malloc(sizeof(StackNode));
    s->item = item;
    s->next = undoStack;
    undoStack = s;
}

// ─────────────────────────────────────────────
//  LINKED LIST — Remove item by ID (pushes to stack)
// ─────────────────────────────────────────────
void removeItem(int id) {
    Node* temp = cart;
    Node* prev = NULL;

    while (temp != NULL && temp->id != id) {
        prev = temp;
        temp = temp->next;
    }
    if (temp == NULL) { printf("❌ Item ID %d not found.\n", id); return; }

    pushUndo(*temp); // save to undo stack

    if (prev == NULL) cart = temp->next;
    else prev->next = temp->next;

    printf("🗑️  Removed: %s. You can undo this!\n", temp->name);
    free(temp);
}

// ─────────────────────────────────────────────
//  STACK — Undo last removal
// ─────────────────────────────────────────────
void undoRemove() {
    if (undoStack == NULL) { printf("⚠️  Nothing to undo.\n"); return; }

    StackNode* top = undoStack;
    undoStack = undoStack->next;

    Node* restored = (Node*)malloc(sizeof(Node));
    *restored = top->item;
    restored->next = NULL;
    free(top);

    // re-insert at end
    if (cart == NULL) { cart = restored; }
    else {
        Node* temp = cart;
        while (temp->next != NULL) temp = temp->next;
        temp->next = restored;
    }
    printf("↩️  Restored: %s\n", restored->name);
}

// ─────────────────────────────────────────────
//  SEARCH — Linear search by name
// ─────────────────────────────────────────────
void searchItem(char* name) {
    Node* temp = cart;
    int found = 0;
    while (temp != NULL) {
        if (strcasecmp(temp->name, name) == 0) {
            printf("🔍 Found — ID:%d | %s | Qty:%d | ₹%.2f\n",
                   temp->id, temp->name, temp->qty, temp->price);
            found = 1;
        }
        temp = temp->next;
    }
    if (!found) printf("🔍 '%s' not found in cart.\n", name);
}

// ─────────────────────────────────────────────
//  SORTING — Bubble sort linked list by price
// ─────────────────────────────────────────────
void sortByPrice() {
    if (!cart || !cart->next) return;
    int swapped;
    do {
        swapped = 0;
        Node* cur = cart;
        while (cur->next != NULL) {
            if (cur->price > cur->next->price) {
                // swap data only (not pointers)
                int tmpId = cur->id; cur->id = cur->next->id; cur->next->id = tmpId;
                char tmpName[50]; strcpy(tmpName, cur->name);
                strcpy(cur->name, cur->next->name); strcpy(cur->next->name, tmpName);
                float tmpPrice = cur->price; cur->price = cur->next->price; cur->next->price = tmpPrice;
                int tmpQty = cur->qty; cur->qty = cur->next->qty; cur->next->qty = tmpQty;
                swapped = 1;
            }
            cur = cur->next;
        }
    } while (swapped);
    printf("🔃 Cart sorted by price (low → high).\n");
}

// ─────────────────────────────────────────────
//  DISPLAY — Print entire cart
// ─────────────────────────────────────────────
void displayCart() {
    if (cart == NULL) { printf("\n🛒 Cart is empty.\n\n"); return; }
    float total = 0;
    printf("\n╔══════════════════════════════════════════════╗\n");
    printf("║              🛒  YOUR CART                   ║\n");
    printf("╠══════╦════════════════╦═══════╦═════════════╣\n");
    printf("║  ID  ║ Item           ║  Qty  ║    Price    ║\n");
    printf("╠══════╬════════════════╬═══════╬═════════════╣\n");
    Node* temp = cart;
    while (temp != NULL) {
        float sub = temp->price * temp->qty;
        total += sub;
        printf("║  %-4d║ %-14s ║  %-4d ║ ₹%-10.2f║\n",
               temp->id, temp->name, temp->qty, sub);
        temp = temp->next;
    }
    printf("╠══════╩════════════════╩═══════╬═════════════╣\n");
    printf("║                    TOTAL       ║ ₹%-10.2f║\n", total);
    printf("╚════════════════════════════════╩═════════════╝\n\n");
}

// ─────────────────────────────────────────────
//  MAIN MENU
// ─────────────────────────────────────────────
int main() {
    int choice, id, qty;
    char name[50];
    float price;

    printf("\n🛍️  Welcome to DSA Shopping Cart (C Language)\n");

    while (1) {
        printf("─────────────────────────────\n");
        printf("1. Add item\n");
        printf("2. Remove item (by ID)\n");
        printf("3. Undo last remove\n");
        printf("4. Search item (by name)\n");
        printf("5. Sort cart by price\n");
        printf("6. View cart\n");
        printf("0. Exit\n");
        printf("─────────────────────────────\n");
        printf("Choice: ");
        scanf("%d", &choice);

        switch (choice) {
            case 1:
                printf("Item name: "); scanf("%s", name);
                printf("Price: ₹"); scanf("%f", &price);
                printf("Quantity: "); scanf("%d", &qty);
                addItem(name, price, qty);
                break;
            case 2:
                displayCart();
                printf("Enter ID to remove: "); scanf("%d", &id);
                removeItem(id);
                break;
            case 3:
                undoRemove();
                break;
            case 4:
                printf("Search name: "); scanf("%s", name);
                searchItem(name);
                break;
            case 5:
                sortByPrice();
                displayCart();
                break;
            case 6:
                displayCart();
                break;
            case 0:
                printf("👋 Goodbye!\n");
                return 0;
            default:
                printf("Invalid choice.\n");
        }
    }
}
