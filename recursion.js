// let n=1;
// function hub(){
//     console.log("hi",n);
//     n++;
//     if(n<=9000)
//     hub();
// }
// hub();

function fact(n){
    if(n==0)
        return 1;
    else
    return n*fact(n-1);
}
let a=fact(5);
console.log("The Factorial number of 5 is:",a);