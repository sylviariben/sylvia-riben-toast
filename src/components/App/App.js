import React from 'react';

import ToastPlayground from '../ToastPlayground';
import ToastManager from '../ToastManager';
import Footer from '../Footer';

function App() {
    return (
        <>
            <ToastManager>
                <ToastPlayground />
                <Footer />
            </ToastManager >
        </>
    );
}

export default App;
