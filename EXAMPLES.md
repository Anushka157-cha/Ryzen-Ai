# Example Use Cases

This document provides detailed examples of how to use the AI UI Generator effectively.

## Table of Contents

1. [Basic Examples](#basic-examples)
2. [Advanced Examples](#advanced-examples)
3. [Modification Examples](#modification-examples)
4. [Best Practices](#best-practices)

---

## Basic Examples

### Example 1: Login Form

**Initial Prompt:**
```
Create a login form with email and password inputs, a login button, and a "forgot password" link
```

**Expected Output:**
- Card component with title "Login"
- Two Input components (email and password)
- Primary Button for login
- Secondary text/button for forgot password

**Modification Prompt:**
```
Add a "Sign Up" button below the login button
```

---

### Example 2: Dashboard

**Initial Prompt:**
```
Create a dashboard with a sidebar navigation containing Home, Analytics, and Settings options, and three statistics cards showing total users (1,234), revenue ($45,678), and growth rate (23%)
```

**Expected Output:**
- Sidebar with navigation items
- Grid layout with three Card components
- Each card shows a statistic with label

**Modification Prompt:**
```
Add a bar chart below the cards showing monthly revenue
```

---

### Example 3: User Profile

**Initial Prompt:**
```
Create a user profile page with a card containing name, email, and bio inputs, and save and cancel buttons
```

**Expected Output:**
- Card component with title "User Profile"
- Three Input components (name, email, bio as textarea)
- Two buttons in the footer (save primary, cancel secondary)

**Modification Prompt:**
```
Make the layout horizontal with the form on the left and a placeholder for avatar on the right
```

---

### Example 4: Data Table

**Initial Prompt:**
```
Create a table showing employee data with columns for name, department, role, and salary
```

**Expected Output:**
- Table component with defined columns
- Sample data rows
- Striped or hoverable styling

**Modification Prompt:**
```
Add a search input above the table and an "Add Employee" button
```

---

## Advanced Examples

### Example 5: E-commerce Product List

**Initial Prompt:**
```
Create a product listing page with a sidebar for filters (categories: Electronics, Clothing, Books) and a grid of product cards. Each card should have a product name, price, and "Add to Cart" button.
```

**Expected Components:**
- Sidebar with category filter items
- Grid layout (CSS)
- Multiple Card components for products
- Button components in each card

**Modification Prompt:**
```
Add a navbar at the top with logo "MyStore" and a cart icon, and change the product cards to show ratings
```

---

### Example 6: Admin Panel

**Initial Prompt:**
```
Create an admin panel with a navbar containing "Dashboard" as logo and "Logout" button, a sidebar with menu items (Users, Products, Orders, Settings), and a main area with a table showing recent orders with columns for order ID, customer, amount, and status
```

**Expected Components:**
- Navbar with logo and actions
- Sidebar with multiple items
- Table with order data
- Layout using flex/grid

**Modification Prompt:**
```
Add a modal that appears when clicking an order row, showing order details
```

---

### Example 7: Analytics Dashboard

**Initial Prompt:**
```
Create an analytics dashboard with a top navbar, a sidebar with "Overview", "Traffic", "Revenue" menu items, and the main area containing three stat cards and two charts: a line chart for traffic over time and a pie chart for traffic sources
```

**Expected Components:**
- Navbar and Sidebar
- Three Card components (stats)
- Two Chart components (line and pie)

**Modification Prompt:**
```
Make it more minimal by removing the sidebar and using tabs instead
```

---

## Modification Examples

### Incremental Changes

#### Example: Starting Point
```
Initial: Create a simple card with a title "Welcome" and a button "Get Started"
```

#### Modification 1: Add Content
```
Add a paragraph of text explaining the features
```

#### Modification 2: Change Styling
```
Change the button to a primary variant and make it larger
```

#### Modification 3: Add Functionality
```
Add a secondary button "Learn More" next to the Get Started button
```

---

### Style Modifications

#### Example: Dashboard Refinement
```
Initial: Create a dashboard with sidebar and three stat cards

Modification 1: Make it more minimal
Modification 2: Use elevated cards instead of bordered
Modification 3: Add more padding between elements
```

---

### Layout Modifications

#### Example: Form Layout
```
Initial: Create a contact form with name, email, message inputs vertically

Modification 1: Make the name and email inputs side by side
Modification 2: Add a card wrapper around the form
Modification 3: Add a title "Contact Us" at the top
```

---

## Best Practices

### 1. Be Specific

❌ **Bad:**
```
Create a form
```

✅ **Good:**
```
Create a contact form with name input, email input, message textarea, and a submit button
```

### 2. Mention Components

When you know what you want:
```
Create a dashboard using a sidebar component for navigation and card components for statistics
```

### 3. Iterate Gradually

Don't try to change everything at once:

❌ **Bad:**
```
Change everything to blue, make it bigger, add a modal, remove the sidebar, and add a chart
```

✅ **Good:**
```
Add a modal for user settings
```
Then in the next prompt:
```
Change the color scheme to blue
```

### 4. Describe Data Structure

For tables and charts:
```
Create a table with columns for ID, Name, Email, and Status. Use sample data showing 3-4 users.
```

### 5. Reference Existing Elements

When modifying:
```
Add a "Cancel" button next to the existing "Save" button
```

### 6. Specify Variants

Use component variants when available:
```
Create two buttons: one primary variant for "Confirm" and one danger variant for "Delete"
```

---

## Component-Specific Examples

### Button Examples

```
Create a card with four buttons: primary "Save", secondary "Cancel", outline "Reset", and danger "Delete"
```

### Card Examples

```
Create three elevated cards arranged horizontally, each with a title and some content
```

### Input Examples

```
Create a form with text input for username, email input for email, and password input for password. Add labels and error text for the email saying "Invalid email format"
```

### Table Examples

```
Create a table with columns for Product, Category, Price, and Stock. Show sample data for 5 products. Make it striped and hoverable.
```

### Modal Examples

```
Create a button that says "Open Settings" and a modal with title "User Settings", containing name and email inputs, with Save and Cancel buttons in the footer
```

### Chart Examples

```
Create a bar chart showing sales data for Q1, Q2, Q3, Q4 with values 1000, 1500, 1200, 1800
```

---

## Complex Scenarios

### Scenario 1: Multi-Step Form

```
Prompt 1: Create a card with title "Step 1: Personal Info" containing name and email inputs and a "Next" button

Prompt 2: Add a second card below with title "Step 2: Preferences" containing a text area for bio and "Back" and "Submit" buttons
```

### Scenario 2: Dashboard with Filters

```
Prompt 1: Create a dashboard with a sidebar containing filter options and a main area with a data table

Prompt 2: Add date inputs to the sidebar for filtering by date range

Prompt 3: Add a "Reset Filters" button at the bottom of the sidebar
```

---

## Tips for Success

1. **Start Simple**: Begin with basic layouts, then add complexity
2. **One Change at a Time**: Modify incrementally for best results
3. **Use Version History**: Roll back if a modification doesn't work
4. **Edit Code**: You can manually edit the generated code
5. **Refresh Preview**: Use the refresh button if preview doesn't update

---

## Common Patterns

### Pattern 1: CRUD Interface
```
Create a page with a navbar, a table showing items, and buttons for Add, Edit, and Delete actions
```

### Pattern 2: Stats Dashboard
```
Create a dashboard with a grid of four stat cards showing key metrics and a large chart below showing trends
```

### Pattern 3: Settings Page
```
Create a settings page with a sidebar for sections (Profile, Security, Notifications) and a main area with inputs and save button
```

### Pattern 4: Modal Workflow
```
Create a page with a "Create New" button that shows a modal with a form for creating an item
```

---

## Limitations to Note

1. **State Management**: Generated UIs use local state only
2. **Complex Interactions**: Multi-step flows may need manual code editing
3. **Nested Components**: Deep nesting can be challenging
4. **Custom Styling**: Only predefined Tailwind classes work
5. **API Integration**: Data fetching needs manual implementation

---

## Getting Creative

Feel free to experiment! The AI can understand various descriptions:

```
Create a minimal landing page with a hero section
Design a sleek modern dashboard
Build a professional admin interface
Make a user-friendly settings panel
```

The key is clarity and specificity.

---

Happy generating! 🎨
