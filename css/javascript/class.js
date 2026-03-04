

// class human{


//     //property
//     age; // public member : use any way
//     #wt =76; // mark a privet use # so use only in a class
//     ht=178;

//     constructor(newAge,newHeight,newWight){
//         this.age = newAge;
//         this.ht=newHeight;
//         this.#wt=newWight;

//     }

// // behavior

// walking(){

//     console.log("i am walking" , this.#wt);
    
// }

// runiing(){

//     console.log("i am running");

    
// }

//     get fetchWeight(){
//         return this.#wt;


//     }

//     set modifyWeight(val){
//         this.#wt=val;

//     }

// }

// let obj = new human(50,190,77);
//  console.log(obj.fetchWeight);
// obj.walking();




function sayMayName(fname="krishna",lname=fname.toUpperCase()){

    console.log("my name is ", fname,"",lname);
    
}

sayMayName("MIstri ");