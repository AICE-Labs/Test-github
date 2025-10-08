const people = [
    {'Tom':19, 'single': true},
    {'Mike': 20, 'single': true},
    {'Linda':22, 'single': true},
    {'Marry':15, 'single': true},
    {'Tim':34, 'single': false}
]

/* used for array with no single attribute
chosen = people.filter((person) =>{// people.filter(...) loops through each object in the array.
    const name = Object.keys(person)[0][0] // returns an array of keys in that object (the array has only 1 element)
    return (person[name] > 20)
})

console.log(chosen)
*/

