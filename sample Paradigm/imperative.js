'use strict';


const getPerimeter = ({ a, b, c }) => a + b + c;

const getArea = ({ a, b, c }) => {
	const p = (a + b + c) / 2;
	// const p = getPerimeter({ a, b, c }) / 2;
	return Math.sqrt(p * (p - a) * (p - b) * (p - c));
};

const triangle = {
	a: 3,
	b: 4,
	c: 5,
};


triangle.perimeter = getPerimeter(triangle);
triangle.area = getArea(triangle);

console.log(triangle);
