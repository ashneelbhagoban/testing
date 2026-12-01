import { describe, expect, it } from "vitest";
import { createUser } from "../src/assets/users";

describe("user functions", () => {
    it("should return a user with the right shape", ()=>{
        const newUser = createUser({
            avatar: "somepic.jpeg",
            name: "user name here",
            email: "email@example.com",

        });
        
        expect(newUser).toMatchObject({
            avatar: "pic.jpeg",
            name: "userOne",
            email: "alice@example.com"
        });
    });
});