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
      const storedUser = await AsyncStorage.getItem("user");
      
      if (!storedData||!storedUser) {
        throw new Error("No access token found.");
      }

      return {
        accessToken: JSON.parse(storedData),
        user: storedUser ? JSON.parse(storedUser) : null,
      };
    } catch (err: any) {
      await AsyncStorage.removeItem("accessToken");
      await AsyncStorage.removeItem("user");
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
      
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.message || "Invalid credentials. Check your input.");

      if (loginWithOtp) return { email, ...data };
      
      await AsyncStorage.setItem("accessToken", JSON.stringify(data?.token));
      await AsyncStorage.setItem("user", JSON.stringify(data?.userDetails));
      return data;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  },
);

export const verifyOTPThunk = createAsyncThunk(
  "auth/verifyOTP",
  async (
    { email, otp }: { email: string; otp: string;},
    { rejectWithValue },
  ) => {
    try {
      const response = await fetch(`${BASE_URL}/auth/loginOtpValidate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });
      
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.msg || "Invalid or expired verification code.");

      await AsyncStorage.setItem("accessToken", JSON.stringify(data?.token));
      await AsyncStorage.setItem("user", JSON.stringify(data?.userDetails));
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
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.message || "Failed to dispatch OTP verification code.");
      }
      return email;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  },
);

export const updateProfileThunk = createAsyncThunk(
  "auth/updateProfile",
  async (formData: FormData, { getState, rejectWithValue }) => {
    try {
      const state = getState() as any;
      const token = state.auth.accessToken;

      const response = await fetch(`${BASE_URL}/user/editProfile`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update profile");
      }

      return data; // Expected to return updated user details
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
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
