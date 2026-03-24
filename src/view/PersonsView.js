// ./src/view/personsView.js

import Person from "../models/Person.js";
import Persons from "../models/Persons.js";
import HTMLHandler from "../utils/HTMLHandler.js";
import Validator from "../utils/Validation.js";
import ErrorHandler from "../utils/ErrorHandler.js";

/**
 * UI labels used for rendering.
 * @type {Readonly<Record<string, string>>}
 */
const MESSAGES = {
	size: "Total persons:",
	list: "List of the persons:",
	avgY: "Average Year:",
	minY: "Min Year:",
	maxY: "Max Year:",
};

/**
 * View layer responsible for:
 * - managing DOM interactions
 * - rendering persons list
 * - rendering statistics
 *
 * @class
 */
class PersonsView {
	/**
	 * @type {HTMLElement}
	 * @private
	 * @readonly
	 */
	personsInputContainer;

	/**
	 * @type {HTMLElement}
	 * @private
	 * @readonly
	 */
	personsListContainer;

	/**
	 * @type {HTMLElement}
	 * @private
	 * @readonly
	 */
	personsStatsContainer;

	/**
	 * @type {HTMLButtonElement}
	 * @private
	 * @readonly
	 */
	addButton;

	/**
	 * @type {string[]}
	 * @private
	 * @readonly
	 */
	inputIds;

	/**
	 * @type {Persons}
	 * @private
	 */
	persons;

	constructor() {
		this.personsInputContainer =
			HTMLHandler.getElementById("personsInput");
		this.personsListContainer = HTMLHandler.getElementById("personsList");
		this.personsStatsContainer =
			HTMLHandler.getElementById("personsStats");

		this.persons = new Persons();

		this.inputIds = ["id", "firstName", "lastName", "birthDate"];
		this.addButton = HTMLHandler.getElementById("addPersonBtn");

		this.#validateStructure();
		this.#bindEvents();
		this.#updateView();
	}

	/**
	 * Validates required DOM structure.
	 *
	 * @private
	 * @throws {Error|TypeError}
	 */
	#validateStructure() {
		Validator.validateButton(this.addButton, "Persons add");
		Validator.validateContainer(
			this.personsInputContainer,
			"Persons input",
		);
		Validator.validateContainer(this.personsListContainer, "Persons list");
		Validator.validateContainer(
			this.personsStatsContainer,
			"Persons statistics",
		);
	}

	/**
	 * Registers DOM event listeners.
	 *
	 * @private
	 */
	#bindEvents() {
		this.addButton.addEventListener("click", this.#handleAddPerson);

		this.personsListContainer.addEventListener(
			"click",
			this.#handleDeleteClick,
		);
	}

	/**
	 * Handles click events inside persons list container.
	 *
	 * Deletes a person if:
	 * - clicked element is a button
	 * - button contains valid dataset id
	 *
	 * @param {MouseEvent} event
	 * @private
	 */
	#handleDeleteClick = (event) => {
		try {
			const target = event.target;

			if (!Validator.isHTMLButtonElement(target)) return;

			const { id } = target.dataset;
			if (!id) return;

			this.persons.remove(id);
			this.#updateView();
		} catch (e) {
			ErrorHandler.alertAndThrow(e.message ?? e);
		}
	};

	/**
	 * Handles adding a new person.
	 *
	 * Flow:
	 * - extracts form data
	 * - creates Person instance
	 * - adds to collection
	 * - updates UI on success
	 *
	 * Logs validation errors to console.
	 *
	 * @private
	 */
	#handleAddPerson = () => {
		try {
			const data = HTMLHandler.getFormInput(this.inputIds);

			const person = Person.fromObject(data);
			const isAdded = this.persons.add(person);

			if (!isAdded) return;

			this.#updateView();
			HTMLHandler.clearForm(this.inputIds);
		} catch (e) {
			ErrorHandler.alertAndThrow(e.message ?? e);
		}
	};

	// ---------- RENDER ----------

	/**
	 * Updates entire view.
	 *
	 * Clears containers if no persons exist.
	 *
	 * @private
	 */
	#updateView() {
		if (this.persons.isEmpty()) {
			HTMLHandler.clearContainer(this.personsListContainer);
			HTMLHandler.clearContainer(this.personsStatsContainer);
			return;
		}

		this.#renderList();
		this.#renderStats();
	}

	/**
	 * Renders persons list container.
	 *
	 * @private
	 */
	#renderList() {
		HTMLHandler.clearContainer(this.personsListContainer);
		this.#renderHeader();
		this.#renderPersons();
	}

	/**
	 * Renders list header.
	 *
	 * @private
	 */
	#renderHeader() {
		const node = HTMLHandler.createNode("h1", MESSAGES.list);
		HTMLHandler.append(this.personsListContainer, node);
	}

	/**
	 * Renders all persons.
	 *
	 * @private
	 */
	#renderPersons() {
		const persons = this.persons.allPersons();

		persons.forEach((person) =>
			HTMLHandler.addRecordToList(this.personsListContainer, person),
		);
	}

	/**
	 * Renders statistics block.
	 *
	 * @private
	 */
	#renderStats() {
		HTMLHandler.clearContainer(this.personsStatsContainer);

		const stats = this.persons.statistics();

		const titles = [
			`${MESSAGES.size} ${stats.total}`,
			`${MESSAGES.avgY} ${stats.avg}`,
			`${MESSAGES.minY} ${stats.min}`,
			`${MESSAGES.maxY} ${stats.max}`,
		];

		HTMLHandler.addParagraphs(titles, this.personsStatsContainer);
	}
}

export default PersonsView;
