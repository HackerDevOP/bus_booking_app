export interface IBooking {
  bookingId: number
  custId: number
  bookingDate: string
  scheduleId: number
  busBookingPassengers: BusBookingPassenger[]
}

export interface BusBookingPassenger {
  passengerId: number
  bookingId: number
  passengerName: string
  age: number
  gender: string
  seatNo: number
}
