import SubmitButton from "./SubmitButton";

const fakeLogin = async () => {
  await new Promise((resolve) => setTimeout(resolve, 2000));
};

const LoginForm = () => {
  const handleSubmit = async (formData: FormData) => {
    await fakeLogin();
    alert("Logged in!");
  };

  return (
    <form action={handleSubmit}>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px", width: "200px" }}>
        <input name="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Password" required />

        <SubmitButton />
      </div>
    </form>
  );
};

export default LoginForm;
