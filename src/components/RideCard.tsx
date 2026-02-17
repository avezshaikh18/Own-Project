import { useState, useEffect } from "react";
import { useUserStore } from "../store/userStore";

export default function RideCard() {
  const womenOnly = useUserStore((s) => s.womenOnly);
  const joinedRide = useUserStore((s) => s.joinedRide);
  const toggleWomenOnly = useUserStore((s) => s.toggleWomenOnly);
  const joinRide = useUserStore((s) => s.joinRide);

  const [distance, setDistance] = useState(2.5); // km away

  // 🚗 Moving ride simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setDistance((prev) => (prev > 0 ? prev - 0.1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleEmergency = () => {
    alert("🚨 Emergency alert sent to nearby contacts!");
  };

  return (
    <div className="ride-card">
      
      {/* Driver Section */}
      <div className="driver-info">
        <img
          src="https://randomuser.me/api/portraits/men/32.jpg"
          alt="Driver"
          className="driver-img"
        />
        <div>
          <h3>Rahul Sharma</h3>
          <p>⭐ 4.8 (120 rides)</p>
        </div>
      </div>

      <h2>{womenOnly ? "Women Safe Ride" : "Open Ride"}</h2>

      <p><strong>From:</strong> College Gate</p>
      <p><strong>To:</strong> City Center</p>
      <p><strong>Time:</strong> 11:30 PM</p>

      <p className="distance">
        🚗 Driver arriving in: {distance.toFixed(1)} km
      </p>

      <button
        className="filter-btn"
        onClick={toggleWomenOnly}
      >
        {womenOnly ? "Switch to Open Ride" : "Switch to Women Only"}
      </button>

      <button
        className="join-btn"
        onClick={joinRide}
        disabled={joinedRide}
      >
        {joinedRide ? "Ride Joined ✅" : "Join Ride"}
      </button>

      {womenOnly && (
        <button 
          className="emergency-btn"
          onClick={handleEmergency}
        >
          🚨 Emergency Alert
        </button>
      )}
    </div>
  );
}
