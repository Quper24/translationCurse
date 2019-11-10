'use strict';

// https://docs.google.com/document/d/1oaiTd4ulDyRPtpS7JYKVo2OASKcloNg-ovkReMNY6jE/edit#

{
	const str = 'Привет\
		мир';

	const str2 = `Привет
	мир`;

	console.log(str);
	console.log(str2);

	console.log('\xA9'); //ASCII
	console.log('\xAE'); //ASCII

	console.log('\u00A9'); //unicode
	console.log('\u00AE'); //unicode

	//Эмоджи https://emojipedia.org/ http://emojiguru.org/ru/
	console.log('😉');
	console.log('❤️ 🔥 🎪 🎡 🎃');

}


{
	const str = 'JavaScript';

	console.log(`В нашей переменной str содержиться - ${str}`);

	/* почему стоит использовать одинарные или обратные кавычки
	у нас в JS можно любые использовать
	но очень часто html css json sql php используются двойные кавычки
	мы часто с ними работаем и чтобы мы могли формировать строчки с двойными кавычками
	и не переживать что у нас где то строка закроеться случайно, используем всегда одинарные и не паримся
	 */
}
{
	const str = ' JS ';
	//методы строк
	console.log(str.repeat(10)); //повторит эту строку столько раз сколько мы укажем
	console.log(str.trim());

	//в стандарт еще не ввели и решить пока походу не могут что именно ввести =)
	console.log(str.trimStart());
	console.log(str.trimEnd());

	console.log(str.trimLeft());
	console.log(str.trimRight());

}

{
	const str = 'tratata';

	console.log(str.padStart(10) + 'oppa'); // добавляет пробелы в начало
	console.log(str.padEnd(10) + 'oppa'); // добавляет пробелы в конец
}

{
	const str = 'Моё имя Максим';

	console.log(str.indexOf('и')); // вернется позиция первого вхождения
	console.log(str.indexOf('ж')); // если не найдено вернет -1

	console.log(str.lastIndexOf('и')); // найдет вхождение с конца, то есть будет искать с последнего символа, справа налево
	console.log(str.includes('и')); // если найдет такую подстроку вернет true

	console.log(str.startsWith('Моё')); // если строка начинается с подстроки вернет true
	console.log(str.endsWith('сим')); // если строка заканчивается подстрокой вернет true

	console.log(str.replace('м', 'з')); //поменяет первое вхождение которое встретит
	console.log(str.replace(/м/gi, 'з'));
	//регулярное выражение позволит менять все вхождение если глобал и незваисимо от регистра если i(case insensitive)
}


// кстати метод substr стал deprecated
// вот что значит читать доки на русском языке, надо теперь урок переписывать)
// https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/String/substr



