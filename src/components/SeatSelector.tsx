import { useRideStore } from "../store/rideStore";

export default function SeatSelector() {
  const { seats, bookSeat } = useRideStore();

  return (
    <div className="card">
      <h3>Seats Available: {seats}</h3>

      <button
        onClick={bookSeat}
        disabled={seats === 0}
        className="btn-blue"
      >
        {seats === 0 ? "Full" : "Book Seat"}
      </button>
    </div>
  );
}
