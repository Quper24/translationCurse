// я вам ранее показывал функцию чейнинг

const foo = function(a) {
    return function(b) {
        return function(c) {
            return a + b + c;
        };
    };
};

const foo1 = foo(1);
const foo2 = foo1(2);
const res1 = foo2(3);
const res2 = foo(1)(2)(3);

if (res1 === res2) {
    console.log('a + b + c =', res1);
}


