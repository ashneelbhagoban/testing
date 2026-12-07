import { describe, expect, it } from "vitest";
import { sayHello } from "../src/index";
import { ERROR_MESSAGES } from "../src/assets/error-messages";

describe("tests for sayHello function with different values", () => {
    it("should return 'Hello BOB' when called with 'bob'", () => {
        const r = sayHello("bob");
        expect(r).toBe("Hello BOB");
    });
// hi
    it.each([
        [12,"a number"],
        [true, "boolean"],
        [null, "null was passed"],
        [{name: "bob"}, "an object"],
        [["bob",'mary'], 'an array']
    ])("throws error when %s is passed", (input: unknown, description: string)=>{
        expect(() => sayHello(input as string)).toThrow(ERROR_MESSAGES.stringError );
    });

    // it("should return an error if called with a boolean value", ()=>(
    //     expect(()=>sayHello(true)).toThrow(ERROR_MESSAGES.stringErr)
    // ))
});