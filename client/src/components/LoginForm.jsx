const LoginForm = () => {
  return (
    <main class="auth-content">
      <form id="loginForm">
        <div class="form-group">
          <label for="email">Email:</label>
          <input type="text" id="email" placeholder="johnwick@gmail.com" />
          <p id="emailFeedback" class="hidden text-red-800"></p>
        </div>

        <div class="form-group">
          <label for="password">Password:</label>
          <input type="password" id="password" placeholder="**************" />
        </div>

        <button type="submit">Login</button>

        <p class="text-center mt-4">
          Don't have an account? <a href="register.html">Register.</a>
        </p>
      </form>
    </main>
  );
};

export { LoginForm };
