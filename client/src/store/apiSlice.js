import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseQuery = fetchBaseQuery({
  baseUrl: 'http://localhost:5000',
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery,
  tagTypes: ['Package', 'Booking', 'User', 'Review'],
  endpoints: (builder) => ({
    // Auth endpoints
    login: builder.mutation({
      query: (credentials) => ({
        url: '/api/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    register: builder.mutation({
      query: (userData) => ({
        url: '/api/auth/register',
        method: 'POST',
        body: userData,
      }),
    }),
    logout: builder.mutation({
      query: () => ({
        url: '/api/auth/logout',
        method: 'POST',
      }),
    }),
    // Package endpoints
    getPackages: builder.query({
      query: (params) => ({
        url: '/api/packages',
        params,
      }),
      providesTags: ['Package'],
    }),
    getPackageBySlug: builder.query({
      query: (slug) => `/api/packages/${slug}`,
      providesTags: (result, error, slug) => [{ type: 'Package', id: slug }],
    }),
    getFeaturedPackages: builder.query({
      query: () => '/api/packages/featured',
      providesTags: ['Package'],
    }),
    // Booking endpoints
    createBooking: builder.mutation({
      query: (bookingData) => ({
        url: '/api/bookings',
        method: 'POST',
        body: bookingData,
      }),
      invalidatesTags: ['Booking'],
    }),
    getMyBookings: builder.query({
      query: () => '/api/bookings/my',
      providesTags: ['Booking'],
    }),
    // Payment endpoints
    createOrder: builder.mutation({
      query: (amount) => ({
        url: '/api/payments/create-order',
        method: 'POST',
        body: { amount },
      }),
    }),
    verifyPayment: builder.mutation({
      query: (paymentData) => ({
        url: '/api/payments/verify',
        method: 'POST',
        body: paymentData,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useGetPackagesQuery,
  useGetPackageBySlugQuery,
  useGetFeaturedPackagesQuery,
  useCreateBookingMutation,
  useGetMyBookingsQuery,
  useCreateOrderMutation,
  useVerifyPaymentMutation,
} = apiSlice;
