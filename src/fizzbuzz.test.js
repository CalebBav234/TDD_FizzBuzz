import getFizzBuzzValue from "./fizzbuzz";


describe("FizzBuzz", ()=> {
    it("Deberia retornar el numero 1 cuando se envia 1", () => {
            expect(getFizzBuzzValue(1)).toBe("1")
    });

});