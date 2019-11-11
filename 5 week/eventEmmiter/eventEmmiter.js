'use strict';


const EventEmitter = function() {
	this.events = {};
};

EventEmitter.prototype.on = function(name, cb) { // метод для навешивания события
	const event = this.events[name]; // сначала проверяем есть ли такое событие уже в this.events
	if (event) { // проверяем
		event.push(cb); // если есть то мы добавляем эту функцию в массив с этим именем
	} else { // если нет никакого события
		this.events[name] = [cb]; // то мы создаем массив с коллбек функцией и добавляем в коллекцию событий
	}
};
// метод emmit нужен для того чтобы кто то мог вызвать этот метод, и что проимходит в этот момент
EventEmitter.prototype.emit = function(name, ...data) { // берем имя и аргументы принимаем через рест оператор
	const event = this.events[name];  // ищем это событие в коллекции
	if (event) { //если он есть
		event.forEach(cb => cb(...data)); // перебираем все функции которые висят на этом событии
		// и вызываем их с нашими аргументами
	}
};

// можем его использовать потом в других модулях, вы в 20 уроке разобъете свой проект на отдельные модули
// но давайте сначала покажу как его тут использовать

const ee = new EventEmitter(); // у нас теперь ест экземпляр класса EventEmitter

// и мы можем им пользоваться

ee.on('eventLog', data => {
	console.log(data);
});


ee.emit('eventLog', 'Привет мир!');


