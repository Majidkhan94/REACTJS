import {configureStore} from "@reduxjs/toolkit"
import TodoSliceReducer from "../Features/TodoSlice"

export let Store = configureStore({
    reducer:    TodoSliceReducer

})