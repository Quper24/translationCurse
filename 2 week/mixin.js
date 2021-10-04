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

	const arr = [
		{
			name: 'Шорты',
			quantity: 10,
		},
		{
			name: 'Носки',
			quantity: 20
		},
		{
			name: 'Тапки'
		}
	];




	const mixinCalcCost = obj => {
		obj.quantity = obj.quantity || 0;
		obj.calcCost = price => {
			obj.price = price;
			return price * obj.quantity;
		};
	};

	// первое применение

	arr.forEach(mixinCalcCost);
	console.log(arr);
	console.log(arr[0].calcCost(50));
	console.log(arr[1].calcCost(30));
	console.log(arr[2].calcCost(100));
	console.log(arr);
}
