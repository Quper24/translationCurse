// 4 translation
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
		foo1('первая', arg => {
			console.log('callback:' + arg);
		});
		foo2('вторая', arg => {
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
