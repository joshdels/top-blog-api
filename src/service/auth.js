const { prisma } = require("../../lib/prisma");

export async function createUser(email, name, role, password) {
  return await prisma.user.create({
    data: {
      email,
      name,
      role,
      password,
    },
  });
}

export async function getAuthorUser(userId) {
  return await prisma.user.findUnique({
    where: {
      role: "AUTHOR",
    },
  });
}
