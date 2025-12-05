let t1 = [10, 25, 7, 40, 6];
let som = t1.reduce((s,x) => {
    return s += x;
}, 0);
console.log(som);