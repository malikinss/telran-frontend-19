# Homework 19 – Persons Management System

## Task Definition

Develop a system to manage employee records (Persons) based on the previous library system (Homework 18).

Requirements:

1. Create Person records via an HTML form with fields:
    - `id` — unique identifier
    - `firstName` — first name
    - `lastName` — last name
    - `birthDate` — date of birth
    - Add button to submit the form.

2. Display a numbered list of all Person records:
    - List is shown only if there is at least one record.
    - Each record includes a Delete button.

3. Display statistics:
    - Minimum age
    - Maximum age
    - Average age
    - Total number of records

---

## Description

This project implements a **Persons Management System** using **vanilla JavaScript** with modular architecture.  
It includes models, utilities, and a view layer for dynamic DOM updates. Users can **add, delete, and view employees** and their statistics in real time.

---

## Purpose

- Practice **form-based data input and validation**
- Use **object-oriented JavaScript** for entity modeling
- Manage collections of objects efficiently
- Calculate **dynamic statistics** (min, max, avg age)
- Enhance **DOM manipulation** and UI rendering skills

---

## Project Structure

```

/
├─ index.html                # HTML form, personsList, personsStats
├─ src/
│  ├─ homework.js            # Entry point, initializes PersonsView
│  ├─ models/
│  │  ├─ Person.js           # Person entity with age calculation
│  │  └─ Persons.js          # Collection of Person instances
│  ├─ utils/
│  │  ├─ ErrorHandler.js     # Alerts and exception handling
│  │  ├─ HTMLHandler.js      # DOM utilities
│  │  ├─ Statistics.js       # Min/Max/Avg calculation
│  │  └─ Validator.js        # Data validation
│  └─ view/
│     └─ PersonsView.js      # Renders UI and handles events

```

---

## How It Works

1. User fills the form (`id`, `firstName`, `lastName`, `birthDate`) and clicks **Add**.
2. Form data is validated; a new **Person** instance is created.
3. Person is added to the **Persons collection**.
4. UI updates:
    - Adds the record to the list
    - Updates **total, min, max, avg age**
5. Delete button removes a Person and updates the list and statistics.
6. If no records exist, both list and statistics are cleared.

---

## Output Example

Persons added:

```
Total persons: 3
List of the persons:

1. John Doe | Date of Birth: 1990-05-20 [ID: 1] [Delete]
2. Jane Smith | Date of Birth: 1985-10-12 [ID: 2] [Delete]
3. Bob Johnson | Date of Birth: 2000-03-15 [ID: 3] [Delete]

Average Year: 33
Min Year: 23
Max Year: 38
```

---

## Usage

1. Open `index.html` in a browser.
2. Fill in employee information and click **Add**.
3. View the list of employees and statistics.
4. Use **Delete** button to remove a person; statistics update automatically.

---

## Dependencies

- Vanilla JavaScript (ES6)
- No external libraries required
- Modern browser with ES6 support

---

## Project Status

✅ Fully functional:

- Add/remove persons
- Automatic statistics calculation
- Validation of input fields
- Dynamic DOM rendering

---

## License

MIT License

## Conclusion

This project demonstrates a modular **Persons Management System** with real-time statistics, form validation, and dynamic DOM updates.  
It reinforces **OOP principles**, **error handling**, and **interactive UI development**.

Made with ❤️ and **HTML, CSS, JavaScript (ES6), DOM manipulation** by Sam-Shepsel Malikin 🎓
