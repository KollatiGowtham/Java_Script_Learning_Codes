let a =[1,2,3,4,5,6];
let a1 = a.filter(n=>n%2==0)
          .map(n=>n+2)
          .forEach(n=>{
            console.log(n);
          })
         
let a3 = "My NAME is Gowtham";
let a4 = a3.split('').filter(n1=>n1===n1.toUpperCase() && n1!==' ');
console.log(a3);
console.log("The capital letters are: ",a4.join(''));

let a5="My name is Venkata";
console.log(a5);
a5.split('') 
  .filter(n23=>{
    if(n23!=' ')
    console.log(n23);
  });