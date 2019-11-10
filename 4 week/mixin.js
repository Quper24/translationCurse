'use strict';

{

	// добавление свойств, методов или поведения к объекту после его инстанциирования.
	// Пример: Object.assign(target, { field1, field2 }, { field3 });

	const obj = {
		name: 'Василий',
		goWork() {
			console.log(this.name + ' пошел на работу');
		},
		goHome() {
			console.log(this.name + ' пошел на домой');
		}
	};

	const goRelax = function() {
		console.log(this.name + ' пошел отдыхать');
	};

	const nameWife = 'Жанна';

	const nameSon = 'Лионель';
	const nameDaughter = 'Августина';


	Object.assign(obj, { goRelax, nameWife }, { nameSon, nameDaughter });

	console.log(obj);

	// Декоратор / Decorator - шаблон оборачивания объектов или функций
	// для добавления новой функциональности без наследования при помощи
	// специального синтаксиса.


}


{
	//декораторы

	const obj1 = {
		quantity: 10
	};

	const obj2 = {
		quantity: 20
	};

	const obj3 = {};

	const mixinCalcCost = obj => {
		obj.quantity = obj.quantity || 0;
		obj.calcCost = price => price * obj.quantity;
	};

	// первое применение

	mixinCalcCost(obj1);
	console.log(obj1.calcCost(50));

	mixinCalcCost(obj2);
	console.log(obj2.calcCost(50));

	mixinCalcCost(obj3);
	console.log(obj3.calcCost(50));

}
