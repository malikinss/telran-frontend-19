// ./src/utils/Validator.js

/**
 * Utility class for validating different types of data.
 *
 * Provides static validation methods for:
 * - strings
 * - numbers
 * - objects
 * - dates
 * - arrays
 * - DOM elements
 * - functions
 *
 * All validation methods throw an error if validation fails.
 */
class Validator {
	/**
	 * Internal assertion helper.
	 *
	 * @param {boolean} condition - Condition to trigger the error.
	 * @param {string} message - Error message.
	 * @param {Function} [ErrorType=Error] - Error constructor.
	 * @throws {Error}
	 * @private
	 */
	static #assert(condition, message, ErrorType = Error) {
		if (condition) {
			throw new ErrorType(message);
		}
	}

	// ---------- STRING ----------

	/**
	 * Checks if value is not a valid non-empty string.
	 *
	 * @param {*} value - Value to check.
	 * @returns {boolean}
	 */
	static isEmptyString(value) {
		return typeof value !== "string" || value.trim().length === 0;
	}

	/**
	 * Validates non-empty string.
	 *
	 * @param {*} value - Value to validate.
	 * @param {string} name - Field name.
	 * @throws {TypeError}
	 */
	static validateString(value, name) {
		Validator.#assert(
			Validator.isEmptyString(value),
			`${name} must be a non-empty string.`,
			TypeError,
		);
	}

	// ---------- NUMBER ----------

	/**
	 * Checks if value is a positive integer.
	 *
	 * @param {*} value
	 * @returns {boolean}
	 */
	static isPositiveInteger(value) {
		return Number.isInteger(value) && value > 0;
	}

	/**
	 * Validates positive integer.
	 *
	 * @param {*} value
	 * @param {string} name
	 * @throws {TypeError}
	 */
	static validateInteger(value, name) {
		Validator.#assert(
			!Validator.isPositiveInteger(value),
			`${name} must be a positive integer.`,
			TypeError,
		);
	}

	// ---------- OBJECT ----------

	/**
	 * Validates object (not null).
	 *
	 * @param {*} value
	 * @throws {TypeError}
	 */
	static validateObject(value) {
		Validator.#assert(
			value === null || typeof value !== "object",
			"Value must be a valid object.",
			TypeError,
		);
	}

	// ---------- DATE ----------

	/**
	 * Checks if value is a valid Date.
	 *
	 * @param {*} value
	 * @returns {boolean}
	 */
	static isDate(value) {
		return value instanceof Date && !Number.isNaN(value.getTime());
	}

	/**
	 * Validates Date.
	 *
	 * @param {*} value
	 * @throws {TypeError}
	 */
	static validateDate(value) {
		Validator.#assert(
			!Validator.isDate(value),
			"Value must be a valid Date.",
			TypeError,
		);
	}

	/**
	 * Validates that date is in the past.
	 *
	 * @param {Date} value
	 * @throws {TypeError}
	 */
	static validatePastDate(value) {
		Validator.validateDate(value);

		Validator.#assert(
			value >= new Date(),
			"Date cannot be in the future.",
			TypeError,
		);
	}

	// ---------- ARRAY ----------

	/**
	 * Validates array.
	 *
	 * @param {*} value
	 * @throws {TypeError}
	 */
	static validateArray(value) {
		Validator.#assert(
			!Array.isArray(value),
			"Value must be an array.",
			TypeError,
		);
	}

	/**
	 * Validates non-empty array.
	 *
	 * @param {Array} value
	 * @throws {Error}
	 */
	static validateNonEmptyArray(value) {
		Validator.validateArray(value);

		Validator.#assert(value.length === 0, "Array cannot be empty.");
	}

	/**
	 * Validates array of numbers.
	 *
	 * @param {Array} value
	 * @throws {TypeError}
	 */
	static validateNumberArray(value) {
		Validator.validateArray(value);

		Validator.#assert(
			!value.every((v) => Number.isFinite(v)),
			"All elements must be valid numbers.",
			TypeError,
		);
	}

	/**
	 * Validates non-empty array of numbers.
	 *
	 * @param {*} value
	 */
	static validateNonEmptyNumberArray(value) {
		Validator.validateNonEmptyArray(value);
		Validator.validateNumberArray(value);
	}

	// ---------- DOM ----------

	/**
	 * Checks if value is an HTMLElement.
	 *
	 * @param {*} value
	 * @returns {boolean}
	 */
	static isHTMLElement(value) {
		return value instanceof HTMLElement;
	}

	/**
	 * Checks if value is an HTMLInputElement.
	 *
	 * @param {*} value
	 * @returns {boolean}
	 */
	static isHTMLInputElement(value) {
		return value instanceof HTMLInputElement;
	}

	/**
	 * Checks if value is an HTMLButtonElement.
	 *
	 * @param {*} value
	 * @returns {boolean}
	 */
	static isHTMLButtonElement(value) {
		return value instanceof HTMLButtonElement;
	}

	/**
	 * Validates HTMLElement.
	 *
	 * @param {*} value
	 * @param {string} [name='Element']
	 * @throws {TypeError}
	 */
	static validateHTMLElement(value, name = "Element") {
		Validator.#assert(
			!Validator.isHTMLElement(value),
			`${name} must be a valid HTMLElement.`,
			TypeError,
		);
	}

	/**
	 * Validates HTMLInputElement.
	 *
	 * @param {*} value
	 * @param {string} id
	 * @throws {Error}
	 */
	static validateHTMLInput(value, id) {
		Validator.#assert(
			!Validator.isHTMLInputElement(value),
			`Input element with id '${id}' not found.`,
		);
	}

	/**
	 * Validates HTMLButtonElement.
	 *
	 * @param {*} value
	 * @param {string} [name='Button']
	 * @throws {Error}
	 */
	static validateButton(value, name = "Button") {
		Validator.#assert(
			!Validator.isHTMLButtonElement(value),
			`${name} not found or is not a button.`,
		);
	}

	/**
	 * Validates that a container element exists.
	 *
	 * @param {*} container - Container to validate.
	 * @param {string} [containerName='Unknown'] - Container name for error message.
	 * @throws {Error} If container is not found.
	 */
	static validateContainer(container, containerName = "Unknown") {
		Validator.#assert(
			!container,
			`${containerName} container not found.`,
			Error,
		);
	}

	// ---------- FUNCTION ----------

	/**
	 * Checks if value is a function.
	 *
	 * @param {*} value
	 * @returns {boolean}
	 */
	static isFunction(value) {
		return typeof value === "function";
	}

	/**
	 * Checks if value is defined.
	 *
	 * @param {*} value
	 * @returns {boolean}
	 */
	static hasContent(value) {
		return value !== undefined;
	}
}

export default Validator;
