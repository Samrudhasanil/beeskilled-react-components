# React Components Practice

## Run
Requires Node.js (current LTS).

    npm install
    npm run dev

Open the URL shown in the terminal.

## Components
| Component | Props | State |
|---|---|---|
| Header | title, count | none |
| Footer | author | none |
| Button | children, variant, type, onClick | none |
| Card | title, description, onDelete | liked |
| Form | onSubmit, submitLabel | values, error |

## Dynamic rendering
- App keeps the card list in state and renders it with `map`.
- Adding or deleting a card updates the list and the header count.
- A message appears when the list is empty.
- The form shows an error when a field is blank.

Change "Your Name" in `src/App.jsx` to your own name.
