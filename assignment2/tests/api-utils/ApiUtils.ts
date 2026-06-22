import { APIRequestContext, APIResponse, expect } from '@playwright/test';

/** Response shape of POST /auth */
export interface AuthResponse {
  token: string;
}

export interface BookingDates {
  checkin: string;
  checkout: string;
}

/** The booking body we send to POST /booking */
export interface BookingPayload {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: BookingDates;
  additionalneeds: string;
}

/** Response shape of POST /booking */
export interface CreateBookingResponse {
  bookingid: number;
  booking: BookingPayload;
}

/** What createBooking() resolves to */
export interface CreateBookingResult {
  token: string;
  bookingId: number;
}

/** The fixed payload used to create the booking and to assert against later. */
export const BOOKING_PAYLOAD: BookingPayload = {
  firstname: 'Syed',
  lastname: 'Tester',
  totalprice: 250,
  depositpaid: true,
  bookingdates: {
    checkin: '2026-06-18',
    checkout: '2026-06-25',
  },
  additionalneeds: 'Breakfast',
};

const AUTH_USERNAME: string = 'admin';
const AUTH_PASSWORD: string = 'password123';

export class ApiUtils {
  private readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async getToken(): Promise<string> {
    const response: APIResponse = await this.request.post('/auth', {
      data: { username: AUTH_USERNAME, password: AUTH_PASSWORD },
    });
    expect(response.ok()).toBeTruthy();
    const body: AuthResponse = (await response.json()) as AuthResponse;
    expect(body.token).toBeTruthy();
    return body.token;
  }

  async createBooking(): Promise<CreateBookingResult> {
    const token: string = await this.getToken();
    const response: APIResponse = await this.request.post('/booking', {
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      data: BOOKING_PAYLOAD,
    });
    expect(response.ok()).toBeTruthy();
    const body: CreateBookingResponse = (await response.json()) as CreateBookingResponse;
    expect(body.bookingid).toBeGreaterThan(0);
    return { token, bookingId: body.bookingid };
  }
}
