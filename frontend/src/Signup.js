// import { useState } from "react";

// function Signup() {
//   const [form, setForm] = useState({ name: "", email: "", password: "" });

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const res = await fetch("/signup", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify(form)
//     });

//     const data = await res.json();
//     alert(data.message);
//   };

//   return (
//     <div>
//       <h2>Signup</h2>
//       <input placeholder="Name" onChange={(e) => setForm({...form, name: e.target.value})} /><br/>
//       <input placeholder="Email" onChange={(e) => setForm({...form, email: e.target.value})} /><br/>
//       <input type="password" placeholder="Password" onChange={(e) => setForm({...form, password: e.target.value})} /><br/>
//       <button onClick={handleSubmit}>Signup</button>
//     </div>
//   );
// }

// export default Signup;
import { useState } from "react";

function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <div>
      <h2>Signup</h2>
      <input placeholder="Name" onChange={(e) => setForm({...form, name: e.target.value})} /><br/>
      <input placeholder="Email" onChange={(e) => setForm({...form, email: e.target.value})} /><br/>
      <input type="password" placeholder="Password" onChange={(e) => setForm({...form, password: e.target.value})} /><br/>
      <button onClick={handleSubmit}>Signup</button>
    </div>
  );
}

export default Signup;