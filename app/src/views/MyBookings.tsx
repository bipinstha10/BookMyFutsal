import { toast } from "react-toastify";
import {
  useCancelBookingMutation,
  useGetMyBookingsQuery,
} from "../redux/api/booking";
import { formatLocalDate, getErrorMessage } from "../helpers";

const MyBookings = () => {
  const { data, isLoading, isError } = useGetMyBookingsQuery();
  const [cancelBooking, { isLoading: isCancelling }] =
    useCancelBookingMutation();

  const bookings = data?.data;
  const today = formatLocalDate(new Date());

  const handleCancel = async (id: number) => {
    if (!window.confirm("Cancel this booking?")) {
      return;
    }

    try {
      const response = await cancelBooking(id).unwrap();

      toast.success(response.message);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <div className="flex-1 w-full p-6 max-w-5xl mx-auto mt-[72px] text-white">
      <h1 className="text-3xl font-bold mb-6">My Bookings</h1>

      {isLoading && <p>Loading bookings...</p>}
      {isError && <p>Could not load your bookings. Please try again.</p>}
      {bookings?.length === 0 && <p>You have no bookings yet.</p>}

      <ul className="flex flex-col gap-4">
        {bookings?.map((booking) => (
          <li
            key={booking.id}
            className="flex justify-between items-center p-4 rounded bg-[#171717] text-white"
          >
            <div>
              <h2 className="text-xl font-semibold">{booking.futsalName}</h2>
              <p className="text-sm text-gray-400">{booking.futsalLocation}</p>
              <p>
                {booking.bookingDate}, {booking.startTime.slice(0, 5)} -{" "}
                {booking.endTime.slice(0, 5)}
              </p>
              <p className="text-sm">Booked for {booking.customerName}</p>
            </div>

            {booking.status === "cancelled" ? (
              <span className="text-gray-400">Cancelled</span>
            ) : (
              booking.bookingDate >= today && (
                <button
                  onClick={() => handleCancel(booking.id)}
                  disabled={isCancelling}
                  className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-500 cursor-pointer"
                >
                  Cancel
                </button>
              )
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MyBookings;
