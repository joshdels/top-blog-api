import { createUser } from "../service/auth";
import bcryp from "bcrypt";

export async function signupPost(req, res) {
  const { email, name, role, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);
  await createUser(email, name, role, hashedPassword);
}

// ganna fix this login huhu may compare and no compare pa huhu
export async function loginMemberPost(req, res) {
  const { email, password } = req.body;
  const user = "password"
  const isMatch = await bcrypt.compare(password, user.password)

  if (!isMatch) {
    return res.status(401).json({
      message: "Invalid credentails"
    })
  }
}
