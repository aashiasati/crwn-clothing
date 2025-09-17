return (
    <div>
      <h3>Checkout</h3>
      <p>Total: ${total}</p>
      <button onClick={handlePayment}>Pay with Stripe</button>
    </div>
  );
};

// Login Component
const Login = () => {
  const { login, loginWithGoogle } = useContext(UserContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div>
      <h3>Login</h3>
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} type="password"/>
      <button onClick={() => login(email, password)}>Login</button>
      <button onClick={loginWithGoogle}>Login with Google</button>
    </div>
  );
};

// Signup Placeholder (similar to login)
const Signup = () => <h3>Signup Placeholder</h3>;

// ---------------------------
// PAGES / APP
// ---------------------------
const App = () => {
  return (
    <UserProvider>
      <CartProvider>
        <CategoryProvider>
          <Navbar />
          <div style={{ display: "flex" }}>
            <div style={{ flex: 2 }}>
              <ProductList />
              <Checkout />
            </div>
            <div style={{ flex: 1 }}>
              <Cart />
              <Login />
              <Signup />
            </div>
          </div>
        </CategoryProvider>
      </CartProvider>
    </UserProvider>
  );
};

export default App;
