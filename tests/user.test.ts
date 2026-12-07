import { describe, expect, it } from "vitest";
import { createUser } from "../src/user";
import { ERROR_MESSAGES } from "../src/assets/error-messages";
// hi
describe("user functions", ()=>{
    it("should return a user with the right shape", ()=> {
        const newUser = createUser({
            avatar: "image.jpeg",
            email: "user@example.com",
            name: "userOne"
        })
        
        expect(newUser).toMatchObject({
            avatar: "image.jpeg",
            email: "user@example.com",
            name: "userOne"
        });
    });

    it("should throw an error if email is undefined ", () =>{
        expect(() => createUser({
            avatar: "image.jpeg",
            email: undefined,
            name: "userOne"
        })).toThrow(Error(ERROR_MESSAGES.emailError));
    })
})