'use strict';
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
		obj.quantity =  obj.quantity || 0;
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
