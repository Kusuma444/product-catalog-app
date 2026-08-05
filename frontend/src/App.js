import { useState, useEffect } from "react";
import "./App.css";

/* ⭐ RATING */
function StarRating({ rating }) {
  return (
    <div style={{ color: "#f0c14b" }}>
      {"⭐".repeat(Math.floor(rating))} ({rating})
    </div>
  );
}

function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState("");
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [search, setSearch] = useState("");

  return (
    <div className="app">

      {/* ✅ HIDE NAVBAR ON LOGIN */}
      {page !== "login" && (
        <div className="navbar">
          <h2 onClick={()=>setPage("home")} style={{cursor:"pointer"}}>
            EcoShop 🌱
          </h2>

          <input
            placeholder="Search products..."
            onChange={(e)=>setSearch(e.target.value)}
          />

          <div>
            👤 {user}
            <button onClick={()=>setPage("cart")}>🛒 {cart.length}</button>
          </div>
        </div>
      )}

      {page === "login" && <Login setPage={setPage} setUser={setUser} />}
      {page === "signup" && <Signup setPage={setPage} />}
      {page === "home" && (
        <Home
          user={user}
          cart={cart}
          setCart={setCart}
          setPage={setPage}
          setSelectedProduct={setSelectedProduct}
          search={search}
        />
      )}
      {page === "details" && selectedProduct && (
        <ProductDetails 
          product={selectedProduct} 
          setPage={setPage} 
          setCart={setCart}
        />
      )}
      {page === "cart" && <Cart cart={cart} setPage={setPage} />}
      {page === "checkout" && (
        <Checkout cart={cart} setCart={setCart} setPage={setPage} />
      )}

    </div>
  );
}

/* ================= LOGIN ================= */
function Login({ setPage, setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    alert(data.message);

    if (data.message === "Login successful") {
      setUser(data.user);
      setPage("home");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">

        {/* ✅ LOGO */}
        <img src="/logo.png" alt="logo" style={{ width: "60px" }} />

        <h2>Login</h2>

        <form onSubmit={handleLogin}>
          <input type="email" placeholder="Email" onChange={(e)=>setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} required />
          <button>Login</button>
        </form>

        <p>
          Don't have an account?{" "}
          <span style={{color:"green", cursor:"pointer"}} onClick={()=>setPage("signup")}>
            Signup
          </span>
        </p>

      </div>
    </div>
  );
}

/* ================= SIGNUP ================= */
function Signup({ setPage }) {
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const handleSignup = async (e)=>{
    e.preventDefault();

    const res = await fetch("http://localhost:5000/signup",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({name,email,password})
    });

    const data = await res.json();
    alert(data.message);

    if (data.message === "Signup successful") {
      setPage("login");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Signup</h2>
        <form onSubmit={handleSignup}>
          <input placeholder="Name" onChange={(e)=>setName(e.target.value)} required />
          <input type="email" placeholder="Email" onChange={(e)=>setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} required />
          <button>Signup</button>
        </form>
      </div>
    </div>
  );
}

/* ================= HOME ================= */
function Home({ user, cart, setCart, setPage, setSelectedProduct, search }) {
  const [products,setProducts]=useState([]);
  const [sort, setSort] = useState("");
  const [category, setCategory] = useState("");

  useEffect(()=>{
    fetch("http://localhost:5000/products")
      .then(res=>res.json())
      .then(data=>setProducts(data));
  },[]);

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "" || p.category === category)
  );

  let sortedProducts = [...filtered];

  if (sort === "low") sortedProducts.sort((a,b)=>a.price - b.price);
  if (sort === "high") sortedProducts.sort((a,b)=>b.price - a.price);

  const addToCart = (product) => {
    const existing = cart.find(item => item._id === product._id);

    if (existing) {
      setCart(cart.map(item =>
        item._id === product._id
          ? { ...item, qty: item.qty + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  return (
    <div className="layout">

      <div className="sidebar">
        <h3>Categories</h3>
        <p onClick={()=>setCategory("")}>All</p>
        <p onClick={()=>setCategory("Kitchen")}>Kitchen</p>
        <p onClick={()=>setCategory("Personal Care")}>Personal Care</p>

        <hr />

        <h3>Sort</h3>
        <p onClick={()=>setSort("low")}>Low → High</p>
        <p onClick={()=>setSort("high")}>High → Low</p>
      </div>

      <div className="card">
        <h2>Welcome {user}</h2>

        <div className="product-list">
          {sortedProducts.map((p,i)=>(
            <div key={i} className="product">
              <img src={p.image || "https://picsum.photos/300"} alt="" />
              <h4>{p.name}</h4>
              {p.ecoFriendly && <span>🌱 Eco</span>}
              <StarRating rating={4.2} />
              <p className="price">₹{p.price}</p>

              <button onClick={()=>addToCart(p)}>Add to Cart</button>

              <button onClick={()=>{
                setSelectedProduct(p);
                setPage("details");
              }}>
                View
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

/* ================= CART ================= */
function Cart({ cart, setPage }) {
  const total = cart.reduce((sum,item)=>sum + item.price * item.qty, 0);

  return (
    <div className="details-container">
      <div className="details-card">
        <h2>Cart 🛒</h2>

        {cart.map((item,i)=>(
          <p key={i}>{item.name} × {item.qty}</p>
        ))}

        <h3>Total: ₹{total}</h3>
        <button onClick={()=>setPage("checkout")}>Checkout</button>
      </div>
    </div>
  );
}

/* ================= CHECKOUT ================= */
function Checkout({ cart, setCart, setPage }) {
  const [address, setAddress] = useState("");
  const [step, setStep] = useState("checkout");

  const total = cart.reduce((sum,item)=>sum + item.price * item.qty, 0);

  return (
    <div className="details-container">
      <div className="details-card">

        {step === "checkout" && (
          <>
            <h2>Checkout 💳</h2>
            <input placeholder="Enter Address" onChange={(e)=>setAddress(e.target.value)} />
            <h3>Total: ₹{total}</h3>

            <button onClick={()=>{
              if (!address) return alert("Enter address");
              setStep("scanner");
            }}>
              Pay Now 💳
            </button>
          </>
        )}

        {step === "scanner" && (
          <>
            <h2>Scan & Pay 📱</h2>
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=EcoShop" alt="QR" />
            <button onClick={()=>setStep("success")}>OK ✅</button>
          </>
        )}

        {step === "success" && (
          <>
            <h2>🎉 Thank You!</h2>
            <p>Order Confirmed</p>
            <button onClick={()=>{
              setCart([]);
              setPage("home");
            }}>
              Go Home
            </button>
          </>
        )}

      </div>
    </div>
  );
}

/* ================= DETAILS ================= */
function ProductDetails({ product, setPage, setCart }) {
  return (
    <div className="details-container">
      <div className="details-card">

        <button onClick={()=>setPage("home")}>⬅ Back</button>

        <img src={product.image || "https://picsum.photos/300"} alt="" />

        <h2>{product.name}</h2>
        <p>₹{product.price}</p>

        <button onClick={()=>{
          setCart([{ ...product, qty: 1 }]);
          setPage("checkout");
        }}>
          Buy Now 💳
        </button>

      </div>
    </div>
  );
}

export default App;