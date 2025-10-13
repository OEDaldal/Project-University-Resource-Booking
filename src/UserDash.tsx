import { useLocation, useNavigate } from "react-router-dom";

export default function UserDash() {

  // useLocation is a function that returns the object passed via the state prop of the navigate function
  // we use it to get the username passed from the Login component
  const location = useLocation();

  // state is of type any by default, so we cast it to an object with an optional username property
  const state = location.state as { username?: string } | undefined;

  // if state or state.username is undefined, default to 'Guest'
  // this can happen if the user navigates directly to /dashboard without logging in
  const username = state?.username ?? 'Guest';

  return (
    <div className="mx-auto text-center mt-5">
      <h1>Dashboard</h1>
      <p>Welcome {username}!</p>
    </div>
  );
}
