export type User = {
  avatar: string;
  email: string;
  name: string;
};

// implement toequal and tomatch

// type userRole = 'admin' | 'user' | 'guest'
const checkEmail = (inputEmail: string): boolean => {
    if (inputEmail !== "string") {
        return false;
    } else {
        return true
    }
}

export function createUser(input: any): User {
    if (checkEmail("some@epalil")){
        const createdUser = {
        avatar: input.avatar,
        email: input.email,
        name: input.name,
        };
        return createdUser

    } else {
        throw Error("email is not valid")
    }
}

