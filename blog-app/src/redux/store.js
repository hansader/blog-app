import { createStore, combineReducers, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import postReducer from "./reducers/postReducer";
import authReducer from "./reducers/authReducer";

const rootReducer = combineReducers({
  posts: postReducer,
  auth: authReducer,
});

const store = createStore(rootReducer, applyMiddleware(thunk));
export default store;