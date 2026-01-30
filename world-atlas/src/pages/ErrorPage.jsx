import React from 'react'
import { NavLink, useRouteError } from 'react-router-dom';

const ErrorPage=()=> {

    const error = useRouteError();
    console.log(error);

  return (
    <div>
      <h1>error page</h1>
      {error && <p>{error.data}</p>}
      <NavLink to="/">Go home</NavLink>
    </div>
  )
}

export default ErrorPage;
