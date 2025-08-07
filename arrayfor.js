// let nums = [];
// nums[0] = 0;
// nums[99] = 99;
// for(let n of nums){
//     console.log(n);
// }
// for(let a in nums){
//     console.log(nums[a]);
// }
// nums[23] = 23;
// console.log(nums);
// let a= [3,4,6,4];
// let [a1,a2,a3,a4] = a;
// console.log(a1);

// let ad="My name is kollati gowtham venkata bhaskar".split(' ');
// let [a12,b,c,,...g]=ad;
// console.log(g);

let a=[80,65,42,25,79];
// a.forEach(n=>{
//     console.log(n);
// });

a.forEach((n,i,a)=>{
    console.log(n,i,a);
})