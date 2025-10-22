export interface LoginRequest {
  email: string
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

export interface Session {
  id: number
  movieId: number
  cinemaId: number
  startTime: string
  price: number
}
