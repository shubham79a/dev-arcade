import { SignIn } from "@clerk/nextjs";
import AuthShell from "../../_components/AuthShell";

export default function SignInPage() {
  return (
    <AuthShell mode="sign-in">
      <SignIn />
    </AuthShell>
  );
}
