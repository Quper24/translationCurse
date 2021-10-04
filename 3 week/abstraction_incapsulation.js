'use strict';

/*


но нужно понять сначала что такое абстракция

когда мы пишем программу не обязательно ООП мы строим абстракцию или абстракции

модель из реального мира или выдуманная модель

*/

class Character {
	constructor(username, race, type) {
		this.username = username;
		this.race = race;
		this.type = type;
	}
}

const kadgar = new Character('Кадгар', 'Человек', 'Маг');

console.log(kadgar);


// можем создать веб компонент

class ComponentMax extends HTMLElement {
	constructor() {
		super();
		this.attachShadow({mode: 'open'});
		this.text = 'Макс';
		this.changeText = 'Лескин';
	}

	connectedCallback() {
		this.shadowRoot.innerHTML = `<button>${this.text}</button>`;
		this.shadowRoot.querySelector('button').addEventListener('click', () => {
			this.shadowRoot.innerHTML = `<button>${this.changeText}</button>`;
		});
	}
}

window.customElements.define('max', ComponentMax);

// на странице добавим <max></max>


// невозможно построить класс без инкапсуляции, многе путают инкапсуляцию с сокрытием
// инкапсуляция это не сокрытие если у класса есть состояние и поведение это уже является инкапсуляцией
// есть поля и методы

// абстрация это - моделирование
// инкапсуляция - это техника программирования которая позволяет строить абстрации

{
	class Triangle {
		constructor(a, b, c) {
			this.a = a;
			this.b = b;
			this.c = c;
		}

		get perimeter() {
			return this.a + this.b + this.c;
		}

		get area() {
			const p = (this.a + this.b + this.c) / 2;
			// const p = this.getPerimeter() / 2;
			return Math.sqrt(p * (p - this.a) * (p - this.b) * (p - this.c));
		}
	}

	/*
	сам треуголнк знает собственную структуру, но мы не знаем её это и есть инкапсуляция,
	мы даже не знаем что считываение perimeter и area это вызовы методов, это скрыто за классом
	 */

	const triangle = new Triangle(3, 4, 5);

	console.log(triangle);
	console.log(triangle.area);
}

/*
ну и нужно понять что такое сокрытие
*/

{

	class Triangle {
		constructor(a, b, c) {
			this.getPerimeter = () => a + b + c;
			this.getArea = () => {
				const p = this.getPerimeter / 2;
				return Math.sqrt(p * (p - a) * (p - b) * (p - c));
			};
		}

		get perimeter() {
			return this.getPerimeter();
		}

		get area() {
			return this.getArea();
		}
	}

	const triangle = new Triangle(3, 4, 5);

	console.log(triangle);
	console.log(triangle.area);

}

// сокрытие договоренность или другими словами конвенция

{
	class Triangle {
		constructor(a, b, c) {
			this._a = a;
			this._b = b;
			this._c = c;
		}

		get perimeter() {
			return this._a + this._b + this._c;
		}

		get area() {
			const p = this.perimeter / 2;
			return Math.sqrt(p * (p - this._a) * (p - this._b) * (p - this._c));
		}
	}

	/*
	сам треуголнк знает собственную структуру, но мы не знаем её это и есть инкапсуляция,
	мы даже не знаем что считываение perimeter и area это вызовы методов, это скрыто за классом
	 */

	const triangle = new Triangle(3, 4, 5);

	console.log(triangle);
	console.log(triangle.area);
	// поля мы видим но есть договорённость у разработчиков что поля с нижним подчеркиванием не менять
}



// скрыть свойства
{
	class Triangle {
		constructor(a, b, c) {
			Object.defineProperty(this, 'a', {value: a, enumerable: false});
			Object.defineProperty(this, 'b', {value: b, enumerable: false});
			Object.defineProperty(this, 'c', {value: c, enumerable: false});

		}

		get perimeter() {
			return this.a + this.b + this.c;
		}

		get area() {
			const p = this.perimeter / 2;
			return Math.sqrt(p * (p - this.a) * (p - this.b) * (p - this.c));
		}
	}

	const triangle = new Triangle(3, 4, 5);

	console.log(triangle);
	console.log(triangle.area);
}

