import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface UIState {
  sidebarOpen: boolean
  loadingCount: number
}

const initialState: UIState = { sidebarOpen: false, loadingCount: 0 }

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar(state) { state.sidebarOpen = !state.sidebarOpen },
    setSidebar(state, action: PayloadAction<boolean>) { state.sidebarOpen = action.payload },
    startLoading(state) { state.loadingCount += 1 },
    stopLoading(state) { state.loadingCount = Math.max(0, state.loadingCount - 1) }
  }
})

export const { toggleSidebar, setSidebar, startLoading, stopLoading } = uiSlice.actions
export default uiSlice.reducer
