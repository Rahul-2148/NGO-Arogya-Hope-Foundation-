import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface AuthState {
  user?: { id?: string; email?: string; name?: string; role?: string }
  token?: string
  loading: boolean
  error?: string | null
}

const initialState: AuthState = {
  user: undefined,
  token: undefined,
  loading: false,
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    start(state) { state.loading = true; state.error = null },
    setUser(state, action: PayloadAction<AuthState['user']>) { state.user = action.payload; state.loading = false },
    setToken(state, action: PayloadAction<string | undefined>) { state.token = action.payload },
    setError(state, action: PayloadAction<string | null>) { state.error = action.payload; state.loading = false },
    signOut(state) { state.user = undefined; state.token = undefined }
  }
})

export const { start, setUser, setToken, setError, signOut } = authSlice.actions
export default authSlice.reducer
