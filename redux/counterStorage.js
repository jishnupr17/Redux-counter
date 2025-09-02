import { configureStore } from "@reduxjs/toolkit";
import counterSliceReducer from './counterSlice'



const counterStorage = configureStore({
    reducer:{
        // state update reducers
        counterReducre : counterSliceReducer
    }
})

export default counterStorage