import { combineReducers, configureStore } from '@reduxjs/toolkit';
import type { Dependencies } from './dependencies';
import { useDispatch } from 'react-redux';

const reducers = combineReducers({});

export type AppStore = ReturnType<typeof createStore>;
export type AppState = ReturnType<typeof reducers>;
export type AppDispatch = AppStore['dispatch'];
export type AppGetState =  AppStore['getState'];

const rootReducer = {
  temp: (state = {}) => state, 
};

export const createStore = (config: {
    dependencies: Dependencies
}) => {
    const store = configureStore({
        reducer: rootReducer,
        devTools: true,
        middleware: (getDefaultMiddleware) =>{
            return getDefaultMiddleware({
                thunk: {extraArgument: config.dependencies}
            })
        }
    })
    return store;
}


export const useAppDispatch = () => useDispatch<AppDispatch>();
