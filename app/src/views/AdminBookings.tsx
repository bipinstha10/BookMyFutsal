import { Link } from "react-router";
import { toast } from "react-toastify";
import {
  useCancelBookingMutation,
  useGetAllBookingsQuery,
} from "../redux/api/booking";
import { formatLocalDate, getErrorMessage } from "../helpers";

const AdminBookings = () => {
  const { data, isLoading, isError } = useGetAllBookingsQuery();
  const [cancelBooking, { isLoading: isCancelling }] =
    useCancelBookingMutation();

  const bookings = data?.data;
  const today = formatLocalDate(new Date());

  const handleCancel = async (id: number, customerName: string) => {
    if (!window.confirm(`Cancel the booking for ${customerName}?`)) {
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
    <div className="flex-1 w-full p-6 max-w-7xl mx-auto mt-[72px]">
      <h1 className="text-3xl font-bold mb-2">All Bookings</h1>
      <Link to="/admin" className="text-[#24cfa6] underline">
        Back to dashboard
      </Link>

      <div className="mt-6">
        {isLoading && <p>Loading bookings...</p>}
        {isError && <p>Could not load bookings. Please try again.</p>}
        {bookings?.length === 0 && <p>There are no bookings yet.</p>}
      </div>

      {Boolean(bookings?.length) && (
        <div className="overflow-x-auto rounded bg-[#171717]">
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Time</th>
                <th>Futsal</th>
                <th>Customer</th>
                <th>Phone</th>
                <th>Account</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {bookings?.map((booking) => (
                <tr key={booking.id}>
                  <td className="whitespace-nowrap">{booking.bookingDate}</td>
                  <td className="whitespace-nowrap">
                    {booking.startTime.slice(0, 5)} -{" "}
                    {booking.endTime.slice(0, 5)}
                  </td>
                  <td>{booking.futsalName}</td>
                  <td>{booking.customerName}</td>
                  <td>{booking.phone || "-"}</td>
                  <td>{booking.userEmail ?? "No account"}</td>
                  <td>
                    {booking.status === "cancelled" ? "Cancelled" : "Booked"}
                  </td>
                  <td>
                    {booking.status !== "cancelled" &&
                      booking.bookingDate >= today && (
                        <button
                          onClick={() =>
                            handleCancel(booking.id, booking.customerName)
                          }
                          disabled={isCancelling}
                          className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-500 cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminBookings;
