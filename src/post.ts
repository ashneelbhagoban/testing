export type Post = {
  id: number;
  title: string;
  body: string;
  authorId: number;
  tags: string[];
  createdAt: string;
};

type CreatePostInput = {
    title: string;
    body: string;
    authorId: number;
    tags?: string[];
};
let nextId = 1;

export function createPost(input: CreatePostInput): Post {
  return {
    id: nextId++,
    title: input.title,
    body: input.body,
    authorId: input.authorId,
    tags: [...(input.tags ?? [])],
    createdAt: new Date().toISOString(),
  };
}

export function getPostByAuthor(posts: Post[], authorId: number): Post[] {
  return posts.filter((post) => post.authorId === authorId);
}

export function countPostsByAuthor(posts: Post[], authorId: number): number {
  return posts.filter((post) => post.authorId === authorId).length;
}