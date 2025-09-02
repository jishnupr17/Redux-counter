import { createSlice } from "@reduxjs/toolkit";

  const counterSlice = createSlice({
    name:'counter',
    initialState:{
        count:0
    },
    reducers:{
        increment:(state)=>{
            state.count++
        },
        Decrement:(state)=>{
            state.count--
        },
        reset:(state)=>{
          return  {...state,count:0}
        },
        incrementByamount:(state,actionByCounter)=>{
             state.count += actionByCounter.payload

        }
       
    }

})

export const {increment,Decrement,reset,incrementByamount}=counterSlice.actions
export default counterSlice.reducer