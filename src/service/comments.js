const { prisma } = require("../../lib/prisma");

async function createComment(userId, content) {
  return await prisma.comment({
    data: {
      userId,
      content,
    },
  });
}

async function getComments(postId) {
  return await prisma.findMany({
    where: {
      postId,
    },
  });
}

async function deleteComments(postId) {
  return await prisma.delete({
    where: {
      postId,
    },
  });
}

async function editComments(postId, content) {
  return await prisma.update({
    where: {
      postId,
    },
    data: {
      content,
    },
  });
}
