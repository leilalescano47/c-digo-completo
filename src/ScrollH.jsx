import React, { useRef, useEffect } from 'react';
import './ScrollH.css';

const ScrollH = React.forwardRef(({ children }, ref) => {
    return (
        <div className="horizontal-scroll-container" ref={ref}>
            {children}
        </div>
    );
});

export default ScrollH;