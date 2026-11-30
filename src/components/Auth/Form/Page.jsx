import React from 'react';

const Page = ({ className = '', children }) => {
    return (
        <div className={"min-h-screen w-full flex flex-col items-center overflow-y-auto bg-gradient-to-b from-ocean-light to-ocean-dark px-3 py-6 sm:px-6 " + className}>
            {children}
        </div>
    )
}

export default Page;