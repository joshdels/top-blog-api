const { prisma } = require("../../lib/prisma");

async function createUser(email, name, role, password) {
  return await prisma.user.create({
    data: {
      email,
      name,
      role,
      password,
    },
  });
}
