'use strict';

/*
Функции высшего порядка

это функции у которой в качестве аргумента приходит функция
или в качестве результата может выходить функция

если функция только в аргументах, то это колбек;
если функция только в результате, то это фабрика функций на замыканиях;
если возвращаемая функция имеет тот же смысл, что и получаемая в аргументах
(+ дополнительное поведение), то это обертка;
очень редко бывает, что возвращаемая функция не связана с функцией из аргументов
(но пока ни кто не нашел вразумительного примера, где это реально нужно);
если на выходе класс или функция-конструктор,
то это фабрики классов и прототипов соответственно;

через них делается математические вычисления
и различные паттерны проектирования и ассинхронное программирование

пример коллбека

 */

{ //callback

	const foo = function(data, callback) {
		if (typeof (data) === 'string') {
			callback(data, 'строка');
		} else {
			callback(data, "не строка");
		}
	};

	foo(123, function(data, res) {
		console.log(data, res);
	});

}

{ // замыкание

	const bar = function(a) {
		const b = "второго замкнуло";
		return function(c) {
			console.log(a, b, c);
		};
	};

	const bar1 = bar('Первый замыкаем');

	bar1('Последний не замкнут');
}

{ ///цепочка замыканий (чейнинг)

	const foo = function(a) {
		return function(b) {
			return function(c) {
				return a + b + c;
			};
		};
	};

	const foo1 = foo(1);
	const foo2 = foo1(2);
	const res1 = foo2(3);
	const res2 = foo(1)(2)(3);

	if (res1 === res2) {
		console.log('a + b + c =', res1);
	}

	// это похоже на карирование но не совсем,
	// карирование я вам через пару недель покажу на трансляции
}

{
	// мы так же можем создать объект и при вызове
	// функции которая замкнута на этом объекте
	// добавлять в этот объект данные

	const foo = function() {
		const arr = [];
		return function(a) {
			arr.push(a);
			console.log(arr);
		};
	};

	const foo1 = foo();
	const foo2 = foo();


	foo1(5);
	foo2('hi');

	foo1('hello');
	foo2('10');
}

{
	// вот такой код что мы сейчас написали позволяет
	// с помощью условий сделать кеширование


	const foo = function() {
		const cache = {};
		return function(key) {
			if (cache[key]) {
				console.log(key + ' уже есть в кеш');
			} else {
				cache[key] = 'val: ' + key;
				console.log(cache);
			}
		};
	};

	const foo1 = foo();
	const foo2 = foo();


	foo1(5);
	foo1(5);
	foo1('Hello');
	foo1('5');
	foo2(5);

}
//--------------------- todo
{
	// иногда надо обернуть функцию для её логирования

	const logger = function(fn) {
		return function() {
			const arg = Array.from(arguments);
			const res = fn.apply(null, arg);
			console.log('Вызов функции: ' + fn.name + '(' + arg + ')\r' +
				'Результат:' + res);
			return res;
		};
	};

	function sum(a, b, c) {
		return a + b + c;
	}

	const logSum = logger(sum);

	logSum(1, 2, 3);

}

// вот такие способы применения функций высшего порядка

{
	// еще есть применение как Listener
	// то есть на каждый элемент массива мы хотим применить какие то действия

	const eacher = function(arr, callback) {
		for (const item of arr) {
			callback(item);
		}
	};

	const names = ['Иван', 'Пётр', 'Василий'];

	const named = function(name) {
		console.log('Имя: ' + name);
	};

	eacher(names, named);


	// сейчас в JS есть удобный способ уже встроеный

	names.forEach(named);

	// кстати метод forEach тоже функция высшего порядка =)
	// как и map, filter и остальные

}

{
	// правда отчасти этот код не очень хороший
	// он синхронный, то есть если массив будет очень большой,
	// то у нас заблокируеться выполлнение остального кода
	// вы еще не проходили ассинхронность, но так примерчик покажу вам как было бы лучше
	// этот же код перепишем

	const eacher = function(arr, callback) {
		let count = 0;
		const timer = setInterval(function() {
			callback(arr[count++]);
			if (count >= arr.length) clearInterval(timer);
		}, 0);
	};


	const names = ['Иван', 'Пётр', 'Василий'];

	function named(name) {
		console.log('Имя: ' + name);
	}

	eacher(names, named);

}


