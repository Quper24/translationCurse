'use strict';
// я вам ранее показывал функцию чейнинг

{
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


}
// этот чейнинг я бы хотел переписать на новый синтаксис

{
	const foo = a => b => c => a + b + c;

	const foo1 = foo(1);
	const foo2 = foo1(2);
	const res1 = foo2(3);
	const res2 = foo(1)(2)(3);

	if (res1 === res2) {
		console.log('a + b + c =', res1);
	}
}

// все у нас точно так же работает


// давайте напишем чейнинг через прототип, это будет ченинг методов
{
	const Race = function(count) {
		this.count = count;
		this.racer = [];
	};

	Race.prototype.addRacer = function(name) {
		if (this.count <= 0) {
			console.log('Заявки больше не принимаются');
			return;
		}
		this.racer.push(name);
		this.count--;
		console.log(this.racer);
		return this;
	};

	const raceParisDakar = new Race(2);

	raceParisDakar.addRacer('Вася').addRacer('Петя').addRacer('Иван');


	// что нам позволяет использовать чейнинг, кто в чате подскажет??
	// правильный ответ return this
	// он возвращает нам обратно объект и это пзволяет нам применять к этому объекту снова его же методы
}

// давайте тоже самое напишем через классы
{

	class Race {
		constructor(count) {
			this.count = count;
			this.racer = [];
		}

		addRacer(name) {
			if (this.count <= 0) {
				console.log('Заявки больше не принимаются');
				return;
			}
			this.racer.push(name);
			this.count--;
			console.log(this.racer);
			return this;
		}
	}

	const raceParisDakar = new Race(2);

	raceParisDakar.addRacer('Вася').addRacer('Петя').addRacer('Иван');

}

{
	// в программировании есть такие понятия как функциональные объекты и функторы

	// Функциональный объект - объект функционального типа, который является функцией
	// и объектом одновременно.
	// Другими словами, функциональный объект может быть вызван,
	// как функция и может иметь свойства и методы, как объект.

	// Функтор / Functor - это функциональный объект, который является еще и рекурсивным замыканием.
	// Функтор хранит в замыкании защищенное значение и позволяющий отобразить это значение
	// в другой функтор через вызов функции.

	// это простые вещи в других языках применяеться очень часто и это основа,
	// в JS это уже более глубокое погружение

	// простой пример Функционального объекта

	function Foo(x) {
		this.x = x;
	}

	Foo.prototype.map = function(func) {
		return new Foo(func(this.x));
	};

	new Foo(5).map(a => console.log(a + a));
	new Foo('Привет').map(console.log);

	// теперь пример функтора

	function foo(x) {
		return function(fn) {
			return foo(fn(x));
		};
	}

	foo(5)(a => console.log(a + a));
	foo('привет')(console.log);

}

// к чему это я все) я хочу написать с помощью функтора наш пример с гонками

{

	const race = (count = 0, racer = []) => ({
		addRacer: name => {
			if (count <= 0) {
				console.log('Заявки больше не принимаются');
				return;
			}
			racer.push(name);
			count--;
			console.log(racer);
			return race(count, racer);
		}
	});

	const raceParisDakar = race(2);

	raceParisDakar.addRacer('Вася').addRacer('Петя').addRacer('Иван');

	// объект с одним методом возвращаеться при вызове функции race
	// дальше когда мы вызываем метод addRace он рекурсивно вызывает функцию race
	// и возвращаеться снова объект у которого есть метод addRacer


}

// правда этот способ не совсем хорош если задуматься об оптимизации,
// так как каждый раз будет создаваться объект и храниться в памяти
// если у нас будет сотня гонщиков или возьмем пример с товарами их может быть 1000
// для того чтобы создавался один инстанс объекта мы можем его изначально хранить
// в виде аргумента

{
	const race = (count = 0, racer = [], obj = {
		addRacer: name => {
			if (count <= 0) {
				console.log('Заявки больше не принимаются');
				return;
			}
			racer.push(name);
			count--;
			console.log(racer);
			return race(count, racer, obj);
		},
	}) => obj;

	const raceParisDakar = race(2);

	raceParisDakar.addRacer('Вася').addRacer('Петя').addRacer('Иван');
}

//во всех примерах чейним одну функцию,
// но их может много быть давайте в последний пример еще дообавим

{
	const race = (count = 0, racer = [], obj = {
		countMax: count,   // добавим свойство одно
		addRacer: name => {
			if (count <= 0) {
				console.log('Заявки больше не принимаются');
				return;
			}
			racer.push(name);
			count--;
			console.log(racer);
			return race(count, racer, obj);
		},
		remRacer: name => {
			const exist = racer.indexOf(name);
			if (exist === -1) {
				console.log('Такого участинка нет в списке');
				return;
			}
			racer.splice(exist, 1);
			count++;
			console.log(racer);
			return race(count, racer, obj);
		}
	}) => obj;

	const raceParisDakar = race(2);

	raceParisDakar
		.addRacer('Вася')
		.addRacer('Петя')
		.remRacer('Вася')
		.addRacer('Иван')
		.addRacer('Вася');

}



// если первый пример был из прототипного стиля, второй ооп,
// а третий с функтором это функционально прогрммирование
// то послежний объеденил ООП и функциональное программирование
// что в некоторых языках невозможно

// Чейнинг который я вам показал это база
// дальше если будуте серъезные вещи программировать
// то нужно будет углубиться изучит чейнинг на промисах
// он уже ассинхоронный, так же ассинхронный чейнинг на функторах, прпототипах и фабриках
// я в конце курса вам дам ссылки на книжки, в pdf формате ознакомитесь, если что понравиться
// на читалку скините или купите на бумаге

// где чейнинг применяеться

// если захотите свою библиотеку написать, например jQuery написан весь с помощью чейнинга

// при работе с базой данных, например отфильтровать объекты с несколькими фильтрами,
// вызываться будут поочереди, потом может что то модифицировать и наконец вывести
// нам не придеться сохранять промежуточные данные в переменных

// работать с сокетами или файлами в node.js


