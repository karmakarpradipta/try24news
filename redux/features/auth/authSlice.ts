import AsyncStorage from "@react-native-async-storage/async-storage";
import { createSlice, isAnyOf, PayloadAction } from "@reduxjs/toolkit";
import {
  initializeAuthThunk,
  loginWithGoogleThunk,
  loginWithPasswordThunk,
  reSendOTPThunk,
  verifyOTPThunk,
} from "./authThunk";

interface AuthState {
  user: any | null;
  newUser: boolean;
  accessToken: string | null;
  loading: boolean;
  submitting: boolean;
  error: string | null;
  transientIdentifier: string | null; // Tracks email/mobile between input and OTP validation
}

const initialState: AuthState = {
  user: null,
  newUser: false,
  accessToken: null,
  loading: true,
  submitting: false,
  error: null,
  transientIdentifier: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.transientIdentifier = null;
      AsyncStorage.removeItem("accessToken");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(initializeAuthThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(initializeAuthThunk.fulfilled, (state, action) => {
        state.loading = false; // Stop loading spinner
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
      })
      .addCase(initializeAuthThunk.rejected, (state) => {
        state.loading = false; // Stop loading spinner, user will go to login screen
        state.user = null;
        state.accessToken = null;
        console.log("initializeAuthThunk rejected");
      })
      .addCase(reSendOTPThunk.pending, (state) => {
        state.submitting = true;
        state.error = null;
      })
      .addCase(reSendOTPThunk.fulfilled, (state, action) => {
        state.submitting = false;
        state.transientIdentifier = action.payload; // Saves input to populate the verification text
      })
      .addCase(reSendOTPThunk.rejected, (state, action) => {
        state.submitting = false;
        state.error = action.payload as string;
      })

      // 2. VERIFY OTP / PASSWORD / GOOGLE COMPLETE SESSIONS
      // Grouping actions that yield identical endpoints ({ user, accessToken })
      .addMatcher(
        isAnyOf(
          verifyOTPThunk.pending,
          loginWithPasswordThunk.pending,
          loginWithGoogleThunk.pending,
        ),
        (state) => {
          state.submitting = true;
          state.error = null;
        },
      )
      .addMatcher(
        isAnyOf(
          verifyOTPThunk.fulfilled,
          loginWithPasswordThunk.fulfilled,
          loginWithGoogleThunk.fulfilled,
        ),
        (state, action: PayloadAction<any>) => {
          state.submitting = false;
          state.user = action.payload?.userDetails;
          state.accessToken = action.payload?.token;
          state.newUser = action.payload?.newUser;
          state.transientIdentifier = action.payload?.userDetails?.email;
        },
      )
      .addMatcher(
        isAnyOf(
          verifyOTPThunk.rejected,
          loginWithPasswordThunk.rejected,
          loginWithGoogleThunk.rejected,
        ),
        (state, action: PayloadAction<any>) => {
          state.submitting = false;
          state.error = action.payload as string;
        },
      );
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
