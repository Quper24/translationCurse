// абстракция
// построение абстракции не только в ООП используется, абстрация это модель предметной области
// Сам класс это модель, это и есть абстракция


class Planet {
	constructor(name, size) {
		this.name = name;
		this.size = size;
	}
}

class WashingMachine {
	constructor(brand, model, programs) {
		this.brand = brand;
		this.model = model;
		this.programs = programs;
		this.door = 'close';
	}

	openDoor() {
		this.door = 'open'
	}

	closeDoor() {
		this.door = 'close'
	}

	checkCloseDoor() {
		return this.door === 'close';
	}

	washing(program) {
		if (this.checkCloseDoor()) {
			console.log('Стираю на программе: ' + program);
		} else {
			console.log('Отказываюсь стирать, дверь не закрыта');
		}

	}

}


// то что мы выдумали тоже может быть классом абстракцией

// class Component extends HTMLElement {
// 	constructor() {
// 		super()
// 		this.attachShadow({mode: 'open'})
// 		this.text = 'Макс';
// 		this.changeText = 'Лескин';
// 	}
//
// 	connectedCallback() {
// 		this.shadowRoot.innerHTML = `<div><button>${this.text}</button></div>`;
// 		this.shadowRoot.querySelector('button').addEventListener('click', () => {
// 			this.shadowRoot.innerHTML = `<div><button>${this.changeText}</button></div>`;
// 		})
// 	}
// }
//
// window.customElements.define('max-leskin', Component);


// про инкапсуляцию,
// весь смысл создание класса у которого есть состояние и поведение это и есть инкапсуляция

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
	}

	const triangle = new Triangle(3, 4, 5);
	console.log(triangle)
	console.log(triangle.perimeter)

}

// сокрытие


{
	class TriangleHide {
		constructor(a, b, c) {
			this.getPerimeter = () => a + b + c;
		}

		get perimeter() {
			return this.getPerimeter();
		}
	}

	const triangleHide = new TriangleHide(3, 4, 5);
	console.log(triangleHide)
	console.log(triangleHide.perimeter)

}

// еще скрывают/защищают свойства другими способами

// конвенция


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
	}

	const triangle = new Triangle(3, 4, 5);
	console.log(triangle)
	console.log(triangle.perimeter)

}


// скрывать поля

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
	}

	const triangle = new Triangle(3, 4, 5);
	console.log(triangle)
	console.log(triangle.perimeter)

	triangle.a = 5

	console.log(triangle)
	console.log(triangle.perimeter)

}


// Символы
{

	const X = Symbol('a');
	const Y = Symbol('b');
	const Z = Symbol('c');

	class Triangle {
		constructor(a, b, c) {
			this[X] = a;
			this[Y] = b;
			this[Z] = c;
		}

		get perimeter() {
			return this[X] + this[Y] + this[Z];
		}
	}

	const triangle = new Triangle(3, 4, 5);
	console.log(triangle)
	console.log(triangle.perimeter)

	triangle.a = 5

	console.log(triangle)
	console.log(triangle.perimeter)

}

// static

{

	class Triangle {
		static create(a, b, c) {
			const triangle = new Triangle();
			triangle.getPerimeter = () => a + b + c;
			return triangle
		}

		get perimeter() {
			return this.getPerimeter();
		}
	}

	const triangle = Triangle.create(3, 4, 5);
	console.log(triangle)
	console.log(triangle.perimeter)

	triangle.a = 5;

	console.log(triangle)
	console.log(triangle.perimeter)

}

// IIFE

{

	const Triangle = (() => {
		const hidden = new WeakMap();

		return class {
			constructor(a, b, c) {
				hidden.set(this, {a, b, c});
			}

			get perimeter() {
				const {a, b, c} = hidden.get(this);
				return a + b + c;
			}
		}
	})();

	const triangle = new Triangle(3, 4, 5);
	console.log(triangle)
	console.log(triangle.perimeter)

	triangle.a = 5;

	console.log(triangle)
	console.log(triangle.perimeter)

}


// Полиморфизм
// Полиморфизм когда в каждом унаследованном классе есть метод который есть у всех классов, но он работает по разному

class Transport {
	constructor({type, brand, model}) {
		this.type = type;
		this.brand = brand;
		this.model = model;
	}

	text() {
		console.log(this.type + ' ' + this.brand + ' ' + this.model)
	}
}

class Auto extends Transport() {
	constructor(option) {
		super(option);
		this.type = 'Автомобиль';
	}

	text() {
		console.log('Тачка ' + this.brand + ' ' + this.model)
	}
}

class Moto extends Transport() {
	constructor(option) {
		super(option);
		this.type = 'Мотоцикл';
	}

	text() {
		console.log('Байк ' + this.brand + ' ' + this.model)
	}
}
