import React, { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Decrement, increment, incrementByamount, reset } from "../redux/counterSlice";

const Counter = () => {
// select state from storage
const {count}=useSelector(state=>state.counterReducre)

const dispatch=useDispatch()

const inputRef=useRef()
const handleAmount=()=>{
  if(inputRef.current.value){
    dispatch(incrementByamount(+inputRef.current.value))
    
  }
  else{
    alert('input valid amount')

  }
}
  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ width: "500px", borderRadius: "1rem" }}>
        {/* Title */}
        <h2 className="text-center mb-4 fw-bold">Counter App</h2>

        {/* Counter Display */}
        <div className="bg-light border rounded p-4 mb-4 text-center">
          <h1 className="fw-bold display-5">{count}</h1>
        </div>

        {/* Buttons */}
        <div className="d-flex justify-content-between mb-4">
          <button onClick={()=>dispatch(increment())} className="btn btn-success">Increment</button>
          <button onClick={()=>dispatch(Decrement())} className="btn btn-danger">Decrement</button>
          <button onClick={()=>dispatch(reset())} className="btn btn-secondary">Reset</button>
        </div>

        {/* Input + Increment by Amount */}
        <div className="input-group">
          <input
            type="number"
            className="form-control"
            placeholder="Enter amount"
            ref={inputRef}

          />
          <button onClick={handleAmount}  className="btn btn-primary">+ Amount</button>
        </div>
      </div>
    </div>
  );
};

export default Counter;


