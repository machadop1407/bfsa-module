"use client";

import { useFormStatus } from "react-dom";
import { registerUser } from "./actions";
import { useActionState } from "react";

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, {
    success: false,
    user: null,
    message: "",
  });
  return (
    <form action={formAction}>
      <input name="name" placeholder="Name..." required />
      <input name="email" type="email" placeholder="Email..." required />
      <input
        name="password"
        type="password"
        placeholder="Your password..."
        required
      />
      <SubmitButton />

      {state.success ? (
        <div>
          <p style={{ color: "green" }}> Account created successfully!</p>
        </div>
      ) : (
        <div>
          <p style={{ color: "red" }}>{state.message}</p>
        </div>
      )}
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? "Registering..." : "Register Account"}
    </button>
  );
}
