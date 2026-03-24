// ./src/utils/HTMLHandler.js

import Validator from "./Validation.js";

/**
 * Utility class for creating and manipulating DOM elements.
 *
 * Provides static methods to:
 * - create elements with content
 * - append children
 * - manage form inputs
 * - render lists and records
 */
class HTMLHandler {
	/**
	 * Creates a DOM node with optional text content.
	 *
	 * @param {string} tag - HTML tag name to create.
	 * @param {string} [content] - Optional text content.
	 * @returns {HTMLElement} Newly created DOM element.
	 *
	 * @example
	 * const p = HTMLHandler.createNode('p', 'Hello World');
	 */
	static createNode(tag, content) {
		const node = document.createElement(tag);
		if (Validator.hasContent(content)) node.textContent = String(content);
		return node;
	}

	/**
	 * Clears all children of a container element.
	 *
	 * @param {HTMLElement} container - Element to clear.
	 * @throws {TypeError} If container is not a valid HTMLElement.
	 */
	static clearContainer(container) {
		Validator.validateHTMLElement(container);
		container.innerHTML = "";
	}

	/**
	 * Appends a child node to a parent container.
	 *
	 * @param {HTMLElement} container - Parent element.
	 * @param {Node} child - Child element to append.
	 */
	static append(container, child) {
		container.appendChild(child);
	}

	/**
	 * Creates a button with a click handler.
	 *
	 * @param {string} text - Button text.
	 * @param {(event: MouseEvent) => void} [action] - Click handler.
	 * @returns {HTMLButtonElement} The button element.
	 */
	static createButton(text, action) {
		const btn = document.createElement("button");
		btn.textContent = text;
		if (Validator.isFunction(action)) {
			btn.addEventListener("click", action);
		}
		return btn;
	}

	/**
	 * Gets the trimmed value of an input element by ID.
	 *
	 * @param {string} id - Input element ID.
	 * @returns {string} Input value.
	 * @throws {Error} If input element is not found.
	 */
	static getInput(id) {
		const input = document.getElementById(id);
		Validator.validateHTMLInput(input, id);
		return input.value.trim();
	}

	/**
	 * Collects multiple form input values by their IDs.
	 *
	 * @param {string[]} inputIds - Array of input IDs.
	 * @returns {Record<string, string>} Object mapping IDs to values.
	 */
	static getFormInput(inputIds) {
		return inputIds.reduce((acc, id) => {
			acc[id] = HTMLHandler.getInput(id);
			return acc;
		}, {});
	}

	/**
	 * Clears the value of a single input field.
	 *
	 * @param {string} id - Input element ID.
	 */
	static clearInput(id) {
		const input = document.getElementById(id);
		if (Validator.isHTMLInputElement(input)) {
			input.value = "";
		}
	}

	/**
	 * Clears multiple input fields.
	 *
	 * @param {string[]} inputIds - Array of input IDs.
	 */
	static clearForm(inputIds) {
		inputIds.forEach((id) => HTMLHandler.clearInput(id));
	}

	/**
	 * Adds multiple paragraphs to a container.
	 *
	 * @param {string[]} items - Array of text content.
	 * @param {HTMLElement} container - Parent container.
	 */
	static addParagraphs(items, container) {
		items.forEach((item) => {
			const node = HTMLHandler.createNode("p", item);
			HTMLHandler.append(container, node);
		});
	}

	/**
	 * Finds a single element inside a container using a CSS selector.
	 *
	 * @param {ParentNode} container - Container to search in.
	 * @param {string} selector - CSS selector.
	 * @returns {Element|null} Found element or null.
	 */
	static findElement(container, selector) {
		return container.querySelector(selector);
	}

	/**
	 * Finds multiple elements inside a container using a CSS selector.
	 *
	 * @param {ParentNode} container - Container to search in.
	 * @param {string} selector - CSS selector.
	 * @returns {NodeListOf<Element>} List of found elements.
	 */
	static findElements(container, selector) {
		return container.querySelectorAll(selector);
	}

	/**
	 * Returns an element by ID.
	 *
	 * @param {string} id - Element ID.
	 * @returns {HTMLElement|null} Element or null if not found.
	 */
	static getElementById(id) {
		return document.getElementById(id);
	}

	/**
	 * Adds a record object to a list inside a container.
	 * If list doesn't exist, it will be created.
	 *
	 * @param {HTMLElement} listContainer - Container to append to.
	 * @param {{id: string, toString: () => string}} recordData - Record to render.
	 */
	static addRecordToList(listContainer, recordData) {
		let list = HTMLHandler.findElement(listContainer, "ol");
		if (!list) {
			list = HTMLHandler.createNode("ol");
			HTMLHandler.append(listContainer, list);
		}
		HTMLHandler.append(list, HTMLHandler.renderRecord(recordData));
	}

	/**
	 * Renders a single record with a delete button.
	 *
	 * @param {{id: string, toString: () => string}} recordData
	 * @returns {HTMLLIElement} List item element.
	 */
	static renderRecord(recordData) {
		const record = HTMLHandler.createNode("li", recordData.toString());
		const deleteBtn = HTMLHandler.createButton("Delete");
		deleteBtn.dataset.id = recordData.id;
		HTMLHandler.append(record, deleteBtn);
		return record;
	}
}

export default HTMLHandler;