// использовать символ
{

	const A = Symbol('a')
	const B = Symbol('b')
	const C = Symbol('c')

	class Triangle {
		constructor(a, b, c) {
			this[A] = a;
			this[B] = b;
			this[C] = c;

		}

		get perimeter() {
			return this[A] + this[B] + this[C];
		}

		get area() {
			const p = this.perimeter / 2;
			return Math.sqrt(p * (p - this[A]) * (p - this[B]) * (p - this[C]));
		}
	}

	const triangle = new Triangle(3, 4, 5);

	console.log(triangle);
	console.log(triangle.area);
}

// новые скрыте поля
{
	class Triangle {
		#a; #b; #c;

		constructor(a, b, c) {
			this.#a = a;
			this.#b = b;
			this.#c = c;
		}

		get perimeter() {
			return this.#a + this.#b + this.#c;
		}

		get area(){
			const p = this.perimeter / 2;
			return Math.sqrt(p * (p - this.#a) * (p - this.#b) * (p - this.#c));
		};
	}

	const triangle = new Triangle(3, 4, 5);

	console.log(triangle);
	console.log(triangle.area);
}


// Можно чуть поизвращаться и вернуть объект из класса,
// но это больше на фабрику похоже,
// так как объект не будет принадлежать классу
{
	class Triangle {
		constructor(a, b, c) {
			return {
				get perimeter() {
					return a + b + c;
				},

				get area() {
					const p = this.perimeter / 2;
					return Math.sqrt(p * (p - a) * (p - b) * (p - c));
				},
			};
		}
	}

	const triangle = new Triangle(3, 4, 5);

	console.log(triangle);
	console.log(triangle.area);
}


// статический сетод можно добавить, только вызывать нужно будет без new
{
	class Triangle {
		static create(a, b, c) {
			const triangle = new Triangle();
			triangle.getPerimeter = () => a + b + c;
			triangle.getArea = () => {
				const p = triangle.getPerimeter() / 2;
				return Math.sqrt(p * (p - a) * (p - b) * (p - c));
			};
			return triangle;
		}

		get perimeter() {
			return this.getPerimeter();
		}

		get area() {
			return this.getArea();
		}
	}

	const triangle = Triangle.create(3, 4, 5);

	console.log(triangle);
	console.log(triangle.area);

}

// IIFE замыкание

//массив
{
	const Triangle = (() => {
		const hide = [];
		return class {
			constructor(a, b, c) {
				hide.push(a, b, c);
			}

			get perimeter() {
				const [a, b, c] = hide;
				return  a + b + c;
			}

			get area() {
				const [a, b, c] = hide;
				const p = this.perimeter / 2;
				return Math.sqrt(p * (p - a) * (p - b) * (p - c));
			}
		};

	})();

	const triangle = new Triangle(3, 4, 5);

	console.log(triangle);
	console.log(triangle.area);

}

// или ещё лучше защитить в коллекции
// если ссылки все на наш triangle будут удалены
// то garbage collection сборщик мусора из weekmap удалит наши значения
// и не будет хранить в памяти
{
	const Triangle = (() => {
		const hide = new WeakMap();
		return class {
			constructor(a, b, c) {
				hide.set(this, {a, b, c})
			}

			get perimeter() {
				const {a, b, c} = hide.get(this);
				return  a + b + c;
			}

			get area() {
				const {a, b, c} = hide.get(this);
				const p = this.perimeter / 2;
				return Math.sqrt(p * (p - a) * (p - b) * (p - c));
			}
		};

	})();

	const triangle = new Triangle(3, 4, 5);

	console.log(triangle);
	console.log(triangle.area);

}


