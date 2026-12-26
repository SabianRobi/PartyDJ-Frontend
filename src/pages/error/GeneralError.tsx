import { isRouteErrorResponse, useRouteError } from "react-router-dom";

type ErrorMessage = {
  statusText: string;
  message: string;
};

const GeneralError = () => {
  const error = useRouteError();

  console.error(error);

  const errorMessage: ErrorMessage = {
    statusText: "",
    message: ""
  };

  if (isRouteErrorResponse(error)) {
    errorMessage.statusText = error.statusText;

    // React Router's error.data is not typed
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    errorMessage.message = error.data.message;
  }

  return (
    <>
      <h1>Oops!</h1>
      <p>Sorry, an unexpected error has occurred.</p>
      <p>
        <i>{errorMessage.statusText || errorMessage.message}</i>
      </p>
    </>
  );
};

export default GeneralError;
