// ./src/utils/ErrorHandler.js

import Validator from "./Validation.js";

/**
 * Utility class for handling errors consistently.
 *
 * Provides methods to show an alert to the user and throw an exception.
 */
class ErrorHandler {
	/**
	 * Displays an alert with the given message and throws an error.
	 *
	 * @param {string} message - Message to show in the alert and pass to the error.
	 * @param {new (message: string) => Error} [ErrorType=Error] - Optional custom error constructor.
	 *
	 * @throws {Error} Throws the specified error type with the message.
	 *
	 * @example
	 * // Throws a standard Error with alert
	 * ErrorHandler.alertAndThrow("Something went wrong!");
	 *
	 * @example
	 * // Throws a TypeError with alert
	 * ErrorHandler.alertAndThrow("Invalid input", TypeError);
	 */
	static alertAndThrow(message, ErrorType = Error) {
		Validator.validateString(message, "Error message");
		const error = new ErrorType(message);
		alert(message);
		throw error;
	}
}

export default ErrorHandler;
