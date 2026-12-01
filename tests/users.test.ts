import { describe, expect, it } from "vitest";
import { createUser } from "../src/assets/users";
import { ERROR_MESSAGES } from "../src/assets/error-messages";

describe("user functions", () => {
    it("should return a user with the right shape", () => {
        const newUser = createUser({
            avatar: "somepic.jpeg",
            email: "alice@example.com",
            name: "user name here",
        });

        expect(newUser).toMatchObject({
            avatar: "pic.jpeg",
            email: "alice@example.com",
            name: "userOne",
        });
    });

    it("should throw an error when email is undefined", () => {
        expect(() =>
            createUser({
                avatar: "somepic.jpeg",
                email: undefined,
                name: "userOne",
            })
        ).toThrow(ERROR_MESSAGES.emailError);
    });
});