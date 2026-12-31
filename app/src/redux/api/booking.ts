import type { AdminBookingListResponse, BookingResponse, MessageResponse, MyBookingListResponse, SlotListResponse } from "../../types";
import baseApi from "./base-api";



export const bookingApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAvailableSlots: build.query<SlotListResponse, {futsalId: string; date: string}>({
      query: ({futsalId, date}) =>{
        const url = `futsals/${futsalId}/slots?date=${date}`;

        return {
          url,
        };
      },
      providesTags: ["slots"]
    }),

    createBooking: build.mutation<BookingResponse,
    {futsalId: string; timeSlotId: number; bookingDate: string; customerName: string; phone?: string}>({
      query: ({futsalId, ...body})=>{
        const url = `futsals/${futsalId}/book`;
        
        return {
          url,
          method: "POST",
          body
        };
      },
      extraOptions: { maxRetries: 0 },
      invalidatesTags: ["bookings","slots"]
    }),

    getMyBookings: build.query<MyBookingListResponse, void>({
      query: () => {
        const url = "bookings/me";

        return {
          url,
        };
      },
      providesTags: ["bookings"]
    }),

    getAllBookings: build.query<AdminBookingListResponse, void>({
      query: () => {
        const url = "bookings";

        return {
          url,
        };
      },
      providesTags: ["bookings"]
    }),

    cancelBooking: build.mutation<MessageResponse, number>({
      query: (id) => {
        const url = `bookings/${id}/cancel`;

        return {
          url,
          method: "PATCH",
        };
      },
      extraOptions: { maxRetries: 0 },
      invalidatesTags: ["bookings","slots"]
    })

  })
});

export const {useGetAvailableSlotsQuery, useCreateBookingMutation, useGetMyBookingsQuery, useGetAllBookingsQuery, useCancelBookingMutation} = bookingApi;