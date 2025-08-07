let a = new Map();
a.set("Gowtham",10);
a.set("Devi",11);
a.set("Venkata",12);
a.set("Ganga",13);
console.log(a.has("Gowtham"));
console.log(a.get("Devi"));
a.forEach((k,v)=>{
    console.log(v, ":" ,k);
});
// for( let [y,k] of a){
//     console.log(y, ":" , k)
// }
let a1= new Map();
a1.set("Gowtham",10);
a1.set("Venkata",20)
console.log(a1.has("hi"))
for(let [g,m] of a1){
    console.log(g, ":", m)
}