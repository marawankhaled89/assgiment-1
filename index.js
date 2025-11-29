//Q1
 function Convert_string ( x ){
    var y =0;    
    y=parseInt(x)
   
    
    return y +7
 }
 console.log(Convert_string('123'));
 
 
 
 
 //Q2
 function validity (x){
    if (x){
        y='valid'

    }else {
        y='invalid'
    }
    return y

 }
console.log(validity(0));






//Q3
for(let i=1 ;i<10;i++){
    if (i%2 == 0){
        continue;
    }

    console.log(i);
    

}





//Q4
let num =[1,2,3,4,5]
let even_num=num.filter(num=> num%2 == 0);
console.log(even_num);




//Q5
let arr1=[1,2,3]
let arr2 =[4,5,6]
let arr3 =[...arr1,...arr2]
console.log(arr3);




//Q6
function day (x){
    switch (x){
      case 1:
        console.log('sund');
        break;
      case 2 :
        console.log('mon');
        break
      case 3 :
        console.log('tues');
        break
      case 4 : 
      console.log('wens');
      break
          }
}
day(2)





//Q7
let arr =['a','ab','abc']
let new_arr=arr.map(arr => arr.length )
console.log(new_arr);



//Q8
function div_by_3_5 (x){
    
    if (x%3 == 0){
        if (x%5 ==0){
            console.log('num is div  ');
            
        }
    } else{
        console.log('num is not div');
        
    }

}
div_by_3_5(15)



//Q9
const sqrt=(x)=> {return x*x}
console.log(sqrt(2));

//Q10
const person ={
    name : 'john',
    age : '15',
    destucter (){
        console.log(person.name+' is '+person.age+' years old');
        
    }
}
 person.destucter()




 //Q11
 function sum (...nums){
    let y =0
    for (let n in nums){
        y+=n;


    }
    return y
 }
 console.log(sum(1,2,3,4,5));

  





//Q12

 function xx (agee){
    return new Promise ((resolve , reject)=>{
        setTimeout(() => { if (agee>18){
            resolve("success");
            
        }else{
            reject('no sucess');
            
        }
            
        },3000 );
    })
}
xx(17).then((result) => {
    console.log('ok');
    
    
}).catch((err) => {
    console.log('no');
    
});




 //Q13
 function max (x){
    let max=x[0]
    for(let n in x){
        if (x[n]>max){
            max =x[n]
        }
    }
    return max
 }
let x =[1,3,7,2,,4]
console.log(max(x));
  



//Q14
function arr_for_obj(x){
    arr=[]
    for (let key in x){
        arr.push(key)
    }
    return arr
}

const person2 ={
    name : 'john',
    age : '30',
   
}
console.log(arr_for_obj(person));


//Q15
function split_sent (x){
    arr=[]
    let temp=''
    for (let y in x){
        let char =x[y]
        temp+=char;
        if(char == ' '){
            arr.push(temp)
            temp=''
        }
        
    }return arr
}
console.log(split_sent('the quick brown fox'));


/**  essay question
Q1 : use for each whe u want to excute smth for each item while for of is 
the same but u can control by using (break,control)

Q2:hoisting is the way the js deal whith variables when declared after 
it is used / tdz is the error happens before the line of declaration 

Q3 : == compares the value only
=== compares the value and data type

Q4 : try , catch is used in error handling u write the code and if has error 
the catch will be excuted/ it is useful in async cause the errors happens later in time 

Q5 : type conversin - the type is changed manually 
     type coercion - hte js automaticaly change the type 
*/