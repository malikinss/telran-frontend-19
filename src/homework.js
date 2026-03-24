// ./src/homework.js

import PersonsView from "./view/PersonsView.js";
import ErrorHandler from "./utils/ErrorHandler.js";

/**
 * Application entry point.
 *
 * Initializes the PersonsView and handles any runtime errors.
 *
 * Side effects:
 * - creates UI instance
 * - may trigger DOM manipulations
 *
 * @throws {Error} Rethrows error after handling
 */
function main() {
	try {
		new PersonsView();
	} catch (error) {
		ErrorHandler.alertAndThrow(error);
	}
}

main();
