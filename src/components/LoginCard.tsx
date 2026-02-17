export default function LoginCard() {
  return (
    <div className="card">
      <h2>RideMate Login</h2>

      <input type="email" placeholder="College Email" />
      <input type="password" placeholder="Password" />

      <button className="btn-green full">
        Login
      </button>
    </div>
  );
}
