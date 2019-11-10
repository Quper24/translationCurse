'use strict';

/*
  Функции обертки это функции высшего порядка
  это функции которые принимают функцию и возвращают функцию
  что то с ними делаю
  например добавляют поведение или отправляют данные на сервер

*/

{
	const wrap = function(fn) {
		console.log('Оборачиваем функцию:', fn.name);
		return function() {
			const arg = Array.from(arguments);
			console.log('Вызов обёртки для ', fn.name);
			console.log('Аргументы:');
			console.dir({
				arg
			});
			const result = fn.apply(null, arg);
			console.log('Результат функции:', fn.name);
			console.dir({
				result
			});
			return result;
		};
	};
	const foo = function(a, b) {
		return a + b;
	};

	const fooWrap = wrap(foo);
	console.log('fooWrap(2, 3): ', fooWrap(2, 3));
}
// давайте перепишем на современный синтаксис
{
	const wrap = fn => {
		console.log('Оборачиваем функцию:', fn.name);
		return (...args) => {
			console.log('Вызов обёртки для ', fn.name);
			console.log('Аргументы:');
			console.dir({
				args
			});
			const result = fn(...args);
			console.log('Результат функции:', fn.name);
			console.dir({
				result
			});
			return result;
		};
	};

	const foo = (a, b) =>  a + b;

	const fooWrap = wrap(foo);
	console.log('fooWrap(2, 3): ', fooWrap(2, 3));
}
// дальше предлагаю только современный синтаксис использовать

// давайте разобьем теперь на 2 функции наш враппер,

{
	const wrap = (before, after, fn) => (...args) => after(fn(...before(...args)));
	// before и after
	// это две функции который необходимо выполнить вызова функции и после
	// при вызове обертки береться 3 функции, возвращаеться стрелочная функция
	// когда мы её вызовем
	// 1) вызовиться функция before before(...args), в неё передаются аргументы,
	// и эта функция должна возвращать эти аргументы, может модифицированые
	// может нет, это уже как вам нужно
	// 2) дальше вернуться аргументы мы их снова разворачиваем
	// и вызываем функцию с этими аргументами fn(...before(...args)
	// 3) а то что вернет функция fn будет передано при вызове
	// следующей функции after
	// 4) after тоже вернет что то,
	// это будет результатом функции которой мы оборачивали

	// дальше мы описываем функцию, не важно что она будет делать
	const foo = (a, b, c) => {
		console.log('функция выполняется', a, b, c);
		return [a, b, c];
	};

	// before сейчас просто будет в консоль выводить, но она может например
	// на сервер отправлять что функция была вызвана
	// или модифицировать аргументы
	// и она обратно возвращает аргументы
	const before = (...args) => {
		console.dir({
			before: args
		});
		return args;
	};

	// after тоже будет в консоль выводить, но она может
	// сообщать что функция завершилась
	const after = (res) => {
		console.dir({
			after: res
		});
		return res;
	};

	const fooWrap = wrap(before, after, foo);
	console.log(fooWrap('первый', 'второй', 'третий'));


}


{
	// можно ограничить количество вызовов
	// напишем враппер который ограничит вызов функции 1 раз

	const once = fn => (...args) => {
		if (!fn) return;
		const res = fn(...args);
		fn = null;
		return res;
	};

	const foo = (a, b, c) => {
		console.log('Выполняется функция с аргументами:', {
			a,
			b,
			c
		});
	};

	const fooOnce = once(foo);

	fooOnce(1, 2, 3);
	fooOnce(5, 6, 7);

}

{
	const maxCall = (count, fn) => {
		let counter = 0;
		return (...args) => {
			if (counter === count) return;
			counter++;
			return fn(...args);
		};
	};


	const fn = arg => {
		console.log('Вызывали функцию с аргументом:', arg);
	};

	const fooMaxCall3 = maxCall(3, fn);

	fooMaxCall3('первый');
	fooMaxCall3('второй');
	fooMaxCall3('третий');
	fooMaxCall3('четвертый');
}
{
	// функцию мы можем отменить в любой момент
	// незнаем сколько раз функция должна вызваться, но в любой момент мы можем запретить её вызов

	const blockFunc = fn => {
		const wrapper = (...args) => {
			if (fn) return fn(...args);
		};
		wrapper.blocked = () => fn = null;
		return wrapper;
	};

	const foo = arg => {
		console.log('вызов функции с аргументами', arg);
	};

	// Pos - possibility - возможность
	const fooPosBlock = blockFunc(foo);

	fooPosBlock('первый');
	fooPosBlock('второй');
	fooPosBlock.blocked();
	fooPosBlock('третий');


}
{
	// еще одна интересная реализация обертки, это если нам нужно функцию вызвать
	// через определенное время, но не более какого то времени, например на сайте
	// нужно пользователю сделать что то, что будет вызывать функцию
	// но если прошло 2 минуты то вызов функции уже не должен происходит

	const timeout = (msec, fn) => {
		let timer = setTimeout(() => {
			if (timer) console.log(`Сброшен таймер функции: ${fn.name} c таймером ${msec}`);
			timer = null;
		}, msec);
		return (...args) => {
			if (timer) {
				clearTimeout(timer);
				timer = null; // это обнуление дает вызвать функцию 1 раз, если убрать можно вызвать снова
				return fn(...args);
			}
		};
	};

	const foo = arg => {
		console.log('Фукнцкия вызвана, с аргументами:', arg);
	};

	const foo1 = timeout(1000, foo);
	const foo2 = timeout(4000, foo);

	setTimeout(() => {
		foo1('первая');
		foo2('вторая');
		//foo2('третья');
	}, 1500);

}

{
	// и кстати это функция может работать и с ассинхронными функциями


	const timeout = (msec, fn) => {
		let timer = setTimeout(() => {
			if (timer) console.log(`Сброшен таймер функции: ${fn.name} c таймером ${msec}`);
			timer = null;
		}, msec);
		return (...args) => {
			if (timer) {
				clearTimeout(timer);
				timer = null;
				return fn(...args);
			}
		};
	};

	const foo = (arg, callback) => {
		console.log('Фукнцкия вызвана, с аргументами:', arg);
		callback(arg);
	};

	const foo1 = timeout(1000, foo);
	const foo2 = timeout(4000, foo);

	setTimeout(() => {
		foo1('первая', (arg) => {
			console.log('callback:' + arg);
		});
		foo2('вторая', (arg) => {
			console.log('callback:' + arg);
		});
	}, 1500);


}

{
	// ну и это все можем объеденить через методы
	const wrap = fn => {
		let limit = 0;
		let counter = 0;

		const wrapper = (...args) => {
			if (limit && counter === limit) wrapper.blocked();
			if (fn) {
				const res = fn(...args);
				counter++;
				return res;
			}
		};

		wrapper.blocked = () => {
			fn = null;
			return wrapper;
		};

		wrapper.timeout = msec => {
			setTimeout(() => {
				wrapper.blocked();
			}, msec);
			return wrapper;
		};

		wrapper.limit = count => {
			limit = count;
			return wrapper;
		};

		return wrapper;
	};


	const foo = arg => {
		console.log('наша функция вызвана');
		console.log(arg);
	};

	const fooWrap = wrap(foo).timeout(2000).limit(2);


	fooWrap('первый');
	setTimeout(() => {
		fooWrap('второй');
		fooWrap('третий');
		fooWrap.blocked();
		fooWrap('четвертый');
	}, 1500);

	setTimeout(() => {
		fooWrap('пятый');
	}, 2500);
}
