import { test, expect, request, APIRequestContext, APIResponse } from '@playwright/test';
import {
  ApiUtils,
  BOOKING_PAYLOAD,
  CreateBookingResult,
  BookingPayload,
} from './api-utils/ApiUtils';
 
const BASE_URL: string = 'https://restful-booker.herokuapp.com';
 
let apiContext: APIRequestContext;
let token: string;
let bookingId: number;
 
test.beforeAll(async () => {
  apiContext = await request.newContext({ baseURL: BASE_URL });
  const apiUtils: ApiUtils = new ApiUtils(apiContext);
  const result: CreateBookingResult = await apiUtils.createBooking();
  token = result.token;
  bookingId = result.bookingId;
});
 
test.afterAll(async () => {
  await apiContext.dispose();
});
 
test('GET created booking returns matching names @api', async () => {
  const response: APIResponse = await apiContext.get(`/booking/${bookingId}`);
  expect(response.ok()).toBeTruthy();
  const body: BookingPayload = (await response.json()) as BookingPayload;
  expect(body.firstname).toBe(BOOKING_PAYLOAD.firstname);
  expect(body.lastname).toBe(BOOKING_PAYLOAD.lastname);
});
 
test('booking page body contains the firstname @web', async ({ page }) => {
  // Inject the auth token into localStorage BEFORE any navigation.
  await page.addInitScript((authToken: string) => {
    window.localStorage.setItem('token', authToken);
  }, token);
 
  await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
 
  const firstname: string = await page.evaluate(async (url: string) => {
    const res: Response = await fetch(url, { headers: { Accept: 'application/json' } });
    const data: { firstname: string } = await res.json();
    return data.firstname;
  }, `${BASE_URL}/booking/${bookingId}`);
 
  expect(firstname).toBe(BOOKING_PAYLOAD.firstname);
});
