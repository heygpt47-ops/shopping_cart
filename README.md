#  ShopDSA — Shopping Cart using Data Structures (C Language)

### College Mini Project | Web Demo | **Vercel Ready** 

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run locally
npm run dev

# 3. Open http://localhost:3000
```

**Deploy to Vercel:** See [DEPLOYMENT.md](DEPLOYMENT.md) for one-click deployment!

---

## What is this project?

This is a **Shopping Cart application** that shows how **Data Structures** (DSA) work in real life.

Instead of just theory in a textbook, you can **SEE** the DSA working in a web browser — adding items, removing them, sorting prices, and searching products.

The logic is written in **C language concepts** and shown visually on a webpage.

---

## DSA Concepts Used (Simple Explanation)

### 1. Linked List — The Shopping Cart itself

- Think of it like a **chain of boxes**
- Each box = one product in the cart
- Each box points to the **next box** → that's the "next pointer"
- Adding a product = adding a new box at the end of the chain
- Removing = breaking one box out of the chain

```
[Laptop] → [Mouse] → [Keyboard] → NULL
```

**In C:**

```c
struct Node {
    int id;
    char name[50];
    float price;
    int qty;
    struct Node* next;   // pointer to next item
};
```

---

### 2. Stack — Undo Feature

- Think of it like a **stack of plates**
- When you remove a cart item → it goes on TOP of the stack
- When you press Undo → the TOP item comes back (LIFO = Last In, First Out)

```
Stack (Undo history):
TOP → [Mouse]
      [Headphones]
      [Webcam]
```

**In C:**

```c
struct StackNode {
    Node item;           // the removed item
    struct StackNode* next;
};
```

---

### 3. Bubble Sort — Sort by Price

- Compares two items side by side
- If left price > right price → SWAP them
- Keeps doing this until all items are in order (low → high or high → low)

**Example:**

```
Before: [55000, 899, 1499]
Pass 1:  swap → [899, 55000, 1499] → swap → [899, 1499, 55000]
After:  [899, 1499, 55000]   sorted!
```

**In C:**

```c
if (arr[j].price > arr[j+1].price) {
    // swap
    temp = arr[j];
    arr[j] = arr[j+1];
    arr[j+1] = temp;
}
```

---

### 4. Linear Search — Find a Product

- Goes through each item ONE BY ONE
- Checks if the name matches what you typed
- Simple but works perfectly for small lists

**In C:**

```c
while (temp != NULL) {
    if (strcmp(temp->name, searchName) == 0) {
        // FOUND!
    }
    temp = temp->next;  // go to next node
}
```

---

## Project Files

```
ShopDSA/
│
├── ShopDSA.jsx        → Web demo (React) — open in browser
├── shopping_cart.c    → Original C code — run in terminal
└── README.md          → This file
```

---

## How to Run Locally

### Option A: Next.js Development (Recommended)

```bash
# Step 1: Install dependencies
npm install

# Step 2: Run development server
npm run dev

# Step 3: Open browser and go to http://localhost:3000
```

### Option B: Build for Production

```bash
npm run build
npm start
```

### Option C: C Terminal Version (Original)

```bash
# Step 1: Compile
gcc shopping_cart.c -o cart

# Step 2: Run
./cart
```

---

##  Deploy to Vercel

This project is **production-ready** for Vercel! Follow these steps:

### Quick Deploy

1. **Install Vercel CLI** (or use the web dashboard)

   ```bash
   npm install -g vercel
   ```

2. **Deploy**

   ```bash
   vercel
   ```

   - Select the project folder
   - Confirm settings
   - Done! Your site is live

### Deploy via GitHub

1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your GitHub repository
5. Click "Deploy"
6. Your site will be live at `yourproject.vercel.app`

### Environment (Optional)

No special environment variables needed — this is a frontend-only app!

---

## Features

| Feature        | DSA Used      | How it works             |
| -------------- | ------------- | ------------------------ |
| Add to cart    | Linked List   | New node added at end    |
| Remove item    | Linked List   | Node removed from chain  |
| Undo remove    | Stack         | Popped from top of stack |
| Sort by price  | Bubble Sort   | Adjacent swap algorithm  |
| Search by name | Linear Search | One by one comparison    |
| Show total     | Traversal     | Walk through all nodes   |

---

## How to Explain to Faculty (Simple Lines)

> _"This project implements a Shopping Cart using 4 core Data Structures from C language — Linked List for cart management, Stack for undo operations, Bubble Sort for price sorting, and Linear Search for finding products. The web interface makes the DSA logic visually interactive."_

---

## Time Complexity (Bonus — impress faculty!)

| Operation     | Complexity | Meaning                 |
| ------------- | ---------- | ----------------------- |
| Add item      | O(n)       | Traverse to end of list |
| Remove item   | O(n)       | Search then remove      |
| Undo          | O(1)       | Just pop the top!       |
| Bubble Sort   | O(n²)      | Nested loops            |
| Linear Search | O(n)       | Check each node once    |

---

## Project Info

- **Subject:** Data Structures and Algorithms
- **Language:** C (logic) + React (visual demo)
- **DSA Topics:** Linked List, Stack, Sorting, Searching
- **Difficulty:** Beginner–Intermediate

---

_Made with as a college mini project_
