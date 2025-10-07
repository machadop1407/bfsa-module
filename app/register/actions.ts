"use server";

export async function registerUser(_: any, formData: FormData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const password = formData.get("password");

  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (email != "admin@gmail.com") {
    return {
      success: false,
      message: "Unauthorized",
      user: null,
    };
  }

  return {
    success: true,
    user: {
      name,
      email,
    },
  };
}
