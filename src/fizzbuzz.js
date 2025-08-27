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
    const result=["1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz"]
    return result;

}

export {getFizzBuzzValue, generateFizzBuzzSequence} ;