// https://www.youtube.com/watch?v=sanq2X7Re8o


'use strict';


const test = () => {
	const a = [];
	for (let i = 0; i < 10000000; i++) {
		a.push(parseInt(i));
		a.push(parseInt(i + i * 2));
		a.push(parseInt((Math.sqrt(i + i * 2 ** 2))));
		a.push(parseInt((Math.sqrt(i + i * 2 ** 2)).toString()));
	}
	return a;
};

console.log(test());

console.time('experiment');
const res1 = test();
console.log('res1.length', res1.length);
console.timeEnd('experiment');

console.log();

const begin2 = new Date().getTime();
const res2 = test();
const end2 = new Date().getTime();
const diff2 = end2 - begin2;
console.dir({ length: res2.length, diff: diff2 });

console.log();

const begin3 = process.hrtime();
const res3 = test();
const end3 = process.hrtime(begin3);
const diff3 = end3[0] * 1e9 + end3[1];
const sec3 = diff3 / 1e9;
console.dir({ length: res3.length, msec: diff3, sec: sec3 });


