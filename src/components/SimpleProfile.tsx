import React, { useEffect, useState } from 'react';

export const SimpleProfile = ({ userId }) => {
    const [data, setData] = useState(null);

    useEffect(() => {
        // BUG: Missing userId in dependency array, but uses it in fetch
        // Also a memory leak potential if component unmounts
        fetch(`/api/user/${userId}`)
            .then(res => res.json())
            .then(d => setData(d));
        
        console.log("Fetching data for", userId);
    }, []); // Empty array is the bug here

    return (
        <div>
            <h1>Profile: {data?.name}</h1>
        </div>
    );
};
