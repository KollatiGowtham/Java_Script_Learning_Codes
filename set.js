let a = new Set();
a.add("Gowtham");
a.add("Venkata");
a.add("Bhaskar");
a.add("Kollati");
a.add(2);
a.add(3);
a.add(4);
a.add(5);
console.log(a)
a.forEach(n=>{
    console.log(n);
});
console.log(a.has("Gowtham"));
console.log(a.has(90));
console.log(a.size);    