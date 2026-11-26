import React from 'react'
import { Link } from 'react-router';

function LibraryHeader({libraryHeader, submenue}) {
    return (
        <nav>
            <Link to="/main" style={{paddingRight:"10px"}}>DASHBOARD</Link>
            <Link to="/" style={{paddingRight:"10px"}}>LOGIN</Link>
            <Link to="/office" style={{paddingRight:"10px"}}>OFFICE</Link>
        </nav>
    )
}

export default LibraryHeader