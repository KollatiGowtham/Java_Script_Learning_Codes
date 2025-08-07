function gowtham(){
    console.log("Kollati");
}
gowtham();


function devil(){
    return "Can you see me?";
}
let str = devil();
console.log(str);


function god(name){
    return `hi ${name}`;
}
let name = god("Gowtham");
console.log(name);


let v = function(n1,n2){
    return n1+n2;
}
console.log(v(11,90));


let h123 = "gowtham";
function great(u1){
    console.log(h123);
    let ji = 10;
    console.log(ji);
    return `hello ${u1}`;
}
let u123 = great(h123);
console.log(u123);


let h1231="Gowtham";
function graetw(u1){
    console.log(h1231);
    let ji=10;
    console.log(ji);
    return `hello ${u1}`; 
}
let u=graetw(h1231);
console.log(u);


let aq1 = ()=>{
    console.log("Hello world");
    return 123456;
}
console.log(aq1());


let sum = (n1,n2)=>n1+n2
let result12 = sum(12,8);
console.log(result12);


let a = Math.abs(12);
let b = Math.abs(-8);
console.log(a+b);


let value = (num1,num2)=>(num1<0?num1*-1:num1)+(num2<0?num2*-1:num2)
let result=value(-24,-6);
console.log(result);


let Gowtham={
    clg:"SMVEC",
    year:3,
    sem:5,
    rollno:"23UCC026",
    venkat: function(n1,n2){
        console.log(this.year); 
        return n1+n2;       
    }
}
console.log(Gowtham.venkat(2,5));
console.log(Gowtham.clg="SVECT");


function Gowtham12(ID,name,age){
    this.ID=ID;
    this.name=name;
    this.age=age;
    this.work=function(){
        console.log("Studying.....");
    }
}
let a1=new Gowtham12(1,"venkata",20);
let a2=new Gowtham12(2,"bhaskar",21);
console.log(a1);
a1.work();
a2.age=23;
console.log(a2);
a2.work();