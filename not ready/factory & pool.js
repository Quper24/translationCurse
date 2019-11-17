'use strict';

// Фабрики и пулы
//Фабрика / Factory - функция или метод который создает объекты, функции,
// структур данных или экземпляры класса в обход конструктора или функциональных объектов.

// Объектный Пул / Object Pool - Множество заранее созданных объектов
// (или массивов, сокетов, буферов, структур данных и других программных абстракций)
// из пула мы можем брать эти экземпляры и отдавать их обратно после использования.


function factory1(brand, model, color) {
	return { brand, model, color };
}

const factory2 = (brand, model, color) => ({ brand, model, color });


const car1 = factory1('Mazda', 3, 'blue');
const car2 = factory2('mini', 'clubmen', 'Indian Summer Red');

console.log(car1);
console.log(car2);


// это простая фабрика объектов, могут быть фабрики прототипов, классов, функций

{ //прототип
	const logable = fields => {

		function Logable(data) {
			this.values = data;
		}

		for (const key in fields) {
			Object.defineProperty(Logable.prototype, key, {
				get() {
					console.log('Чтение ключа:', key);
					return this.values[key];
				},
				set(value) {
					console.log('Запись ключа:', key, value);
					const def = fields[key];
					const valid = (
						typeof value === def.type &&
						def.validate(value)
					);
					if (valid) this.values[key] = value;
					else console.log('Не верные данные:', key, value);
				}
			});
		}

		Logable.prototype.toString = function() {
			let result = this.constructor.name + ': ';
			for (const key in fields) {
				result += this.values[key] + ' ';
			}
			return result;
		};

		return Logable;

	};


	const Car = logable({
		model: { type: 'string', validate: name => name.length > 0 },
		year: { type: 'number', validate: born => !(born % 1) },
	});

	const car1 = new Car({ model: 'Mazda 3', year: 2007 });
	console.log(car1.toString());
	car1.year = 2006;
	console.log(car1.year);
	car1.year = 2006.5;
	car1.year = 'old';
	car1.model = 'BMW 3';
	console.log(car1.toString());
}


{ // фабрика классов

	const logable = fields => class Logable {
		constructor(data) {
			this.values = data;
			for (const key in fields) {
				Object.defineProperty(Logable.prototype, key, {
					get() {
						console.log('Чтение ключа:', key);
						return this.values[key];
					},
					set(value) {
						console.log('Запись ключа:', key, value);
						const def = fields[key];
						const valid = (
							typeof value === def.type &&
							def.validate(value)
						);
						if (valid) this.values[key] = value;
						else console.log('Не верные данные:', key, value);
					}
				});
			}
		}

		toString() {
			let result = this.constructor.name + '\t';
			for (const key in fields) {
				result += this.values[key] + '\t';
			}
			return result;
		}
	};


	const Car = logable({
		model: { type: 'string', validate: name => name.length > 0 },
		year: { type: 'number', validate: born => !(born % 1) },
	});

	const car1 = new Car({ model: 'Mazda 3', year: 2007 });
	console.log(car1.toString());
	car1.year = 2006;
	console.log(car1.year);
	car1.year = 2006.5;
	car1.year = 'old';
	car1.model = 'BMW 3';
	console.log(car1.toString());

}

{ // фабрика функций
	const colors = {
		warning: '\x1b[1;33m',  // эскейп последовательность цвета
		error: '\x1b[0;31m',
		info: '\x1b[1;37m'
	};

	const logger = (level = 'info') => {
		const color = colors[level];
		return s => {
			const date = new Date().toISOString();
			console.log(color + date + '\t' + s);
		};
	};

	const warning = logger('warning');
	warning('Hello');

	const error = logger('error');
	error('Hello error');

	const info = logger('info');
	info('Hello error');
}


{ // метод фабрика
	class Car {
		constructor(model) {
			this.model = model;
		}

		static factory(model) {
			return new Car(model);
		}
	}


	const car1 = new Car('Mazda 3');
	console.dir({ car1 });

	const car2 = Car.factory('bmw 3');
	console.dir({ car2 });

}
