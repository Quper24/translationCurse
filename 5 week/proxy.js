'use strict';
// https://learn.javascript.ru/proxy
// Это паттерн из программирования
// Proxy это объект, который оборачивает другой объект и перехватывает разные действия с ним

{
	const data = {
		firstName: 'Max',
		lastName: 'MacLeod',
		age: 224,
		//cityBorn: 'Pluto'
	};

	const person = new Proxy(data, {});

	console.log(person.firstName);
	console.log(person.age);
	console.log(person.cityBorn);
}
// можем добавить геттеры и сеттеры ко всем свойствам разом
{
	const data = {
		firstName: 'Max',
		lastName: 'MacLeod',
		age: 224,
	};

	const person = new Proxy(data, {
		get(obj, key) {
			console.log('get', key);
			return obj[key];
		},
		set(obj, key, val) {
			console.log('set', key, val);
			obj[key] = val;
			return true;
		}
	});

	person.age = 500;

	console.log(person.firstName);
	console.log(person.age);
	console.log(person.cityBorn);
}
// для чего это нужно, в геттере и сеттере можем выполнить исключения, давайте что нибудь добавим
{
	const data = {
		firstName: 'Max',
		lastName: 'MacLeod',
		age: 224,
		//cityBorn: 'Pluto'
	};

	const person = new Proxy(data, {
		get(obj, key) {
			console.log('get', key);
			if (key === 'country') return 'Russia';
			if (!obj[key]) {
				return '😛';
			}
			return obj[key];
		},
		set(obj, key, val) {
			console.log('set', key, val);
			if (key === 'age' && isNaN(parseFloat(val))) {
				console.log('age может быть только число!');
				return true;
			}
			obj[key] = val;
			return true;
		}
	});

	person.age = 'sdsd';

	console.log(person.firstName);
	console.log(person.age);
	console.log(person.cityBorn);
	console.log(person.country);
}

