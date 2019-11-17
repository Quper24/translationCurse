'use strict';
// Работа с данными

const getData = cb => {
	const request = new XMLHttpRequest();
	request.open('GET', './dbHeroes.json');
	request.addEventListener('readystatechange', () => {
		if (request.readyState !== 4) return;
		if (request.status === 200) {
			const response = JSON.parse(request.responseText);
			cb(response);
		} else {
			new Error(request.statusText);
		}
	});
	request.send();
};

{

	getData(data => {
		console.log(data);
	});


}

{
	// например из этих данных я хочу сделать новую базу данных, новый массив без лишних полей
	// способов много правда, покажу некоторые

	const projection = (fields, obj) => Object.keys(obj) // передаем ключи которые мы хотим оставить, и объект
		.filter(field => fields.includes(field)) // фильтр оставит только те поля которые встречаются в объекте
		.reduce((newObj, key) => { // новый объект создаем
			newObj[key] = obj[key]; // передаем соответствующие поля со значениями в новый массив
			return newObj;
		}, {});

	getData(data => {
		const newHero = data.map(item => projection(['name', 'movies', 'citizenship'], item));
		console.log(newHero);
	});


}

{

	const projection = meta => {
		const keys = Object.keys(meta);  //  кешируем данные
		return obj => {
			const newObj = {}; // создаем новый объект
			keys.forEach(key => { // перебираем и перкладываем
				const def = meta[key]; // вытаскиваем массив
				const [field, fn] = def; // из массива создаем две переменные, собственно имя свойства нужного и функцию если она есть
				const val = obj[field]; // из старого объекта достаем значение
				newObj[key] = fn ? fn(val) : val; // и тут либо кладем значение в новый объект или выполняем функцию
				// если она была и результат её выполнения кладем в значение
				// правда функцию так можно только одну принять
			});
			return newObj;
		};
	};




	const metaDate = {
		hero: ['name'],
		nationality: ['citizenship', city => (city ? city.toUpperCase() : 'no data')],

	};

	getData(data => {
		const proMetadate = projection(metaDate);
		const newHero = data.map(proMetadate);
		console.log(newHero);
	});

}

{

	const projection = meta => {
		const keys = Object.keys(meta);  // кешируем ключи
		return obj => keys.reduce((newObj, key) => { // у нас теперь внутри reduce еще один reduce
			newObj[key] = meta[key].reduce((val, fn, i) => (i ? fn(val) : obj[fn]), null);
			// во первой итерации в val передаем null, i будет равна 0 и тернарный оператор первый вызов будет false
            // в объект у нас попадет первый элемент массива из объекта metaDate
            // в первом массиве у нас ничего нет
			return newObj; // возвращается новый объект и запускаеться снова reduce где первым элементом уже будет newObj
			//второй ключ имеет массив с двумя элементами имя которое мы должны взять из старого объекта и функция
			// при первой итерации возьметься значение и будет положено в новый объект,
			// а на второй итерации будет вызвана функция и возвращен её результат будет положен в новый объект
		}, {});
	};

	const metaDate = {
		hero: ['name'],
		nationality: ['citizenship', city => (city ? city.toUpperCase() : 'no data')],

	};

	getData(data => {

		const proMetadate = projection(metaDate);
		const newHero = data.map(proMetadate);
		console.log(newHero);
	});

}


{


	const id = x => x;

	const projection = meta => src => meta.reduce(
		(newObj, [name, fn = id, field = name]) => {
			newObj[name] = fn(src[field]);
			return  newObj
		}, {});


	const max = items => Math.max(...items);
	const maxProp = key => items => max(items.map(x => x[key]));
	const maxLength = maxProp('length');
	const col = (name, data) => data.map(obj => obj[name].toString());

	const render = meta => src => {
		const keys = meta.map(([name]) => name);
		const maxWidth = keys.map(key => maxLength(col(key, src)));
		const newObj = src.map(obj => maxWidth.map(
			(width, i) => obj[keys[i]].toString().padEnd(width + 4)
		));
		return newObj.map(row => row.join('')).join('\n');
	};


	const metaDate = [
		['name'],
		['citizenship', city => (city ? city.toUpperCase() : 'no data')],
		['countMovies', movies => movies ? movies[0] : 'no data', 'movies']
	];

	getData(data => {

		const proMetadate = projection(metaDate);
		const newHero = data.map(proMetadate);
		console.log(newHero);

		const renderer = render(metaDate);
		const res = renderer(newHero);
		console.log('\n' + res + '\n');
	});

}
