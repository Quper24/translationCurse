const throttle = (fn, msec) => {
	let lastCall = 0;
	return (...args) => {
		const previousCall = lastCall;
		lastCall = Date.now();
		if (previousCall === undefined ||
            (lastCall - previousCall) > msec) {
			fn(...args);
		}
	};
};

const debounce = (fn, msec) => {
	let lastCall = 0;
	let lastCallTimer = 0;
	return (...args) => {
		const previousCall = lastCall;
		lastCall = Date.now();
		if (previousCall && ((lastCall - previousCall) <= msec)) {
			clearTimeout(lastCallTimer);
		}
		lastCallTimer = setTimeout(() => fn(...args), msec);
	};
};

const logger = args => console.log(`Вызов функции с аргументами ${args}`);

// {
// 	const throttledLogger = throttle(logger, 2000);
//
// 	console.log(0);
// 	throttledLogger(0);
//
// 	setTimeout(() => {
// 		console.log(1);
// 		throttledLogger(1);
// 	}, 1000);
//
// 	setTimeout(() => {
// 		console.log(4);
// 		throttledLogger(4);
// 	}, 4000);
//
// 	setTimeout(() => {
// 		console.log(5);
// 		throttledLogger(5);
// 	}, 5000);
//
// 	setTimeout(() => {
// 		console.log(7);
// 		throttledLogger(7);
// 	}, 8000);
// }

{
	const logger = args => console.log(`Вызов функции с аргументами ${args}`);
	const debouncedLogger = debounce(logger, 2000);

	console.log(0);
	debouncedLogger(0);

	setTimeout(() => {
		console.log(1);
		debouncedLogger(1);
	}, 1000);

	setTimeout(() => {
		console.log(4);
		debouncedLogger(4);
	}, 4000);

	setTimeout(() => {
		console.log(5);
		debouncedLogger(5);
	}, 5000);

	setTimeout(() => {
		console.log(7);
		debouncedLogger(7);
	}, 8000);
}
