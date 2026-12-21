import { SignIn } from "@clerk/nextjs";
import { Suspense } from "react";

export default function SignInPage() {
  return (
    <Suspense>
      <div className="flex justify-center items-center h-screen w-full">
        <SignIn routing="path" path="/sign-in" signUpUrl="/sign-up" />
      </div>
    </Suspense>
  );
}
