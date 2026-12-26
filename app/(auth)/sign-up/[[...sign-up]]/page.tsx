import { SignUp } from "@clerk/nextjs";
import AuthShell from "../../_components/AuthShell";

export default function SignUpPage() {
  return (
    <AuthShell mode="sign-up">
      <SignUp />
    </AuthShell>
  );
}
