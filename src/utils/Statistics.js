// ./src/utils/Statistics.js

import Validator from "./Validation.js";

/**
 * Utility class for performing statistical calculations on numeric arrays.
 */
class Statistics {
	/**
	 * Returns the minimum value in the array.
	 *
	 * @param {number[]} values
	 * @returns {number}
	 */
	static min(values) {
		Validator.validateNonEmptyNumberArray(values);
		return Math.min(...values);
	}

	/**
	 * Returns the maximum value in the array.
	 *
	 * @param {number[]} values
	 * @returns {number}
	 */
	static max(values) {
		Validator.validateNonEmptyNumberArray(values);
		return Math.max(...values);
	}

	/**
	 * Calculates the average (mean) value.
	 *
	 * @param {number[]} values
	 * @returns {number}
	 */
	static avg(values) {
		Validator.validateNonEmptyNumberArray(values);

		const sum = values.reduce((acc, v) => acc + v, 0);
		return Math.round(sum / values.length);
	}
}

export default Statistics;
