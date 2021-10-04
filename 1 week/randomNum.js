const numCheck = function (n) {
	return !isNaN(parseFloat(n)) && isFinite(n);
};

const getRandomInt = function (min, max) {
	min = Math.ceil(min);
	max = Math.floor(max);
	return Math.floor(Math.random() * (max - min)) + min;
};

const getCounter = function () {
	let counter = 0;
	return function () {
		return counter++;
	};
};

const getNumber = function (str) {
	const numUser = prompt(str);
	if (numUser === null) return null;
	if (!numCheck(numUser)) {
		alert('кажется вы забыли ввести число , попробуете еще раз ?');
		return getNumber(str);
	}
	return +numUser;

};


function gameBot(attemps, min, max) {
	attemps = attemps || 10;
	min = min || 0;
	max = max || 100;

	const random = getRandomInt(min, max);
	const counter = getCounter();

	return (function checkNumber() {
		const num = getNumber('попробуйте угадать число от ' + min + ' до ' + max);
		if (num === null) return alert('Досвидос амиго!');
		const count = counter();
		if (count < attemps) {

			if (num > random) {
				alert('число меньше чем ваше!');
				return checkNumber();
			} else if (num < random) {
				alert('число больше чем ваше!');
				return checkNumber();
			} else if (num === random) {
				alert('Молодец!');
			}
		} else {
			alert('Количество попыток закончилось! Было загадано: ' + random);
		}

		const questAC = confirm('Хотите начать заного?');
		if (questAC) {
			alert('давай продолжим!');
			gameBot(attemps);
		} else {
			alert('спасибо за игру, еще увидимся!');
		}
	})();
}

gameBot(10);
