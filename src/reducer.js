
const initialState = {
  user: {
    name: "Alex",
    score: 10
  }
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case "UPDATE_SCORE":
      state.user.score = action.payload;
      return state;

    default:
      return state;
  }
}

export default reducer;
