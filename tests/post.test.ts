import { describe, it, expect } from "vitest";
import { createPost, getPostByAuthor, countPostsByAuthor, type Post } from "../src/post";

describe("createPost", () => {
    it("returns a post with the expected shape", () => {
        const post: Post = createPost({
            title: "Introduction to TDD",
            body: "Write the test first",
            authorId: 1,
        });

        expect(post).toMatchObject({
            title: "Introduction to TDD",
            body: "Write the test first",
            authorId: 1,
            tags: [],
        });
        it("assigns a unique numeric id", () => {
            const a = createPost({ title: "A", body: "...", authorId: 1});
            const b = createPost({ title: "B", body: "...", authorId: 1});

            expect(a.id).not.toBe(b.id);
        })
    })
})