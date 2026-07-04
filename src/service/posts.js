const { prisma } = require("../../lib/prisma");

export async function createPost(authorId, content, title) {
  return await prisma.comment({
    data: {
      authorId,
      content,
      title,
    },
  });
}

export async function getPost(postId) {
  return await prisma.findUnique({
    where: {
      postId,
    },
  });
}

export async function getPosts(authorId) {
  return await prisma.findMany({
    where: {
      authorId,
    },
  });
}

export async function deletePost(postId) {
  return await prisma.delete({
    where: {
      postId,
    },
  });
}

export async function updatePost(postId, title, content) {
  return await prisma.update({
    where: {
      postId,
    },
    data: {
      title,
      content,
    },
  });
}
