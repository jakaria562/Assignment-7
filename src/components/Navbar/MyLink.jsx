import Link from 'next/link';
import React from 'react';

const MyLink = ({href,text}) => {
    return <Link href={href}>{text} </Link>
       
 
};

export default MyLink;