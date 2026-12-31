export type Futsal = {
  id: number;
  name: string;
  location: string;
  imageURL: string;
};

export interface FutsalListResponse {
  data: Futsal[];
  status: number;
  message: string;
}

export interface FutsalResponse {
  data: Futsal;
  status: number;
  message: string;
}

export interface Slot {
  id: number;
  startTime: string;
  endTime: string;
  isBooked: boolean;
  hasStarted: boolean;
}

export interface SlotListResponse {
  status: number;
  message: string;
  data: Slot[];
}

export interface Booking {
  id: number;
  futsalId: number;
  timeSlotId: number;
  bookingDate: string;
  customerName: string;
  phone?: string;
  status: string;
  createdAt: string;
}

// A row on the "My Bookings" page, as returned by GET /bookings/me
export interface MyBooking {
  id: number;
  bookingDate: string;
  customerName: string;
  status: string;
  futsalName: string;
  futsalLocation: string;
  startTime: string;
  endTime: string;
}

export interface MyBookingListResponse {
  status: number;
  message: string;
  data: MyBooking[];
}

// A row on the admin bookings page, as returned by GET /bookings
export interface AdminBooking extends MyBooking {
  phone: string | null;
  userEmail: string | null;
}

export interface AdminBookingListResponse {
  status: number;
  message: string;
  data: AdminBooking[];
}

export interface BookingResponse {
  status: number;
  message: string;
  data: Booking;
}

export type FutsalInput = Futsal;

export type FutsalUpdateInput = Partial<Futsal>;

// For updating a booking partially
export type BookingUpdateInput = Partial<{
  futsalId: number;
  timeSlotId: number;
  bookingDate: string;
  customerName: string;
  phone?: string;
  status: string;
}>;

//users
export type User = {
  id: number;
  name: string;
  phone: string;
  email: string;
  password: string;
};

// The signed-in user, as returned by GET /users/me
export type CurrentUser = {
  id: number;
  name: string;
  phone: string | null;
  email: string;
  role: "user" | "admin";
};

export interface CurrentUserResponse {
  data: CurrentUser;
  status: number;
  message: string;
}

export interface UserListResponse {
  data: User[];
  status: number;
  message: string;
}

export interface UserResponse {
  data: User;
  status: number;
  message: string;
}

export type UserInput = {
  id: number;
  name: string;
  phone: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type MessageResponse = {
  status?: number;
  message: string;
};

export type UserLoginResponse = {
  status: number;
  message: string;
};
export type UserLoginInput = {
  email: string;
  password: string;
};
