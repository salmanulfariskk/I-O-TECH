import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface FormState {
  subscribedEmails: string[]
  submissionStatus: 'idle' | 'submitting' | 'success' | 'error'
  errorMessage: string | null
}

const initialState: FormState = {
  subscribedEmails: [],
  submissionStatus: 'idle',
  errorMessage: null,
}

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    addSubscribedEmail: (state, action: PayloadAction<string>) => {
      const email = action.payload.toLowerCase().trim()
      if (!state.subscribedEmails.includes(email)) {
        state.subscribedEmails.push(email)
        state.submissionStatus = 'success'
        state.errorMessage = null
      } else {
        state.submissionStatus = 'error'
        state.errorMessage = 'This email is already subscribed'
      }
    },
    setSubmissionStatus: (state, action: PayloadAction<'idle' | 'submitting' | 'success' | 'error'>) => {
      state.submissionStatus = action.payload
    },
    setErrorMessage: (state, action: PayloadAction<string | null>) => {
      state.errorMessage = action.payload
    },
    resetForm: (state) => {
      state.submissionStatus = 'idle'
      state.errorMessage = null
    },
  },
})

export const { addSubscribedEmail, setSubmissionStatus, setErrorMessage, resetForm } = formSlice.actions
export default formSlice.reducer

