import { useRouteError } from "react-router-dom";

const Error=() => {
    const error = useRouteError();
    console.error(error);

    return (
        <div>
            <h1>404 Error Page Not Found</h1>
            <h3>{error.status + " : " + error.statusText}  </h3>
        </div>
    );
}

export default Error;