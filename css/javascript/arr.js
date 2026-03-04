// let obj ={

//     name:"krishna",
//     age:21,
//     wight:75,
//     hight:6,
//     greet: function() {
//         console.log("hello how are you");
        

        
         
//     }


// }
// console.log(obj);
// obj.greet();


//arry creation

// let arr=[1,2,3,4,5];

// //arry constractor

// let brr=new Array('love' ,1, true);
// console.log(brr[2]);
// console.log(typeof(brr));

//  let brr=new Array('love' ,1, true);
//  brr.push('hello');
//   brr.pop();

//   brr.shift();
//   brr.unshift("how are you");
//   brr.push(20);
//   brr.push(40);
//   brr.push(70);

//   console.log(brr.slice(2,4));
//   brr.splice(1,2,'krishna')
//  console.log(brr);

//  let arr=[10,20,30];

//  let ansArray = arr.map((number) =>{

//     return number*number;
//  })
 
//  console.log(ansArray)
 
// let arr=[10,20,30,40,50,40,60,85,41];

// let even = arr.filter((munber) =>{

//     if(munber%2 ===0){
//         return true;

//     }
//     else{

//         return false;
//     }
// });
// console.log(even);

// let arr=[1,2,'love','hello',null];

// let ass=arr.filter((value)=>{
//     if(typeof(value)=='number'){

//         return true;
//     }
//     else{

//         return false;
//     }


// });
// console.log(ass);



// let arr =[10,20,30,40]

// let ans =arr.reduce((acc,curr)=>{

//     return acc+curr;
// });

// console.log(ans);

// let arr =[9,1,5,8,3]

// arr.sort();

// console.log(arr.indexOf(5));

// console.log(arr);


// let arr=[1,2,1,4,5,9]

// arr.forEach((value,index)=>
// {

// console.log("Number",value,"Index:",index);


// })


// let obj ={

//     name:"krishna",
//     age:21,
//     wight:75,
//     hight:6,
//     greet: function() {
//         console.log("hello how are you");
        

        
         
//      }
    
//     };

//     for(let key in obj){

//         console.log(key,"  ",obj[key]);
        
//     }


// let arr=[10,20,30,40];

// for(let value of arr){

//     console.log(value);
    
// }

// let fullname="krishna"

// for(let val of fullname){

//     console.log(val);
    
// }

// array function ke sath kese use hote hai

// let arr =[10,25,26,35,85,95,62];


// function grtsum(arr){

//     let len = arr.length;
//     let sum=0;
//     for(let index=0; index<len; index++){

//         sum = sum + arr[index];

//     }

//     return sum;
// }

// let add = grtsum(arr);
// console.log(add);



let arr =[10,25,26,35,85,95,62];


function grtsum(arr){
    let sum = 0;
    arr.forEach((value) => {
        sum =sum + value
        
    });

return sum;
}

let add = grtsum(arr);
console.log(add);

