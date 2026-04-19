const myProfile = {
    name: "John Doe",
    age: 10,
    country: "Nigeria",
    hobby: "coding"
    }

    const displayProfile = (person) => {
       return ( `My name is ${person.name}, i am ${person.age} years old, i am based in ${person.country} and  i love ${person.hobby}.`)
    }

    console.log(displayProfile(myProfile))