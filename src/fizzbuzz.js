function getFizzBuzzValue(n){
    if(n%5===0 && n%3===0){
        return "FizzBuzz"
    }
    if(n%3===0){
        return "Fizz"
    }
    if(n%5===0){
        return "Buzz"
    }
     return n.toString();
}
function generateFizzBuzzSequence(limit) {
    const result=[]
    for (let i = 1; i <= limit; i++) {
        result.push(getFizzBuzzValue(i));
    }
    return result;
}

export {getFizzBuzzValue, generateFizzBuzzSequence} ;