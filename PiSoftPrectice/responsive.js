for (let i = 0; i <= 10; i++) {
   if(i%2==0){
    console.log("Even number :"+i);
   }else{
    console.log("Odd Number :"+i);
   }
    
}


function sumIntNumber(){
    let n=123;
    let sum=0;
    while (n>0) {
       let rev = n%10;
       sum=sum*10+rev;
       n = Math.floor(n / 10); 
    }
    document.getElementById("result").innerHTML = sum;
    //  console.log(sum);
}

sumIntNumber();


var a="Ankit";
var a="smile";
// a="Ravi"
console.log(a);

let b="Ankit";
// let b="Smile";
b="ravi";
console.log(b);

const c="Ankit";
//  c="Ankit"
 console.log(c);