'use strict';
{
	const strKey = item => item.toString() + '(' + typeof item + ')';
	const generateKey = args => args.map(strKey).join(',');


	const memoize = fn => {
		const cache = {};

		return (...args) => {
			const key = generateKey(args);
			const val = cache[key];
			if (val) return val;
			const res = fn(...args);
			cache[key] = res;
			return res;
		};
	};


	const foo = (a, b) => {
		let res = 0;
		for (let i = a; i < b; i++) {
			res += i;
		}
		return res;
	};

	const fooMem = memoize(foo);

	// console.log('первый', fooMem(1, 1000000000));
	// console.log('промежуточный', fooMem(1, 1000000001));
	// console.log('второй', fooMem(1, 1000000000));


	// предлагаю взять функцию вычисления числа фибоначчи и проверить на ней

	const fib = n => (n <= 2 ? 1 : fib(n - 1) + fib(n - 2));

	const fibMem = memoize(fib);

	// console.time('фиб');
	// console.log(fib(20));
	// console.timeEnd('фиб');
	//
	// console.time('Мемфиб');
	// console.log(fibMem(20));
	// console.timeEnd('Мемфиб');
}


{
	const strKey = item => item.toString() + '(' + typeof item + ')';
	const generateKey = args => args.map(strKey).join(',');


	const memoize = (fn, length) => { // length - разрешенная длина, максимальное количество элементов
		const cache = new Map();	// коллекция Map

		return (...args) => {
			const key = generateKey(args);
			if (cache.has(key)) return cache.get(key);
			const res = fn(...args);
			if (cache.size >= length) {
				const firstKey = cache.keys().next().value;  // взять ключ, взять последний ключ, его значение
				console.log('удаляем', firstKey);
				cache.delete(firstKey); // удаляем его
			}
			cache.set(key, res);
			return res;
		};
	};


	const foo = (a, b) => {
		let res = 0;
		for (let i = a; i < b; i++) {
			res += i;
		}
		return res;
	};

	const fooMem = memoize(foo, 4);
	// этот пример для теста, вообще потому что размер кеша скорее всего будет сотни или тысячи

	console.log('0', fooMem(1, 1000000000));
	console.log('1', fooMem(1, 1000000001));
	console.log('3', fooMem(1, 1000000003));
	console.log('0', fooMem(1, 1000000000));
	console.log('1', fooMem(1, 1000000001));
	console.log('3', fooMem(1, 1000000003));
	console.log('2', fooMem(1, 1000000002));
	console.log('3', fooMem(1, 1000000003));
	console.log('0', fooMem(1, 1000000000));
	console.log('1', fooMem(1, 1000000001));
	console.log('3', fooMem(1, 1000000003));
	console.log('4', fooMem(1, 1000000004));
	console.log('5', fooMem(1, 1000000005));
	console.log('1', fooMem(1, 1000000001));
	console.log('5', fooMem(1, 1000000005));
	console.log('0', fooMem(1, 1000000000));
	console.log('5', fooMem(1, 1000000005));
	console.log('3', fooMem(1, 1000000003));


	// предлагаю взять функцию вычисления числа фибоначчи и проверить на ней


}
