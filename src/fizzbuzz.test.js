import {getFizzBuzzValue, generateFizzBuzzSequence} from "./fizzbuzz";


describe("FizzBuzz", ()=> {
    it("Deberia retornar el numero 1 cuando se envia 1", () => {
            expect(getFizzBuzzValue(1)).toBe("1")
    });
    it("Deberia retornar el mismo numero cuando se envia cualquier numero", () => {
            expect(getFizzBuzzValue(2)).toBe("2")
    });
    it("Deberia retornar Fizz cuando se envia el numero 3", () => {
            expect(getFizzBuzzValue(3)).toBe("Fizz")
    });
    it("Deberia retornar Fizz cuando se envia cualquier multiplo de 3", () => {
            expect(getFizzBuzzValue(6)).toBe("Fizz")
    });
     it("Deberia retornar Buzz cuando se envia el numero 5", () => {
            expect(getFizzBuzzValue(5)).toBe("Buzz")
    });
    it("Deberia retornar Buzz cuando se envia cualquier multiplo de 5", () => {
            expect(getFizzBuzzValue(10)).toBe("Buzz")
    });
    it("Deberia retornar FizzBuzz cuando se envia el numero 15", () => {
            expect(getFizzBuzzValue(15)).toBe("FizzBuzz")
    });
    it("Deberia retornar FizzBuzz cuando se envia cualquier multiplo de 5 y 3", () => {
            expect(getFizzBuzzValue(30)).toBe("FizzBuzz")
    });
    it("genera la secuencia completa hasta 10", () => {
           expect(generateFizzBuzzSequence(10)).toEqual(["1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz"]);
    });
    it("genera la secuencia completa hasta N", () => {
           expect(generateFizzBuzzSequence(15)).toEqual(["1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz", "11", "Fizz", "13", "14", "FizzBuzz"]);
    });
    

});