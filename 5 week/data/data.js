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
	// например из этих данных я хочу сделать новую базу данных, новый массив без лишних полей
	// способов много правда, покажу некоторые

	const projection = (fields, obj) => Object.keys(obj) // передаем ключи которые мы хотим оставить, и объект
		.filter(field => fields.includes(field)) // фильтр оставит только те поля которые встречаются в объекте
		.reduce((newObj, key) => { // новый объект создаем
			newObj[key] = obj[key]; // передаем соответствующие поля со значениями в новый массив
			return newObj;
		}, {});

	getData(data => {
		console.log(data);
		const newHero = data.map(item => projection(['name', 'movies', 'citizenship'], item));
		console.log(newHero);
	});


}

{

	const projection = meta => {
		const keys = Object.keys(meta);
		return obj => keys.reduce((hash, key) => {
			hash[key] = meta[key].reduce((val, fn, i) => (i ? fn(val) : obj[fn]), null);
			return hash;
		}, {});
	};

	const metaDate = {
		hero: ['name'],
		nationality: ['citizenship', city => (city ? city.toUpperCase() : 'no data')],

	};

	getData(data => {
		console.log(data);
		const proMetadate = projection(metaDate);
		const newHero = data.map(proMetadate);
		console.log(newHero);
	});

}
