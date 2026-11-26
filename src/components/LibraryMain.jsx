import React, { useState } from 'react'
import LibraryButton from './LibraryButton'
import LibraryLogin from './LibraryLogin'

function LibraryMain() {

    // let count = 0;
    const [count, setCount] = useState(0)
    function increaseCount(){
        setCount(count+1);

        console.log("Count: " + count)
    }

    return (
        <div>
            <main><div><h2>WELCOMING PAGE</h2></div>
                <LibraryButton buttonAction={increaseCount} buttonLabel="INCREMENT" />
                <div>Current count: {count}</div>
                
            </main>
        </div>
    )
}

export default LibraryMain