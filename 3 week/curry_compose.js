'use strict';

{
	// https://docs.google.com/document/d/1Zp3vf-kajTNvnVEnWq4dr0dk20ivbqruMQFIe4NPVW4/edit
}


{
	const curry = (fn, ...par) => {
		const curried = (...args) => (
			fn.length > args.length ?
				curry(fn.bind(null, ...args)) :
				fn(...args)
		);
		return par.length ? curried(...par) : curried;
	};

	const fn = () => {
		console.log('Тестим таймер');
	};

	const timeout = (interval, fn) => setTimeout(fn, interval);

	const timer = curry(timeout);
	timer(2000)(fn);

	const timer3s = timer(3000);
	timer3s(fn);
}
