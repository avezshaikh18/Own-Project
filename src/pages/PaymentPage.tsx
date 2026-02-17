import { useNavigate } from "react-router-dom";

export default function PaymentPage() {
  const navigate = useNavigate();

  const handlePayment = () => {
    setTimeout(() => {
      alert("Payment Successful!");
      navigate("/home");
    }, 1000);
  };

  return (
    <div className="page center">
      <div className="card">
        <h2>Payment</h2>
        <p>Total: ₹30</p>

        <button className="btn-green full" onClick={handlePayment}>
          Pay Now
        </button>
      </div>
    </div>
  );
}
