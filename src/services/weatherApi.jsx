import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const weatherApi = createApi({
  reducerPath: "weatherApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://api.open-meteo.com/v1/",
  }),
  endpoints: (builder) => ({
    getWeather: builder.query({
      query: () =>
        "forecast?latitude=55.75&longitude=37.62&daily=temperature_2m_max,temperature_2m_min&timezone=auto",
    }),
  }),
});

export const { useGetWeatherQuery } = weatherApi;