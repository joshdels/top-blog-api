import { prisma } from "../../lib/prisma.js";

export async function createComment(userId, content) {
  return await prisma.comment({
    data: {
      userId,
      content,
    },
  });
}

export async function getComments(postId) {
  return await prisma.findMany({
    where: {
      postId,
    },
  });
}

export async function deleteComments(postId) {
  return await prisma.delete({
    where: {
      postId,
    },
  });
}

export async function editComments(postId, content) {
  return await prisma.update({
    where: {
      postId,
    },
    data: {
      content,
    },
  });
}
