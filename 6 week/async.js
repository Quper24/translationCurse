console.log(Function);

const AsyncFunction = (async () => {
}).constructor;
console.log(AsyncFunction);


const func = () => {
};
const asyncFunc = async () => {
};

console.dir(func);
console.dir(asyncFunc);


// Объявление функций
{
	function foo(a, b) {
		return a + b;
	}

	console.log('foo(2,3):', foo(2, 3));

	const sum = function (a, b) {
		return a + b;
	};

	console.log('sum(2,3):', sum(2, 3));


	const multi = (a, b) => a * b;

	console.log('multi(2,3):', multi(2, 3));

	const obj = {
		a: 2,
		even(n) {
			return !(n % this.a);
		}
	};

	console.log('obj.even(30):', obj.even(30));

	class Transport {
		constructor(brand, model) {
			this.brand = brand;
			this.model = model;
		}

		concat() {
			return this.brand + ' ' + this.model;
		}

		static newInit(brand, model) {
			return new Transport(brand, model);
		}
	}

	const mazda = new Transport('Mazda', 'CX5');

	console.log('mazda.concat():', mazda.concat());


}


// Объявление ассинхронных функций
{
	async function foo(a, b) {
		return a + b;
	}

	console.log('foo(2,3):', foo(2, 3));

	const sum = async function (a, b) {
		return a + b;
	};

	console.log('sum(2,3):', sum(2, 3));


	const multi = async (a, b) => a * b;

	console.log('multi(2,3):', multi(2, 3));

	const obj = {
		a: 2,
		async even(n) {
			return !(n % this.a);
		}
	};

	console.log('obj.even(30):', obj.even(30));

	class Transport {
		constructor(brand, model) {
			this.brand = brand;
			this.model = model;
		}

		async concat() {
			return this.brand + ' ' + this.model;
		}

		static async newInit(brand, model) {
			return new Transport(brand, model);
		}
	}

	const mazda = new Transport('Mazda', 'CX5');

	console.log('mazda.concat():', mazda.concat());

	/*
		Все что возвращает ассинхронная функция оборачивается в Promise
		Правда если возвращаем Promise он повторно не оборачивается
	*/

	(() => {
		foo(2, 3).then(res => console.log(res));
		sum(2, 3).then(res => console.log(res));
		multi(2, 3).then(res => console.log(res));
		obj.even(30).then(res => console.log(res));
		mazda.concat().then(res => console.log(res));
	})();


	(async () => {
		console.log('foo(2,3):', await foo(2, 3));
		console.log('sum(2,3):', await sum(2, 3));
		console.log('multi(2,3):', await multi(2, 3));
		console.log('obj.even(30):', await obj.even(30));
		console.log('mazda.concat():', await mazda.concat());
	})();

	/* await распаковывает из промиса */
}


