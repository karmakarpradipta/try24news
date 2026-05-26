import AsyncStorage from "@react-native-async-storage/async-storage";
import { createAsyncThunk } from "@reduxjs/toolkit";

const BASE_URL =
  process.env.EXPO_PUBLIC_BASE_URL || "http://192.168.29.158:3002";

// Check if user is local Storage has the accessToken
export const initializeAuthThunk = createAsyncThunk(
  "auth/initialize",
  async (_, { rejectWithValue }) => {
    try {
      const storedData = await AsyncStorage.getItem("accessToken");
      if (!storedData) {
        throw new Error("No access token found.");
      }

      const data = JSON.parse(storedData);

      // OPTIONAL BUT RECOMMENDED: Validate token expiry here if your backend supports it
      // const response = await fetch(`${BASE_URL}/auth/validate`, { headers: { Authorization: `Bearer ${data.accessToken}` } });
      // if (!response.ok) throw new Error("Token expired");
      return data; // Returns { user, accessToken }
    } catch (err: any) {
      await AsyncStorage.removeItem("accessToken");
      return rejectWithValue(err.message);
    }
  },
);

export const loginWithPasswordThunk = createAsyncThunk(
  "auth/loginWithPassword",
  async (
    {
      country,
      email,
      password,
      loginWithOtp,
    }: {
      country: string;
      email: string;
      password: string;
      loginWithOtp: boolean;
    },
    { rejectWithValue },
  ) => {
    try {
      console.log(country, email, password, loginWithOtp);
      const response = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          country,
          email,
          password,
          loginWithOtp: loginWithOtp,
        }),
      });
      if (!response.ok)
        throw new Error("Invalid credentials. Check your input.");
      console.log(response.ok);

      const data = await response.json();
      console.log("thunk", data);
      if (loginWithOtp) return { email, ...data };
      await AsyncStorage.setItem("accessToken", JSON.stringify(data?.token));
      return data;
    } catch (err: any) {
      console.log(err);
      return rejectWithValue(err.message);
    }
  },
);

export const verifyOTPThunk = createAsyncThunk(
  "auth/verifyOTP",
  async (
    { email, otp }: { email: string; otp: string; country: string },
    { rejectWithValue },
  ) => {
    try {
      const response = await fetch(`${BASE_URL}/auth/loginOtpValidate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });
      console.log(response);
      if (!response.ok)
        throw new Error("Invalid or expired verification code.");

      const data = await response.json();
      await AsyncStorage.setItem("accessToken", JSON.stringify(data));
      return data;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  },
);

export const reSendOTPThunk = createAsyncThunk(
  "auth/resendOTP",
  async (
    { email, country }: { email: string; country: string },
    { rejectWithValue },
  ) => {
    try {
      const response = await fetch(`${BASE_URL}/auth/resendOtp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, country, loginWithOtp: true }),
      });
      if (!response.ok)
        throw new Error("Failed to dispatch OTP verification code.");
      return email;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  },
);

export const loginWithGoogleThunk = createAsyncThunk(
  "auth/loginWithGoogle",
  async (googleToken: string, { rejectWithValue }) => {
    try {
      // Stubbed out for future integration
      throw new Error("Google Sign-In is not implemented yet.");
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  },
);
