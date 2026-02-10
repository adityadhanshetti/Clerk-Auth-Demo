import React from "react";
import "./App.css";
import {
    SignedIn,
    SignedOut,
    SignInButton,
    SignUpButton,
    UserButton,
} from "@clerk/clerk-react";

const App = () => {
    return (
        <>
            <div className="container">
                {/* Show the sign-in and sign-up buttons when the user is signed out */}
                <SignedOut>
                    <div className="signedOut">
                        <SignInButton />
                        <SignUpButton />
                    </div>
                </SignedOut>
                {/* Show the user button when the user is signed in */}
                <SignedIn>
                    <UserButton />
                </SignedIn>
            </div>
        </>
    );
};

export default App;
