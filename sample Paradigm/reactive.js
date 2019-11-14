'use strict';

// https://ru.wikipedia.org/wiki/%D0%A4%D0%BE%D1%80%D0%BC%D1%83%D0%BB%D0%B0_%D0%93%D0%B5%D1%80%D0%BE%D0%BD%D0%B0

class Triangle {
	constructor(a, b, c) {
		this.triangle = { a, b, c };
		this.calculate();
	}

	calculate() {
		const { a, b, c } = this.triangle;
		const p = (a + b + c) / 2;

		this.triangle.area = Math.sqrt(p * (p - a) * (p - b) * (p - c)); //площадь
		this.triangle.perimeter = a + b + c;	//периметр

	}

	set a(n) {
		this.triangle.a = n;
		this.calculate();
	}

	set b(n) {
		this.triangle.b = n;
		this.calculate();
	}

	set c(n) {
		this.triangle.c = n;
		this.calculate();
	}

	get area() {
		return this.triangle.area;
	}

	get perimeter() {
		return this.triangle.perimeter;
	}

}

// Usage

const triangle = new Triangle(3, 4, 5);

console.dir({ area: triangle.area, perimeter: triangle.perimeter });  // Геронов треугольник

triangle.a = 12;
triangle.b = 13;

console.dir({ area: triangle.area, perimeter: triangle.perimeter }); // Сравнимые треугольники

