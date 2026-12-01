import { describe, expect, it } from "vitest";
import { createUser } from "../src/user";
import { ERROR_MESSAGES } from "../src/assets/error-messages";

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
        const newUser = createUser({
            avatar: "image.jpeg",
            email: undefined,
            name: "userOne"
        })
        expect(()=>createUser(newUser)).toThrow(ERROR_MESSAGES.emailError);
    })
})