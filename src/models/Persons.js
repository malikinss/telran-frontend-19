// ./src/models/Persons.js

import Person from "./Person.js";
import ErrorHandler from "../utils/ErrorHandler.js";
import Statistics from "../utils/Statistics.js";

/**
 * Represents a collection of Person entities.
 *
 * Internally uses a Map for efficient lookup by ID.
 * Provides CRUD operations and statistical calculations.
 */
class Persons {
	/**
	 * Initializes an empty Persons collection.
	 */
	constructor() {
		/** @private @type {Map<string, Person>} */
		this._persons = new Map();
	}

	/**
	 * Adds a Person to the collection.
	 *
	 * @param {Person} person - Person instance to add.
	 * @returns {boolean} True if successfully added.
	 *
	 * @throws {TypeError} If argument is not a Person.
	 * @throws {Error} If a Person with the same ID already exists.
	 */
	add(person) {
		if (!Person.isPerson(person)) {
			throw new TypeError("Only instances of Person can be added.");
		}

		if (this.hasPerson(person.id)) {
			ErrorHandler.alertAndThrow(
				`Person with ID ${person.id} already exists.`,
				Error,
			);
		}

		this._persons.set(person.id, person);
		return true;
	}

	/**
	 * Checks if a Person with given ID exists.
	 *
	 * @param {string} id - Person ID.
	 * @returns {boolean} True if exists.
	 */
	hasPerson(id) {
		return this._persons.has(id);
	}

	/**
	 * Removes a Person by ID.
	 *
	 * @param {string} id - Person ID.
	 * @returns {boolean} True if the person was removed.
	 */
	remove(id) {
		return this._persons.delete(id);
	}

	/**
	 * Finds a Person by ID.
	 *
	 * @param {string} id - Person ID.
	 * @returns {Person|null} Found Person or null if not found.
	 */
	find(id) {
		return this._persons.get(id) || null;
	}

	/**
	 * Returns all persons as an array.
	 *
	 * @returns {Person[]} Array of Person instances.
	 */
	allPersons() {
		return Array.from(this._persons.values());
	}

	/**
	 * Returns number of persons in the collection.
	 *
	 * @returns {number}
	 */
	size() {
		return this._persons.size;
	}

	/**
	 * Checks whether the collection is empty.
	 *
	 * @returns {boolean}
	 */
	isEmpty() {
		return this.size() === 0;
	}

	/**
	 * Removes all persons from the collection.
	 */
	clear() {
		this._persons.clear();
	}

	/**
	 * Calculates statistical data based on persons' ages.
	 *
	 * @returns {{
	 *   total: number,
	 *   avg: number|null,
	 *   min: number|null,
	 *   max: number|null
	 * }}
	 *
	 * - total: number of persons
	 * - avg: average age
	 * - min: minimum age
	 * - max: maximum age
	 */
	statistics() {
		const ages = this._getAges();

		const total = this.size();
		const avg = Statistics.avg(ages);
		const min = Statistics.min(ages);
		const max = Statistics.max(ages);

		return { total, avg, min, max };
	}

	/**
	 * Extracts ages of all persons.
	 *
	 * @private
	 * @returns {number[]|null} Array of ages or null if empty.
	 */
	_getAges() {
		if (this.isEmpty()) return null;
		return Array.from(this._persons.values(), (p) => p.age());
	}
}

export default Persons;
