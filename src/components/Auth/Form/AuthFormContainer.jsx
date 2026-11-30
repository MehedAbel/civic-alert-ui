import React from 'react';

const AuthFormContainer = ({ className = '', children }) => {
    return (
        <div className={"w-full max-w-md my-auto bg-white rounded-2xl xs:rounded-3xl shadow-lg p-6 sm:p-8 font-syne " + className}>
            {children}
        </div>
    )
}

export default AuthFormContainer;