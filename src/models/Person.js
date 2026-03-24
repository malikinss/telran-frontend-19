// ./src/models/Person.js

import Validator from "../utils/Validation.js";

/**
 * Represents an immutable Person entity.
 *
 * Encapsulates personal data such as ID, name, and birth date,
 * and provides utility methods for comparison and age calculation.
 */
class Person {
	/**
	 * Creates a new Person instance.
	 *
	 * @param {string} id - Unique identifier of the person.
	 * @param {string} firstName - Person's first name.
	 * @param {string} lastName - Person's last name.
	 * @param {string} birthDate - Date of birth (expected format: YYYY-MM-DD).
	 *
	 * @throws {TypeError} If any argument is invalid.
	 */
	constructor(id, firstName, lastName, birthDate) {
		const validated = Person._validate(id, firstName, lastName, birthDate);

		/** @type {string} */
		this.id = validated.id;

		/** @type {string} */
		this.firstName = validated.firstName;

		/** @type {string} */
		this.lastName = validated.lastName;

		/** @type {string} */
		this.birthDate = validated.birthDate;

		// Make object immutable
		Object.freeze(this);
	}

	/**
	 * Determines whether the birthday has not yet occurred this year.
	 *
	 * @private
	 * @static
	 *
	 * @param {Date} today - Current date.
	 * @param {Date} past - Birth date.
	 * @returns {boolean} True if birthday has not occurred yet this year.
	 */
	static _dayNotReached(today, past) {
		const monthDiff = today.getMonth() - past.getMonth();

		return (
			monthDiff < 0 ||
			(monthDiff === 0 && today.getDate() < past.getDate())
		);
	}

	/**
	 * Calculates the current age of the person.
	 *
	 * @returns {number} Age in full years.
	 */
	age() {
		const today = new Date();
		const birth = new Date(this.birthDate);

		let age = today.getFullYear() - birth.getFullYear();

		if (Person._dayNotReached(today, birth)) {
			age--;
		}

		return age;
	}

	/**
	 * Returns a human-readable string representation of the person.
	 *
	 * @returns {string} Formatted string with full name, birth date, and ID.
	 */
	toString() {
		return `${this.firstName} ${this.lastName} | Date of Birth: ${this.birthDate} [ID: ${this.id}]`;
	}

	/**
	 * Compares this person with another person by ID.
	 *
	 * @param {*} other - Object to compare with.
	 * @returns {boolean} True if both are Person instances with the same ID.
	 */
	equals(other) {
		return Person.isPerson(other) && this.id === other.id;
	}

	/**
	 * Validates and normalizes input data.
	 *
	 * @private
	 * @static
	 *
	 * @param {string} id
	 * @param {string} firstName
	 * @param {string} lastName
	 * @param {string} birthDate
	 *
	 * @returns {{
	 *   id: string,
	 *   firstName: string,
	 *   lastName: string,
	 *   birthDate: string
	 * }}
	 *
	 * @throws {TypeError} If validation fails.
	 */
	static _validate(id, firstName, lastName, birthDate) {
		Validator.validateString(id, "ID");
		Validator.validateString(firstName, "First name");
		Validator.validateString(lastName, "Last name");
		Validator.validateString(birthDate, "Birth Date");

		const parsedDate = new Date(birthDate);
		Validator.validatePastDate(parsedDate);

		return {
			id: id.trim(),
			firstName: firstName.trim(),
			lastName: lastName.trim(),
			birthDate: birthDate.trim(),
		};
	}

	/**
	 * Creates a Person instance from a plain object.
	 *
	 * @param {{
	 *   id: string,
	 *   firstName: string,
	 *   lastName: string,
	 *   birthDate: string
	 * }} obj - Source object.
	 *
	 * @returns {Person} New Person instance.
	 *
	 * @throws {TypeError} If object is invalid.
	 */
	static fromObject(obj) {
		Validator.validateObject(obj);
		return new Person(obj.id, obj.firstName, obj.lastName, obj.birthDate);
	}

	/**
	 * Checks whether a value is a Person instance.
	 *
	 * @param {*} person - Value to check.
	 * @returns {boolean} True if value is instance of Person.
	 */
	static isPerson(person) {
		return person instanceof Person;
	}
}

export default Person;
