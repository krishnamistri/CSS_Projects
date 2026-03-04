


// 1. Print numbers from 1 to 5 using for loop

// for(let i=1; i<=5; i++){

//     console.log(i);
    
// }


//2. Print each character of a string

// let str="hello";
// for(i=0; i<str.length; i++){

//     console.log(str[i]);
    
// }


//3. Find length of a string


// let str="jagruti";

// console.log(str.length);


// 4. Print even numbers from 1 to 10

// for(i=2; i<=10; i+=2){

//     console.log(i);

// }

//3. Print odd numbers between 1 and 20


// for(i=1; i<20; i+=2){

//     console.log(i);
    
// }

//4. Print table of 2

// for(let i=1; i<=10; i++){

//     console.log( "2 X"+ i + "=" + (i*2 ));
    
// }


//5. Find sum of numbers from 1 to 10


// let ans=0
// for(let i=1; i<=10; i++){

//      ans += i;

    

// }


//     console.log(ans);



//6. Print each character of a string

// let str="hello"

// for(i=0; i<=str.length; i++)
// {

//     console.log(str[i]);
    
// }


//7. Count total characters in a string

// let str="krishna"
// let count=0;

// for(i=0; i<=str.length; i++)
// {

// count++;
// }

// console.log(count);



//8. Print numbers from 10 to 1


// for( let i=10; i>=1; i--){

//     console.log(i);
    
// }

//10. Print multiples of 5 up to 50

// for(i=5; i<=10; i++){


//     console.log(i*5);
    

// }

//11. Sum of even numbers (1 to 50)


// let count=0;
// for(let i=0; i<=50; i+=2){

//     count+=i;

    
    
// }

// console.log(count);

// let str="javascript"
// let ans=0;

// for(i=0; i<str.length; i++){

//     if("aeiou".includes(str[i])){

//         ans+=1;
//     }
// }

// console.log(ans);


// let str = "hello";
// let rev = "";

// for(let i = str.length-1; i >= 0; i--){
//   rev += str[i];
// }
// console.log(rev);

// 14. Reverse a string

// let str="hello how are you";
// let w="";

// for( let i=str.length; i>=0; i--){

//    w +=str[i];


// }

// console.log(w);


//15. Count digits in a number

// let num = 12345;
// let count=0;

// for (i=num; i>0; i=Math.floor(i/10)){

//     count++;

// }

// console.log(count);

//16. Factorial of a number

// let n = 5;
// let fact = 1;

// for(let i = 1; i <= n; i++){
//   fact *= i;
// }
// console.log(fact);


//17. Fibonacci series (n terms)

// let n = 5;
// let a = 0, b = 1;

// for(let i = 1; i <= n; i++){
//   console.log(a);
//   let c = a + b;
//   a = b;
//   b = c;
// }

//18. Check prime number
// let num = 7;
// let isPrime = true;

// for(let i = 2; i < num; i++){
//   if(num % i === 0){
//     isPrime = false;
//     break;
//   }
// }

// console.log(isPrime ? "Prime" : "Not Prime");


// //19. Count spaces in a sentence

// let str="i am krishnamistri"
// let count=0;

// for(i=0; i<=str.length; i++){

//     if(str[i]===" "){
//         count++;
//     }
// }

// console.log(count);

//20. Find largest number in array

let arr=[10,45,65,30,86]
let max=arr[0];

for(i=0; i<arr.length; i++){

    if(arr[i] > max){

        max = arr[i];
    }
}

console.log(max);