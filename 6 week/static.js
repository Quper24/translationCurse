class Car {
	static company = ['Тачки', 'Салон Машин', 'Крутые Машинки'];
	constructor({ model, year, door, idCompany }) {
		this.model = model;
		this.year = year;
		this.type = Car.getType(door)
		this.company = Car.company[idCompany];
	}

	static getType(door) {
		switch (door) {
			case 4:
				return 'sedan';
			case 5:
				return 'hatchback';
			case 2:
				return 'coupe';
			default :
				return '';
		}
	}
}

const car = new Car({
	model: 'Mazda',
	year: 2005,
	door: 5,
	idCompany: 2,
})

console.log(car)
