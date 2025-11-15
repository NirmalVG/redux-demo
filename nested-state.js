const redux = require("redux")
const produce = require("immer").produce

const initialState = {
  name: "Nirmal",
  address: {},
  street: "123 Main St",
  city: "Anytown",
  state: "CA",
  zip: "12345",
}

const STREET_UPDATED = "STREET_UPDATED"

const UpdateStreet = (street) => {
  return {
    type: STREET_UPDATED,
    payload: street,
  }
}

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case STREET_UPDATED:
      //   return {
      //     ...state,
      //     address: {
      //       ...state.address,
      //       street: action.payload,
      //     },
      //   }
      return produce(state, (draft) => {
        draft.address.street = action.payload
      })
    default:
      return state
  }
}

const store = redux.createStore(reducer)
console.log("Initial State:", store.getState())
const unsubscribe = store.subscribe(() => {
  console.log("Updated State:", store.getState())
})

store.dispatch(UpdateStreet("456 Elm St"))
unsubscribe()
