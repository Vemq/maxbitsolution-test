export interface LoginRequest {
  username: string
  password: string
}

export interface LoginResponse {
  token: string
}

export interface Movie {
  id: number
  year: number
  title: string
  rating: number
  posterImage: string
  lengthMinutes: number
  description: string
}

export interface Cinema {
  id: number
  name: string
  address: string
}

export interface MovieSession {
  id: number
  movieId: number
  cinemaId: number
  startTime: string
}

export interface MovieSessionDetails {
  id: number
  movieId: number
  cinemaId: number
  startTime: string
  seats: {
    rows: number
    seatsPerRow: number
  }
  bookedSeats: {
    rowNumber: number
    seatNumber: number
  }[]
}
