var createCounter = function(init) { 
   let x=init;
    const counter ={
         
        increment (){ 
            return ++x

        },
        reset(){    
            return x

        },
        decrement(){
            return --x

        }




    }
    return counter 
    
};

const counter = createCounter(5)
console.log(counter.increment());
console.log(counter.reset());
             
 console.log(counter.decrement());
 

 
 
 