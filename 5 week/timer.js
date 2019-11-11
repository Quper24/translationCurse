// https://youtu.be/LK2jveAnRNg


{
	// функция задержки

	const sleep = ms => {
		const end = new Date().getTime() + ms;
		while (end > new Date().getTime()) ;
	};

	console.log('Старт ' + new Date().toLocaleTimeString());
	sleep(5000);
	console.log('Стоп ' + new Date().toLocaleTimeString());

	// эта функция полностью блокирует выполнение кода на 5 секунд
}

{
	// сегодня вышел урок про промисы
	// кто еще не посмотрел потом вернитесь пересмотрите, если сейчас будет не понятно

	const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

	(async () => {
		console.log('Старт await' + new Date().toLocaleTimeString());
		await sleep(5000);
		console.log('Стоп await' + new Date().toLocaleTimeString());
	})();

	// благодаря промису и setTimeout пока идет данная задержка код дальше будет работать и выполнять различные действия
	// например реагироваьт на события на странице
	// простая проверка запустим несколько таких ассинхронных операций

	(async () => {
		console.log('Старт await' + new Date().toLocaleTimeString());
		await sleep(1000);
		console.log('Стоп await' + new Date().toLocaleTimeString());
	})();

	(async () => {
		console.log('Старт await' + new Date().toLocaleTimeString());
		await sleep(3000);
		console.log('Стоп await' + new Date().toLocaleTimeString());
	})();

	(async () => {
		console.log('Старт await' + new Date().toLocaleTimeString());
		await sleep(7000);
		console.log('Стоп await' + new Date().toLocaleTimeString());
	})();
}


// функция sleep возвращает нам промис, и в принципе можем её обработать с помощью then

{
	const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

	console.log('Старт then' + new Date().toLocaleTimeString());
	sleep(3000).then(() => {
		console.log('Стоп then' + new Date().toLocaleTimeString());
	});

}
