import { createSlice } from "@reduxjs/toolkit"

const studentSlice = createSlice({
    name: "student",
    initialState: {
        fun: 0,
        hunger: 0,
        tiktok: 0,
        history: [],
    },
    reducers: {
        skipEat(state){
            state.hunger = Math.max(state.hunger -20, 0);
            state.history.push("пропустили день*(((")
        },
        skipFunAction(state){
            state.hunger = Math.max(state.fun -20, 0);
            state.history.push("пропустили день*(((")
        },
        skipRest(state){
            state.hunger = Math.max(state.tiktok -20, 0);
            state.history.push("пропустили день*(((")
        },
        eat(state){
            state.hunger = Math.max(state.hunger +25, 0);
            state.history.push("Поел")
        },
        funAction(state){
            state.fun = Math.min(state.fun +15, 100);
            state.history.push("Прикалываюсь")
        },
        rest(state){
            state.tiktok = Math.min(state.tiktok +20, 100);
            state.history.push("Отдых");
        },
        loseEat(state){
            state.hunger = Math.max(state.hunger *0, 0);
            state.history.push("Обнулить еду")
        },
        loseFunAction(state){
            state.fun = Math.min(state.fun *0, 100);
            state.history.push("Обнулить прикалывание")
        },
        loseRest(state){
            state.tiktok = Math.min(state.tiktok *0, 100);
            state.history.push("Обнулить отдых");
        },
    }
})

export const {eat, funAction, rest, skipEat, skipFunAction, skipRest, loseEat, loseFunAction, loseRest } = studentSlice.actions
export default studentSlice.reducer